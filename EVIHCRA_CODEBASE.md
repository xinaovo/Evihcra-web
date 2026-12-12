# Evihcra Codebase Summary (for Coding Agent)

- **Upstream Repository:** `Henglie/Evihcra` (`git@github.com:Henglie/Evihcra.git`)
- **Version:** `0.1.4` (from `VERSION`)
- **License:** Apache-2.0 (`LICENSE`; third-party embedded licenses in `NOTICE`, `third_party/mbedtls/LICENSE`, `third_party/brotli/LICENSE`)
- **Language Standard:** C++17 (`CMAKE_CXX_STANDARD 17`, `CMAKE_CXX_EXTENSIONS OFF`) + C libraries in `third_party/`

---

## 1. Purpose & Core Behavior

Evihcra creates **valid, standard-extractable archives that are intentionally larger than the original inputs** without appending junk or padding bytes. Instead, it expands streams using valid encoder constructs (e.g., wide DEFLATE dynamic Huffman headers, including mixed 9–14-bit base widths with 15-bit fat blocks, 1-byte LZMA2 chunks, multi-stream 4-filter XZ, BZip2 domino-chain tables, and Bloatli RFC 7932 Brotli meta-blocks). It also validates and decodes `.br` and `.tar.br` files via Google's Brotli decoder.

---

## 2. Repository Layout & CMake Targets

Defined in `CMakeLists.txt`:

- **`evihcra_crypto`** (`STATIC`):
  - Compiles 7 mbedTLS C files from `third_party/mbedtls/library/`: `aes.c`, `sha1.c`, `sha256.c`, `md.c`, `pkcs5.c`, `platform_util.c`, `constant_time.c`.
  - Configured via `MBEDTLS_CONFIG_FILE="crypto_config.h"` (`src/core/crypto_config.h`: enables `MBEDTLS_AES_C`, `MBEDTLS_AES_ROM_TABLES`, `MBEDTLS_CIPHER_MODE_CBC`, `MBEDTLS_SHA1_C`, `MBEDTLS_SHA256_C`, `MBEDTLS_MD_C`, `MBEDTLS_PKCS5_C`).
- **`evihcra_brotli_decoder`** (`STATIC`):
  - Compiles 12 Google Brotli C files (`third_party/brotli/c/common/{constants,context,dictionary,platform,shared_dictionary,transform}.c` and `c/dec/{bit_reader,decode,huffman,prefix,state,static_init}.c`).
  - *Note:* Only the decoder is from Google Brotli; the Bloatli expansion encoder is implemented in C++ (`src/core/bloatli.cpp`) using `common/dictionary.h` and `common/transform.h`.
- **`evihcra_core`** (`STATIC`):
  - Sources: `src/core/codec.cpp`, `src/core/bloatli.cpp`, `src/core/bloatli_decode.cpp`, `src/core/archive.cpp`, `src/core/crypto.cpp`, `src/core/stream.cpp`, `src/core/zip_input.cpp`, `src/core/i18n.cpp`.
  - Links `evihcra_crypto` and `evihcra_brotli_decoder`.
  - Public includes: `include/` and `${CMAKE_CURRENT_BINARY_DIR}/generated` (where CMake configures `evihcra/version.hpp` from `cmake/version.hpp.in` and `evihcra/build_info.hpp` from `cmake/build_info.hpp.in`).
  - Defines `_FILE_OFFSET_BITS=64` when `NOT WIN32`.
- **`evihcra_cli` / `evihcra`** (`src/cli/main.cpp`, `src/cli/entry.cpp`): CLI frontend (disable for WASM with `-DEVIHCRA_CLI=OFF`).
- **Native UIs** (`src/windows/`, `src/macos/`, `src/linux/`, `platforms/android/`): Disable for WASM with `-DEVIHCRA_GUI=OFF`.
- **Tests** (`tests/`): `core_tests.cpp` + Python suites (disable for cross-compiling WASM with `-DBUILD_TESTING=OFF`).
- **Reference FFI Adapter (`src/android/jni.cpp`)**: Thin JNI wrapper around `evihcra_core` exposing `text`, `currentLocalTime`, `cancel`, `parseByteSize`, and `execute` returning JSON (`plan_json` or error JSON). This is the closest existing pattern for a WASM/Embind or C-ABI bridge.

---

## 3. Core Module Inventory (`src/core/` & `include/evihcra/`)

