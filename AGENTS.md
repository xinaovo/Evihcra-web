# Evihcra-web Coding Agent Brief

This document summarizes the architectural decisions, constraints, and implementation requirements for building **Evihcra-web**, a browser-based version of `Henglie/Evihcra`.

---

## 1. Repository & Submodule Setup

- **Upstream Core:** Add `git@github.com:Henglie/Evihcra.git` as a **git submodule** (see `EVIHCRA_CODEBASE.md` for full core details).
  - *CI Tip:* For public GitHub Actions runners without SSH deploy keys, either use the HTTPS URL (`https://github.com/Henglie/Evihcra.git`) in `.gitmodules` or configure Git URL rewriting (`git config --global url."https://github.com/".insteadOf "git@github.com:"`) in the workflow before submodule checkout.
- **Keep Submodule Clean:** Avoid modifying files inside the `Evihcra` submodule if possible; handle WASM glue, Embind/C-ABI exports, and any `link()` shim (`-Wl,--wrap=link` → non-overwriting `rename()`) in the `Evihcra-web` wrapper layer.

---

## 2. Architecture & Tech Stack Decisions

### Frontend
- **Build Tool / Framework:** **Vite** with **Vanilla TypeScript** (lightest possible frontend; zero UI framework runtime overhead).
- **Styling Constraint:** **NO Tailwind CSS** (do not install Tailwind CSS, `@tailwindcss/*`, or Tailwind-style utility-class frameworks). Use clean, handwritten CSS with CSS custom properties (`:root`) for light/dark/system themes, accent color, and RTL layout (`[dir="rtl"]` for Arabic).
- **Localization:** Reuse Evihcra’s built-in 8-language strings (`evihcra::text(key, lang)` for `zh`, `en`, `ja`, `ko`, `fr`, `ru`, `ar`, `tr`) exposed from WASM rather than duplicating a separate JS i18n library.

### WASM Core & Threading
- **Build Configuration:** Compile `evihcra_core` via `emcmake cmake` with `-DEVIHCRA_GUI=OFF -DEVIHCRA_CLI=OFF -DBUILD_TESTING=OFF` and C++ exceptions enabled (`-fexceptions` or `-fwasm-exceptions`).
- **Execution Context:** Run the WASM module inside a **dedicated Web Worker** (single-threaded WASM—no `-pthread` and no `COOP`/`COEP` server headers required).
- **Cancellation:** Since synchronous C++ execution blocks the Worker's message loop in a non-pthread build, support cancellation by terminating and respawning the Worker (`worker.terminate()`), while cleanly deleting any partial OPFS temp files on Worker startup.

---

## 3. WASM I/O Architecture (`WORKERFS` + Custom Sync OPFS)

### Input: `WORKERFS` (Read-Only, Zero-Copy)
- Mount user-selected or dropped `File`/`Blob` objects into `/in` inside the Web Worker using Emscripten’s `WORKERFS` (`FileReaderSync`-backed, zero copy into WASM linear memory, supports random-access `seekg` needed by `.docx`/`.xlsx`/`.pptx` repacking).
- Reconstruct nested directory paths via `webkitRelativePath` (from folder picker) or recursive `webkitGetAsEntry()` / File System Access traversal.
- If empty directories are dropped/picked (which have no `File` object), stage directory skeletons or handle cleanly so Evihcra’s folder preservation works when possible.

### Output: Custom Sync OPFS Backend (`FileSystemSyncAccessHandle`)
- Implement a custom Emscripten JS `FS` backend mounted at `/out` inside the same Web Worker, backed by **OPFS `FileSystemSyncAccessHandle`** (`root.getFileHandle(..., { create: true })` → `await handle.createSyncAccessHandle()`).
- Must synchronously implement the POSIX operations required by `AtomicOutput` and `decode_bloatli`:
  - `open` (including `O_CREAT | O_EXCL`), `close`
  - `read`, `write`
  - `llseek` (required by `AtomicOutput::patch()` for ZIP CRC-32 backfilling and 7z 32-byte header backfilling)
  - `stat` / `lstat` (for `validate()` checking `output_exists` and `output_parent`)
  - `unlink` (cleanup of `.evihcra-*.tmp`)
  - `rename` / `link` (handle `AtomicOutput::commit()` cleanly without overwriting an existing destination)
- Remember to keep Emscripten’s `FS` / OPFS handle management disciplined: close `SyncAccessHandle`s on `close()`, and sweep leftover `.tmp` / old `/out` files on Worker initialization or before starting a new run (after any prior download is no longer needed).

