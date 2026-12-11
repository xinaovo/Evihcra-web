// Web bridge for evihcra_core.
//
// The bridge deliberately keeps the ABI small: the worker mounts /in and /out
// with the custom JS filesystem backend, registers the input paths, then calls
// these functions. All results are JSON strings so errors, plans and localized
// messages cross the WASM boundary in one piece.

#include "evihcra/core.hpp"
#include "evihcra/version.hpp"
#include "evihcra/build_info.hpp"

#include <emscripten/bind.h>
#include <emscripten/val.h>

#include <atomic>
#include <cstdint>
#include <sstream>
#include <string>
#include <vector>

namespace {

using evihcra::Error;

std::vector<evihcra::fs::path> g_inputs;
std::atomic_bool g_cancelled{false};
emscripten::val g_progress = emscripten::val::null();

struct WebOptions {
    std::string output;
    std::string format;
    std::string codec;
    std::string encryption;
    std::string password;
    std::string mtime_mode;
    std::string custom_mtime;
    std::string language;
    double target = 300.0;
    double tolerance = -1.0;
    bool maximize = false;
    bool pure = false;
    double target_size = 0.0; // 0 = ratio mode
    double max_output = 0.0;  // 0 = unlimited
    double max_input = 0.0;
    double max_blocks = 0.0;
    int bloatli_quality = 11;
};

std::string error_json(const std::string &key, const std::string &language,
                       const std::string &detail = {}) {
    std::string message = evihcra::text(key, language);
    if (!detail.empty())
        message += " (" + detail + ")";
    return "{\"ok\":false,\"error\":\"" + evihcra::json_escape(key) +
           "\",\"message\":\"" + evihcra::json_escape(message) + "\"}";
}

std::uint64_t positive(double value) {
    if (!(value > 0.0))
        return 0;
    if (value >= 9007199254740991.0)
        return 9007199254740991ULL;
    return static_cast<std::uint64_t>(value);
}

evihcra::Options make_options(const WebOptions &web) {
    evihcra::Options options;
    options.inputs = g_inputs;
    options.output = evihcra::fs::u8path(web.output);
    options.format = web.format.empty() ? "zip" : web.format;
    const bool bloatli = options.format == "br" || options.format == "tar.br";
    options.codec = bloatli ? "bloatli" : (web.codec.empty() ? "deflate" : web.codec);
    options.encryption = web.encryption.empty() ? "none" : web.encryption;
    options.password = web.password;
    options.target = web.target;
    options.tolerance = web.tolerance;
    options.maximize = web.maximize;
    options.pure = web.pure;
    options.bloatli_quality = web.bloatli_quality;
    options.mtime_mode = web.mtime_mode.empty() ? "source" : web.mtime_mode;
    options.custom_mtime = web.custom_mtime;
    if (web.target_size > 0.0)
        options.target_size = positive(web.target_size);
    options.max_output = positive(web.max_output);
    options.max_input = positive(web.max_input);
    options.max_blocks = positive(web.max_blocks);
    return options;
}

evihcra::Control make_control() {
    evihcra::Control control;
    control.cancelled = &g_cancelled;
    control.progress = [](std::uint64_t done, std::uint64_t total) {
        if (g_progress.isNull())
            return;
        try {
            // Embind represents uint64_t as BigInt on this build; the UI works
            // in doubles (well below 2^53), so convert before crossing the
            // C++/JS boundary.
            g_progress(static_cast<double>(done), static_cast<double>(total));
        } catch (...) {
            // A dead JS callback must never corrupt an in-flight encode.
        }
    };
    return control;
}

std::string run_job(const WebOptions &web, bool write) {
    g_cancelled = false;
    const std::string language = web.language.empty() ? "en" : web.language;
    try {
        evihcra::Options options = make_options(web);
        evihcra::Control control = make_control();
        if (write) {
            auto plan = evihcra::create_archive(options, control);
            return evihcra::plan_json(plan, options, true);
        }
        auto plan = evihcra::plan_archive(options, control);
        return evihcra::plan_json(plan, options, false);
    } catch (const Error &error) {
        return error_json(error.key, language, error.what() == error.key ? "" : error.what());
    } catch (const std::exception &) {
        return error_json("filesystem", language);
    } catch (...) {
        return error_json("internal", language);
    }
}

std::string web_plan(const WebOptions &web) { return run_job(web, false); }
std::string web_create(const WebOptions &web) { return run_job(web, true); }

std::string web_decode(const std::string &input, const std::string &output, bool verify,
                       double max_input, double max_output, const std::string &language) {
    g_cancelled = false;
    const std::string lang = language.empty() ? "en" : language;
    try {
        evihcra::Control control = make_control();
        auto result = evihcra::decode_bloatli(evihcra::fs::u8path(input),
                                              verify ? evihcra::fs::path{} : evihcra::fs::u8path(output),
                                              control, positive(max_input), positive(max_output));
        std::ostringstream json;
        json << "{\"ok\":true,\"verified\":" << (verify ? "true" : "false")
             << ",\"written\":" << (verify ? "false" : "true")
             << ",\"input_bytes\":" << result.input_bytes
             << ",\"output_bytes\":" << result.output_bytes << "}";
        return json.str();
    } catch (const Error &error) {
        return error_json(error.key, lang, error.what() == error.key ? "" : error.what());
    } catch (const std::exception &) {
        return error_json("filesystem", lang);
    } catch (...) {
        return error_json("internal", lang);
    }
}

void web_reset_inputs() { g_inputs.clear(); }
void web_add_input(const std::string &path) { g_inputs.push_back(evihcra::fs::u8path(path)); }

std::string web_cancel() {
    g_cancelled = true;
    return "{}";
}

void web_set_progress(emscripten::val callback) { g_progress = callback; }

std::vector<std::string> split_lines(const std::string &text) {
    std::vector<std::string> result;
    std::string current;
    for (char c : text) {
        if (c == '\n') {
            if (!current.empty())
                result.push_back(current);
            current.clear();
        } else {
            current.push_back(c);
        }
    }
    if (!current.empty())
        result.push_back(current);
    return result;
}

// Fallback policy for the web UI: if a non-English, non-Chinese string has no
// translation in Evihcra's table, show the English text rather than the
// Chinese default.
std::string ui_text(const std::string &key, const std::string &language) {
    std::string value = evihcra::text(key, language);
    if (language != "en" && language != "zh") {
        if (value == evihcra::text(key, "zh")) {
            std::string english = evihcra::text(key, "en");
            if (english != value)
                return english;
        }
    }
    return value;
}

std::string web_all_texts(const std::string &keys) {
    const auto key_list = split_lines(keys);
    std::ostringstream json;
    json << "{";
    bool first_language = true;
    for (const auto &language : evihcra::languages()) {
        if (!first_language)
            json << ",";
        first_language = false;
        json << "\"" << evihcra::json_escape(language) << "\":{";
        bool first_key = true;
        for (const auto &key : key_list) {
            if (!first_key)
                json << ",";
            first_key = false;
            json << "\"" << evihcra::json_escape(key) << "\":\""
                 << evihcra::json_escape(ui_text(key, language)) << "\"";
        }
        json << "}";
    }
    json << "}";
    return json.str();
}

std::string web_info() {
    std::ostringstream json;
    json << "{\"version\":\"" << evihcra::json_escape(EVIHCRA_VERSION)
         << "\",\"repository\":\"" << evihcra::json_escape(EVIHCRA_REPOSITORY)
         << "\",\"build_date\":\"" << evihcra::json_escape(EVIHCRA_BUILD_DATE)
         << "\",\"compiler\":\"" << evihcra::json_escape(EVIHCRA_COMPILER)
         << "\",\"engine\":\"WebAssembly (single-threaded)\"}";
    return json.str();
}

std::string web_languages() {
    std::ostringstream json;
    json << "[";
    bool first = true;
    for (const auto &language : evihcra::languages()) {
        if (!first)
            json << ",";
        first = false;
        json << "\"" << evihcra::json_escape(language) << "\"";
    }
    json << "]";
    return json.str();
}

std::string web_language_names() {
    std::ostringstream json;
    json << "{";
    bool first = true;
    for (const auto &language : evihcra::languages()) {
        if (!first)
            json << ",";
        first = false;
        json << "\"" << evihcra::json_escape(language) << "\":\""
             << evihcra::json_escape(evihcra::language_name(language)) << "\"";
    }
    json << "}";
    return json.str();
}

} // namespace

