// Emscripten 3.1.x does not expose <sys/random.h>/getrandom(), but evihcra_crypto
// uses it on POSIX for nonces and encryption salts. Provide the symbol in the
// wrapper layer and route it to the Web Crypto CSPRNG available in workers.

#include <cerrno>
#include <cstddef>
#include <cstdint>
#include <emscripten.h>
#include <sys/types.h>

EM_JS(int, evihcra_web_fill_random, (void *buffer, int length), {
  try {
    var view = HEAPU8.subarray(buffer, buffer + length);
    crypto.getRandomValues(view);
    return length;
  } catch (error) {
    return 0;
  }
});

extern "C" ssize_t getrandom(void *buffer, size_t length, unsigned int flags) {
    (void)flags;
    if (!buffer && length) {
        errno = EINVAL;
        return -1;
    }
    size_t done = 0;
    auto *bytes = static_cast<std::uint8_t *>(buffer);
    while (done < length) {
        const size_t remaining = length - done;
        const int chunk = static_cast<int>(remaining > 65536 ? 65536 : remaining);
        const int written = evihcra_web_fill_random(bytes + done, chunk);
        if (written <= 0) {
            errno = EIO;
            return -1;
        }
        done += static_cast<size_t>(written);
    }
    return static_cast<ssize_t>(done);
}
