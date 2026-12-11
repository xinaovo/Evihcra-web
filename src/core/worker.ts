/// <reference lib="webworker" />

import type {
  DecodePayload,
  InputFilePayload,
  ReadyMessage,
  RunPayload,
} from "../types";

interface AnyModule {
  FS: Record<string, unknown>;
  EVIHCRA_FS: {
    mountInput(files: Array<{ name: string; blob: File; mtime: number }>, dirs: string[]): void;
    unmountInput(): void;
    ensureDir(path: string): void;
    mountOutput(fileHandle: unknown, handle: unknown): void;
    finishOutput(): Promise<File>;
    abortOutput(): Promise<void>;
    unmountOutput(): void;
  };
  resetInputs(): void;
  addInput(path: string): void;
  plan(options: unknown): string;
  create(options: unknown): string;
  decode(
    input: string,
    output: string,
    verify: boolean,
    maxInput: number,
    maxOutput: number,
    language: string,
  ): string;
  allTexts(keys: string): string;
  text(key: string, language: string): string;
  info(): string;
  languages(): string;
  languageNames(): string;
  languageFromLocale(locale: string): string;
  setProgress(callback: (done: number, total: number) => void): void;
  cancel(): void;
}

interface OutputHandle {
  internalName: string;
  fileHandle: unknown;
  handle: unknown;
}

const worker = self as unknown as DedicatedWorkerGlobalScope;

let Module: AnyModule | null = null;
let bootPromise: Promise<void> | null = null;
let opfsDirectory: any = null;
let activeRequest = 0;
let coreBase = "";

function post(message: unknown): void {
  worker.postMessage(message);
}

function errorResult(id: number, error: string, message = ""): void {
  post({ type: "result", id, json: JSON.stringify({ ok: false, error, message }) });
}

function localError(id: number, key: string, language: string, detail = ""): void {
  const module = Module;
  let message = key;
  if (module) {
    try {
      message = module.text(key, language);
    } catch {
      message = key;
    }
  }
  if (detail) message += ` (${detail})`;
  post({ type: "result", id, json: JSON.stringify({ ok: false, error: key, message }) });
}

async function sweepOpfs(): Promise<void> {
  if (!opfsDirectory) return;
  // A successful output is intentionally kept until the next run/startup so
  // the browser can finish streaming a large download from disk. A new run
  // (or a fresh worker after cancellation) makes previous files disposable.
  const names: string[] = [];
  for await (const name of opfsDirectory.keys()) names.push(name);
  for (const name of names) {
    try {
      await opfsDirectory.removeEntry(name, { recursive: true });
    } catch {
      // A previous download may still be reading an entry; ignore it.
    }
  }
}

async function initOpfs(): Promise<void> {
  try {
    const root = await navigator.storage.getDirectory();
    opfsDirectory = await root.getDirectoryHandle("evihcra-web", { create: true });
    await sweepOpfs();
  } catch {
    opfsDirectory = null;
  }
}

async function boot(base: string): Promise<void> {
  coreBase = base.endsWith("/") ? base : `${base}/`;
  try {
    const glueUrl = new URL("evihcra_web.js", coreBase).href;
    const glue: any = await import(/* @vite-ignore */ glueUrl);
    const factory = glue.default || glue.createEvihcraModule;
    if (typeof factory !== "function") throw new Error("WebAssembly factory missing");
    Module = (await factory({
      locateFile: (path: string) => new URL(path, coreBase).href,
      print: (line: string) => post({ type: "log", message: line }),
      printErr: (line: string) => post({ type: "log", message: line }),
    })) as AnyModule;

    Module.setProgress((done: number, total: number) => {
      if (activeRequest) {
        post({ type: "progress", id: activeRequest, done, total });
      }
    });
    await initOpfs();

    const ready: ReadyMessage = {
      type: "ready",
      info: JSON.parse(Module.info()),
      languages: JSON.parse(Module.languages()),
      languageNames: JSON.parse(Module.languageNames()),
      suggestedLanguage: Module.languageFromLocale(navigator.language || "en"),
    };
    post(ready);
  } catch (error) {
    post({
      type: "fatal",
      error: "web_core_missing",
      message: error instanceof Error ? error.message : String(error),
    });
    throw error;
  }
}

function ensureModule(): AnyModule {
  if (!Module) throw new Error("module not ready");
  return Module;
}

function createPlainOut(): void {
  ensureModule().EVIHCRA_FS.ensureDir("/out");
}

function mountInputs(files: InputFilePayload[], dirs: string[]): void {
  const module = ensureModule();
  module.EVIHCRA_FS.unmountInput();
  module.EVIHCRA_FS.mountInput(
    files.map((entry) => ({ name: entry.name, blob: entry.file, mtime: entry.mtime })),
    dirs,
  );
}

async function prepareOutput(_name: string): Promise<OutputHandle> {
  if (!opfsDirectory) throw new Error("web_opfs_unsupported");
  await sweepOpfs();
  const internalName = `out-${Date.now()}-${Math.random().toString(16).slice(2)}.bin`;
  const fileHandle = await opfsDirectory.getFileHandle(internalName, { create: true });
  const handle = await (fileHandle as any).createSyncAccessHandle();
  return { internalName, fileHandle, handle };
}

async function discardOutput(output: OutputHandle | null): Promise<void> {
  if (!output) return;
  try {
    await (output.handle as any).close();
  } catch {
    // already closed
  }
  if (opfsDirectory) {
    try {
      await opfsDirectory.removeEntry(output.internalName);
    } catch {
      // already removed
    }
  }
}

