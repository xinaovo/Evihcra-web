import "./styles.css";
import { I18n } from "./i18n";
import { CoreCancelled, CoreClient, CoreUnavailable } from "./core/client";
import type {
  CoreInfo,
  DecodePayload,
  InputFilePayload,
  PlanSuccess,
  RunOptions,
  RunPayload,
} from "./types";

/* ------------------------------------------------------------------------- */
/* Constants and state                                                       */
/* ------------------------------------------------------------------------- */

const WEB_MAX_OUTPUT = 4 * 1024 * 1024 * 1024; // 4 GiB configured web ceiling
const MIN_HEADROOM = 16 * 1024 * 1024;
const MAX_HEADROOM = 256 * 1024 * 1024;
const THEME_KEY = "evihcra.theme";
const ACCENT_KEY = "evihcra.accent";
const LANGUAGE_KEY = "evihcra.language";
const WEB_REPOSITORY = "https://github.com/xinaovo/Evihcra-web";
const WEB_LICENSE = "WTFPL";
const WEB_LICENSE_URL = "https://spdx.org/licenses/WTFPL.html";

type TargetMode = "percent" | "size" | "maximize" | "pure";
type TaskKind = "plan" | "create" | "decode";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface FormatInfo {
  ext: string;
  codecs: string[];
  defaultCodec: string;
  encryptions: string[];
  singleFile: boolean;
  office?: boolean;
  bloatli?: boolean;
}

const FORMATS: Record<string, FormatInfo> = {
  zip: {
    ext: ".zip",
    codecs: ["deflate", "bzip2"],
    defaultCodec: "deflate",
    encryptions: ["none", "aes256", "zipcrypto"],
    singleFile: false,
  },
  "7z": {
    ext: ".7z",
    codecs: ["deflate", "lzma2", "bzip2"],
    defaultCodec: "lzma2",
    encryptions: ["none", "aes256"],
    singleFile: false,
  },
  gzip: {
    ext: ".gz",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: true,
  },
  zlib: {
    ext: ".zlib",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: true,
  },
  xz: {
    ext: ".xz",
    codecs: ["lzma2"],
    defaultCodec: "lzma2",
    encryptions: ["none"],
    singleFile: true,
  },
  bz2: {
    ext: ".bz2",
    codecs: ["bzip2"],
    defaultCodec: "bzip2",
    encryptions: ["none"],
    singleFile: true,
  },
  "tar.gz": {
    ext: ".tar.gz",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: false,
  },
  "tar.xz": {
    ext: ".tar.xz",
    codecs: ["lzma2"],
    defaultCodec: "lzma2",
    encryptions: ["none"],
    singleFile: false,
  },
  "tar.zlib": {
    ext: ".tar.zlib",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: false,
  },
  "tar.bz2": {
    ext: ".tar.bz2",
    codecs: ["bzip2"],
    defaultCodec: "bzip2",
    encryptions: ["none"],
    singleFile: false,
  },
  br: {
    ext: ".br",
    codecs: ["bloatli"],
    defaultCodec: "bloatli",
    encryptions: ["none"],
    singleFile: true,
    bloatli: true,
  },
  "tar.br": {
    ext: ".tar.br",
    codecs: ["bloatli"],
    defaultCodec: "bloatli",
    encryptions: ["none"],
    singleFile: false,
    bloatli: true,
  },
  docx: {
    ext: ".docx",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: true,
    office: true,
  },
  xlsx: {
    ext: ".xlsx",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: true,
    office: true,
  },
  pptx: {
    ext: ".pptx",
    codecs: ["deflate"],
    defaultCodec: "deflate",
    encryptions: ["none"],
    singleFile: true,
    office: true,
  },
};

const KNOWN_EXTENSIONS = [
  ".tar.zlib",
  ".tar.bz2",
  ".tar.gz",
  ".tar.xz",
  ".tar.br",
  ".docx",
  ".xlsx",
  ".pptx",
  ".zlib",
  ".tgz",
  ".tbz2",
  ".txz",
  ".zip",
  ".7z",
  ".bz2",
  ".gz",
  ".xz",
  ".br",
  ".tar",
];

interface InputItem {
  id: string;
  kind: "file" | "folder";
  name: string;
  root: string;
  size: number;
  files: Array<{ file: File; rel: string }>;
  dirs: string[];
}

interface StorageLimits {
  max: number;
  available: number | null;
  quota: number | null;
  usage: number | null;
  estimated: boolean;
}

interface DownloadInfo {
  file: File;
  name: string;
}

const FALLBACK_NAMES: Record<string, string> = {
  zh: "简体中文",
  en: "English",
  ja: "日本語",
  ko: "한국어",
  fr: "Français",
  ru: "Русский",
  ar: "العربية",
  tr: "Türkçe",
};

const state = {
  items: [] as InputItem[],
  selected: new Set<string>(),
  format: "zip",
  codec: "deflate",
  encryption: "none",
  targetMode: "percent" as TargetMode,
  outputTouched: false,
  preview: null as PlanSuccess | null,
  previewKey: "",
  limits: null as StorageLimits | null,
  download: null as DownloadInfo | null,
  decodeFile: null as File | null,
  busy: false,
  ready: false,
  cancelRequested: false,
  info: null as CoreInfo | null,
  passwordVisible: false,
};

const i18n = new I18n();
const client = new CoreClient();
let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;

/* ------------------------------------------------------------------------- */
/* DOM helpers                                                               */
/* ------------------------------------------------------------------------- */

function byId<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node as T;
}