EMSCRIPTEN_BINDINGS(evihcra_web) {
    emscripten::value_object<WebOptions>("WebOptions")
        .field("output", &WebOptions::output)
        .field("format", &WebOptions::format)
        .field("codec", &WebOptions::codec)
        .field("encryption", &WebOptions::encryption)
        .field("password", &WebOptions::password)
        .field("mtime_mode", &WebOptions::mtime_mode)
        .field("custom_mtime", &WebOptions::custom_mtime)
        .field("language", &WebOptions::language)
        .field("target", &WebOptions::target)
        .field("tolerance", &WebOptions::tolerance)
        .field("maximize", &WebOptions::maximize)
        .field("pure", &WebOptions::pure)
        .field("target_size", &WebOptions::target_size)
        .field("max_output", &WebOptions::max_output)
        .field("max_input", &WebOptions::max_input)
        .field("max_blocks", &WebOptions::max_blocks)
        .field("bloatli_quality", &WebOptions::bloatli_quality);

    emscripten::function("resetInputs", &web_reset_inputs);
    emscripten::function("addInput", &web_add_input);
    emscripten::function("plan", &web_plan);
    emscripten::function("create", &web_create);
    emscripten::function("decode", &web_decode);
    emscripten::function("allTexts", &web_all_texts);
    emscripten::function("text", &ui_text);
    emscripten::function("info", &web_info);
    emscripten::function("languages", &web_languages);
    emscripten::function("languageNames", &web_language_names);
    emscripten::function("languageFromLocale", &evihcra::language_from_locale);
    emscripten::function("setProgress", &web_set_progress);
    emscripten::function("cancel", &web_cancel);
}