| File | Responsibility |
|---|---|
| `include/evihcra/core.hpp` | Public API: `Options`, `Member`, `EncodingPlan`, `Plan`, `Control`, `DecodeResult`, `Error`, `plan_archive()`, `create_archive()`, `decode_bloatli()`, `parse_byte_size()`, `plan_json()`, `text()`, `languages()`, `supported_language()`, `language_from_locale()`, `language_name()`, `current_local_time_string()`, `utf8()` |
| `src/core/internal.hpp` | Byte helpers (`append`, `le`, `be32`, `add64`, `mul64`, `align64`), `random_bytes()`, `utf16le()` |
| `src/core/stream.hpp`, `stream.cpp` | `StreamBufferSize` (64 KiB), `Source`, `Sink`, `Checksums` (CRC-32 + Adler-32), `FileSource`, `AtomicOutput`, `BufferedSink`, `stream_copy()`, `linklike()`, `file_mtime_unix()` |
| `src/core/codec_io.hpp` | `BitWriter`, `Reader`, `VectorSink`, canonical Huffman `codes()` |
| `src/core/codec.cpp` | Planners & streaming encoders for `deflate` (including mixed-width/fat-block DEFLATE planning), `lzma2`, `xz`, `bzip2`, `gzip`; `Control::check()`; `utf8()`, `crc32()`, `adler32()` |
| `src/core/bloatli.cpp` | RFC 7932 Brotli expansion planner/encoder (`plan_bloatli`, `plan_bloatli_dictionary`, `stream_bloatli`) for levels `0..11` |
| `src/core/bloatli_decode.cpp` | `decode_bloatli()` using `BrotliDecoderDecompressStream` |
| `src/core/archive.cpp` | `validate()`, `collect()`, `resolve_timestamps()`, `TarSource`, `make_zip()` (auto ZIP64), `make_seven()`, `make_wrapper()`, `plan_archive()`, `create_archive()`, `parse_byte_size()`, `plan_json()` |
| `src/core/crypto.cpp` | `utf16le()`, `random_bytes()`, `ZipCryptoSink`, `ZipAesSink` (AES-256 AE-2, PBKDF2-HMAC-SHA1 1000 rounds), `SevenAesSink` (7z AES-256-CBC, SHA-256 `1u << 19` rounds) |
| `src/core/zip_input.cpp` | Streaming ZIP/DEFLATE reader (`read_document()`, `member_source()`) using a 32 KiB window for `.docx` / `.xlsx` / `.pptx` repacking without disk extraction |
| `src/core/i18n.cpp`, `translations.inc` | Built-in localization for 8 languages (`zh`, `en`, `ja`, `ko`, `fr`, `ru`, `ar`, `tr`) |

---

## 4. Public Data Model & Supported Capabilities

### `evihcra::Options`
- `inputs` (`std::vector<fs::path>`): File/directory paths (or 1 file for single-file formats / Office repacking).
- `output` (`fs::path`): Destination path; **must not already exist** (`validate()` throws `Error("output_exists")` if it exists or is a symlink, and `Error("output_parent")` if parent directory does not exist).
- `format`:
  - Multi-file / folder containers: `"zip"`, `"7z"`, `"tar.gz"`, `"tar.xz"`, `"tar.zlib"`, `"tar.bz2"`, `"tar.br"`
  - Single-file formats: `"gzip"`, `"zlib"`, `"xz"`, `"bz2"`, `"br"`
  - Office ZIP repacking (1 existing file): `"docx"`, `"xlsx"`, `"pptx"`
- `codec`:
  - `"deflate"`: `zip`, `7z`, `gzip`, `zlib`, `tar.gz`, `tar.zlib`, `docx`, `xlsx`, `pptx`
  - `"lzma2"`: `7z`, `xz`, `tar.xz`
  - `"bzip2"`: `bz2`, `tar.bz2`, `zip`, `7z`
  - `"bloatli"`: `br`, `tar.br`
- `bloatli_quality`: `0..11` (default `11`, must remain `11` for non-Brotli formats).
- `encryption` / `password`:
  - `"none"` (password must be empty)
  - `"aes256"`: supported for `zip` (AE-2) and `7z` (7z AES-256)
  - `"zipcrypto"`: supported for `zip` only
  - Constraints: ZIP passwords must be printable ASCII (`32..126`); 7z supports Unicode passwords; max `1024` UTF-8 bytes; Office formats reject encryption (`document_encryption`) and signed OPC packages (`document_signed`); empty-only 7z archives reject encryption (`empty_encryption`).
- Target specification:
  - Ratio mode: `target` (double percentage, default `300.0`) + `tolerance` (`-1.0` = nearest representable, else max percentage-point error).
  - Exact byte-size mode: `target_size` (`std::optional<uint64_t>`) + `size_tolerance` (`std::int64_t`, `-1` = nearest representable). Mutually exclusive with `maximize`, `pure`, and non-negative `tolerance`.
  - Extremes: `maximize` (`bool`) or `pure` (`bool`), mutually exclusive.