const dom = {
  languageSelect: byId<HTMLSelectElement>("languageSelect"),
  themeSelect: byId<HTMLSelectElement>("themeSelect"),
  installBtn: byId<HTMLButtonElement>("installBtn"),
  accentPicker: byId<HTMLInputElement>("accentPicker"),
  helpBtn: byId<HTMLButtonElement>("helpBtn"),
  aboutBtn: byId<HTMLButtonElement>("aboutBtn"),
  addFilesBtn: byId<HTMLButtonElement>("addFilesBtn"),
  addFolderBtn: byId<HTMLButtonElement>("addFolderBtn"),
  filesPanel: byId<HTMLElement>("filesPanel"),
  dropzone: byId<HTMLDivElement>("dropzone"),
  itemCount: byId<HTMLSpanElement>("itemCount"),
  totalSize: byId<HTMLSpanElement>("totalSize"),
  selectAll: byId<HTMLInputElement>("selectAll"),
  fileList: byId<HTMLTableSectionElement>("fileList"),
  removeBtn: byId<HTMLButtonElement>("removeBtn"),
  clearBtn: byId<HTMLButtonElement>("clearBtn"),
  outputName: byId<HTMLInputElement>("outputName"),
  formatSelect: byId<HTMLSelectElement>("formatSelect"),
  codecField: byId<HTMLDivElement>("codecField"),
  codecSelect: byId<HTMLSelectElement>("codecSelect"),
  qualityField: byId<HTMLDivElement>("qualityField"),
  qualityRange: byId<HTMLInputElement>("qualityRange"),
  qualityValue: byId<HTMLOutputElement>("qualityValue"),
  ratioRow: byId<HTMLDivElement>("ratioRow"),
  ratioInput: byId<HTMLInputElement>("ratioInput"),
  sizeRow: byId<HTMLDivElement>("sizeRow"),
  sizeInput: byId<HTMLInputElement>("sizeInput"),
  sizeUnit: byId<HTMLSelectElement>("sizeUnit"),
  pureRow: byId<HTMLDivElement>("pureRow"),
  encryptionSelect: byId<HTMLSelectElement>("encryptionSelect"),
  mtimeSelect: byId<HTMLSelectElement>("mtimeSelect"),
  customMtimeField: byId<HTMLDivElement>("customMtimeField"),
  customMtime: byId<HTMLInputElement>("customMtime"),
  passwordField: byId<HTMLDivElement>("passwordField"),
  passwordInput: byId<HTMLInputElement>("passwordInput"),
  passwordToggle: byId<HTMLButtonElement>("passwordToggle"),
  passwordWarning: byId<HTMLElement>("passwordWarning"),
  previewBtn: byId<HTMLButtonElement>("previewBtn"),
  createBtn: byId<HTMLButtonElement>("createBtn"),
  cancelBtn: byId<HTMLButtonElement>("cancelBtn"),
  progressWrap: byId<HTMLDivElement>("progressWrap"),
  progressLabel: byId<HTMLSpanElement>("progressLabel"),
  progressPercent: byId<HTMLSpanElement>("progressPercent"),
  progressBar: byId<HTMLDivElement>("progressBar"),
  resultBadges: byId<HTMLDivElement>("resultBadges"),
  resultEmpty: byId<HTMLDivElement>("resultEmpty"),
  resultContent: byId<HTMLDivElement>("resultContent"),
  resultNote: byId<HTMLSpanElement>("resultNote"),
  statOriginal: byId<HTMLElement>("statOriginal"),
  statArchive: byId<HTMLElement>("statArchive"),
  statRatio: byId<HTMLElement>("statRatio"),
  statDifference: byId<HTMLElement>("statDifference"),
  downloadBtn: byId<HTMLButtonElement>("downloadBtn"),
  limitInfo: byId<HTMLDivElement>("limitInfo"),
  decodeFile: byId<HTMLInputElement>("decodeFile"),
  verifyBtn: byId<HTMLButtonElement>("verifyBtn"),
  decompressBtn: byId<HTMLButtonElement>("decompressBtn"),
  decodeStatus: byId<HTMLDivElement>("decodeStatus"),
  storageInfo: byId<HTMLSpanElement>("storageInfo"),
  helpDialog: byId<HTMLDialogElement>("helpDialog"),
  helpText: byId<HTMLElement>("helpText"),
  aboutDialog: byId<HTMLDialogElement>("aboutDialog"),
  aboutVersion: byId<HTMLElement>("aboutVersion"),
  aboutCommit: byId<HTMLAnchorElement>("aboutCommit"),
  aboutArch: byId<HTMLElement>("aboutArch"),
  aboutCompiler: byId<HTMLElement>("aboutCompiler"),
  aboutBuild: byId<HTMLElement>("aboutBuild"),
  aboutRepo: byId<HTMLAnchorElement>("aboutRepo"),
  repoLink: byId<HTMLAnchorElement>("repoLink"),
  copyInfoBtn: byId<HTMLButtonElement>("copyInfoBtn"),
  toast: byId<HTMLDivElement>("toast"),
  filePicker: byId<HTMLInputElement>("filePicker"),
  folderPicker: byId<HTMLInputElement>("folderPicker"),
};

/* ------------------------------------------------------------------------- */
/* Small utilities                                                           */
/* ------------------------------------------------------------------------- */

let toastTimer: number | undefined;

function showToast(message: string, kind: "error" | "success" | "" = ""): void {
  // Dialog elements live in the browser's top layer, above any z-indexed
  // element in the document. Move the toast into the open dialog so feedback
  // such as "Copied to clipboard" is not hidden behind its backdrop/shadow.
  const openDialog = document.querySelector<HTMLDialogElement>("dialog[open]");
  const parent: HTMLElement = openDialog ?? document.body;
  if (dom.toast.parentElement !== parent) parent.append(dom.toast);
  dom.toast.classList.toggle("in-dialog", parent !== document.body);

  dom.toast.textContent = message;
  dom.toast.classList.remove("error", "success", "visible");
  if (kind) dom.toast.classList.add(kind);
  dom.toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => dom.toast.classList.remove("visible"), 5200);
}

function formatBytes(value: number, digits = 2): string {
  if (value == null || Number.isNaN(value)) return "—";
  const sign = value < 0 ? "-" : "";
  let amount = Math.abs(value);
  const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
  let unit = 0;
  while (amount >= 1024 && unit < units.length - 1) {
    amount /= 1024;
    unit += 1;
  }
  const fraction = unit === 0 ? 0 : digits;
  const locale = document.documentElement.lang || undefined;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: fraction,
  }).format(amount);
  return `${sign}${formatted} ${units[unit]}`;
}

function formatSigned(value: number, formatter: (n: number) => string): string {
  return `${value > 0 ? "+" : ""}${formatter(value)}`;
}

function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // private mode / storage disabled
  }
}

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function sanitizeSegment(value: string): string {
  let name = value
    .replace(/[\u0000-\u001f<>:"/\\|?*]/g, "_")
    .replace(/[. ]+$/g, "")
    .trim();
  if (!name || name === "." || name === "..") name = "item";
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i.test(name)) name = `_${name}`;
  return name;
}

function sanitizeTopName(value: string): string {
  return sanitizeSegment(value.replace(/\\/g, "/").split("/").pop() || "item");
}

function sanitizeRelativePath(value: string): string {
  return value
    .split(/[\\/]+/)
    .filter((part) => part && part !== "." && part !== "..")
    .map(sanitizeSegment)
    .join("/");
}

function withSuffix(name: string, suffix: number): string {
  const dot = name.lastIndexOf(".");
  if (dot > 0) return `${name.slice(0, dot)} (${suffix})${name.slice(dot)}`;
  return `${name} (${suffix})`;
}

function uniqueRoot(base: string, folder: boolean): string {
  const used = new Set(state.items.map((item) => item.root));
  let candidate = base;
  let counter = 2;
  while (used.has(candidate)) {
    candidate = folder ? `${base} (${counter})` : withSuffix(base, counter);
    counter += 1;
  }
  return candidate;
}

function addParentDirs(relativePath: string, dirs: Set<string>): void {
  const parts = relativePath.split("/").filter(Boolean);
  let accumulated = "";
  for (let index = 0; index < parts.length - 1; index += 1) {
    accumulated = accumulated ? `${accumulated}/${parts[index]}` : parts[index]!;
    dirs.add(accumulated);
  }
}

function addDirPath(relativePath: string, dirs: Set<string>): void {
  addParentDirs(`${relativePath}/.`, dirs);
}

function toCoreTime(localValue: string): string {
  const trimmed = localValue.trim();
  if (!trimmed) return "";
  return trimmed.replace("T", " ");
}

function hasNonAscii(value: string): boolean {
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 32 || code > 126) return true;
  }
  return false;
}

