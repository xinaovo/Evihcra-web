/**
 * Localization.
 *
 * Almost every visible string comes from Evihcra's own `text(key, language)`
 * table exported by the WASM module. WEB_STRINGS only contains labels that are
 * specific to the browser wrapper (OPFS limits, download controls, Bloatli
 * decode panel, privacy note).
 */

export const FALLBACK_LANGUAGES = ["zh", "en", "ja", "ko", "fr", "ru", "ar", "tr"] as const;

export const UI_KEYS = [
  "app",
  "subtitle",
  "language",
  "theme_label",
  "system",
  "light",
  "dark",
  "accent",
  "help_menu",
  "about",
  "files",
  "add_files",
  "add_folder",
  "remove",
  "remove_short",
  "clear",
  "select_all",
  "item_count",
  "drop_hint",
  "file_name",
  "size",
  "location",
  "folder",
  "archive_options",
  "destination",
  "browse",
  "format_label",
  "codec_label",
  "target_label",
  "target_value",
  "target_size_label",
  "ratio_note",
  "ratio_brief",
  "size_brief",
  "maximum",
  "maximum_short",
  "encryption_label",
  "none",
  "zipcrypto_short",
  "password_label",
  "password_short",
  "password_not_saved",
  "mtime_short",
  "mtime_source",
  "mtime_now",
  "mtime_custom",
  "mtime_fixed",
  "mtime_custom_short",
  "mtime_invalid",
  "bloatli_level",
  "bloatli_level_invalid",
  "preview",
  "preview_short",
  "create",
  "cancel",
  "cancel_pending",
  "ready",
  "ready_short",
  "working",
  "done",
  "cancelled",
  "estimate",
  "result",
  "planned",
  "original",
  "original_short",
  "archive_size",
  "actual_ratio",
  "difference",
  "calculated_on_preview",
  "not_applicable",
  "undefined_ratio",
  "bloatli_decode",
  "bloatli_decoded",
  "bloatli_valid",
  "bloatli_invalid",
  "bloatli_save_as",
  "about_title",
  "version_label",
  "author_line",
  "repository_label",
  "build_date",
  "architecture",
  "compiler",
  "copy_info",
  "copy_repo",
  "copied",
  "copy_failed",
  "close",
  "ui_help",
  "help_intro",
  "budget_note",
  "zip_password_ascii",
  "output_exists",
  "input_required",
  "output_required",
  "single_file",
  "single_document",
  "missing",
  "duplicate",
  "name",
  "input_type",
  "source_changed",
  "read",
  "write",
  "commit",
  "crypto",
  "filesystem",
  "internal",
  "format",
  "codec",
  "encryption",
  "password_required",
  "unused_password",
  "password_length",
  "output_budget",
  "size_overflow",
  "block_limit",
  "tolerance",
  "input_budget",
  "empty_encryption",
  "document_invalid",
  "document_method",
  "document_signed",
  "document_encryption",
  "argument",
  "unicode",
  "number",
  "link",
].join("\n");

type WebStrings = Record<string, string>;

const en: WebStrings = {
  web_local_note: "Everything runs locally in your browser. No files are uploaded.",
  web_target_percent: "Percentage",
  web_target_size: "Target size",
  web_target_pure: "Pure",
  web_pure_hint: "Fewest non-empty blocks",
  web_show_password: "Show",
  web_hide_password: "Hide",
  web_decode_title: "Bloatli decode / verify",
  web_decode_hint: "Verify or decompress a .br or .tar.br stream.",
  web_verify: "Verify stream",
  web_decompress: "Decompress & download",
  web_select_decode_file: "Select .br file",
  web_download: "Download",
  web_max_allowed: "Maximum output for this browser",
  web_over_limit:
    "The planned archive is {size}, which exceeds the {limit} limit. Lower the target ratio/size or free storage.",
  web_storage_unavailable: "Storage quota is unavailable; using the configured web limit.",
  web_opfs_unsupported:
    "This browser cannot open a synchronous OPFS output handle. Use a current Chromium, Firefox, or Safari.",
  web_no_file: "Add a file first.",
  web_quality_short: "Quality",
  web_engine: "Engine",
  web_license: "License",
  web_available: "Available storage",
  web_output_name: "Download file name",
  web_drop_empty: "Empty folders are preserved when dropped.",
  web_running_hint: "Large archives may take a while. Everything stays on this device.",
  web_retry: "Try again",
  web_core_missing: "The WebAssembly core is not built. Run npm run build:wasm first.",
  web_download_ready: "Your archive is ready.",
  web_decode_ready: "The decoded file is ready.",
  web_verified: "The Brotli stream is valid and complete.",
  web_bytes: "bytes",
};

