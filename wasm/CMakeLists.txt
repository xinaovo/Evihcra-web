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

# About-page build metadata. The commit is resolved from the wrapper repository,
# while the timestamp is generated in UTC at configure/build time.
find_package(Git QUIET)
set(EVIHCRA_WEB_COMMIT "unknown")
if(GIT_FOUND)
  execute_process(
    COMMAND "${GIT_EXECUTABLE}" rev-parse --short=12 HEAD
    WORKING_DIRECTORY "${CMAKE_CURRENT_SOURCE_DIR}/.."
    OUTPUT_VARIABLE EVIHCRA_WEB_COMMIT
    OUTPUT_STRIP_TRAILING_WHITESPACE
    ERROR_QUIET)
  if(NOT EVIHCRA_WEB_COMMIT)
    set(EVIHCRA_WEB_COMMIT "unknown")
  endif()
endif()
string(TIMESTAMP EVIHCRA_WEB_BUILD_TIME "%Y-%m-%d %H:%M:%S UTC" UTC)

add_executable(evihcra_web src/bridge.cpp src/getrandom.cpp src/link_shim.cpp)

target_link_libraries(evihcra_web PRIVATE evihcra_core)
target_compile_definitions(evihcra_web PRIVATE
  "EVIHCRA_WEB_COMMIT=\"${EVIHCRA_WEB_COMMIT}\""
  "EVIHCRA_WEB_BUILD_TIME=\"${EVIHCRA_WEB_BUILD_TIME}\"")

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
