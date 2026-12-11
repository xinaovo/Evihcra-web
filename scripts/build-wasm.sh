#!/usr/bin/env bash
# Build the Evihcra core as a single-threaded Emscripten ES module.
# Requires emsdk (emcmake, emcc) on PATH, CMake >= 3.20 and Ninja.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BUILD_DIR="${EVIHCRA_WASM_BUILD_DIR:-$ROOT/build/wasm}"
OUT_DIR="$ROOT/public/wasm"
BUILD_TYPE="${EVIHCRA_WASM_BUILD_TYPE:-Release}"

if ! command -v emcmake >/dev/null 2>&1; then
  echo "error: emcmake was not found. Activate emsdk first (source emsdk_env.sh)." >&2
  exit 1
fi

if [ ! -f "$ROOT/Evihcra/CMakeLists.txt" ]; then
  echo "error: the Evihcra submodule is missing. Run: git submodule update --init --recursive" >&2
  exit 1
fi

mkdir -p "$BUILD_DIR" "$OUT_DIR"

emcmake cmake -S "$ROOT/wasm" -B "$BUILD_DIR" -G Ninja \
  -DCMAKE_BUILD_TYPE="$BUILD_TYPE" \
  -DEVIHCRA_WASM_ASSERTIONS="${EVIHCRA_WASM_ASSERTIONS:-0}"

cmake --build "$BUILD_DIR" --target evihcra_web

cp "$BUILD_DIR/evihcra_web.js" "$OUT_DIR/evihcra_web.js"
cp "$BUILD_DIR/evihcra_web.wasm" "$OUT_DIR/evihcra_web.wasm"

echo "WASM build ready: $OUT_DIR/evihcra_web.js (+ .wasm)"