const zh: WebStrings = {
  web_local_note: "所有处理都在浏览器本地完成，文件不会上传。",
  web_target_percent: "比例",
  web_target_size: "目标体积",
  web_target_pure: "纯净",
  web_pure_hint: "最少非空块",
  web_show_password: "显示",
  web_hide_password: "隐藏",
  web_decode_title: "Bloatli 解压 / 校验",
  web_decode_hint: "校验或解压 .br / .tar.br 数据流。",
  web_verify: "校验数据流",
  web_decompress: "解压并下载",
  web_select_decode_file: "选择 .br 文件",
  web_download: "下载",
  web_max_allowed: "此浏览器允许的最大产物",
  web_over_limit: "预计产物为 {size}，超过 {limit} 的限制。请降低目标或释放存储空间。",
  web_storage_unavailable: "无法读取存储配额，将使用配置的网页上限。",
  web_opfs_unsupported:
    "此浏览器无法打开同步 OPFS 输出句柄。请使用最新的 Chromium、Firefox 或 Safari。",
  web_no_file: "请先添加文件。",
  web_quality_short: "质量",
  web_engine: "引擎",
  web_license: "许可证",
  web_available: "可用存储",
  web_output_name: "下载文件名",
  web_drop_empty: "拖入时会保留空文件夹。",
  web_running_hint: "大文件可能需要一些时间，数据始终留在此设备。",
  web_retry: "重试",
  web_core_missing: "WebAssembly 核心尚未构建，请先运行 npm run build:wasm。",
  web_download_ready: "产物已准备好。",
  web_decode_ready: "解压文件已准备好。",
  web_verified: "Brotli 数据流完整有效。",
  web_bytes: "字节",
};

const ja: WebStrings = {
  web_local_note: "処理はすべてブラウザ内で完結し、ファイルはアップロードされません。",
  web_target_percent: "比率",
  web_target_size: "目標サイズ",
  web_target_pure: "ピュア",
  web_pure_hint: "非空ブロックを最小化",
  web_show_password: "表示",
  web_hide_password: "隠す",
  web_decode_title: "Bloatli 解凍 / 検証",
  web_decode_hint: ".br / .tar.br ストリームを検証または解凍します。",
  web_verify: "ストリームを検証",
  web_decompress: "解凍してダウンロード",
  web_select_decode_file: ".br ファイルを選択",
  web_download: "ダウンロード",
  web_max_allowed: "このブラウザの最大出力",
  web_over_limit:
    "予定サイズ {size} は上限 {limit} を超えています。目標値を下げるか空き容量を増やしてください。",
  web_storage_unavailable: "ストレージ容量を取得できないため、設定済みの上限を使用します。",
  web_opfs_unsupported:
    "このブラウザは同期 OPFS 出力ハンドルを開けません。最新の Chromium、Firefox、Safari を使用してください。",
  web_no_file: "先にファイルを追加してください。",
  web_quality_short: "品質",
  web_engine: "エンジン",
  web_license: "ライセンス",
  web_available: "空き容量",
  web_output_name: "ダウンロード名",
  web_drop_empty: "ドロップした空フォルダーも保持されます。",
  web_running_hint: "大きなファイルは時間がかかる場合があります。データは端末内に留まります。",
  web_retry: "再試行",
  web_core_missing: "WebAssembly コアが未ビルドです。npm run build:wasm を実行してください。",
  web_download_ready: "アーカイブの準備ができました。",
  web_decode_ready: "解凍ファイルの準備ができました。",
  web_verified: "Brotli ストリームは有効で完全です。",
  web_bytes: "バイト",
};