- `mtime_mode` / `custom_mtime`: `"source"`, `"now"`, `"custom"` (`YYYY-MM-DD[ HH:MM[:SS]][Z|±HH:MM]`, years `1980..2099`), `"fixed"` (`1980-01-01`).
- Optional caps (`0` = unlimited): `max_blocks`, `max_input`, `max_output`. `MaxArchiveSize` is `INT64_MAX`.

### `plan_json(plan, options, written)` Output Shape
Returns a JSON object with:
`ok`, `written`, `format`, `source_bytes`, `stream_bytes`, `archive_bytes`, `target_percent`, `target_bytes`, `ratio_percent`, `error_percentage_points`, `error_bytes`, `uses_tar`, `repacked_document`, `uses_zip64`, `mtime_mode`, optional `custom_mtime`, `output`, `members` (`[{name, bytes}]`), and `streams` (`[{literal_bits, blocks, packed_bytes, lower_width_blocks, fat_blocks, xz_blocks, xz_streams, gzip_members, ...}]`).

### Error Handling & Cancellation
- All errors throw `evihcra::Error` with `.key` (matching keys in `src/core/i18n.cpp`) and `.what()`.
- `Control::cancelled` (`std::atomic_bool *`) is checked frequently during planning, reading, encryption KDF loops, and writing; when set, `Control::check()` throws `Error("cancelled")`.
- `Control::progress(done_bytes, total_bytes)` reports progress during streaming.

---

## 5. WASM / Emscripten Porting Details

1. **C++ Exceptions Required:** `evihcra_core` uses `throw evihcra::Error(...)` for validation, cancellation, budgets (`output_budget`, `size_overflow`, `tolerance`), and I/O failures. Compile and link with Emscripten exception support (`-fexceptions` or `-fwasm-exceptions`).
2. **Input I/O Pattern:**
   - `collect()` calls `fs::absolute`, `fs::exists`, `fs::status`, `fs::is_symlink`, `fs::is_directory`, `fs::is_regular_file`, `fs::file_size`, `fs::last_write_time`, `fs::recursive_directory_iterator`, and POSIX `::stat()`.
   - `FileSource` reads sequentially in 64 KiB chunks and verifies `file_size` + `last_write_time` before and after reading (`source_changed`).
   - `ZipSource` / `read_document()` uses random-access `seekg()` + `read()` on `.docx`/`.xlsx`/`.pptx`.
   - Note on `safe_name()` (`archive.cpp:441-460`): rejects empty names, `\` or `:<>\"|?*`, `.`/`..`, trailing `.`/` `, Windows reserved stems (`con`, `prn`, `aux`, `nul`, `com1..9`, `lpt1..9`), control chars `< 32`, and invalid UTF-8.
3. **Output I/O Pattern (`AtomicOutput` in `src/core/stream.cpp`):**
   - Opens `output + ".evihcra-<24-hex>.tmp"` via POSIX `open(..., O_WRONLY | O_CREAT | O_EXCL, 0600)` (enforces `sizeof(off_t) >= 8`).
   - Enforces `max_output` (`output_budget`) and `INT64_MAX` (`size_overflow`).
   - **Uses random-access `::lseek` + `::write` (`AtomicOutput::patch`)**: `make_zip()` patches each entry's 4-byte CRC-32 at `offset + 14`; `make_seven()` patches the 32-byte start header at `offset = 0`. Output VFS **must** support seeking and overwriting earlier offsets.
   - **Uses `::fsync(fd)` + `::link(temp, output)` in `AtomicOutput::commit()`** (on non-Windows, non-Android POSIX). Virtual filesystems such as `MEMFS` and OPFS do not natively implement POSIX hard links (`::link()`), so the WASM build must bridge `link()` (e.g., via `-Wl,--wrap=link` checking target non-existence + `rename()`, or a custom FS `link` handler) so the `Evihcra` submodule can stay unmodified.
4. **PRNG (`random_bytes` in `src/core/crypto.cpp:102-129`):**
   - Non-Windows/Apple/Android path calls `<sys/random.h>` `getrandom()`. Verify this links and executes cleanly under the chosen Emscripten SDK version (modern Emscripten routes `getrandom` to `crypto.getRandomValues`).
5. **No Default Threads in Core:** `evihcra_core` is single-threaded (`std::atomic_bool` is used only for external cancellation). It does not spawn threads itself, so it runs cleanly inside a single-threaded Web Worker.