function stripExtensions(name: string): string {
  let result = name;
  let changed = true;
  while (changed) {
    changed = false;
    const lower = result.toLowerCase();
    for (const extension of KNOWN_EXTENSIONS) {
      if (lower.endsWith(extension) && result.length > extension.length) {
        result = result.slice(0, -extension.length);
        changed = true;
        break;
      }
    }
  }
  if (!result) return "archive";
  return result;
}

function suggestedBase(): string {
  if (state.items.length === 1) {
    const item = state.items[0]!;
    if (item.kind === "folder") return item.name;
    const name = item.files[0]?.rel.split("/").pop() || "archive";
    return stripExtensions(name);
  }
  return "archive";
}

function currentFormat(): FormatInfo {
  return FORMATS[state.format] ?? FORMATS.zip!;
}

function toTargetMode(value: string): TargetMode {
  return value === "size" || value === "maximize" || value === "pure" ? value : "percent";
}

function targetSizeBytes(): number {
  const amount = Number(dom.sizeInput.value);
  const unit = Number(dom.sizeUnit.value);
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(unit)) return 0;
  const bytes = amount * unit;
  return Number.isSafeInteger(bytes) ? Math.round(bytes) : 0;
}

/* ------------------------------------------------------------------------- */
/* Options and payloads                                                      */
/* ------------------------------------------------------------------------- */

function currentOptions(): RunOptions {
  const format = currentFormat();
  const mode = state.targetMode;
  const percentage = Number(dom.ratioInput.value);
  const encryption = format.encryptions.includes(state.encryption) ? state.encryption : "none";
  const codec = format.codecs.includes(state.codec) ? state.codec : format.defaultCodec;
  return {
    output: `/out/${dom.outputName.value}`,
    format: state.format,
    codec,
    encryption,
    password: encryption === "none" ? "" : dom.passwordInput.value,
    mtime_mode: dom.mtimeSelect.value,
    custom_mtime: dom.mtimeSelect.value === "custom" ? toCoreTime(dom.customMtime.value) : "",
    language: i18n.language,
    target: Number.isFinite(percentage) && percentage > 0 ? percentage : 300,
    tolerance: -1,
    maximize: mode === "maximize",
    pure: mode === "pure",
    target_size: mode === "size" ? targetSizeBytes() : 0,
    max_output: 0,
    max_input: 0,
    max_blocks: 0,
    bloatli_quality: format.bloatli ? Number(dom.qualityRange.value) : 11,
  };
}

function buildPayload(maxOutput: number): RunPayload {
  const files: InputFilePayload[] = [];
  const dirs = new Set<string>();
  const inputs: string[] = [];
  for (const item of state.items) {
    inputs.push(item.root);
    for (const entry of item.files) {
      files.push({
        name: entry.rel,
        file: entry.file,
        mtime: entry.file.lastModified || Date.now(),
      });
    }
    for (const dir of item.dirs) dirs.add(dir);
  }
  return {
    files,
    dirs: [...dirs],
    inputs,
    options: { ...currentOptions(), max_output: maxOutput },
  };
}

function stateKey(): string {
  return JSON.stringify({
    items: state.items.map((item) => ({
      root: item.root,
      kind: item.kind,
      files: item.files.map((entry) => [entry.rel, entry.file.size, entry.file.lastModified]),
      dirs: item.dirs,
    })),
    options: currentOptions(),
  });
}

function validationError(): { key: string; vars?: Record<string, string | number> } | null {
  if (!state.items.length) return { key: "input_required" };
  const name = dom.outputName.value.trim();
  if (!name) return { key: "output_required" };
  if (name.includes("/") || name.includes("\\")) return { key: "output_required" };

  const format = currentFormat();
  const totalFiles = state.items.reduce((total, item) => total + item.files.length, 0);
  const singleItem = state.items.length === 1 && state.items[0]!.kind === "file";
  if (format.singleFile) {
    if (!singleItem || state.items[0]!.files.length !== 1) {
      return { key: format.office ? "single_document" : "single_file" };
    }
    if (format.office) {
      const lower = state.items[0]!.files[0]!.rel.split("/").pop()!.toLowerCase();
      if (!lower.endsWith(format.ext)) return { key: "single_document" };
    }
  }
  if (!totalFiles && !state.items.some((item) => item.kind === "folder")) {
    return { key: "input_required" };
  }

  if (state.targetMode === "percent") {
    const value = Number(dom.ratioInput.value);
    if (!Number.isFinite(value) || value <= 0) return { key: "number" };
  }
  if (state.targetMode === "size" && targetSizeBytes() <= 0) return { key: "number" };

  if (state.encryption !== "none") {
    if (!dom.passwordInput.value) return { key: "password_required" };
    if (state.format === "zip" && hasNonAscii(dom.passwordInput.value)) {
      return { key: "zip_password_ascii" };
    }
  }

  if (dom.mtimeSelect.value === "custom" && !toCoreTime(dom.customMtime.value)) {
    return { key: "mtime_invalid" };
  }
  return null;
}

async function computeLimits(): Promise<StorageLimits> {
  try {
    if (!navigator.storage?.estimate) throw new Error("estimate unavailable");
    const estimate = await navigator.storage.estimate();
    const quota = typeof estimate.quota === "number" ? estimate.quota : null;
    const usage = typeof estimate.usage === "number" ? estimate.usage : null;
    if (quota == null) {
      return { max: WEB_MAX_OUTPUT, available: null, quota, usage, estimated: false };
    }
    const available = Math.max(0, quota - (usage ?? 0));
    const headroom = Math.max(MIN_HEADROOM, Math.min(MAX_HEADROOM, available * 0.1));
    const max = Math.max(0, Math.min(WEB_MAX_OUTPUT, available - headroom));
    return { max, available, quota, usage, estimated: true };
  } catch {
    return { max: WEB_MAX_OUTPUT, available: null, quota: null, usage: null, estimated: false };
  }
}

/* ------------------------------------------------------------------------- */
/* UI rendering                                                              */
/* ------------------------------------------------------------------------- */

function rebuildCodecOptions(): void {
  const format = currentFormat();
  if (!format.codecs.includes(state.codec)) state.codec = format.defaultCodec;
  dom.codecSelect.textContent = "";
  for (const codec of format.codecs) {
    const option = document.createElement("option");
    option.value = codec;
    option.textContent =
      codec === "lzma2" ? "LZMA2" : codec === "bzip2" ? "Bzip2" : codec === "bloatli" ? "Bloatli" : "Deflate";
    dom.codecSelect.append(option);
  }
  dom.codecSelect.value = state.codec;
  dom.codecField.hidden = format.codecs.length < 2;
}

function rebuildEncryptionOptions(): void {
  const format = currentFormat();
  if (!format.encryptions.includes(state.encryption)) state.encryption = "none";
  dom.encryptionSelect.textContent = "";
  for (const encryption of format.encryptions) {
    const option = document.createElement("option");
    option.value = encryption;
    option.textContent =
      encryption === "none"
        ? i18n.t("none")
        : encryption === "aes256"
          ? "AES-256"
          : i18n.t("zipcrypto_short");
    dom.encryptionSelect.append(option);
  }
  dom.encryptionSelect.value = state.encryption;
}