const ko: WebStrings = {
  web_local_note: "모든 처리는 브라우저에서 이루어지며 파일은 업로드되지 않습니다.",
  web_target_percent: "비율",
  web_target_size: "목표 크기",
  web_target_pure: "순수",
  web_pure_hint: "비어 있지 않은 블록 최소화",
  web_show_password: "표시",
  web_hide_password: "숨기기",
  web_decode_title: "Bloatli 압축 해제 / 검증",
  web_decode_hint: ".br / .tar.br 스트림을 검증하거나 압축 해제합니다.",
  web_verify: "스트림 검증",
  web_decompress: "압축 해제 및 다운로드",
  web_select_decode_file: ".br 파일 선택",
  web_download: "다운로드",
  web_max_allowed: "이 브라우저의 최대 출력",
  web_over_limit:
    "예상 크기 {size}이(가) {limit} 한도를 초과합니다. 목표를 낮추거나 저장 공간을 확보하세요.",
  web_storage_unavailable: "저장 공간 할당량을 읽을 수 없어 설정된 웹 한도를 사용합니다.",
  web_opfs_unsupported:
    "이 브라우저는 동기 OPFS 출력 핸들을 열 수 없습니다. 최신 Chromium, Firefox 또는 Safari를 사용하세요.",
  web_no_file: "먼저 파일을 추가하세요.",
  web_quality_short: "품질",
  web_engine: "엔진",
  web_license: "라이선스",
  web_available: "사용 가능한 저장 공간",
  web_output_name: "다운로드 파일 이름",
  web_drop_empty: "끌어다 놓은 빈 폴더도 유지됩니다.",
  web_running_hint: "큰 파일은 시간이 걸릴 수 있습니다. 데이터는 이 기기에만 남습니다.",
  web_retry: "다시 시도",
  web_core_missing: "WebAssembly 코어가 빌드되지 않았습니다. npm run build:wasm을 실행하세요.",
  web_download_ready: "아카이브가 준비되었습니다.",
  web_decode_ready: "압축 해제된 파일이 준비되었습니다.",
  web_verified: "Brotli 스트림이 유효하고 완전합니다.",
  web_bytes: "바이트",
};

const fr: WebStrings = {
  web_local_note: "Tout s'exécute dans votre navigateur. Aucun fichier n'est envoyé.",
  web_target_percent: "Pourcentage",
  web_target_size: "Taille cible",
  web_target_pure: "Pur",
  web_pure_hint: "Moins de blocs non vides",
  web_show_password: "Afficher",
  web_hide_password: "Masquer",
  web_decode_title: "Décompression / vérification Bloatli",
  web_decode_hint: "Vérifiez ou décompressez un flux .br ou .tar.br.",
  web_verify: "Vérifier le flux",
  web_decompress: "Décompresser et télécharger",
  web_select_decode_file: "Choisir un fichier .br",
  web_download: "Télécharger",
  web_max_allowed: "Sortie maximale pour ce navigateur",
  web_over_limit:
    "L'archive prévue fait {size}, au-delà de la limite {limit}. Réduisez la cible ou libérez de l'espace.",
  web_storage_unavailable:
    "Le quota de stockage est indisponible ; la limite web configurée est utilisée.",
  web_opfs_unsupported:
    "Ce navigateur ne peut pas ouvrir de handle OPFS synchrone. Utilisez un Chromium, Firefox ou Safari récent.",
  web_no_file: "Ajoutez d'abord un fichier.",
  web_quality_short: "Qualité",
  web_engine: "Moteur",
  web_license: "Licence",
  web_available: "Espace disponible",
  web_output_name: "Nom du fichier téléchargé",
  web_drop_empty: "Les dossiers vides déposés sont conservés.",
  web_running_hint: "Les archives volumineuses peuvent prendre du temps. Tout reste sur cet appareil.",
  web_retry: "Réessayer",
  web_core_missing: "Le cœur WebAssembly n'est pas construit. Lancez npm run build:wasm.",
  web_download_ready: "Votre archive est prête.",
  web_decode_ready: "Le fichier décompressé est prêt.",
  web_verified: "Le flux Brotli est valide et complet.",
  web_bytes: "octets",
};