function baseOptions(payload: RunPayload): Record<string, unknown> {
  return {
    ...payload.options,
    max_output: payload.options.max_output,
  };
}

async function handlePlan(id: number, payload: RunPayload): Promise<void> {
  activeRequest = id;
  try {
    mountInputs(payload.files, payload.dirs);
    createPlainOut();
    ensureModule().resetInputs();
    for (const input of payload.inputs) ensureModule().addInput(`/in/${input}`);
    const json = ensureModule().plan(baseOptions(payload));
    post({ type: "result", id, json });
  } catch (error) {
    localError(id, "filesystem", payload.options.language, String(error));
  } finally {
    activeRequest = 0;
    try {
      ensureModule().EVIHCRA_FS.unmountInput();
    } catch {
      // ignore
    }
  }
}

async function handleCreate(id: number, payload: RunPayload, outputName: string): Promise<void> {
  activeRequest = id;
  let output: OutputHandle | null = null;
  try {
    output = await prepareOutput(outputName);
    mountInputs(payload.files, payload.dirs);
    ensureModule().resetInputs();
    for (const input of payload.inputs) ensureModule().addInput(`/in/${input}`);
    ensureModule().EVIHCRA_FS.mountOutput(output.fileHandle, output.handle);
    const json = ensureModule().create(baseOptions(payload));
    const parsed = JSON.parse(json) as { ok?: boolean; error?: string; message?: string };
    if (parsed.ok) {
      const file = await ensureModule().EVIHCRA_FS.finishOutput();
      ensureModule().EVIHCRA_FS.unmountOutput();
      post({ type: "result", id, json, file, fileName: outputName });
      output = null; // keep the OPFS file for the active download
    } else {
      await ensureModule().EVIHCRA_FS.abortOutput();
      await discardOutput(output);
      output = null;
      post({ type: "result", id, json });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const key = message.includes("opfs") || message.includes("sync access")
      ? "web_opfs_unsupported"
      : "filesystem";
    try {
      await ensureModule().EVIHCRA_FS.abortOutput();
    } catch {
      // ignore
    }
    await discardOutput(output);
    if (key.startsWith("web_")) {
      errorResult(id, key);
    } else {
      localError(id, key, payload.options.language, message);
    }
  } finally {
    activeRequest = 0;
    try {
      ensureModule().EVIHCRA_FS.unmountInput();
    } catch {
      // ignore
    }
  }
}

async function handleDecode(id: number, payload: DecodePayload): Promise<void> {
  activeRequest = id;
  let output: OutputHandle | null = null;
  try {
    mountInputs(payload.files, payload.dirs);
    let json: string;
    if (payload.verify) {
      createPlainOut();
      json = ensureModule().decode(payload.input, "", true, 0, payload.maxOutput, payload.language);
    } else {
      const outputName = payload.output || "decoded.bin";
      output = await prepareOutput(outputName);
      ensureModule().EVIHCRA_FS.mountOutput(output.fileHandle, output.handle);
      json = ensureModule().decode(
        payload.input,
        `/out/${outputName}`,
        false,
        0,
        payload.maxOutput,
        payload.language,
      );
    }
    const parsed = JSON.parse(json) as { ok?: boolean };
    if (parsed.ok) {
      if (payload.verify) {
        post({ type: "result", id, json });
      } else {
        const file = await ensureModule().EVIHCRA_FS.finishOutput();
        ensureModule().EVIHCRA_FS.unmountOutput();
        post({ type: "result", id, json, file, fileName: payload.output || "decoded.bin" });
        output = null;
      }
    } else {
      if (!payload.verify) {
        await ensureModule().EVIHCRA_FS.abortOutput();
        await discardOutput(output);
        output = null;
      }
      post({ type: "result", id, json });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!payload.verify) {
      try {
        await ensureModule().EVIHCRA_FS.abortOutput();
      } catch {
        // ignore
      }
      await discardOutput(output);
    }
    localError(id, "filesystem", payload.language, message);
  } finally {
    activeRequest = 0;
    try {
      ensureModule().EVIHCRA_FS.unmountInput();
    } catch {
      // ignore
    }
  }
}

worker.onmessage = async (event: MessageEvent) => {
  const message = event.data as Record<string, any>;
  if (!message || typeof message.type !== "string") return;

  if (message.type === "boot") {
    bootPromise ??= boot(String(message.base || "/"));
    try {
      await bootPromise;
    } catch {
      // boot already reported a fatal error
    }
    return;
  }

  if (!Module) {
    if (bootPromise) {
      try {
        await bootPromise;
      } catch {
        return;
      }
    }
    if (!Module) {
      if (typeof message.id === "number") errorResult(message.id, "web_core_missing");
      return;
    }
  }

  switch (message.type) {
    case "texts": {
      const id = Number(message.id);
      try {
        const json = ensureModule().allTexts(String(message.keys || ""));
        post({ type: "result", id, json });
      } catch (error) {
        errorResult(id, "internal", String(error));
      }
      return;
    }
    case "plan":
      await handlePlan(Number(message.id), message.payload as RunPayload);
      return;
    case "create":
      await handleCreate(
        Number(message.id),
        message.payload as RunPayload,
        String(message.outputName || "archive.bin"),
      );
      return;
    case "decode":
      await handleDecode(Number(message.id), message.payload as DecodePayload);
      return;
    default:
      return;
  }
};

export {};
