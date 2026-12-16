# Evihcra-web

A browser build of [Henglie/Evihcra](https://github.com/Henglie/Evihcra): create **valid, standard-extractable archives that are intentionally larger than the input**, without appending junk bytes.

Everything runs locally: input files are mounted read-only in a Web Worker, the archive is written straight to OPFS, and the resulting file is handed to the browser for download. No file is uploaded anywhere.

![formats](https://img.shields.io/badge/formats-zip%20%7C%207z%20%7C%20tar.*%20%7C%20gzip%20%7C%20xz%20%7C%20bz2%20%7C%20br-6d5dfc)

## Features

- All Evihcra formats: `zip`, `7z`, `gzip`, `zlib`, `xz`, `bz2`, `tar.gz`, `tar.xz`, `tar.zlib`, `tar.bz2`, `br`, `tar.br`, plus Office repacking (`docx`, `xlsx`, `pptx`).
- Ratio target (default 300%), exact byte target, `maximize`, and `pure` modes.
- Conditional codecs (`deflate`, `lzma2`, `bzip2`, Bloatli quality `0..11`).
- ZIP AES-256 / ZipCrypto and 7z AES-256 encryption with a password warning for ZIP ASCII limits.
- Source / now / fixed / custom archive timestamps.
- Preview size with original bytes, archive bytes, actual ratio, target difference, and ZIP64/TAR/Office badges.
- Bloatli verify and decompress/download for `.br` / `.tar.br`.
- Eight languages (all UI strings live in `src/i18n.ts`), with RTL layout for Arabic, plus light/dark/system themes and a custom accent color.
- Installable PWA with **full offline support**: after the first production load/install, the app shell, worker, WASM core and icons are precached, so archive creation and Bloatli decoding work with no network at all.
- About dialog includes an independence/non-affiliation disclaimer and a link to a dedicated **Upstream NOTICE** page reproducing `Evihcra/NOTICE`.
- Cancel by terminating the worker; the next worker start sweeps partial OPFS outputs.

## Architecture

```
main thread (Vite + vanilla TypeScript)
  └── Web Worker (single-threaded WASM, no SharedArrayBuffer)
        ├── /in  read-only Blob/File tree (FileReaderSync, zero-copy)
        ├── /out custom Emscripten FS on OPFS FileSystemSyncAccessHandle
        └── evihcra_core (Emscripten + Embind bridge)
```

- **No COOP/COEP headers are required.** The core is single-threaded and uses no `-pthread`.
- **Input** is mounted by a small `--js-library` backend (`wasm/src/evihcra_fs.js`) that mirrors WORKERFS: it reads Blob slices with `FileReaderSync` and supports random access. Defining it in the wrapper (rather than modifying the submodule) also lets the UI preserve empty directories on drag-and-drop.
- **Output** is backed by a pre-created `FileSystemSyncAccessHandle`. The worker opens the OPFS handle asynchronously before the synchronous WASM call; the custom FS then implements `open`/`create`/`write`/`read`/`llseek`/`stat`/`unlink`/`rename` synchronously, including random-access CRC/header patching.
- **Commit compatibility:** Emscripten 3.1.x lacks a `linkat` syscall, so `wasm/src/link_shim.cpp` wraps `link()` with a check-then-`rename()` implementation that preserves the core's "never overwrite an existing destination" contract.
- **Randomness:** Emscripten 3.1.x does not export `getrandom()`; `wasm/src/getrandom.cpp` routes it to the Web Crypto CSPRNG (`crypto.getRandomValues`).
- **Size checks:** before creation the UI reads `navigator.storage.estimate()`, caps output at `min(available quota - headroom, 4 GiB)`, blocks an oversized plan in the UI, and passes `Options::max_output` into the core so planning and `AtomicOutput` enforce the same budget.
- **Download:** after the core commits, the worker calls `getFile()` on the OPFS file handle and posts the disk-backed `File` to the main thread. Object URLs are revoked after 60 seconds, and the OPFS file is kept until the next run/startup.

## Local development

Prerequisites: Node.js 20+, CMake 3.20+, Ninja, and Emscripten 3.1.74+ (`emcmake` on `PATH`).

```bash
git submodule update --init --recursive
npm ci
source /path/to/emsdk/emsdk_env.sh
npm run build:wasm     # writes public/wasm/evihcra_web.{js,wasm}
npm run dev
```

Then open the printed Vite URL. `npm run dev` does not build the WASM core automatically, so re-run `npm run build:wasm` after changing `wasm/` or the Evihcra submodule.

Production:

```bash
npm run build          # type-check + Vite build + generate dist/sw.js
npm run preview
```

## PWA / offline

- `public/manifest.webmanifest` plus generated 192/512/maskable icons make the site installable.
- `scripts/generate-sw.mjs` runs after every production build, fingerprints `dist/`, and writes a `dist/sw.js` whose precache list includes the app shell, the Upstream NOTICE page, CSS/JS, worker chunk, Emscripten glue, `.wasm` core, manifest and icons.
- The service worker reconstructs clean precache responses so hosts that redirect `*.html` do not break offline navigation, uses cache-first navigation/assets, `skipWaiting()` + `clients.claim()`, and deletes older `evihcra-web-*` caches on activation.
- Registration only happens in production builds (`npm run preview` or deployed site). The **Install app** button appears when the browser fires `beforeinstallprompt`.
- After installation, all processing remains local: OPFS handles archive output, WASM does the encoding, and the service worker supplies the app itself. No network request is needed.

To verify offline support locally:

```bash
npm run build
npm run preview
# open the site once, then enable "Offline" in DevTools → Network and reload
```

If an older service-worker build is stuck on an origin, unregister it once in **DevTools → Application → Service Workers → Unregister** (or clear site data), then reload. New deployments otherwise update through the normal service-worker install/activate cycle.

## Deployment

`.github/workflows/deploy.yml` builds the WASM core and site on every push/PR. On `main` pushes and manual dispatches it deploys the same `dist/` artifact to both **Cloudflare Workers** and **Netlify** in parallel jobs.

### Cloudflare Workers

The Cloudflare job deploys `dist/` to a Cloudflare Workers static-assets Worker.

`wrangler.jsonc` describes the Worker (`evihcra-web`) and points its static assets at `./dist`. There is no Worker script to maintain: Wrangler publishes an assets-only Worker.

Repository secrets:

- `CLOUDFLARE_API_TOKEN` — needs **Workers Scripts: Edit** access
- `CLOUDFLARE_ACCOUNT_ID`

Optional repository variable:

- `CLOUDFLARE_WORKER_NAME` (defaults to `evihcra-web`)

To deploy manually:

```bash
npm run build
npx wrangler deploy
```

Wrangler prints the `*.workers.dev` URL after deployment. Add a custom domain or route in the Cloudflare dashboard if needed. No custom response headers are required: Workers serves the site over HTTPS, and OPFS only needs a secure context (`localhost` also works locally).

### Netlify

`netlify.toml` publishes `dist/` and sets `sw.js` to revalidate so PWA updates are picked up. The Netlify job downloads the CI build artifact and runs the Netlify CLI with `--prod --no-build` (no build is repeated on Netlify).

Required repository secrets for Netlify:

- `NETLIFY_AUTH_TOKEN` — a Netlify personal access token
- `NETLIFY_SITE_ID` — the target Netlify site ID

To deploy manually from a machine with Netlify credentials:

```bash
npm run build
npx netlify-cli@27.28.0 deploy --prod --no-build --dir=dist
```

## Browser notes

- A recent Chromium, Firefox, or Safari is required. The worker needs OPFS `FileSystemSyncAccessHandle` support (workers only) and WebAssembly.
- Very large outputs are bounded by the browser's storage quota; the UI shows the effective limit and blocks plans that exceed it.
- Empty directories are preserved for drag-and-drop. The `webkitdirectory` folder picker exposes files only, so empty directories cannot be inferred from it.

## Project layout

```
Evihcra/                upstream git submodule (kept unmodified)
wasm/
  CMakeLists.txt        Emscripten wrapper target
  src/bridge.cpp        Embind bridge (plan/create/decode/i18n/info)
  src/evihcra_fs.js     WORKERFS-compatible input + sync OPFS output FS
  src/getrandom.cpp     Web Crypto getrandom shim
  src/link_shim.cpp     non-overwriting link() -> rename() shim
notice.html             Upstream NOTICE subpage
src/
  main.ts               UI, options, preview/create/cancel, decode, i18n wiring
  notice.ts             renders the upstream NOTICE on the subpage
  core/worker.ts        module worker: OPFS lifecycle + WASM calls
  core/client.ts        typed worker RPC client
  i18n.ts               all UI translations (core + web-specific labels)
  styles.css            handwritten CSS, themes, RTL, responsive layout
scripts/build-wasm.sh   emcmake/cmake build + copy to public/wasm
scripts/generate-sw.mjs generates the precache service worker after Vite build
scripts/sw-template.js  service worker template used by generate-sw.mjs
public/icon.png         Evihcra application icon
public/icons/           PWA / Apple touch icons
public/manifest.webmanifest
public/wasm/            generated Emscripten assets (gitignored)
wrangler.jsonc          Cloudflare Workers static-assets configuration
netlify.toml            Netlify publish directory and headers
```

## License

Evihcra-web wrapper code is released under the [WTFPL](https://spdx.org/licenses/WTFPL.html). Upstream Evihcra remains Apache-2.0; mbedTLS and Google Brotli keep their own licenses and notices in the submodule.
