// Emscripten 3.1.x does not provide a linkat syscall for MEMFS/custom
// filesystems, so AtomicOutput::commit()'s hard-link step returns ENOSYS.
// Wrap link() with the same non-overwriting contract the core expects:
// refuse to replace an existing destination, then rename the temporary file.
// The run is single-threaded, so checking lstat() before rename() is race-free
// within the worker.

#include <cerrno>
#include <cstdio>
#include <sys/stat.h>

extern "C" int __wrap_link(const char *oldpath, const char *newpath) {
    struct stat info {};
    if (::lstat(newpath, &info) == 0) {
        errno = EEXIST;
        return -1;
    }
    if (errno != ENOENT)
        return -1;
    return std::rename(oldpath, newpath);
}