function refreshTargetUi(): void {
  dom.ratioRow.hidden = state.targetMode !== "percent";
  dom.sizeRow.hidden = state.targetMode !== "size";
  dom.pureRow.hidden = state.targetMode !== "pure";
}

function refreshPasswordUi(): void {
  const active = state.encryption !== "none";
  dom.passwordField.hidden = !active;
  dom.passwordInput.type = state.passwordVisible ? "text" : "password";
  dom.passwordToggle.textContent = i18n.t(
    state.passwordVisible ? "web_hide_password" : "web_show_password",
  );
  const warning = state.format === "zip" && hasNonAscii(dom.passwordInput.value);
  dom.passwordWarning.hidden = !warning;
}

function refreshQualityUi(): void {
  dom.qualityField.hidden = !currentFormat().bloatli;
  dom.qualityValue.textContent = dom.qualityRange.value;
}

function refreshFormatUi(): void {
  rebuildCodecOptions();
  rebuildEncryptionOptions();
  refreshQualityUi();
  refreshPasswordUi();
  syncControls();
}

function updateOutputName(force: boolean): void {
  if (!force && state.outputTouched) return;
  dom.outputName.value = `${suggestedBase()}${currentFormat().ext}`;
  state.outputTouched = false;
}

function normalizeOutputName(): void {
  let name = dom.outputName.value.trim().replace(/[\\/]/g, "_");
  const extension = currentFormat().ext;
  if (!name) name = `${suggestedBase()}${extension}`;
  if (!name.toLowerCase().endsWith(extension)) name += extension;
  dom.outputName.value = name;
}

function refreshFileList(): void {
  dom.fileList.textContent = "";
  for (const item of state.items) {
    const row = document.createElement("tr");
    row.dataset.id = item.id;
    if (state.selected.has(item.id)) row.classList.add("selected");

    const checkCell = document.createElement("td");
    checkCell.className = "check-cell";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.selected.has(item.id);
    checkbox.setAttribute("aria-label", item.name);
    checkCell.append(checkbox);

    const nameCell = document.createElement("td");
    const nameWrap = document.createElement("div");
    nameWrap.className = "file-name";
    const kind = document.createElement("span");
    kind.className = "file-kind";
    kind.innerHTML =
      item.kind === "folder"
        ? '<svg viewBox="0 0 24 24"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2h7A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/></svg>';
    const label = document.createElement("span");
    label.textContent = item.name;
    label.title = item.name;
    nameWrap.append(kind, label);
    nameCell.append(nameWrap);

    const sizeCell = document.createElement("td");
    sizeCell.className = "size-cell";
    sizeCell.textContent = formatBytes(item.size);
    sizeCell.title = `${item.size} ${i18n.t("web_bytes")}`;

    const locationCell = document.createElement("td");
    locationCell.className = "location-cell";
    if (item.kind === "folder") {
      locationCell.textContent = `${i18n.t("folder")} · ${item.files.length}`;
    } else {
      locationCell.textContent = "—";
    }

    row.append(checkCell, nameCell, sizeCell, locationCell);
    dom.fileList.append(row);
  }

  dom.filesPanel.classList.toggle("is-empty", state.items.length === 0);
  const total = state.items.reduce((sum, item) => sum + item.size, 0);
  dom.itemCount.textContent = i18n.t("item_count", { count: state.items.length });
  dom.totalSize.textContent = formatBytes(total);
  dom.selectAll.checked = state.items.length > 0 && state.selected.size === state.items.length;
  dom.selectAll.indeterminate = state.selected.size > 0 && state.selected.size < state.items.length;
  syncControls();
}

function paintStorage(): void {
  const limits = state.limits;
  if (limits && limits.available != null) {
    dom.storageInfo.textContent = `${i18n.t("web_available")}: ${formatBytes(limits.available)}`;
  } else {
    dom.storageInfo.textContent = "";
  }
  updateLimitInfo(state.preview);
}

function updateLimitInfo(plan: PlanSuccess | null): void {
  dom.limitInfo.classList.remove("warn", "error");
  const limits = state.limits;
  if (!limits) {
    dom.limitInfo.textContent = "";
    return;
  }
  let text = `${i18n.t("web_max_allowed")}: ${formatBytes(limits.max)}`;
  if (!limits.estimated) {
    text += ` · ${i18n.t("web_storage_unavailable")}`;
  }
  if (plan && plan.archive_bytes > limits.max) {
    dom.limitInfo.classList.add("warn");
    text += ` · ${i18n.t("web_over_limit", {
      size: formatBytes(plan.archive_bytes),
      limit: formatBytes(limits.max),
    })}`;
  }
  dom.limitInfo.textContent = text;
}

function clearResult(): void {
  state.preview = null;
  state.previewKey = "";
  state.download = null;
  dom.resultEmpty.hidden = false;
  dom.resultContent.hidden = true;
  dom.resultBadges.textContent = "";
  dom.downloadBtn.hidden = true;
  dom.resultNote.textContent = "";
  updateLimitInfo(null);
}

function renderPlan(plan: PlanSuccess, written: boolean): void {
  dom.resultEmpty.hidden = true;
  dom.resultContent.hidden = false;
  dom.statOriginal.textContent = formatBytes(plan.source_bytes);
  dom.statOriginal.title = `${plan.source_bytes} ${i18n.t("web_bytes")}`;
  dom.statArchive.textContent = formatBytes(plan.archive_bytes);
  dom.statArchive.title = `${plan.archive_bytes} ${i18n.t("web_bytes")}`;
  dom.statRatio.textContent =
    plan.ratio_percent == null ? i18n.t("undefined_ratio") : `${plan.ratio_percent.toFixed(2)}%`;

  if (plan.target_bytes != null) {
    dom.statDifference.textContent =
      plan.error_bytes == null
        ? i18n.t("not_applicable")
        : formatSigned(plan.error_bytes, (value) => formatBytes(value));
  } else if (plan.error_percentage_points != null) {
    const value = plan.error_percentage_points;
    dom.statDifference.textContent = `${value > 0 ? "+" : ""}${value.toFixed(2)} pp`;
  } else {
    dom.statDifference.textContent = i18n.t("not_applicable");
  }

  dom.resultBadges.textContent = "";
  const badges: Array<[string, string?]> = [[plan.format.toUpperCase()]];
  if (plan.uses_zip64) badges.push(["ZIP64"]);
  if (plan.uses_tar) badges.push(["TAR"]);
  if (plan.repacked_document) badges.push(["OFFICE"]);
  if (state.format === "br" || state.format === "tar.br") badges.push(["BLOATLI"]);
  if (written) badges.push([i18n.t("done"), "success"]);
  for (const [label, kind] of badges) {
    const badge = document.createElement("span");
    badge.className = `badge${kind ? ` ${kind}` : ""}`;
    badge.textContent = label;
    dom.resultBadges.append(badge);
  }

  dom.resultNote.textContent = written ? i18n.t("done") : i18n.t("planned");
  dom.downloadBtn.hidden = !state.download;
  updateLimitInfo(plan);
}