### Download Delivery (Blob API)
- Once `create_archive()` (or `decode_bloatli()`) commits the file in OPFS and closes its `SyncAccessHandle`:
  1. Call `const file = await fileHandle.getFile()` in the Worker (returns a disk-backed `File`/`Blob` with zero RAM copy).
  2. Transfer/post `file` to the main thread (`postMessage(file)`).
  3. Trigger download via `URL.createObjectURL(file)` + `<a download="...">` (plus keep a visible Download button as a fallback if an async browser blocks auto-click, and delay `URL.revokeObjectURL(url)` e.g. 60s so large downloads don't abort prematurely).
  4. Do **not** delete the OPFS output file immediately after clicking `<a download>`, as the browser streams from that disk-backed `File`. Clean up old OPFS outputs on the next run / startup / explicit clear action.

---

## 4. Required Output Size & Maximum Limit Checks

The website **must check whether the output size exceeds the maximum allowed size** before running archive creation (and handle core budget errors cleanly):

1. **Plan Before Create:** Always run `plan_archive()` (fast metadata/math pass) before `create_archive()`, or read `archive_bytes` from the preview plan.
2. **Enforce Browser / Storage & Format Ceilings:**
   - Query `await navigator.storage.estimate()` to determine available OPFS quota (`quota - usage`, leaving a reasonable safety headroom).
   - Define and enforce a clear maximum output size limit (`maxAllowedBytes = min(availableOpfsQuotaWithHeadroom, configuredWebMaxOutput)`), and pass `Options::max_output` into `evihcra_core` so `plan_archive()` and `AtomicOutput::write()` enforce `output_budget` in C++ as well.
   - Respect `MaxArchiveSize` (`INT64_MAX`) and handle `size_overflow` / `output_budget` errors gracefully.
3. **UI Feedback:**
   - In both **Preview** and **Create**, check whether planned `archive_bytes` exceeds the maximum size / available OPFS storage.
   - If exceeded, block creation (or warn clearly before writing) with an informative, localized error message showing planned size vs. maximum/available limit—preventing mid-write OPFS quota exhaustion.

---

## 5. Supported Features in the Web UI

Mirror Evihcra’s capabilities cleanly in a lightweight single-page layout:
- **Inputs:** Add files, add folder, drag-and-drop, remove selected (`Delete`), select all (`Ctrl+A`), clear.
- **Format & Options:**
  - Formats: `zip`, `7z`, `gzip`, `zlib`, `xz`, `bz2`, `tar.gz`, `tar.xz`, `tar.zlib`, `tar.bz2`, `br`, `tar.br`, `docx`, `xlsx`, `pptx`
  - Conditional `codec` (`deflate`, `lzma2`, `bzip2`) and `bloatli_quality` (`0..11`)
  - Target mode: Percentage ratio (`%`, default `300`) OR Target byte size (`B`, `KiB`, `MiB`, `GiB`, `KB`, `MB`, `GB`), plus `Maximize` / `Pure`
  - Conditional `encryption` (`none`, `aes256`, `zipcrypto`) + password field (with ASCII warning/validation for ZIP)
  - `mtime_mode` (`source`, `now`, `fixed`, `custom`)
- **Bloatli Decode / Verify:** Support `decode_bloatli()` for `.br` / `.tar.br` files (verify stream or decompress & download).
- **Actions & Status:** Preview size (original bytes, archive bytes, actual ratio %, difference, ZIP64/TAR badges), Create archive (progress bar + Cancel), Language selector (8 languages + Arabic RTL, fallback to English), Theme (`system` / `light` / `dark`), Help & About modal, Bottom text for indicating all files are processed locally.

---

## 6. CI/CD & Deployment (GitHub Actions → Cloudflare Workers + Netlify)

- **GitHub Actions Workflow:**
  1. Checkout repository with submodule (`submodules: recursive`).
  2. Setup Emscripten SDK (`emsdk`) + CMake/Ninja + Node.js.
  3. Build Evihcra WASM artifact (`emcmake cmake` + `cmake --build`).
  4. Place/bundle the generated `.js` + `.wasm` assets where Vite serves/bundles them cleanly (e.g., Worker-compatible asset import).
  5. Run `npm ci` and `npm run build` (Vite production build into `dist/`).
  6. Deploy `dist/` to **Cloudflare Workers** as a static-assets Worker (e.g., `cloudflare/wrangler-action` with `deploy`, using repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; configure assets in `wrangler.jsonc`).
  7. Deploy the same `dist/` artifact to **Netlify** (e.g., Netlify CLI `deploy --prod --no-build --dir=dist`, using repository secrets `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID`; configure `netlify.toml`).
- **No Special Isolation Headers Needed:** Because the Worker uses single-threaded WASM + `WORKERFS` + Custom Sync OPFS (no `SharedArrayBuffer`), neither Cloudflare Workers nor Netlify needs custom `COOP`/`COEP` headers to run.
