export interface CoreInfo {
  version: string;
  repository: string;
  build_date: string;
  build_time: string;
  commit: string;
  compiler: string;
  engine: string;
}

export interface ReadyMessage {
  type: "ready";
  info: CoreInfo;
  languages: string[];
  languageNames: Record<string, string>;
  suggestedLanguage: string;
}

export interface InputFilePayload {
  /** POSIX-style path relative to /in, including the top-level folder name. */
  name: string;
  file: File;
  mtime: number;
}

export interface RunOptions {
  output: string;
  format: string;
  codec: string;
  encryption: string;
  password: string;
  mtime_mode: string;
  custom_mtime: string;
  language: string;
  target: number;
  tolerance: number;
  maximize: boolean;
  pure: boolean;
  target_size: number;
  max_output: number;
  max_input: number;
  max_blocks: number;
  bloatli_quality: number;
}

export interface RunPayload {
  files: InputFilePayload[];
  dirs: string[];
  inputs: string[];
  options: RunOptions;
}

export interface DecodePayload {
  files: InputFilePayload[];
  dirs: string[];
  input: string;
  output: string;
  verify: boolean;
  maxInput: number;
  maxOutput: number;
  language: string;
}

export interface PlanSuccess {
  ok: true;
  written: boolean;
  format: string;
  source_bytes: number;
  stream_bytes: number;
  archive_bytes: number;
  target_percent: number | null;
  target_bytes: number | null;
  ratio_percent: number | null;
  error_percentage_points: number | null;
  error_bytes: number | null;
  uses_tar: boolean;
  repacked_document: boolean;
  uses_zip64: boolean;
  mtime_mode: string;
  custom_mtime?: string;
  output: string;
  members: Array<{ name: string; bytes: number }>;
  streams: Array<Record<string, number | boolean>>;
}

export interface DecodeSuccess {
  ok: true;
  verified: boolean;
  written: boolean;
  input_bytes: number;
  output_bytes: number;
}

export interface ResultError {
  ok: false;
  error: string;
  message: string;
}

export type PlanResult = PlanSuccess | ResultError;
export type DecodeResult = DecodeSuccess | ResultError;

export interface WorkerResultMessage {
  type: "result";
  id: number;
  json: string;
  file?: File;
  fileName?: string;
}

export interface WorkerProgressMessage {
  type: "progress";
  id: number;
  done: number;
  total: number;
}

export interface WorkerFatalMessage {
  type: "fatal";
  id?: number;
  error: string;
  message: string;
}

export interface WorkerLogMessage {
  type: "log";
  message: string;
}