function syncControls(): void {
  const busy = state.busy;
  const ready = state.ready;
  for (const control of [
    dom.formatSelect,
    dom.codecSelect,
    dom.mtimeSelect,
    dom.ratioInput,
    dom.sizeInput,
    dom.sizeUnit,
    dom.qualityRange,
    dom.outputName,
    dom.passwordInput,
    dom.customMtime,
  ]) {
    control.disabled = busy;
  }
  dom.encryptionSelect.disabled = busy || currentFormat().encryptions.length <= 1;
  dom.previewBtn.disabled = busy || !ready;
  dom.createBtn.disabled = busy || !ready;
  dom.addFilesBtn.disabled = busy;
  dom.addFolderBtn.disabled = busy;
  dom.removeBtn.disabled = busy || state.selected.size === 0;
  dom.clearBtn.disabled = busy || state.items.length === 0;
  dom.selectAll.disabled = busy || state.items.length === 0;
  dom.verifyBtn.disabled = busy || !ready;
  dom.decompressBtn.disabled = busy || !ready;
  dom.decodeFile.disabled = busy;
  dom.cancelBtn.hidden = !busy;
}

function setProgress(done: number, total: number): void {
  if (total > 0) {
    const percent = Math.max(0, Math.min(100, (done / total) * 100));
    dom.progressBar.classList.remove("indeterminate");
    dom.progressBar.style.width = `${percent}%`;
    dom.progressPercent.textContent = `${percent.toFixed(0)}%`;
  } else {
    dom.progressBar.classList.add("indeterminate");
    dom.progressBar.style.width = "";
    dom.progressPercent.textContent = "";
  }
}

function setBusy(busy: boolean, task: TaskKind | null = null): void {
  state.busy = busy;
  dom.progressWrap.hidden = !busy;
  if (busy) {
    dom.progressLabel.textContent = i18n.t(task === "decode" ? "bloatli_decode" : "working");
    dom.progressBar.style.width = "0";
    dom.progressPercent.textContent = "";
    dom.progressBar.classList.add("indeterminate");
  } else {
    dom.progressBar.classList.remove("indeterminate");
    dom.progressBar.style.width = "0";
  }
  syncControls();
}

function showErrorKey(key: string, vars?: Record<string, string | number>): void {
  const message = i18n.t(key, vars);
  dom.resultNote.textContent = message;
  showToast(message, "error");
}

function showResultError(error: { error: string; message?: string }): void {
  const message = i18n.has(error.error)
    ? i18n.t(error.error)
    : error.message?.trim() || i18n.t("filesystem");
  dom.resultNote.textContent = message;
  showToast(message, "error");
}

/* ------------------------------------------------------------------------- */
/* Input handling                                                            */
/* ------------------------------------------------------------------------- */

function maybeAutoFormat(): void {
  if (state.items.length !== 1 || state.format !== "zip") return;
  const item = state.items[0]!;
  if (item.kind !== "file" || item.files.length !== 1) return;
  const name = item.files[0]!.rel.split("/").pop()!.toLowerCase();
  for (const extension of ["docx", "xlsx", "pptx"]) {
    if (name.endsWith(`.${extension}`)) {
      state.format = extension;
      dom.formatSelect.value = extension;
      refreshFormatUi();
      return;
    }
  }
}

function afterAdd(): void {
  maybeAutoFormat();
  updateOutputName(false);
  invalidatePreview();
  refreshFileList();
}

function addFile(file: File): void {
  const name = uniqueRoot(sanitizeTopName(file.name), false);
  state.items.push({
    id: uid(),
    kind: "file",
    name,
    root: name,
    size: file.size,
    files: [{ file, rel: name }],
    dirs: [],
  });
}

function addFolderGroup(
  rawRoot: string,
  entries: Array<{ file: File; rel: string }>,
  relativeDirs: string[],
): void {
  const root = uniqueRoot(sanitizeTopName(rawRoot || "folder"), true);
  const dirs = new Set<string>([root]);
  const used = new Set<string>();
  const files: Array<{ file: File; rel: string }> = [];
  let size = 0;

  for (const entry of entries) {
    const inside = sanitizeRelativePath(entry.rel || entry.file.name);
    let rel = `${root}/${inside}`;
    if (used.has(rel)) {
      const parts = inside.split("/");
      const last = parts.pop() || "file";
      rel = `${root}/${[...parts, withSuffix(last, 2)].join("/")}`;
    }
    used.add(rel);
    files.push({ file: entry.file, rel });
    size += entry.file.size;
    addParentDirs(rel, dirs);
  }
  for (const directory of relativeDirs) {
    const inside = sanitizeRelativePath(directory);
    if (inside) addDirPath(`${root}/${inside}`, dirs);
  }

  state.items.push({
    id: uid(),
    kind: "folder",
    name: root,
    root,
    size,
    files,
    dirs: [...dirs],
  });
}

function addFilesFromList(list: FileList | File[]): void {
  if (state.busy) return;
  for (const file of Array.from(list)) addFile(file);
  afterAdd();
}

function addFolderFromFileList(list: FileList | File[]): void {
  if (state.busy) return;
  const groups = new Map<
    string,
    { entries: Array<{ file: File; rel: string }>; dirs: Set<string> }
  >();
  for (const file of Array.from(list)) {
    const relative = (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name;
    const parts = relative.split("/");
    const root = parts.shift() || "folder";
    const inside = parts.join("/") || file.name;
    let group = groups.get(root);
    if (!group) {
      group = { entries: [], dirs: new Set<string>() };
      groups.set(root, group);
    }
    group.entries.push({ file, rel: inside });
    addParentDirs(inside, group.dirs);
  }
  for (const [root, group] of groups) {
    addFolderGroup(root, group.entries, [...group.dirs]);
  }
  afterAdd();
}

function fileFromEntry(entry: FileSystemEntry): Promise<File> {
  return new Promise((resolve, reject) => {
    (entry as FileSystemFileEntry).file(resolve, reject);
  });
}

async function readDirectoryEntries(reader: FileSystemDirectoryReader): Promise<FileSystemEntry[]> {
  const result: FileSystemEntry[] = [];
  for (;;) {
    const batch = await new Promise<FileSystemEntry[]>((resolve, reject) => {
      reader.readEntries(resolve, reject);
    });
    if (!batch.length) break;
    result.push(...batch);
  }
  return result;
}

async function traverseEntry(
  entry: FileSystemEntry,
  prefix: string,
  files: Array<{ file: File; rel: string }>,
  dirs: Set<string>,
): Promise<void> {
  if (entry.isFile) {
    const file = await fileFromEntry(entry);
    files.push({ file, rel: prefix ? `${prefix}/${entry.name}` : entry.name });
    return;
  }
  if (entry.isDirectory) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    dirs.add(path);
    const reader = (entry as FileSystemDirectoryEntry).createReader();
    const children = await readDirectoryEntries(reader);
    for (const child of children) await traverseEntry(child, path, files, dirs);
  }
}