const ru: WebStrings = {
  web_local_note: "Всё выполняется в браузере. Файлы никуда не отправляются.",
  web_target_percent: "Процент",
  web_target_size: "Целевой размер",
  web_target_pure: "Чистый",
  web_pure_hint: "Минимум непустых блоков",
  web_show_password: "Показать",
  web_hide_password: "Скрыть",
  web_decode_title: "Распаковка / проверка Bloatli",
  web_decode_hint: "Проверьте или распакуйте поток .br или .tar.br.",
  web_verify: "Проверить поток",
  web_decompress: "Распаковать и скачать",
  web_select_decode_file: "Выбрать файл .br",
  web_download: "Скачать",
  web_max_allowed: "Максимальный размер для этого браузера",
  web_over_limit:
    "Планируемый архив {size} превышает лимит {limit}. Уменьшите цель или освободите место.",
  web_storage_unavailable: "Квота хранилища недоступна; используется заданный веб-лимит.",
  web_opfs_unsupported:
    "Браузер не может открыть синхронный дескриптор OPFS. Используйте современный Chromium, Firefox или Safari.",
  web_no_file: "Сначала добавьте файл.",
  web_quality_short: "Качество",
  web_engine: "Движок",
  web_license: "Лицензия",
  web_available: "Доступное место",
  web_output_name: "Имя скачиваемого файла",
  web_drop_empty: "Пустые папки при перетаскивании сохраняются.",
  web_running_hint: "Большие архивы могут создаваться долго. Данные остаются на устройстве.",
  web_retry: "Повторить",
  web_core_missing: "Ядро WebAssembly не собрано. Запустите npm run build:wasm.",
  web_download_ready: "Архив готов.",
  web_decode_ready: "Распакованный файл готов.",
  web_verified: "Поток Brotli корректен и полон.",
  web_bytes: "байт",
};

const ar: WebStrings = {
  web_local_note: "تتم كل المعالجة داخل متصفحك. لا يتم رفع أي ملفات.",
  web_target_percent: "النسبة",
  web_target_size: "الحجم المستهدف",
  web_target_pure: "نقاء",
  web_pure_hint: "أقل عدد من الكتل غير الفارغة",
  web_show_password: "إظهار",
  web_hide_password: "إخفاء",
  web_decode_title: "فك ضغط / تحقق Bloatli",
  web_decode_hint: "تحقق من تدفق .br أو .tar.br أو فك ضغطه.",
  web_verify: "تحقق من التدفق",
  web_decompress: "فك الضغط وتنزيل",
  web_select_decode_file: "اختر ملف .br",
  web_download: "تنزيل",
  web_max_allowed: "الحد الأقصى للناتج في هذا المتصفح",
  web_over_limit:
    "الحجم المخطط {size} يتجاوز الحد {limit}. خفّض الهدف أو حرّر مساحة التخزين.",
  web_storage_unavailable: "تعذر قراءة حصة التخزين؛ سيُستخدم حد الويب المُعد.",
  web_opfs_unsupported:
    "لا يستطيع هذا المتصفح فتح مقبض OPFS متزامن. استخدم إصدارًا حديثًا من Chromium أو Firefox أو Safari.",
  web_no_file: "أضف ملفًا أولًا.",
  web_quality_short: "الجودة",
  web_engine: "المحرك",
  web_license: "الترخيص",
  web_available: "المساحة المتاحة",
  web_output_name: "اسم ملف التنزيل",
  web_drop_empty: "يتم الحفاظ على المجلدات الفارغة عند إسقاطها.",
  web_running_hint: "قد تستغرق الأرشيفات الكبيرة وقتًا. تبقى البيانات على هذا الجهاز.",
  web_retry: "إعادة المحاولة",
  web_core_missing: "لم يتم بناء نواة WebAssembly. شغّل npm run build:wasm أولًا.",
  web_download_ready: "أرشيفك جاهز.",
  web_decode_ready: "الملف المفكوك جاهز.",
  web_verified: "تدفق Brotli صالح وكامل.",
  web_bytes: "بايت",
};

