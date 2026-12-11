cmake_minimum_required(VERSION 3.20)
project(EvihcraWeb LANGUAGES C CXX)

# Keep the upstream submodule completely untouched: only options are injected
# from this wrapper project.
set(EVIHCRA_GUI OFF CACHE BOOL "" FORCE)
set(EVIHCRA_CLI OFF CACHE BOOL "" FORCE)
set(BUILD_TESTING OFF CACHE BOOL "" FORCE)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)

add_subdirectory("${CMAKE_CURRENT_SOURCE_DIR}/../Evihcra" "${CMAKE_BINARY_DIR}/evihcra-core" EXCLUDE_FROM_ALL)

set(EVIHCRA_WASM_ASSERTIONS "0" CACHE STRING "Enable Emscripten runtime assertions (0/1)")

add_executable(evihcra_web src/bridge.cpp src/getrandom.cpp src/link_shim.cpp)

target_link_libraries(evihcra_web PRIVATE evihcra_core)

# --js-library files are not dependencies of the link step automatically.
set_property(TARGET evihcra_web APPEND PROPERTY LINK_DEPENDS
  "${CMAKE_CURRENT_SOURCE_DIR}/src/evihcra_fs.js")
target_compile_options(evihcra_web PRIVATE -fexceptions)
target_link_options(evihcra_web PRIVATE
  --no-entry
  --bind
  -Wl,--wrap=link
  "--js-library=${CMAKE_CURRENT_SOURCE_DIR}/src/evihcra_fs.js"
  -fexceptions
  -O3
  -sDISABLE_EXCEPTION_CATCHING=0
  -sMODULARIZE=1
  -sEXPORT_ES6=1
  -sEXPORT_NAME=createEvihcraModule
  -sENVIRONMENT=worker
  -sFILESYSTEM=1
  -sFORCE_FILESYSTEM=1
  -sEXPORTED_RUNTIME_METHODS=FS
  "-sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE=$EVIHCRA_FS"
  -sALLOW_MEMORY_GROWTH=1
  -sINITIAL_MEMORY=67108864
  -sMAXIMUM_MEMORY=4294967296
  -sSTACK_SIZE=8388608
  -sEXIT_RUNTIME=0
  -sASSERTIONS=${EVIHCRA_WASM_ASSERTIONS}
  -sINCOMING_MODULE_JS_API=locateFile,print,printErr,wasmBinary
)