async function handleDrop(event: DragEvent): Promise<void> {
  event.preventDefault();
  dom.dropzone.classList.remove("dragover");
  if (state.busy) return;
  const transfer = event.dataTransfer;
  if (!transfer) return;
  const items = Array.from(transfer.items || []);
  const entries = items
    .map((item) => (item.webkitGetAsEntry ? item.webkitGetAsEntry() : null))
    .filter((entry): entry is FileSystemEntry => Boolean(entry));

  if (!entries.length) {
    if (transfer.files.length) addFilesFromList(transfer.files);
    return;
  }

  for (const entry of entries) {
    if (entry.isFile) {
      addFile(await fileFromEntry(entry));
    } else if (entry.isDirectory) {
      const files: Array<{ file: File; rel: string }> = [];
      const dirs = new Set<string>();
      await traverseEntry(entry, "", files, dirs);
      // traverseEntry records the dropped folder itself as the prefix; turn
      // everything back into paths relative to that folder before grouping.
      const prefix = `${entry.name}/`;
      const relativeFiles = files.map((file) => ({
        file: file.file,
        rel: file.rel.startsWith(prefix) ? file.rel.slice(prefix.length) : file.file.name,
      }));
      const relativeDirs = [...dirs]
        .filter((directory) => directory !== entry.name)
        .map((directory) => (directory.startsWith(prefix) ? directory.slice(prefix.length) : directory));
      addFolderGroup(entry.name, relativeFiles, relativeDirs);
    }
  }
  afterAdd();
}

function toggleSelected(id: string): void {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  const row = dom.fileList.querySelector<HTMLTableRowElement>(`tr[data-id="${id}"]`);
  row?.classList.toggle("selected", state.selected.has(id));
  const checkbox = row?.querySelector<HTMLInputElement>('input[type="checkbox"]');
  if (checkbox) checkbox.checked = state.selected.has(id);
  dom.selectAll.checked = state.selected.size === state.items.length && state.items.length > 0;
  dom.selectAll.indeterminate = state.selected.size > 0 && state.selected.size < state.items.length;
  syncControls();
}

function removeSelected(): void {
  if (state.busy || !state.selected.size) return;
  state.items = state.items.filter((item) => !state.selected.has(item.id));
  state.selected.clear();
  updateOutputName(false);
  invalidatePreview();
  refreshFileList();
}

function clearAll(): void {
  if (state.busy || !state.items.length) return;
  state.items = [];
  state.selected.clear();
  state.outputTouched = false;
  updateOutputName(true);
  invalidatePreview();
  refreshFileList();
}

function invalidatePreview(): void {
  clearResult();
}

/* ------------------------------------------------------------------------- */
/* Core operations                                                           */
/* ------------------------------------------------------------------------- */

async function withBusy(task: TaskKind, action: () => Promise<void>): Promise<void> {
  state.cancelRequested = false;
  setBusy(true, task);
  try {
    await action();
  } catch (error) {
    if (error instanceof CoreCancelled) {
      showToast(i18n.t("cancelled"));
    } else if (error instanceof CoreUnavailable) {
      showErrorKey(error.key || "worker_failed");
    } else {
      showErrorKey("filesystem");
    }
  } finally {
    state.cancelRequested = false;
    setBusy(false);
  }
}

async function doPreview(): Promise<void> {
  if (state.busy) return;
  const invalid = validationError();
  if (invalid) {
    showErrorKey(invalid.key, invalid.vars);
    return;
  }
  await withBusy("plan", async () => {
    state.limits = await computeLimits();
    paintStorage();
    const payload = buildPayload(0);
    const result = await client.plan(payload, setProgress);
    if (!result.ok) {
      showResultError(result);
      return;
    }
    state.preview = result;
    state.previewKey = stateKey();
    renderPlan(result, false);
  });
}

async function doCreate(): Promise<void> {
  if (state.busy) return;
  const invalid = validationError();
  if (invalid) {
    showErrorKey(invalid.key, invalid.vars);
    return;
  }
  await withBusy("create", async () => {
    state.limits = await computeLimits();
    paintStorage();
    const limits = state.limits;
    if (!limits) return;
    const payload = buildPayload(limits.max);

    let plan = state.preview;
    if (!plan || state.previewKey !== stateKey()) {
      const preview = await client.plan(buildPayload(0), setProgress);
      if (!preview.ok) {
        showResultError(preview);
        return;
      }
      state.preview = preview;
      state.previewKey = stateKey();
      plan = preview;
      renderPlan(preview, false);
    }

    if (plan.archive_bytes > limits.max) {
      updateLimitInfo(plan);
      showErrorKey("web_over_limit", {
        size: formatBytes(plan.archive_bytes),
        limit: formatBytes(limits.max),
      });
      return;
    }

    const outputName = dom.outputName.value;
    const created = await client.create(payload, outputName, setProgress);
    if (!created.result.ok) {
      showResultError(created.result);
      updateLimitInfo(plan);
      return;
    }
    if (!created.file) {
      showErrorKey("write");
      return;
    }
    state.preview = created.result;
    state.previewKey = stateKey();
    renderPlan(created.result, true);
    triggerDownload(created.file, created.fileName || outputName);
    showToast(i18n.t("web_download_ready"), "success");
    state.limits = await computeLimits();
    paintStorage();
  });
}

function triggerDownload(file: File, name: string): void {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.rel = "noopener";
  anchor.style.display = "none";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  state.download = { file, name };
  dom.downloadBtn.hidden = false;
}

function cancelCurrent(): void {
  if (!state.busy) return;
  state.cancelRequested = true;
  dom.progressLabel.textContent = i18n.t("cancel_pending");
  client.cancel();
}

/* ------------------------------------------------------------------------- */
/* Decode                                                                    */
/* ------------------------------------------------------------------------- */

function decodeCandidate(): { file: File; name: string } | null {
  if (state.decodeFile) return { file: state.decodeFile, name: state.decodeFile.name };
  const candidates: Array<{ file: File; name: string }> = [];
  for (const item of state.items) {
    for (const entry of item.files) {
      if (!entry.rel.toLowerCase().endsWith(".br")) continue;
      candidates.push({ file: entry.file, name: entry.rel.split("/").pop() || "stream.br" });
    }
  }
  return candidates.length === 1 ? candidates[0]! : null;
}

function decodedName(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith(".tar.br")) return name.slice(0, -7) + ".tar";
  if (lower.endsWith(".br")) return name.slice(0, -3) || "decoded";
  return `${name}.decoded`;
}