const tr: WebStrings = {
  web_local_note: "Her şey tarayıcınızda çalışır. Dosyalar yüklenmez.",
  web_target_percent: "Yüzde",
  web_target_size: "Hedef boyut",
  web_target_pure: "Saf",
  web_pure_hint: "En az dolu blok",
  web_show_password: "Göster",
  web_hide_password: "Gizle",
  web_decode_title: "Bloatli açma / doğrulama",
  web_decode_hint: ".br veya .tar.br akışını doğrulayın ya da açın.",
  web_verify: "Akışı doğrula",
  web_decompress: "Aç ve indir",
  web_select_decode_file: ".br dosyası seç",
  web_download: "İndir",
  web_max_allowed: "Bu tarayıcı için en büyük çıktı",
  web_over_limit:
    "Planlanan arşiv {size}, {limit} sınırını aşıyor. Hedefi düşürün veya depolama boşaltın.",
  web_storage_unavailable: "Depolama kotası okunamadı; yapılandırılmış web sınırı kullanılıyor.",
  web_opfs_unsupported:
    "Bu tarayıcı eşzamanlı OPFS çıktı tutamacı açamıyor. Güncel Chromium, Firefox veya Safari kullanın.",
  web_no_file: "Önce bir dosya ekleyin.",
  web_quality_short: "Kalite",
  web_engine: "Motor",
  web_license: "Lisans",
  web_available: "Kullanılabilir alan",
  web_output_name: "İndirilecek dosya adı",
  web_drop_empty: "Sürüklenen boş klasörler korunur.",
  web_running_hint: "Büyük arşivler zaman alabilir. Veriler bu cihazda kalır.",
  web_retry: "Yeniden dene",
  web_core_missing: "WebAssembly çekirdeği derlenmemiş. Önce npm run build:wasm çalıştırın.",
  web_download_ready: "Arşiviniz hazır.",
  web_decode_ready: "Açılan dosya hazır.",
  web_verified: "Brotli akışı geçerli ve eksiksiz.",
  web_bytes: "bayt",
};

const WEB_STRINGS: Record<string, WebStrings> = { en, zh, ja, ko, fr, ru, ar, tr };

export class I18n {
  private maps: Record<string, Record<string, string>> = {};
  private names: Record<string, string> = {};
  languages: string[] = [...FALLBACK_LANGUAGES];
  language = "en";

  setLanguages(languages: string[], names: Record<string, string>): void {
    if (languages.length) this.languages = languages;
    this.names = { ...names };
  }

  setWasmTexts(map: Record<string, Record<string, string>>): void {
    this.maps = map || {};
  }

  displayName(language: string): string {
    return this.names[language] || language.toUpperCase();
  }

  t(key: string, vars?: Record<string, string | number>): string {
    const web = WEB_STRINGS[this.language] || WEB_STRINGS.en;
    let value = this.maps[this.language]?.[key] ?? web?.[key] ?? WEB_STRINGS.en?.[key] ?? key;
    if (vars) {
      for (const [name, replacement] of Object.entries(vars)) {
        value = value.split(`{${name}}`).join(String(replacement));
      }
    }
    return value;
  }

  apply(root: ParentNode = document): void {
    for (const element of root.querySelectorAll<HTMLElement>("[data-i18n]")) {
      const key = element.dataset.i18n;
      if (!key) continue;
      element.textContent = this.t(key);
    }
    for (const element of root.querySelectorAll<HTMLElement>("[data-i18n-placeholder]")) {
      const key = element.dataset.i18nPlaceholder;
      if (!key) continue;
      if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
        element.placeholder = this.t(key);
      }
    }
    for (const element of root.querySelectorAll<HTMLElement>("[data-i18n-title]")) {
      const key = element.dataset.i18nTitle;
      if (key) element.title = this.t(key);
    }
    for (const element of root.querySelectorAll<HTMLElement>("[data-i18n-aria]")) {
      const key = element.dataset.i18nAria;
      if (key) element.setAttribute("aria-label", this.t(key));
    }
  }
}
