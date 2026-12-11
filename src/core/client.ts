import type {
  DecodePayload,
  DecodeResult,
  PlanResult,
  ReadyMessage,
  RunPayload,
} from "../types";

interface Pending {
  resolve: (value: { json: string; file?: File; fileName?: string }) => void;
  reject: (reason: unknown) => void;
  onProgress?: (done: number, total: number) => void;
}

export class CoreCancelled extends Error {
  constructor() {
    super("cancelled");
    this.name = "CoreCancelled";
  }
}

export class CoreUnavailable extends Error {
  key: string;
  constructor(key: string, message = "") {
    super(message || key);
    this.name = "CoreUnavailable";
    this.key = key;
  }
}

export class CoreClient {
  private worker: Worker;
  private ready: Promise<ReadyMessage>;
  private pending = new Map<number, Pending>();
  private nextId = 1;
  private base = new URL("wasm/", document.baseURI).href;

  constructor() {
    this.worker = this.spawn();
    this.ready = this.waitForReady(this.worker);
  }

  private spawn(): Worker {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (event: MessageEvent) => this.onMessage(worker, event.data);
    worker.onerror = (event) => {
      this.failAll(new CoreUnavailable("worker_failed", event.message));
    };
    worker.onmessageerror = () => {
      this.failAll(new CoreUnavailable("worker_failed"));
    };
    worker.postMessage({ type: "boot", base: this.base });
    return worker;
  }

  private waitForReady(worker: Worker): Promise<ReadyMessage> {
    return new Promise<ReadyMessage>((resolve, reject) => {
      const onReady = (event: MessageEvent) => {
        const data = event.data as ReadyMessage & { type?: string };
        if (data?.type === "ready") {
          worker.removeEventListener("message", onReady);
          resolve(data);
        }
      };
      worker.addEventListener("message", onReady);
      const onFatal = (event: MessageEvent) => {
        const data = event.data as { type?: string; error?: string; message?: string };
        if (data?.type === "fatal") {
          worker.removeEventListener("message", onFatal);
          reject(new CoreUnavailable(data.error || "worker_failed", data.message || ""));
        }
      };
      worker.addEventListener("message", onFatal);
      worker.addEventListener("error", () => reject(new CoreUnavailable("worker_failed")));
    });
  }

  async waitReady(): Promise<ReadyMessage> {
    return this.ready;
  }

  private onMessage(worker: Worker, data: any): void {
    if (!data || typeof data.type !== "string") return;
    if (data.type === "result") {
      const pending = this.pending.get(Number(data.id));
      if (!pending) return;
      this.pending.delete(Number(data.id));
      pending.resolve({ json: String(data.json || "{}"), file: data.file, fileName: data.fileName });
      return;
    }
    if (data.type === "progress") {
      const pending = this.pending.get(Number(data.id));
      pending?.onProgress?.(Number(data.done) || 0, Number(data.total) || 0);
      return;
    }
    if (data.type === "fatal") {
      if (worker === this.worker) {
        this.failAll(new CoreUnavailable(data.error || "worker_failed", data.message || ""));
      }
      return;
    }
    if (data.type === "log") {
      console.debug("[evihcra]", data.message);
    }
  }

  private failAll(reason: unknown): void {
    for (const pending of this.pending.values()) pending.reject(reason);
    this.pending.clear();
  }

  private async request(
    message: Record<string, unknown>,
    onProgress?: (done: number, total: number) => void,
  ): Promise<{ json: string; file?: File; fileName?: string }> {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, onProgress });
      this.worker.postMessage({ ...message, id });
    });
  }

  async allTexts(keys: string): Promise<Record<string, Record<string, string>>> {
    const response = await this.request({ type: "texts", keys });
    return JSON.parse(response.json) as Record<string, Record<string, string>>;
  }

  async plan(
    payload: RunPayload,
    onProgress?: (done: number, total: number) => void,
  ): Promise<PlanResult> {
    const response = await this.request({ type: "plan", payload }, onProgress);
    return JSON.parse(response.json) as PlanResult;
  }

  async create(
    payload: RunPayload,
    outputName: string,
    onProgress?: (done: number, total: number) => void,
  ): Promise<{ result: PlanResult; file?: File; fileName?: string }> {
    const response = await this.request({ type: "create", payload, outputName }, onProgress);
    return { result: JSON.parse(response.json) as PlanResult, file: response.file, fileName: response.fileName };
  }

  async decode(
    payload: DecodePayload,
    onProgress?: (done: number, total: number) => void,
  ): Promise<{ result: DecodeResult; file?: File; fileName?: string }> {
    const response = await this.request({ type: "decode", payload }, onProgress);
    return { result: JSON.parse(response.json) as DecodeResult, file: response.file, fileName: response.fileName };
  }

  cancel(): void {
    const worker = this.worker;
    worker.terminate();
    this.failAll(new CoreCancelled());
    this.worker = this.spawn();
    this.ready = this.waitForReady(this.worker);
  }

  dispose(): void {
    this.worker.terminate();
    this.failAll(new CoreCancelled());
  }
}