async function doDecode(verify: boolean): Promise<void> {
  if (state.busy) return;
  const candidate = decodeCandidate();
  if (!candidate) {
    dom.decodeStatus.textContent = i18n.t("web_no_file");
    dom.decodeStatus.className = "decode-status error";
    return;
  }
  await withBusy("decode", async () => {
    state.limits = await computeLimits();
    paintStorage();
    const limits = state.limits;
    const safeName = sanitizeTopName(candidate.name);
    const payload: DecodePayload = {
      files: [{ name: safeName, file: candidate.file, mtime: candidate.file.lastModified || Date.now() }],
      dirs: [],
      input: `/in/${safeName}`,
      output: verify ? "" : decodedName(safeName),
      verify,
      maxInput: 0,
      maxOutput: limits?.max ?? WEB_MAX_OUTPUT,
      language: i18n.language,
    };
    const decoded = await client.decode(payload, setProgress);
    if (!decoded.result.ok) {
      dom.decodeStatus.textContent = decoded.result.message || i18n.t(decoded.result.error);
      dom.decodeStatus.className = "decode-status error";
      showResultError(decoded.result);
      return;
    }
    if (verify) {
      dom.decodeStatus.textContent = `${i18n.t("web_verified")} · ${formatBytes(
        decoded.result.input_bytes,
      )}`;
      dom.decodeStatus.className = "decode-status success";
      showToast(i18n.t("bloatli_valid"), "success");
    } else {
      if (!decoded.file) {
        showErrorKey("write");
        return;
      }
      dom.decodeStatus.textContent = `${i18n.t("bloatli_decoded")} · ${formatBytes(
        decoded.result.output_bytes,
      )}`;
      dom.decodeStatus.className = "decode-status success";
      triggerDownload(decoded.file, decoded.fileName || payload.output);
      showToast(i18n.t("web_decode_ready"), "success");
    }
  });
}

/* ------------------------------------------------------------------------- */
/* Localization, theme and dialogs                                           */
/* ------------------------------------------------------------------------- */

function populateLanguageSelect(): void {
  dom.languageSelect.textContent = "";
  for (const language of i18n.languages) {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = `${i18n.displayName(language)} (${language})`;
    dom.languageSelect.append(option);
  }
  dom.languageSelect.value = i18n.language;
}

function applyLanguage(): void {
  document.documentElement.lang = i18n.language;
  document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  i18n.apply(document);
  rebuildCodecOptions();
  rebuildEncryptionOptions();
  refreshTargetUi();
  refreshQualityUi();
  refreshPasswordUi();
  refreshFileList();
  refreshHelp();
  if (state.preview) renderPlan(state.preview, state.preview.written);
  else updateLimitInfo(null);
  paintStorage();
  syncControls();
}

function refreshHelp(): void {
  dom.helpText.textContent = i18n.t("web_help_guide");
}

function fillAbout(info: CoreInfo): void {
  dom.aboutVersion.textContent = info.version;
  const commit = info.commit || "unknown";
  dom.aboutCommit.textContent = commit;
  dom.aboutCommit.href =
    commit === "unknown" ? WEB_REPOSITORY : `${WEB_REPOSITORY}/commit/${commit}`;
  dom.aboutArch.textContent = info.engine;
  dom.aboutCompiler.textContent = info.compiler;
  dom.aboutBuild.textContent = info.build_time || info.build_date;
  dom.aboutRepo.textContent = WEB_REPOSITORY.replace(/^https?:\/\//, "");
  dom.aboutRepo.href = WEB_REPOSITORY;
  dom.repoLink.href = WEB_REPOSITORY;
  dom.repoLink.textContent = "GitHub ↗";
}

function openDialog(dialog: HTMLDialogElement): void {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeDialog(dialog: HTMLDialogElement): void {
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

async function copyAboutInfo(): Promise<void> {
  const info = state.info;
  if (!info) return;
  const text = [
    `Evihcra ${info.version}`,
    `${i18n.t("architecture")}: ${info.engine}`,
    `${i18n.t("compiler")}: ${info.compiler}`,
    `${i18n.t("web_commit")}: ${info.commit}`,
    `${i18n.t("web_build_time")}: ${info.build_time || info.build_date}`,
    `${i18n.t("repository_label")}: ${WEB_REPOSITORY}`,
    `${i18n.t("web_license")}: ${WEB_LICENSE} (${WEB_LICENSE_URL})`,
  ].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    showToast(i18n.t("copied"), "success");
  } catch {
    showToast(i18n.t("copy_failed"), "error");
  }
}

function applyTheme(theme: string): void {
  document.documentElement.dataset.theme = theme;
  storageSet(THEME_KEY, theme);
}

function applyAccent(color: string): void {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return;
  document.documentElement.style.setProperty("--accent", color);
  const red = parseInt(color.slice(1, 3), 16);
  const green = parseInt(color.slice(3, 5), 16);
  const blue = parseInt(color.slice(5, 7), 16);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  document.documentElement.style.setProperty(
    "--accent-contrast",
    luminance > 0.58 ? "#11152e" : "#ffffff",
  );
  storageSet(ACCENT_KEY, color);
}

function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  const scriptUrl = new URL("sw.js", document.baseURI).href;
  navigator.serviceWorker
    .register(scriptUrl, { updateViaCache: "none" })
    .catch((error) => console.warn("Service worker registration failed", error));
}

/* ------------------------------------------------------------------------- */
/* Event wiring                                                              */
/* ------------------------------------------------------------------------- */

function setTargetMode(mode: TargetMode): void {
  state.targetMode = mode;
  refreshTargetUi();
  invalidatePreview();
}

function wireEvents(): void {
  dom.languageSelect.addEventListener("change", () => {
    const language = dom.languageSelect.value;
    if (!i18n.languages.includes(language)) return;
    i18n.language = language;
    storageSet(LANGUAGE_KEY, language);
    applyLanguage();
  });

  dom.themeSelect.addEventListener("change", () => applyTheme(dom.themeSelect.value));
  dom.accentPicker.addEventListener("input", () => applyAccent(dom.accentPicker.value));

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event as BeforeInstallPromptEvent;
    if (!window.matchMedia("(display-mode: standalone)").matches) {
      dom.installBtn.hidden = false;
    }
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    dom.installBtn.hidden = true;
  });
  dom.installBtn.addEventListener("click", async () => {
    const prompt = deferredInstallPrompt;
    if (!prompt) return;
    deferredInstallPrompt = null;
    dom.installBtn.hidden = true;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      // The browser may reject a prompt that is no longer valid.
    }
  });

  dom.helpBtn.addEventListener("click", () => openDialog(dom.helpDialog));
  dom.aboutBtn.addEventListener("click", () => openDialog(dom.aboutDialog));
  for (const dialog of [dom.helpDialog, dom.aboutDialog]) {
    for (const close of dialog.querySelectorAll<HTMLElement>("[data-close]")) {
      close.addEventListener("click", () => closeDialog(dialog));
    }
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      if (dom.toast.parentElement === dialog) {
        document.body.append(dom.toast);
        dom.toast.classList.remove("in-dialog");
      }
    });
  }
  dom.copyInfoBtn.addEventListener("click", () => void copyAboutInfo());

  dom.addFilesBtn.addEventListener("click", () => dom.filePicker.click());
  dom.addFolderBtn.addEventListener("click", () => dom.folderPicker.click());
  dom.dropzone.addEventListener("click", () => dom.filePicker.click());
  dom.dropzone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      dom.filePicker.click();
    }
  });

  dom.filePicker.addEventListener("change", () => {
    if (dom.filePicker.files) addFilesFromList(dom.filePicker.files);
    dom.filePicker.value = "";
  });
  dom.folderPicker.addEventListener("change", () => {
    if (dom.folderPicker.files) addFolderFromFileList(dom.folderPicker.files);
    dom.folderPicker.value = "";
  });

  dom.fileList.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement) return;
    const row = target instanceof Element ? target.closest<HTMLTableRowElement>("tr[data-id]") : null;
    if (row?.dataset.id) toggleSelected(row.dataset.id);
  });
  dom.fileList.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") return;
    const row = target.closest<HTMLTableRowElement>("tr[data-id]");
    if (row?.dataset.id) toggleSelected(row.dataset.id);
  });
  dom.selectAll.addEventListener("change", () => {
    if (dom.selectAll.checked) {
      state.selected = new Set(state.items.map((item) => item.id));
    } else {
      state.selected.clear();
    }
    refreshFileList();
  });
  dom.removeBtn.addEventListener("click", removeSelected);
  dom.clearBtn.addEventListener("click", clearAll);

  dom.formatSelect.addEventListener("change", () => {
    state.format = dom.formatSelect.value;
    refreshFormatUi();
    updateOutputName(false);
    invalidatePreview();
  });
  dom.codecSelect.addEventListener("change", () => {
    state.codec = dom.codecSelect.value;
    invalidatePreview();
  });
  dom.encryptionSelect.addEventListener("change", () => {
    state.encryption = dom.encryptionSelect.value;
    refreshPasswordUi();
    invalidatePreview();
  });
  dom.passwordInput.addEventListener("input", () => {
    refreshPasswordUi();
    invalidatePreview();
  });
  dom.passwordToggle.addEventListener("click", () => {
    state.passwordVisible = !state.passwordVisible;
    refreshPasswordUi();
  });
  dom.mtimeSelect.addEventListener("change", () => {
    dom.customMtimeField.hidden = dom.mtimeSelect.value !== "custom";
    invalidatePreview();
  });
  dom.customMtime.addEventListener("input", invalidatePreview);
  dom.ratioInput.addEventListener("input", invalidatePreview);
  dom.sizeInput.addEventListener("input", invalidatePreview);
  dom.sizeUnit.addEventListener("change", invalidatePreview);
  dom.qualityRange.addEventListener("input", () => {
    dom.qualityValue.textContent = dom.qualityRange.value;
    invalidatePreview();
  });
  for (const radio of document.querySelectorAll<HTMLInputElement>('input[name="targetMode"]')) {
    radio.addEventListener("change", () => {
      if (radio.checked) setTargetMode(toTargetMode(radio.value));
    });
  }
  dom.outputName.addEventListener("input", () => {
    state.outputTouched = true;
    dom.outputName.value = dom.outputName.value.replace(/[\\/]/g, "_");
  });
  dom.outputName.addEventListener("blur", () => {
    normalizeOutputName();
  });

  dom.previewBtn.addEventListener("click", () => void doPreview());
  dom.createBtn.addEventListener("click", () => void doCreate());
  dom.cancelBtn.addEventListener("click", cancelCurrent);
  dom.downloadBtn.addEventListener("click", () => {
    if (state.download) triggerDownload(state.download.file, state.download.name);
  });

  dom.decodeFile.addEventListener("change", () => {
    state.decodeFile = dom.decodeFile.files?.[0] ?? null;
    dom.decodeStatus.textContent = state.decodeFile ? state.decodeFile.name : "";
    dom.decodeStatus.className = "decode-status";
  });
  dom.verifyBtn.addEventListener("click", () => void doDecode(true));
  dom.decompressBtn.addEventListener("click", () => void doDecode(false));

  // The application logo is decorative; never let it become a drag source that
  // could be dropped onto the file picker or the drop zone.
  document.addEventListener("dragstart", (event) => {
    if (event.target instanceof Element && event.target.closest(".brand, .about-mark")) {
      event.preventDefault();
    }
  });

  const prevent = (event: DragEvent): void => {
    event.preventDefault();
  };
  window.addEventListener("dragover", prevent);
  window.addEventListener("dragenter", (event) => {
    event.preventDefault();
    dom.dropzone.classList.add("dragover");
  });
  window.addEventListener("dragleave", (event) => {
    if (event.relatedTarget === null) dom.dropzone.classList.remove("dragover");
  });
  window.addEventListener("drop", (event) => {
    if (event.target instanceof Element && event.target.closest("dialog")) return;
    void handleDrop(event);
  });

  window.addEventListener("keydown", (event) => {
    const target = event.target;
    const editing =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement ||
      (target instanceof HTMLElement && target.isContentEditable);

    if (event.key === "Escape") {
      if (dom.helpDialog.open) {
        closeDialog(dom.helpDialog);
        return;
      }
      if (dom.aboutDialog.open) {
        closeDialog(dom.aboutDialog);
        return;
      }
      if (state.busy) {
        event.preventDefault();
        cancelCurrent();
      }
      return;
    }

    if (editing || state.busy) return;

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a") {
      if (!state.items.length) return;
      event.preventDefault();
      state.selected = new Set(state.items.map((item) => item.id));
      refreshFileList();
      return;
    }

    if ((event.key === "Delete" || event.key === "Backspace") && state.selected.size) {
      event.preventDefault();
      removeSelected();
    }
  });
}

/* ------------------------------------------------------------------------- */
/* Boot                                                                      */
/* ------------------------------------------------------------------------- */

async function init(): Promise<void> {
  const storedTheme = storageGet(THEME_KEY);
  const theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : "system";
  dom.themeSelect.value = theme;
  applyTheme(theme);

  const storedAccent = storageGet(ACCENT_KEY) || "#6d5dfc";
  dom.accentPicker.value = /^#[0-9a-f]{6}$/i.test(storedAccent) ? storedAccent : "#6d5dfc";
  applyAccent(dom.accentPicker.value);

  i18n.setLanguages([...i18n.languages], FALLBACK_NAMES);
  const storedLanguage = storageGet(LANGUAGE_KEY);
  i18n.language = storedLanguage && FALLBACK_NAMES[storedLanguage] ? storedLanguage : "en";
  populateLanguageSelect();
  applyLanguage();
  updateOutputName(true);
  dom.customMtime.value = new Date(Date.now() - new Date().getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 19);
  wireEvents();
  registerServiceWorker();
  if (window.matchMedia("(display-mode: standalone)").matches) {
    dom.installBtn.hidden = true;
  }
  state.limits = await computeLimits();
  paintStorage();

  try {
    const ready = await client.waitReady();
    i18n.setLanguages(ready.languages, ready.languageNames);
    state.info = ready.info;
    const preferred =
      storedLanguage && ready.languages.includes(storedLanguage)
        ? storedLanguage
        : ready.suggestedLanguage || "en";
    i18n.language = ready.languages.includes(preferred) ? preferred : "en";
    state.ready = true;
    populateLanguageSelect();
    fillAbout(ready.info);
    applyLanguage();
    dom.decodeStatus.textContent = "";
  } catch (error) {
    state.ready = false;
    syncControls();
    const key = error instanceof CoreUnavailable ? error.key : "web_core_missing";
    const message = i18n.t(key);
    dom.resultNote.textContent = message;
    dom.limitInfo.textContent = message;
    dom.decodeStatus.textContent = message;
    dom.decodeStatus.className = "decode-status error";
    showToast(message, "error");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => void init(), { once: true });
} else {
  void init();
}
