/**
 * All user-visible translations live in this file.
 *
 * CORE_STRINGS is the Evihcra core string table (kept in sync with the
 * upstream submodule); WEB_STRINGS contains browser-only labels and intentional
 * overrides such as the About repository/author entries. There is no runtime
 * translation request to the WASM module.
 */

export const FALLBACK_LANGUAGES = ["zh", "en", "ja", "ko", "fr", "ru", "ar", "tr"] as const;

const CORE_STRINGS: Record<string, Record<string, string>> = {
  "about": {"zh":"关于","en":"About","ja":"このアプリについて","ko":"정보","fr":"À propos","ru":"О программе","ar":"حول","tr":"Hakkında"},
  "about_title": {"zh":"关于不压缩包","en":"About Evihcra","ja":"Evihcra について","ko":"Evihcra 정보","fr":"À propos d’Evihcra","ru":"О программе Evihcra","ar":"حول Evihcra","tr":"Evihcra hakkında"},
  "accent": {"zh":"主题色…","en":"Accent…","ja":"アクセント色…","ko":"강조색…","fr":"Couleur d’accent…","ru":"Цвет акцента…","ar":"لون التمييز…","tr":"Vurgu rengi…"},
  "actual_ratio": {"zh":"实际比例","en":"Actual ratio","ja":"実際の比率","ko":"실제 비율","fr":"Rapport réel","ru":"Фактический размер (%)","ar":"النسبة الفعلية","tr":"Gerçek oran"},
  "add_files": {"zh":"添加文件","en":"Add files","ja":"ファイルを追加","ko":"파일 추가","fr":"Ajouter des fichiers","ru":"Добавить файлы","ar":"إضافة ملفات","tr":"Dosya ekle"},
  "add_folder": {"zh":"添加文件夹","en":"Add folder","ja":"フォルダーを追加","ko":"폴더 추가","fr":"Ajouter un dossier","ru":"Добавить папку","ar":"إضافة مجلد","tr":"Klasör ekle"},
  "app": {"zh":"不压缩包 Evihcra","en":"Evihcra","ja":"Evihcra","ko":"Evihcra","fr":"Evihcra","ru":"Evihcra","ar":"Evihcra","tr":"Evihcra"},
  "architecture": {"zh":"架构","en":"Architecture","ja":"アーキテクチャ","ko":"아키텍처","fr":"Architecture","ru":"Архитектура","ar":"البنية","tr":"Mimari"},
  "archive_filter": {"zh":"归档文件","en":"Archive files","ja":"アーカイブ","ko":"보관 파일","fr":"Archives","ru":"Архивы","ar":"ملفات الأرشيف","tr":"Arşiv dosyaları"},
  "archive_options": {"zh":"归档选项","en":"Archive options","ja":"アーカイブ設定","ko":"보관 옵션","fr":"Options","ru":"Параметры архива","ar":"خيارات الأرشيف","tr":"Arşiv seçenekleri"},
  "archive_size": {"zh":"产物大小","en":"Archive size","ja":"出力サイズ","ko":"출력 크기","fr":"Taille finale","ru":"Размер архива","ar":"حجم الناتج","tr":"Çıktı boyutu"},
  "argument": {"zh":"命令参数无效。","en":"Invalid command argument.","ja":"無効なコマンド引数です。","ko":"잘못된 명령 인수입니다.","fr":"Argument de commande invalide.","ru":"Некорректный аргумент команды.","ar":"وسيط أمر غير صالح.","tr":"Geçersiz komut bağımsız değişkeni."},
  "author_line": {"zh":"作者：恒烈 / Henglie / EternalBlaze","en":"Author: Henglie / EternalBlaze","ja":"作者：Henglie / EternalBlaze","ko":"제작: Henglie / EternalBlaze","fr":"Auteur : Henglie / EternalBlaze","ru":"Автор: Henglie / EternalBlaze","ar":"المؤلف: Henglie / EternalBlaze","tr":"Geliştiren: Henglie / EternalBlaze"},
  "bloatli_decode": {"zh":"解压","en":"Decompress","ja":"展開","ko":"압축 해제","fr":"Décompresser","ru":"Распаковать","ar":"فك الضغط","tr":"Sıkıştırmayı aç"},
  "bloatli_decoded": {"zh":"已解压","en":"Decompressed","ja":"展開しました","ko":"압축 해제됨","fr":"Décompressé","ru":"Распаковано","ar":"تم فك الضغط","tr":"Sıkıştırma açıldı"},
  "bloatli_invalid": {"zh":"Brotli 数据流损坏、被截断或含多余数据。","en":"Invalid, truncated, or trailing Brotli data.","ja":"Brotli データが不正、不完全、または末尾に余分なデータがあります。","ko":"Brotli 데이터가 손상 또는 잘렸거나 뒤에 데이터가 남습니다.","fr":"Données Brotli invalides, tronquées ou suivies de données supplémentaires.","ru":"Поток Brotli повреждён, усечён или содержит лишние данные.","ar":"بيانات Brotli تالفة أو مبتورة أو بها بيانات زائدة.","tr":"Brotli verisi geçersiz, eksik veya sonunda fazladan veri var."},
  "bloatli_level": {"zh":"Bloatli 等级","en":"Bloatli level","ja":"Bloatli レベル","ko":"Bloatli 단계","fr":"Niveau Bloatli","ru":"Уровень Bloatli","ar":"مستوى Bloatli","tr":"Bloatli düzeyi"},
  "bloatli_level_invalid": {"zh":"Bloatli 等级须为 0 至 11，适用于 .br 或 .tar.br。","en":"Choose a Bloatli level from 0 to 11 for .br or .tar.br.","ja":".br または .tar.br のレベルは 0～11 です。","ko":".br 및 .tar.br 단계는 0~11입니다.","fr":"Choisissez un niveau de 0 à 11 pour .br ou .tar.br.","ru":"Для .br и .tar.br выберите уровень от 0 до 11.","ar":"اختر مستوى من 0 إلى 11 لملفات .br أو .tar.br.","tr":".br ve .tar.br için 0–11 arasında bir düzey seçin."},
  "bloatli_open_tar": {"zh":"在归档管理器中打开","en":"Open in archive manager","ja":"アーカイブマネージャーで開く","ko":"압축 관리자로 열기","fr":"Ouvrir dans le gestionnaire d’archives","ru":"Открыть в архиваторе","ar":"فتح في مدير الأرشيف","tr":"Arşiv yöneticisinde aç"},
  "bloatli_save_as": {"zh":"解压到","en":"Save decoded file as","ja":"展開先","ko":"압축 해제 위치","fr":"Enregistrer le fichier sous","ru":"Сохранить файл как","ar":"حفظ الملف باسم","tr":"Çıktıyı farklı kaydet"},
  "bloatli_valid": {"zh":"数据流完整","en":"Stream verified","ja":"ストリームを検証しました","ko":"스트림 검증 완료","fr":"Flux vérifié","ru":"Поток проверен","ar":"تم التحقق من التدفق","tr":"Akış doğrulandı"},
  "block_limit": {"zh":"块数预算不足以容纳输入。","en":"The block limit cannot accommodate this input.","ja":"指定ブロック数では入力を格納できません。","ko":"지정한 블록 수로 입력을 담을 수 없습니다.","fr":"La limite de blocs ne permet pas de stocker l’entrée.","ru":"Лимита блоков недостаточно для ввода.","ar":"حد الكتل غير كافٍ لاستيعاب المدخلات.","tr":"Blok sınırı girdiyi barındırmak için yetersiz."},
  "browse": {"zh":"浏览…","en":"Browse…","ja":"参照…","ko":"찾아보기…","fr":"Parcourir…","ru":"Обзор…","ar":"استعراض…","tr":"Göz at…"},
  "budget": {"zh":"资源预算超出允许范围。","en":"Resource limits are outside the supported range.","ja":"リソース制限が無効です。","ko":"리소스 제한이 잘못되었습니다.","fr":"Limites de ressources invalides.","ru":"Некорректные ограничения ресурсов.","ar":"حدود الموارد غير صالحة.","tr":"Kaynak sınırları geçersiz."},
  "budget_note": {"zh":"流式处理，无固定文件大小上限；可选限制见 CLI。","en":"Streaming with no fixed file-size cap; optional limits are available in the CLI.","ja":"ストリーミング処理。固定サイズ上限なし。任意の制限は CLI で設定。","ko":"스트리밍 처리. 고정 크기 제한 없음. 선택 제한은 CLI에서 설정.","fr":"Traitement en flux, sans plafond fixe ; limites facultatives via CLI.","ru":"Потоковая обработка без фиксированного лимита; ограничения задаются в CLI.","ar":"معالجة تدفقية دون حد ثابت؛ حدود اختيارية عبر CLI.","tr":"Sabit boyut sınırı olmadan akış; isteğe bağlı sınırlar CLI üzerinden."},
  "build_date": {"zh":"构建日期（UTC）","en":"Build date (UTC)","ja":"ビルド日 (UTC)","ko":"빌드 날짜 (UTC)","fr":"Compilation (UTC)","ru":"Дата сборки (UTC)","ar":"تاريخ البناء (UTC)","tr":"Derleme tarihi (UTC)"},
  "calculated_on_preview": {"zh":"预估时计算","en":"On preview","ja":"予測時に計算","ko":"미리 보기 시 계산","fr":"Lors de l’estimation","ru":"После оценки","ar":"يُحسب عند التقدير","tr":"Ön izlemede hesaplanır"},
  "cancel": {"zh":"取消","en":"Cancel","ja":"キャンセル","ko":"취소","fr":"Annuler","ru":"Отмена","ar":"إلغاء","tr":"İptal"},
  "cancel_pending": {"zh":"正在停止当前任务…","en":"Stopping the task…","ja":"処理を停止中…","ko":"작업 중지 중…","fr":"Arrêt en cours…","ru":"Остановка…","ar":"جارٍ إيقاف المهمة…","tr":"İşlem durduruluyor…"},
  "cancelled": {"zh":"任务已取消，未写入目标文件。","en":"Cancelled; destination was not written.","ja":"キャンセルしました。出力は保存されませんでした。","ko":"취소됨. 대상 파일은 생성되지 않았습니다.","fr":"Annulé ; destination non écrite.","ru":"Отменено; выходной файл не создан.","ar":"أُلغيت المهمة ولم يُكتب الملف الهدف.","tr":"İptal edildi; hedef yazılmadı."},
  "clear": {"zh":"清空","en":"Clear","ja":"クリア","ko":"비우기","fr":"Vider","ru":"Очистить","ar":"مسح","tr":"Temizle"},
  "close": {"zh":"关闭","en":"Close","ja":"閉じる","ko":"닫기","fr":"Fermer","ru":"Закрыть","ar":"إغلاق","tr":"Kapat"},
  "codec": {"zh":"当前格式不支持此编码。","en":"This codec is not supported by the format.","ja":"この形式では使用できない符号化です。","ko":"이 형식에서 지원하지 않는 코덱입니다.","fr":"Codec indisponible pour ce format.","ru":"Кодек недоступен для этого формата.","ar":"الترميز غير متاح لهذه الصيغة.","tr":"Bu biçimde kodlayıcı desteklenmiyor."},
  "codec_label": {"zh":"7z 编码","en":"7z codec","ja":"7z 符号化","ko":"7z 코덱","fr":"Codec 7z","ru":"Кодек 7z","ar":"ترميز 7z","tr":"7z kodlayıcısı"},
  "codec_short": {"zh":"编码","en":"Codec","ja":"符号化","ko":"코덱","fr":"Codec","ru":"Кодек","ar":"الترميز","tr":"Kodlayıcı"},
  "commit": {"zh":"无法提交产物；目标可能已存在或被占用。","en":"Cannot commit output; destination may exist or be in use.","ja":"出力を確定できません。使用中または既存のファイルです。","ko":"출력을 확정할 수 없습니다. 대상이 사용 중이거나 이미 있습니다.","fr":"Impossible de finaliser la sortie ; destination existante ou occupée.","ru":"Не удалось завершить запись; файл существует или занят.","ar":"تعذر تثبيت الناتج؛ الملف موجود أو قيد الاستخدام.","tr":"Çıktı tamamlanamadı; hedef mevcut veya kullanımda."},
  "compiler": {"zh":"编译器","en":"Compiler","ja":"コンパイラー","ko":"컴파일러","fr":"Compilateur","ru":"Компилятор","ar":"المترجم","tr":"Derleyici"},
  "copied": {"zh":"已复制到剪贴板","en":"Copied to clipboard","ja":"コピーしました","ko":"복사됨","fr":"Copié","ru":"Скопировано","ar":"تم النسخ","tr":"Kopyalandı"},
  "copy": {"zh":"复制","en":"Copy","ja":"コピー","ko":"복사","fr":"Copier","ru":"Копировать","ar":"نسخ","tr":"Kopyala"},
  "copy_failed": {"zh":"无法访问剪贴板，请重试。","en":"Cannot access the clipboard. Please try again.","ja":"クリップボードにアクセスできません。","ko":"클립보드에 접근할 수 없습니다.","fr":"Impossible d’accéder au presse-papiers.","ru":"Нет доступа к буферу обмена.","ar":"تعذر الوصول إلى الحافظة.","tr":"Panoya erişilemiyor."},
  "copy_info": {"zh":"复制信息","en":"Copy info","ja":"情報をコピー","ko":"정보 복사","fr":"Copier les infos","ru":"Копировать сведения","ar":"نسخ المعلومات","tr":"Bilgileri kopyala"},
  "copy_repo": {"zh":"复制仓库地址","en":"Copy repository","ja":"リポジトリをコピー","ko":"저장소 주소 복사","fr":"Copier le dépôt","ru":"Копировать адрес","ar":"نسخ عنوان المستودع","tr":"Depo adresini kopyala"},
  "create": {"zh":"生成不压缩包","en":"Create archive","ja":"アーカイブを生成","ko":"보관 파일 생성","fr":"Créer l’archive","ru":"Создать архив","ar":"إنشاء الأرشيف","tr":"Arşiv oluştur"},
  "crypto": {"zh":"加密或系统随机数生成失败。","en":"Encryption or system random generation failed.","ja":"暗号化または乱数生成に失敗しました。","ko":"암호화 또는 난수 생성에 실패했습니다.","fr":"Échec du chiffrement ou du générateur aléatoire.","ru":"Ошибка шифрования или генерации случайных данных.","ar":"فشل التشفير أو توليد الأرقام العشوائية.","tr":"Şifreleme veya rastgele sayı üretimi başarısız."},
  "cut": {"zh":"剪切","en":"Cut","ja":"カット","ko":"잘라내기","fr":"Couper","ru":"Вырезать","ar":"قص","tr":"Kes"},
  "dark": {"zh":"深色","en":"Dark","ja":"ダーク","ko":"어둡게","fr":"Sombre","ru":"Тёмное","ar":"داكن","tr":"Koyu"},
  "destination": {"zh":"保存到","en":"Save to","ja":"保存先","ko":"저장 위치","fr":"Destination","ru":"Сохранить в","ar":"الحفظ في","tr":"Kayıt yeri"},
  "difference": {"zh":"与目标相差","en":"Difference from target","ja":"目標との差","ko":"목표와의 차이","fr":"Écart à la cible","ru":"Отклонение от цели","ar":"الفرق عن الهدف","tr":"Hedeften fark"},
  "document_encryption": {"zh":"ZIP 加密会使 Office 文档无法直接打开。","en":"ZIP encryption prevents direct opening in Office.","ja":"ZIP 暗号化では Office 文書を直接開けなくなります。","ko":"ZIP 암호화를 사용하면 Office에서 문서를 직접 열 수 없습니다.","fr":"Le chiffrement ZIP empêche l’ouverture directe dans Office.","ru":"ZIP-шифрование препятствует прямому открытию в Office.","ar":"تشفير ZIP يمنع الفتح المباشر في Office.","tr":"ZIP şifrelemesi Office'te doğrudan açmayı engeller."},
  "document_invalid": {"zh":"Office ZIP 文档损坏或缺少必需 OPC 部件。","en":"Invalid Office ZIP document or missing required OPC parts.","ja":"Office ZIP 文書が破損しているか、必要な OPC 部品がありません。","ko":"Office ZIP 문서가 손상되었거나 필수 OPC 부분이 없습니다.","fr":"Document ZIP Office endommagé ou parties OPC manquantes.","ru":"Повреждён ZIP-документ Office или отсутствуют части OPC.","ar":"مستند Office ZIP تالف أو تنقصه أجزاء OPC مطلوبة.","tr":"Office ZIP belgesi bozuk veya gerekli OPC parçaları eksik."},
  "document_method": {"zh":"不支持该文档 ZIP 的加密或压缩方式。","en":"Unsupported document ZIP encryption or compression method.","ja":"文書内 ZIP の暗号化または圧縮方式に未対応です。","ko":"문서 ZIP의 암호화 또는 압축 방식을 지원하지 않습니다.","fr":"Chiffrement ou méthode ZIP du document non pris en charge.","ru":"Шифрование или метод ZIP документа не поддерживается.","ar":"تشفير المستند أو طريقة ZIP غير مدعومة.","tr":"Belgenin ZIP şifrelemesi veya yöntemi desteklenmiyor."},
  "document_signed": {"zh":"暂不重写带数字签名的 OPC 文档。","en":"Rewriting digitally signed OPC documents is not supported.","ja":"デジタル署名付き OPC 文書の書き換えには未対応です。","ko":"디지털 서명된 OPC 문서의 재작성을 지원하지 않습니다.","fr":"La réécriture des documents OPC signés n’est pas prise en charge.","ru":"Перезапись подписанных OPC-документов не поддерживается.","ar":"إعادة كتابة مستندات OPC الموقعة غير مدعومة.","tr":"İmzalı OPC belgelerinin yeniden yazılması desteklenmiyor."},
  "donate": {"zh":"投喂…","en":"Support…","ja":"作者を支援…","ko":"후원…","fr":"Soutenir…","ru":"Поддержать…","ar":"دعم المؤلف…","tr":"Destekle…"},
  "donate_hint": {"zh":"微信 / 支付宝扫码投喂。完全自愿，不影响任何功能。","en":"Scan with WeChat / Alipay. Entirely voluntary; all features remain available.","ja":"WeChat / Alipay で読み取れます。支援は任意で、機能制限はありません。","ko":"WeChat / Alipay로 스캔하세요. 후원은 자율이며 모든 기능을 사용할 수 있습니다.","fr":"Scannez avec WeChat / Alipay. Soutien facultatif, toutes les fonctions restent disponibles.","ru":"Сканируйте через WeChat / Alipay. Поддержка добровольная, все функции доступны.","ar":"امسح عبر WeChat / Alipay. الدعم اختياري وجميع الميزات متاحة.","tr":"WeChat / Alipay ile tarayın. Destek isteğe bağlıdır; tüm özellikler açıktır."},
  "donate_offline": {"zh":"二维码内置于程序，打开此页无需联网。","en":"The image is embedded; opening this page needs no network.","ja":"画像は内蔵されており、通信は不要です。","ko":"이미지가 내장되어 있어 인터넷이 필요 없습니다.","fr":"Image intégrée, aucune connexion nécessaire.","ru":"Изображение встроено, подключение не требуется.","ar":"الصورة مضمّنة ولا تتطلب اتصالاً.","tr":"Görsel gömülüdür; bağlantı gerekmez."},
  "donate_title": {"zh":"投喂作者","en":"Support the author","ja":"作者を支援","ko":"제작자 후원","fr":"Soutenir l’auteur","ru":"Поддержать автора","ar":"دعم المؤلف","tr":"Geliştiriciyi destekle"},
  "done": {"zh":"已生成","en":"Created","ja":"生成済み","ko":"생성됨","fr":"Créé","ru":"Создано","ar":"تم الإنشاء","tr":"Oluşturuldu"},
  "drop_hint": {"zh":"将文件或文件夹拖到这里\n也可以使用上方的添加按钮","en":"Drop files or folders here\nor use the Add buttons above","ja":"ファイルやフォルダーをここにドロップ\nまたは上の追加ボタンを使用","ko":"파일이나 폴더를 여기에 놓거나\n위의 추가 버튼을 사용하세요","fr":"Déposez des fichiers ou dossiers ici\nou utilisez les boutons d’ajout","ru":"Перетащите файлы или папки сюда\nили нажмите кнопку добавления","ar":"أفلت الملفات أو المجلدات هنا\nأو استخدم أزرار الإضافة","tr":"Dosya veya klasörleri buraya bırakın\nya da yukarıdaki ekleme düğmelerini kullanın"},
  "duplicate": {"zh":"输入存在重名的归档路径。","en":"Duplicate archive member name.","ja":"アーカイブ内のパスが重複しています。","ko":"보관 파일 내 경로가 중복됩니다.","fr":"Chemin d’archive en double.","ru":"Повторяющийся путь в архиве.","ar":"مسار مكرر داخل الأرشيف.","tr":"Arşivde yinelenen yol."},
  "edit": {"zh":"编辑","en":"Edit","ja":"編集","ko":"편집","fr":"Édition","ru":"Правка","ar":"تحرير","tr":"Düzen"},
  "empty_encryption": {"zh":"当前 7z 加密不能保护只有空文件和目录的归档。","en":"Current 7z encryption cannot protect an archive containing only empty entries.","ja":"空の項目だけの 7z は暗号化できません。","ko":"빈 항목만 있는 7z는 암호화할 수 없습니다.","fr":"Impossible de chiffrer un 7z ne contenant que des entrées vides.","ru":"Нельзя зашифровать 7z только с пустыми элементами.","ar":"لا يمكن تشفير 7z يحتوي على عناصر فارغة فقط.","tr":"Yalnızca boş öğeler içeren 7z şifrelenemez."},
  "encryption": {"zh":"当前格式不支持所选加密方式。","en":"The selected encryption is unavailable for this format.","ja":"この暗号化方式には対応していません。","ko":"선택한 암호화를 지원하지 않습니다.","fr":"Chiffrement indisponible pour ce format.","ru":"Выбранное шифрование недоступно.","ar":"التشفير المحدد غير متاح لهذه الصيغة.","tr":"Seçilen şifreleme bu biçimde kullanılamaz."},
  "encryption_label": {"zh":"密码保护","en":"Encryption","ja":"暗号化","ko":"암호화","fr":"Chiffrement","ru":"Шифрование","ar":"التشفير","tr":"Şifreleme"},
  "estimate": {"zh":"体积预估","en":"Size estimate","ja":"サイズ予測","ko":"예상 크기","fr":"Estimation","ru":"Оценка размера","ar":"الحجم المتوقع","tr":"Boyut tahmini"},
  "file_name": {"zh":"名称","en":"Name","ja":"名前","ko":"이름","fr":"Nom","ru":"Имя","ar":"الاسم","tr":"Ad"},
  "files": {"zh":"输入文件与文件夹","en":"Files and folders","ja":"ファイルとフォルダー","ko":"파일 및 폴더","fr":"Fichiers et dossiers","ru":"Файлы и папки","ar":"الملفات والمجلدات","tr":"Dosya ve klasörler"},
  "filesystem": {"zh":"文件系统操作失败。","en":"Filesystem operation failed.","ja":"ファイルシステム操作に失敗しました。","ko":"파일 시스템 작업에 실패했습니다.","fr":"Échec de l’opération sur le système de fichiers.","ru":"Ошибка файловой системы.","ar":"فشلت عملية نظام الملفات.","tr":"Dosya sistemi işlemi başarısız."},
  "folder": {"zh":"文件夹","en":"Folder","ja":"フォルダー","ko":"폴더","fr":"Dossier","ru":"Папка","ar":"مجلد","tr":"Klasör"},
  "format": {"zh":"该格式尚未实现。","en":"This format is not implemented.","ja":"未対応の形式です。","ko":"지원하지 않는 형식입니다.","fr":"Format non pris en charge.","ru":"Формат не поддерживается.","ar":"الصيغة غير مدعومة.","tr":"Biçim desteklenmiyor."},
  "format_label": {"zh":"归档格式","en":"Archive format","ja":"アーカイブ形式","ko":"보관 형식","fr":"Format d’archive","ru":"Формат архива","ar":"صيغة الأرشيف","tr":"Arşiv biçimi"},
  "format_short": {"zh":"格式","en":"Format","ja":"形式","ko":"형식","fr":"Format","ru":"Формат","ar":"الصيغة","tr":"Biçim"},
  "help_intro": {"zh":"添加文件，选择输出格式并设定目标比例或大小，再预估或生成。\n比例 = 产物字节 / 原始字节 × 100。每个块都承载真实数据。\nOffice 格式重编码一个现有文档的内部 ZIP。\n33100% 是单层原始 DEFLATE 流的旧粗估。","en":"Add files, select an output format and a target ratio or size, then preview or create.\nRatio = output bytes / original bytes × 100. Every block carries real data.\nOffice formats reencode the internal ZIP of one existing document.\n33100% is an older coarse estimate for a single raw DEFLATE stream.","ja":"ファイルを追加し、出力形式と目標の比率またはサイズを選択して予測または生成します。\n比率 = 出力バイト / 元バイト × 100。各ブロックは実データを含みます。\nOffice 形式は既存文書1つの内部 ZIP を再符号化します。\n33100% は単層の生 DEFLATE ストリームについての従来の概算です。","ko":"파일을 추가하고 출력 형식과 목표 비율 또는 크기를 선택한 뒤 미리 보거나 생성하세요.\n비율 = 출력 바이트 / 원본 바이트 × 100. 각 블록에는 실제 데이터가 있습니다.\nOffice 형식은 기존 문서 하나의 내부 ZIP을 다시 인코딩합니다.\n33100%는 단일 원시 DEFLATE 스트림에 대한 이전의 대략적인 추정치입니다.","fr":"Ajoutez des fichiers, choisissez le format de sortie et le rapport cible ou la taille cible, puis estimez ou créez.\nRapport = octets de sortie / octets d’origine × 100. Chaque bloc porte des données réelles.\nLes formats Office réencodent le ZIP interne d’un document existant.\n33100 % est une ancienne estimation pour un flux DEFLATE brut unique.","ru":"Добавьте файлы, выберите формат вывода и задайте целевое отношение или размер, затем оцените или создайте архив.\nОтношение = байты выхода / исходные байты × 100. Каждый блок содержит реальные данные.\nФорматы Office перекодируют внутренний ZIP одного существующего документа.\n33100% — прежняя приблизительная оценка для одного потока DEFLATE без обёртки.","ar":"أضف الملفات واختر صيغة الإخراج وحدد النسبة أو الحجم المستهدف، ثم قدّر الحجم أو أنشئ الملف.\nالنسبة = بايتات الناتج / البايتات الأصلية × 100. كل كتلة تحتوي على بيانات فعلية.\nصيغ Office تعيد ترميز ZIP الداخلي لمستند موجود واحد.\n33100% هو تقدير تقريبي سابق لتدفق DEFLATE خام واحد.","tr":"Dosya ekleyin, çıktı biçimini ve hedef oranı veya boyutu seçin, ardından hesaplayın veya oluşturun.\nOran = çıktı baytı / özgün bayt × 100. Her blok gerçek veri içerir.\nOffice biçimleri, mevcut tek bir belgenin iç ZIP'ini yeniden kodlar.\n%33100 tek bir ham DEFLATE akışı için önceki yaklaşık tahmindir."},
  "help_menu": {"zh":"使用说明","en":"Help","ja":"使い方","ko":"도움말","fr":"Aide","ru":"Справка","ar":"المساعدة","tr":"Yardım"},
  "input_budget": {"zh":"输入（含 TAR 外壳）超出预算。","en":"Input, including TAR framing, exceeds the budget.","ja":"入力が指定された上限を超えます。","ko":"입력이 지정한 제한을 초과했습니다.","fr":"L’entrée dépasse la limite choisie.","ru":"Ввод превышает заданный лимит.","ar":"المدخلات تتجاوز الحد المحدد.","tr":"Girdi belirlenen sınırı aşıyor."},
  "input_required": {"zh":"请添加输入文件或文件夹。","en":"Add at least one input file or folder.","ja":"入力を追加してください。","ko":"입력을 추가하세요.","fr":"Ajoutez au moins un fichier ou dossier.","ru":"Добавьте файл или папку.","ar":"أضف ملفاً أو مجلداً واحداً على الأقل.","tr":"En az bir dosya veya klasör ekleyin."},
  "input_type": {"zh":"输入不是普通文件或目录。","en":"Input is not a regular file or directory.","ja":"入力は通常のファイルまたはフォルダーではありません。","ko":"일반 파일이나 폴더가 아닙니다.","fr":"L’entrée n’est ni un fichier ordinaire ni un dossier.","ru":"Ввод не является обычным файлом или папкой.","ar":"المدخل ليس ملفاً عادياً أو مجلداً.","tr":"Girdi normal bir dosya veya klasör değil."},
  "internal": {"zh":"内部长度校验失败。","en":"Internal size check failed.","ja":"内部サイズ検証に失敗しました。","ko":"내부 크기 검증에 실패했습니다.","fr":"Échec du contrôle de taille interne.","ru":"Ошибка внутренней проверки размера.","ar":"فشل التحقق الداخلي من الحجم.","tr":"İç boyut denetimi başarısız."},
  "item_count": {"zh":"已添加 {count} 项","en":"{count} items","ja":"{count} 件","ko":"{count}개 항목","fr":"{count} éléments","ru":"Элементов: {count}","ar":"عدد العناصر: {count}","tr":"{count} öğe"},
  "language": {"zh":"语言","en":"Language","ja":"言語","ko":"언어","fr":"Langue","ru":"Язык","ar":"اللغة","tr":"Dil"},
  "light": {"zh":"浅色","en":"Light","ja":"ライト","ko":"밝게","fr":"Clair","ru":"Светлое","ar":"فاتح","tr":"Açık"},
  "link": {"zh":"不读取符号链接、联接或重解析点。","en":"Symbolic links, junctions and reparse points are not read.","ja":"シンボリックリンクやジャンクションは読み込みません。","ko":"심볼릭 링크 및 재분석 지점은 읽지 않습니다.","fr":"Les liens symboliques et points d’analyse ne sont pas lus.","ru":"Символические ссылки и точки повторной обработки не читаются.","ar":"لا تُقرأ الروابط الرمزية أو نقاط إعادة التحليل.","tr":"Sembolik bağlantılar ve yeniden ayrıştırma noktaları okunmaz."},
  "location": {"zh":"所在位置","en":"Location","ja":"場所","ko":"위치","fr":"Emplacement","ru":"Расположение","ar":"الموقع","tr":"Konum"},
  "maximum": {"zh":"最大化","en":"Maximize","ja":"最大化","ko":"최대화","fr":"Maximiser","ru":"Максимум","ar":"الحد الأقصى","tr":"En büyük"},
  "maximum_short": {"zh":"最大化","en":"Maximize","ja":"Maximize","ko":"Maximize","fr":"Maximize","ru":"Maximize","ar":"Maximize","tr":"Maximize"},
  "missing": {"zh":"输入路径不存在。","en":"Input path does not exist.","ja":"入力パスが存在しません。","ko":"입력 경로가 없습니다.","fr":"Le chemin d’entrée n’existe pas.","ru":"Входной путь не существует.","ar":"مسار المدخل غير موجود.","tr":"Girdi yolu mevcut değil."},
  "mtime_custom": {"zh":"自定义时间","en":"Custom time","ja":"カスタム日時","ko":"사용자 지정 시간","fr":"Date personnalisée","ru":"Своё время","ar":"وقت مخصص","tr":"Özel zaman"},
  "mtime_custom_short": {"zh":"指定时间","en":"Timestamp","ja":"指定日時","ko":"지정 시간","fr":"Horodatage","ru":"Дата и время","ar":"التاريخ والوقت","tr":"Tarih ve saat"},
  "mtime_fixed": {"zh":"固定 (1980-01-01)","en":"Fixed (1980-01-01)","ja":"固定 (1980-01-01)","ko":"고정 (1980-01-01)","fr":"Fixe (1980-01-01)","ru":"Фикс. (1980-01-01)","ar":"ثابت (1980-01-01)","tr":"Sabit (1980-01-01)"},
  "mtime_invalid": {"zh":"修改时间格式无效，请使用 YYYY-MM-DD HH:MM:SS（1980–2099）。","en":"Invalid modification time; use YYYY-MM-DD HH:MM:SS (1980–2099).","ja":"更新日時の形式が正しくありません。YYYY-MM-DD HH:MM:SS（1980–2099）で入力してください。","ko":"수정 시간 형식이 올바르지 않습니다. YYYY-MM-DD HH:MM:SS (1980–2099) 형식을 사용하세요.","fr":"Date de modification invalide ; utilisez AAAA-MM-JJ HH:MM:SS (1980–2099).","ru":"Неверный формат времени; используйте ГГГГ-ММ-ДД ЧЧ:ММ:СС (1980–2099).","ar":"تنسيق وقت التعديل غير صالح؛ استخدم YYYY-MM-DD HH:MM:SS (1980–2099).","tr":"Geçersiz değiştirme zamanı; YYYY-MM-DD HH:MM:SS (1980–2099) kullanın."},
  "mtime_now": {"zh":"当前系统时间","en":"System time","ja":"現在のシステム時刻","ko":"현재 시스템 시간","fr":"Heure du système","ru":"Текущее время","ar":"وقت النظام الحالي","tr":"Sistem zamanı"},
  "mtime_short": {"zh":"修改时间","en":"Modified time","ja":"更新日時","ko":"수정 시간","fr":"Date de modif.","ru":"Время изм.","ar":"وقت التعديل","tr":"Dosya zamanı"},
  "mtime_source": {"zh":"源文件时间","en":"Source file time","ja":"元ファイルの日時","ko":"원본 파일 시간","fr":"Date du fichier","ru":"Время файла","ar":"وقت الملف الأصلي","tr":"Kaynak dosya zamanı"},
  "name": {"zh":"名称无法安全写入跨平台归档。","en":"The name cannot be safely stored in a portable archive.","ja":"移植可能なアーカイブに使用できない名前です。","ko":"이식 가능한 보관 파일에 사용할 수 없는 이름입니다.","fr":"Nom incompatible avec une archive portable.","ru":"Имя несовместимо с переносимым архивом.","ar":"الاسم غير صالح لأرشيف متعدد المنصات.","tr":"Ad, taşınabilir bir arşiv için uygun değil."},
  "none": {"zh":"不加密","en":"None","ja":"なし","ko":"없음","fr":"Aucun","ru":"Нет","ar":"بدون","tr":"Yok"},
  "not_applicable": {"zh":"不适用","en":"N/A","ja":"対象外","ko":"해당 없음","fr":"Sans objet","ru":"Неприменимо","ar":"غير منطبق","tr":"Uygulanamaz"},
  "number": {"zh":"请输入有效数值，并检查互斥选项。","en":"Enter a valid number and check mutually exclusive options.","ja":"有効な数値とオプションを指定してください。","ko":"올바른 숫자와 옵션을 입력하세요.","fr":"Vérifiez les nombres et les options incompatibles.","ru":"Проверьте числа и несовместимые параметры.","ar":"تحقق من الأرقام والخيارات المتعارضة.","tr":"Sayıları ve çakışan seçenekleri kontrol edin."},
  "open_folder": {"zh":"打开输出目录","en":"Open output folder","ja":"出力フォルダーを開く","ko":"출력 폴더 열기","fr":"Ouvrir le dossier","ru":"Открыть папку","ar":"فتح مجلد الناتج","tr":"Çıktı klasörünü aç"},
  "original": {"zh":"原始数据","en":"Original data","ja":"元データ","ko":"원본 데이터","fr":"Données initiales","ru":"Исходные данные","ar":"البيانات الأصلية","tr":"Özgün veri"},
  "original_short": {"zh":"原始大小","en":"Original size","ja":"元のサイズ","ko":"원본 크기","fr":"Taille initiale","ru":"Исходный размер","ar":"الحجم الأصلي","tr":"Özgün boyut"},
  "output_budget": {"zh":"预计产物超出输出预算。","en":"Estimated output exceeds the budget.","ja":"予測出力が指定された上限を超えます。","ko":"예상 출력이 지정한 제한을 초과했습니다.","fr":"La sortie estimée dépasse la limite choisie.","ru":"Ожидаемый выход превышает заданный лимит.","ar":"الناتج المتوقع يتجاوز الحد المحدد.","tr":"Tahmini çıktı belirlenen sınırı aşıyor."},
  "output_exists": {"zh":"目标已存在，请使用新文件名。","en":"Destination exists; choose a new filename.","ja":"出力先が存在します。別の名前を指定してください。","ko":"대상이 이미 있습니다. 다른 이름을 사용하세요.","fr":"La destination existe ; choisissez un autre nom.","ru":"Файл уже существует; выберите другое имя.","ar":"الملف الهدف موجود؛ اختر اسماً آخر.","tr":"Hedef mevcut; başka bir ad seçin."},
  "output_parent": {"zh":"输出目录不存在。","en":"Output directory does not exist.","ja":"出力フォルダーが存在しません。","ko":"출력 폴더가 없습니다.","fr":"Le dossier de destination n’existe pas.","ru":"Выходная папка не существует.","ar":"مجلد الناتج غير موجود.","tr":"Çıktı klasörü mevcut değil."},
  "output_required": {"zh":"请选择输出文件。","en":"Select an output file.","ja":"出力ファイルを選択してください。","ko":"출력 파일을 선택하세요.","fr":"Choisissez un fichier de destination.","ru":"Выберите выходной файл.","ar":"اختر ملفاً للناتج.","tr":"Çıktı dosyası seçin."},
  "password_label": {"zh":"密码（不保存）","en":"Password (never saved)","ja":"パスワード（保存しません）","ko":"비밀번호 (저장 안 함)","fr":"Mot de passe (non enregistré)","ru":"Пароль (не сохраняется)","ar":"كلمة المرور (لا تُحفظ)","tr":"Parola (kaydedilmez)"},
  "password_length": {"zh":"密码最多 1024 个 UTF-8 字节。","en":"Password is limited to 1024 UTF-8 bytes.","ja":"パスワードは UTF-8 で1024バイトまでです。","ko":"비밀번호는 UTF-8 기준 최대 1024바이트입니다.","fr":"Mot de passe limité à 1024 octets UTF-8.","ru":"Пароль ограничен 1024 байтами UTF-8.","ar":"الحد الأقصى لكلمة المرور 1024 بايت UTF-8.","tr":"Parola en fazla 1024 UTF-8 baytı olabilir."},
  "password_not_saved": {"zh":"密码不会保存","en":"Password is not saved","ja":"パスワードは保存しません","ko":"비밀번호는 저장되지 않습니다","fr":"Le mot de passe n’est pas enregistré","ru":"Пароль не сохраняется","ar":"لا تُحفظ كلمة المرور","tr":"Parola kaydedilmez"},
  "password_required": {"zh":"请提供非空密码。","en":"A nonempty password is required.","ja":"空でないパスワードを入力してください。","ko":"비밀번호를 입력하세요.","fr":"Un mot de passe non vide est requis.","ru":"Требуется непустой пароль.","ar":"كلمة مرور غير فارغة مطلوبة.","tr":"Boş olmayan bir parola gereklidir."},
  "password_short": {"zh":"密码","en":"Password","ja":"パスワード","ko":"비밀번호","fr":"Mot de passe","ru":"Пароль","ar":"كلمة المرور","tr":"Parola"},
  "paste": {"zh":"粘贴","en":"Paste","ja":"ペースト","ko":"붙여넣기","fr":"Coller","ru":"Вставить","ar":"لصق","tr":"Yapıştır"},
  "planned": {"zh":"预计产物","en":"Estimated archive","ja":"出力予測","ko":"예상 출력","fr":"Archive estimée","ru":"Ожидаемый архив","ar":"الناتج المتوقع","tr":"Tahmini çıktı"},
  "preview": {"zh":"计算预计体积","en":"Preview size","ja":"Preview size","ko":"Preview size","fr":"Preview size","ru":"Preview size","ar":"Preview size","tr":"Preview size"},
  "preview_short": {"zh":"预估体积","en":"Preview size","ja":"サイズを予測","ko":"크기 미리 보기","fr":"Estimer","ru":"Оценить размер","ar":"تقدير الحجم","tr":"Boyutu hesapla"},
  "quit": {"zh":"退出","en":"Quit","ja":"終了","ko":"종료","fr":"Quitter","ru":"Выйти из","ar":"إنهاء","tr":"Çık"},
  "ratio_brief": {"zh":"300% = 原始体积的 3 倍","en":"300% = 3× the original size","ja":"300% = 元のサイズの3倍","ko":"300% = 원본 크기의 3배","fr":"300 % = 3× la taille initiale","ru":"300% = втрое больше исходного","ar":"300% = ثلاثة أضعاف الحجم الأصلي","tr":"%300 = özgün boyutun 3 katı"},
  "ratio_note": {"zh":"300% = 约三倍体积；实际值受格式与块数约束。","en":"300% = about 3× the original size; formats use discrete block sizes.","ja":"300% = about 3× the original size; formats use discrete block sizes.","ko":"300% = about 3× the original size; formats use discrete block sizes.","fr":"300% = about 3× the original size; formats use discrete block sizes.","ru":"300% = about 3× the original size; formats use discrete block sizes.","ar":"300% = about 3× the original size; formats use discrete block sizes.","tr":"300% = about 3× the original size; formats use discrete block sizes."},
  "read": {"zh":"无法读取源文件。","en":"Cannot read a source file.","ja":"入力ファイルを読み込めません。","ko":"원본 파일을 읽을 수 없습니다.","fr":"Impossible de lire la source.","ru":"Не удалось прочитать источник.","ar":"تعذر قراءة الملف المصدر.","tr":"Kaynak dosya okunamıyor."},
  "ready": {"zh":"添加文件或拖入窗口，然后计算预计体积。","en":"Add or drop files, then preview the size.","ja":"Add or drop files, then preview the size.","ko":"Add or drop files, then preview the size.","fr":"Add or drop files, then preview the size.","ru":"Add or drop files, then preview the size.","ar":"Add or drop files, then preview the size.","tr":"Add or drop files, then preview the size."},
  "ready_short": {"zh":"就绪 · 选择文件后可预估体积或生成归档。","en":"Ready · Add files to preview or create an archive.","ja":"準備完了 · ファイルを追加してください。","ko":"준비됨 · 파일을 추가하세요.","fr":"Prêt · Ajoutez des fichiers.","ru":"Готово · Добавьте файлы.","ar":"جاهز · أضف الملفات.","tr":"Hazır · Dosya ekleyin."},
  "remove": {"zh":"移除选中","en":"Remove selected","ja":"選択項目を削除","ko":"선택 항목 제거","fr":"Retirer la sélection","ru":"Убрать выбранное","ar":"إزالة المحدد","tr":"Seçilenleri kaldır"},
  "remove_short": {"zh":"移除","en":"Remove","ja":"削除","ko":"제거","fr":"Retirer","ru":"Убрать","ar":"إزالة","tr":"Kaldır"},
  "repository_label": {"zh":"公开仓库：Henglie/Evihcra","en":"Public repository: Henglie/Evihcra","ja":"公開リポジトリ：Henglie/Evihcra","ko":"공개 저장소: Henglie/Evihcra","fr":"Dépôt public : Henglie/Evihcra","ru":"Открытый репозиторий: Henglie/Evihcra","ar":"المستودع العام: Henglie/Evihcra","tr":"Açık depo: Henglie/Evihcra"},
  "resource_missing": {"zh":"内置资源读取失败，请重新构建程序。","en":"Cannot load the embedded resource. Please rebuild the application.","ja":"内蔵リソースを読み込めません。","ko":"내장 리소스를 읽을 수 없습니다.","fr":"Impossible de charger la ressource intégrée.","ru":"Не удалось загрузить встроенный ресурс.","ar":"تعذر تحميل المورد المضمّن.","tr":"Gömülü kaynak yüklenemedi."},
  "result": {"zh":"生成结果","en":"Archive result","ja":"生成結果","ko":"생성 결과","fr":"Résultat","ru":"Результат","ar":"النتيجة","tr":"Sonuç"},
  "select_all": {"zh":"全选","en":"Select All","ja":"すべてを選択","ko":"모두 선택","fr":"Tout sélectionner","ru":"Выделить всё","ar":"تحديد الكل","tr":"Tümünü Seç"},
  "settings": {"zh":"设置","en":"Settings","ja":"設定","ko":"설정","fr":"Paramètres","ru":"Настройки","ar":"الإعدادات","tr":"Ayarlar"},
  "single_document": {"zh":"请选择一个现有 Office 文档。","en":"Select one existing Office document.","ja":"Office 文書を1つ選択してください。","ko":"Office 문서 하나를 선택하세요.","fr":"Sélectionnez un seul document Office.","ru":"Выберите один документ Office.","ar":"اختر مستند Office واحداً.","tr":"Tek bir Office belgesi seçin."},
  "single_file": {"zh":"该格式仅接受单文件；目录或多文件请选择 tar.gz / tar.xz / tar.zlib / tar.br。","en":"This format accepts one file; use tar.gz / tar.xz / tar.zlib / tar.br for folders or multiple files.","ja":"単一ファイルのみ対応。複数入力には TAR 形式を使用してください。","ko":"단일 파일만 지원합니다. 여러 입력은 TAR 조합을 사용하세요.","fr":"Un seul fichier accepté ; utilisez TAR pour plusieurs entrées.","ru":"Допустим один файл; для нескольких используйте TAR.","ar":"يُقبل ملف واحد؛ استخدم TAR لمدخلات متعددة.","tr":"Tek dosya kabul edilir; çoklu girdi için TAR kullanın."},
  "size": {"zh":"大小","en":"Size","ja":"サイズ","ko":"크기","fr":"Taille","ru":"Размер","ar":"الحجم","tr":"Boyut"},
  "size_brief": {"zh":"指定目标产物大小；实际值受格式约束","en":"Target archive size; formats use discrete sizes","ja":"目標出力サイズを指定。実際のサイズは形式の制約を受けます","ko":"목표 출력 크기를 지정합니다. 실제 크기는 형식 제약을 따릅니다","fr":"Taille d’archive visée ; les formats utilisent des tailles discrètes","ru":"Целевой размер архива; форматы используют дискретные размеры","ar":"حجم الأرشيف المستهدف؛ تخضع الأحجام الفعلية لقيود الصيغة","tr":"Hedef arşiv boyutu; gerçek boyut biçim kısıtlarına bağlıdır"},
  "size_overflow": {"zh":"产物大小超出格式或系统可表示的范围。","en":"The result exceeds the representable size of the format or filesystem interface.","ja":"形式またはシステムで表現できるサイズを超えます。","ko":"형식 또는 시스템이 표현할 수 있는 크기를 초과했습니다.","fr":"La taille dépasse les capacités du format ou du système.","ru":"Размер превышает возможности формата или системы.","ar":"الحجم يتجاوز نطاق الصيغة أو النظام.","tr":"Boyut, biçim veya sistemin temsil aralığını aşıyor."},
  "source_changed": {"zh":"读取期间源文件已变化，任务终止。","en":"A source file changed while being read; task stopped.","ja":"読み込み中に入力が変更されました。処理を中止しました。","ko":"읽는 동안 원본이 변경되어 작업을 중지했습니다.","fr":"La source a changé pendant la lecture ; traitement arrêté.","ru":"Источник изменился при чтении; обработка остановлена.","ar":"تغير المصدر أثناء القراءة؛ أُوقفت المهمة.","tr":"Kaynak okunurken değişti; işlem durduruldu."},
  "subtitle": {"zh":"把文件压得更大，每一字节都有来处。","en":"Larger archives. Every byte has a purpose.","ja":"すべてのバイトに意味がある、大きなアーカイブ。","ko":"모든 바이트에 의미가 있는 더 큰 보관 파일.","fr":"Des archives plus grandes, sans octets inutiles.","ru":"Архивы больше. Каждый байт имеет смысл.","ar":"أرشيفات أكبر. لكل بايت غرض.","tr":"Daha büyük arşivler. Her baytın bir amacı var."},
  "system": {"zh":"跟随系统","en":"System","ja":"システムに従う","ko":"시스템 설정","fr":"Système","ru":"Системное","ar":"حسب النظام","tr":"Sistem"},
  "target_label": {"zh":"目标比例 (%)","en":"Target ratio (%)","ja":"目標比率 (%)","ko":"목표 비율 (%)","fr":"Rapport visé (%)","ru":"Целевой размер (%)","ar":"النسبة المستهدفة (%)","tr":"Hedef oran (%)"},
  "target_short": {"zh":"比例 (%)","en":"Ratio (%)","ja":"比率 (%)","ko":"비율 (%)","fr":"Rapport (%)","ru":"Размер (%)","ar":"النسبة (%)","tr":"Oran (%)"},
  "target_size_label": {"zh":"目标体积","en":"Target size","ja":"目標サイズ","ko":"목표 크기","fr":"Taille cible","ru":"Целевой размер","ar":"الحجم المستهدف","tr":"Hedef boyut"},
  "target_unit": {"zh":"目标单位","en":"Target unit","ja":"目標の単位","ko":"목표 단위","fr":"Unité cible","ru":"Единица цели","ar":"وحدة الهدف","tr":"Hedef birimi"},
  "target_value": {"zh":"目标","en":"Target","ja":"目標","ko":"목표","fr":"Cible","ru":"Цель","ar":"الهدف","tr":"Hedef"},
  "theme_label": {"zh":"外观","en":"Theme","ja":"外観","ko":"테마","fr":"Apparence","ru":"Оформление","ar":"المظهر","tr":"Görünüm"},
  "tolerance": {"zh":"可达结果与目标的差值超出指定容差，未创建文件。","en":"The attainable result is outside the requested tolerance. No file was created.","ja":"算出結果と目標との差が許容範囲を超えています。ファイルは作成されませんでした。","ko":"계산 결과와 목표의 차이가 허용 오차를 초과했습니다. 파일이 생성되지 않았습니다.","fr":"L’écart à la cible dépasse la tolérance. Aucun fichier n’a été créé.","ru":"Отклонение от цели превышает допуск. Файл не создан.","ar":"الفرق بين النتيجة والهدف يتجاوز هامش السماح. لم يُنشأ ملف.","tr":"Sonuç ile hedef arasındaki fark toleransı aşıyor. Dosya oluşturulmadı."},
  "undefined_ratio": {"zh":"空输入的比例无定义","en":"Ratio is undefined for empty input","ja":"空入力の比率は未定義です","ko":"빈 입력의 비율은 정의되지 않습니다","fr":"Rapport indéfini pour une entrée vide","ru":"Для пустого ввода отношение не определено","ar":"النسبة غير معرّفة للمدخلات الفارغة","tr":"Boş girdi için oran tanımsızdır"},
  "unicode": {"zh":"文本不是有效的 UTF-8。","en":"Text is not valid UTF-8.","ja":"無効な UTF-8 テキストです。","ko":"유효하지 않은 UTF-8 텍스트입니다.","fr":"Texte UTF-8 invalide.","ru":"Некорректный текст UTF-8.","ar":"نص UTF-8 غير صالح.","tr":"Geçersiz UTF-8 metni."},
  "unused_password": {"zh":"提供了密码，但尚未启用加密。","en":"A password was supplied without enabling encryption.","ja":"パスワードがありますが暗号化が無効です。","ko":"암호화가 꺼져 있지만 비밀번호가 입력되었습니다.","fr":"Mot de passe fourni sans chiffrement.","ru":"Пароль задан без включения шифрования.","ar":"أُدخلت كلمة مرور دون تفعيل التشفير.","tr":"Şifreleme açılmadan parola sağlandı."},
  "version_label": {"zh":"版本","en":"Version","ja":"バージョン","ko":"버전","fr":"Version","ru":"Версия","ar":"الإصدار","tr":"Sürüm"},
  "worker_failed": {"zh":"无法启动处理线程，请稍后重试。","en":"Could not start the worker. Please try again.","ja":"処理スレッドを開始できません。再試行してください。","ko":"작업 스레드를 시작할 수 없습니다. 다시 시도하세요.","fr":"Impossible de démarrer le traitement. Réessayez.","ru":"Не удалось запустить обработку. Повторите попытку.","ar":"تعذر بدء المعالجة. أعد المحاولة.","tr":"İşlem başlatılamadı. Yeniden deneyin."},
  "working": {"zh":"正在处理…","en":"Working…","ja":"処理中…","ko":"처리 중…","fr":"Traitement…","ru":"Обработка…","ar":"جارٍ العمل…","tr":"İşleniyor…"},
  "write": {"zh":"写入失败，请检查空间和权限。","en":"Write failed; check free space and permissions.","ja":"書き込みに失敗しました。空き容量と権限を確認してください。","ko":"쓰기 실패. 여유 공간과 권한을 확인하세요.","fr":"Échec d’écriture ; vérifiez l’espace et les droits.","ru":"Ошибка записи; проверьте место и права.","ar":"فشلت الكتابة؛ تحقق من المساحة والأذونات.","tr":"Yazma başarısız; alanı ve izinleri kontrol edin."},
  "zip_password_ascii": {"zh":"为保证解压兼容，ZIP 密码目前限 ASCII 可打印字符；中文密码请使用 7z AES-256。","en":"For portable extraction, ZIP passwords currently require printable ASCII; use 7z AES-256 for Unicode passwords.","ja":"ZIP パスワードは印字可能 ASCII のみです。Unicode は 7z AES-256 を使用してください。","ko":"ZIP 비밀번호는 출력 가능한 ASCII만 지원합니다. 유니코드는 7z AES-256을 사용하세요.","fr":"ZIP : ASCII imprimable requis ; utilisez 7z AES-256 pour Unicode.","ru":"Для ZIP нужен печатный ASCII; для Unicode используйте 7z AES-256.","ar":"كلمات مرور ZIP تتطلب ASCII قابلاً للطباعة؛ استخدم 7z AES-256 ليونيكود.","tr":"ZIP parolası yazdırılabilir ASCII olmalıdır; Unicode için 7z AES-256 kullanın."},
  "zipcrypto_short": {"zh":"ZipCrypto（弱保护）","en":"ZipCrypto (weak)","ja":"ZipCrypto（弱い保護）","ko":"ZipCrypto (취약)","fr":"ZipCrypto (faible)","ru":"ZipCrypto (слабая защита)","ar":"ZipCrypto (حماية ضعيفة)","tr":"ZipCrypto (zayıf)"},
};

type WebStrings = Record<string, string>;

const en: WebStrings = {
  web_install: "Install app",
  web_local_note: "Everything runs locally in your browser. No files are uploaded.",
  web_target_percent: "Percentage",
  web_target_size_title: "Target Size",
  web_exact_size: "Exact Size",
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
  web_drop_here: "Drop files or folders here",
  web_drop_empty: "Empty folders are preserved when dropped.",
  web_running_hint: "Large archives may take a while. Everything stays on this device.",
  web_retry: "Try again",
  web_core_missing: "The WebAssembly core is not built. Run npm run build:wasm first.",
  web_download_ready: "Your archive is ready.",
  web_decode_ready: "The decoded file is ready.",
  web_verified: "The Brotli stream is valid and complete.",
  web_bytes: "bytes",
  web_commit: "Commit",
  web_build_time: "Build Time (UTC)",
  web_upstream_notice: "Upstream NOTICE",
  web_disclaimer:
    "Evihcra-web is an independent community project. It is not affiliated with, endorsed by, or maintained by the original Evihcra project.",
  repository_label: "Public Repository",
  author_line: "Authors: Henglie / EternalBlaze, Hanxiang",
  web_help_guide: `1. Add files or folders. You can also drag and drop them here.
2. Choose an archive format and optional codec, encryption, and timestamps.
3. Set a target ratio, an exact size, Maximize, or Pure.
4. Click "Preview size" to check the planned result, then "Create archive".
5. Large outputs are limited by your browser's available storage.

Bloatli: drop a .br or .tar.br file in the panel below to verify or decompress it.

Everything runs locally — no files are uploaded. ZIP passwords require printable ASCII; use 7z AES-256 for Unicode passwords.`,
};

const zh: WebStrings = {
  web_install: "安装应用",
  web_local_note: "所有处理都在浏览器本地完成，文件不会上传。",
  web_target_percent: "比例",
  web_target_size_title: "目标大小",
  web_exact_size: "精确大小",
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
  web_drop_here: "将文件或文件夹拖放到这里",
  web_drop_empty: "拖入时会保留空文件夹。",
  web_running_hint: "大文件可能需要一些时间，数据始终留在此设备。",
  web_retry: "重试",
  web_core_missing: "WebAssembly 核心尚未构建，请先运行 npm run build:wasm。",
  web_download_ready: "产物已准备好。",
  web_decode_ready: "解压文件已准备好。",
  web_verified: "Brotli 数据流完整有效。",
  web_bytes: "字节",
  web_commit: "提交",
  web_build_time: "构建时间（UTC）",
  web_upstream_notice: "上游 NOTICE",
  web_disclaimer:
    "Evihcra-web 是独立的社区项目，与原始 Evihcra 项目无隶属关系，也未获得其认可或维护。",
  repository_label: "公开仓库",
  author_line: "作者：恒烈 / Henglie / EternalBlaze、Hanxiang",
  web_help_guide: `1. 添加文件或文件夹，也可以直接拖放到此处。
2. 选择归档格式，并按需设置编码、加密和时间。
3. 选择目标比例、精确大小、最大化或纯净模式。
4. 点击“预估体积”查看计划结果，再点击“生成不压缩包”。
5. 大文件的产物受浏览器可用存储空间限制。

Bloatli：将 .br 或 .tar.br 文件放入下方面板即可校验或解压。

所有处理均在本地完成，文件不会上传。ZIP 密码仅支持可打印 ASCII；中文密码请使用 7z AES-256。`,
};

const ja: WebStrings = {
  web_install: "アプリをインストール",
  web_local_note: "処理はすべてブラウザ内で完結し、ファイルはアップロードされません。",
  web_target_percent: "比率",
  web_target_size_title: "目標サイズ",
  web_exact_size: "正確なサイズ",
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
  web_drop_here: "ファイルまたはフォルダーをここにドロップ",
  web_drop_empty: "ドロップした空フォルダーも保持されます。",
  web_running_hint: "大きなファイルは時間がかかる場合があります。データは端末内に留まります。",
  web_retry: "再試行",
  web_core_missing: "WebAssembly コアが未ビルドです。npm run build:wasm を実行してください。",
  web_download_ready: "アーカイブの準備ができました。",
  web_decode_ready: "解凍ファイルの準備ができました。",
  web_verified: "Brotli ストリームは有効で完全です。",
  web_bytes: "バイト",
  web_commit: "コミット",
  web_build_time: "ビルド時刻 (UTC)",
  web_upstream_notice: "上流 NOTICE",
  web_disclaimer:
    "Evihcra-web は独立したコミュニティプロジェクトです。元の Evihcra プロジェクトとは提携しておらず、承認や保守も受けていません。",
  repository_label: "公開リポジトリ",
  author_line: "作者：Henglie / EternalBlaze、Hanxiang",
  web_help_guide: `1. ファイルまたはフォルダーを追加します。ここへのドラッグ＆ドロップも可能です。
2. アーカイブ形式を選び、必要に応じてコーデック・暗号化・日時を設定します。
3. 目標比率、正確なサイズ、最大化、ピュアのいずれかを選択します。
4. 「サイズを予測」で結果を確認し、「アーカイブを生成」をクリックします。
5. 大きな出力はブラウザの空き容量によって制限されます。

Bloatli：下のパネルに .br / .tar.br を追加すると検証または解凍できます。

処理はすべてローカルで行われ、ファイルはアップロードされません。ZIP パスワードは印字可能 ASCII のみです。Unicode は 7z AES-256 を使用してください。`,
};

const ko: WebStrings = {
  web_install: "앱 설치",
  web_local_note: "모든 처리는 브라우저에서 이루어지며 파일은 업로드되지 않습니다.",
  web_target_percent: "비율",
  web_target_size_title: "목표 크기",
  web_exact_size: "정확한 크기",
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
  web_drop_here: "파일이나 폴더를 여기에 놓으세요",
  web_drop_empty: "끌어다 놓은 빈 폴더도 유지됩니다.",
  web_running_hint: "큰 파일은 시간이 걸릴 수 있습니다. 데이터는 이 기기에만 남습니다.",
  web_retry: "다시 시도",
  web_core_missing: "WebAssembly 코어가 빌드되지 않았습니다. npm run build:wasm을 실행하세요.",
  web_download_ready: "아카이브가 준비되었습니다.",
  web_decode_ready: "압축 해제된 파일이 준비되었습니다.",
  web_verified: "Brotli 스트림이 유효하고 완전합니다.",
  web_bytes: "바이트",
  web_commit: "커밋",
  web_build_time: "빌드 시간 (UTC)",
  web_upstream_notice: "업스트림 NOTICE",
  web_disclaimer:
    "Evihcra-web은 독립적인 커뮤니티 프로젝트이며 원래 Evihcra 프로젝트와 제휴, 보증 또는 유지 관리 관계가 없습니다.",
  repository_label: "공개 저장소",
  author_line: "작성자: Henglie / EternalBlaze, Hanxiang",
  web_help_guide: `1. 파일이나 폴더를 추가합니다. 여기로 끌어다 놓아도 됩니다.
2. 보관 형식을 선택하고 필요하면 코덱, 암호화, 시간을 설정합니다.
3. 목표 비율, 정확한 크기, 최대화 또는 순수 모드 중 하나를 선택합니다.
4. "크기 예측"으로 결과를 확인한 뒤 "아카이브 생성"을 클릭합니다.
5. 큰 출력은 브라우저의 사용 가능한 저장 공간에 따라 제한됩니다.

Bloatli: 아래 패널에 .br 또는 .tar.br 파일을 추가하면 검증하거나 압축 해제할 수 있습니다.

모든 처리는 로컬에서 이루어지며 파일은 업로드되지 않습니다. ZIP 비밀번호는 출력 가능한 ASCII만 지원합니다. 유니코드는 7z AES-256을 사용하세요.`,
};

const fr: WebStrings = {
  web_install: "Installer l’app",
  web_local_note: "Tout s'exécute dans votre navigateur. Aucun fichier n'est envoyé.",
  web_target_percent: "Pourcentage",
  web_target_size_title: "Taille cible",
  web_exact_size: "Taille exacte",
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
  web_drop_here: "Déposez des fichiers ou des dossiers ici",
  web_drop_empty: "Les dossiers vides déposés sont conservés.",
  web_running_hint: "Les archives volumineuses peuvent prendre du temps. Tout reste sur cet appareil.",
  web_retry: "Réessayer",
  web_core_missing: "Le cœur WebAssembly n'est pas construit. Lancez npm run build:wasm.",
  web_download_ready: "Votre archive est prête.",
  web_decode_ready: "Le fichier décompressé est prêt.",
  web_verified: "Le flux Brotli est valide et complet.",
  web_bytes: "octets",
  web_commit: "Commit",
  web_build_time: "Date de compilation (UTC)",
  web_upstream_notice: "NOTICE d’origine",
  web_disclaimer:
    "Evihcra-web est un projet communautaire indépendant. Il n'est ni affilié, ni approuvé, ni maintenu par le projet Evihcra d'origine.",
  repository_label: "Dépôt public",
  author_line: "Auteurs : Henglie / EternalBlaze, Hanxiang",
  web_help_guide: `1. Ajoutez des fichiers ou des dossiers. Le glisser-déposer fonctionne aussi.
2. Choisissez un format, puis éventuellement le codec, le chiffrement et les dates.
3. Sélectionnez un rapport cible, une taille exacte, Maximiser ou Pur.
4. Cliquez sur « Prévisualiser la taille », puis sur « Créer l’archive ».
5. Les gros résultats sont limités par l’espace de stockage du navigateur.

Bloatli : déposez un fichier .br ou .tar.br dans le panneau ci-dessous pour le vérifier ou le décompresser.

Tout s’exécute localement ; aucun fichier n’est envoyé. Les mots de passe ZIP doivent être en ASCII imprimable ; utilisez 7z AES-256 pour Unicode.`,
};

const ru: WebStrings = {
  web_install: "Установить приложение",
  web_local_note: "Всё выполняется в браузере. Файлы никуда не отправляются.",
  web_target_percent: "Процент",
  web_target_size_title: "Целевой размер",
  web_exact_size: "Точный размер",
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
  web_drop_here: "Перетащите файлы или папки сюда",
  web_drop_empty: "Пустые папки при перетаскивании сохраняются.",
  web_running_hint: "Большие архивы могут создаваться долго. Данные остаются на устройстве.",
  web_retry: "Повторить",
  web_core_missing: "Ядро WebAssembly не собрано. Запустите npm run build:wasm.",
  web_download_ready: "Архив готов.",
  web_decode_ready: "Распакованный файл готов.",
  web_verified: "Поток Brotli корректен и полон.",
  web_bytes: "байт",
  web_commit: "Коммит",
  web_build_time: "Время сборки (UTC)",
  web_upstream_notice: "NOTICE оригинала",
  web_disclaimer:
    "Evihcra-web — независимый общественный проект. Он не связан с оригинальным проектом Evihcra, не одобрен им и не поддерживается им.",
  repository_label: "Публичный репозиторий",
  author_line: "Авторы: Henglie / EternalBlaze, Hanxiang",
  web_help_guide: `1. Добавьте файлы или папки. Перетаскивание тоже поддерживается.
2. Выберите формат архива и при необходимости кодек, шифрование и время.
3. Укажите целевой процент, точный размер, «Максимум» или «Чистый».
4. Нажмите «Оценить размер», затем «Создать архив».
5. Размер результата ограничен свободным местом в браузере.

Bloatli: перетащите файл .br или .tar.br в панель ниже, чтобы проверить или распаковать его.

Всё выполняется локально; файлы не отправляются. Пароли ZIP должны быть печатным ASCII; для Unicode используйте 7z AES-256.`,
};

const ar: WebStrings = {
  web_install: "تثبيت التطبيق",
  web_local_note: "تتم كل المعالجة داخل متصفحك. لا يتم رفع أي ملفات.",
  web_target_percent: "النسبة",
  web_target_size_title: "الحجم المستهدف",
  web_exact_size: "حجم دقيق",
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
  web_drop_here: "أسقط الملفات أو المجلدات هنا",
  web_drop_empty: "يتم الحفاظ على المجلدات الفارغة عند إسقاطها.",
  web_running_hint: "قد تستغرق الأرشيفات الكبيرة وقتًا. تبقى البيانات على هذا الجهاز.",
  web_retry: "إعادة المحاولة",
  web_core_missing: "لم يتم بناء نواة WebAssembly. شغّل npm run build:wasm أولًا.",
  web_download_ready: "أرشيفك جاهز.",
  web_decode_ready: "الملف المفكوك جاهز.",
  web_verified: "تدفق Brotli صالح وكامل.",
  web_bytes: "بايت",
  web_commit: "الالتزام",
  web_build_time: "وقت البناء (UTC)",
  web_upstream_notice: "إشعار المشروع الأصلي",
  web_disclaimer:
    "‏Evihcra-web مشروع مجتمعي مستقل، وليس تابعًا لمشروع Evihcra الأصلي ولا معتمدًا أو مُدارًا منه.",
  repository_label: "المستودع العام",
  author_line: "المؤلفون: Henglie / EternalBlaze، Hanxiang",
  web_help_guide: `1. أضف الملفات أو المجلدات، ويمكنك سحبها وإفلاتها هنا.
2. اختر صيغة الأرشيف، ثم الترميز والتشفير والوقت حسب الحاجة.
3. حدّد النسبة المستهدفة أو الحجم الدقيق أو الحد الأقصى أو الوضع النقي.
4. اضغط "تقدير الحجم" لمراجعة الناتج ثم "إنشاء الأرشيف".
5. يتحدد حجم الناتج الكبير بمساحة التخزين المتاحة في المتصفح.

Bloatli: أضف ملف .br أو .tar.br إلى اللوحة أدناه للتحقق منه أو فك ضغطه.

تتم كل المعالجة محليًا ولا تُرفع الملفات. تتطلب كلمات مرور ZIP أحرف ASCII قابلة للطباعة؛ استخدم 7z AES-256 لليونيكود.`,
};

const tr: WebStrings = {
  web_install: "Uygulamayı yükle",
  web_local_note: "Her şey tarayıcınızda çalışır. Dosyalar yüklenmez.",
  web_target_percent: "Yüzde",
  web_target_size_title: "Hedef Boyut",
  web_exact_size: "Tam Boyut",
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
  web_drop_here: "Dosyaları veya klasörleri buraya bırakın",
  web_drop_empty: "Sürüklenen boş klasörler korunur.",
  web_running_hint: "Büyük arşivler zaman alabilir. Veriler bu cihazda kalır.",
  web_retry: "Yeniden dene",
  web_core_missing: "WebAssembly çekirdeği derlenmemiş. Önce npm run build:wasm çalıştırın.",
  web_download_ready: "Arşiviniz hazır.",
  web_decode_ready: "Açılan dosya hazır.",
  web_verified: "Brotli akışı geçerli ve eksiksiz.",
  web_bytes: "bayt",
  web_commit: "Commit",
  web_build_time: "Derleme Zamanı (UTC)",
  web_upstream_notice: "Üst proje NOTICE",
  web_disclaimer:
    "Evihcra-web bağımsız bir topluluk projesidir. Orijinal Evihcra projesine bağlı değildir; onun tarafından onaylanmaz veya sürdürülmez.",
  repository_label: "Genel Depo",
  author_line: "Yazarlar: Henglie / EternalBlaze, Hanxiang",
  web_help_guide: `1. Dosya veya klasör ekleyin. Sürükle-bırak da çalışır.
2. Arşiv biçimini, isteğe bağlı kodlayıcıyı, şifrelemeyi ve zamanı seçin.
3. Hedef oran, tam boyut, En Büyük veya Saf modunu seçin.
4. "Boyutu tahmin et" ile sonucu kontrol edin, ardından "Arşiv oluştur"a tıklayın.
5. Büyük çıktılar tarayıcının kullanılabilir depolamasıyla sınırlıdır.

Bloatli: .br veya .tar.br dosyasını aşağıdaki panele bırakarak doğrulayın veya açın.

Her şey yerel çalışır; dosyalar yüklenmez. ZIP parolaları yazdırılabilir ASCII olmalıdır; Unicode için 7z AES-256 kullanın.`,
};

const WEB_STRINGS: Record<string, WebStrings> = { en, zh, ja, ko, fr, ru, ar, tr };

const ALIASES: Record<string, string> = {
  maximum_short: "maximum",
  preview: "preview_short",
  ready: "ready_short",
  ratio_note: "ratio_brief",
};

export class I18n {
  private names: Record<string, string> = {};
  languages: string[] = [...FALLBACK_LANGUAGES];
  language = "en";

  setLanguages(languages: string[], names: Record<string, string>): void {
    if (languages.length) this.languages = languages;
    this.names = { ...names };
  }

  displayName(language: string): string {
    return this.names[language] || language.toUpperCase();
  }

  has(key: string): boolean {
    const resolved = ALIASES[key] ?? key;
    return Boolean(
      WEB_STRINGS[this.language]?.[resolved] ??
        CORE_STRINGS[resolved]?.[this.language] ??
        WEB_STRINGS.en?.[resolved] ??
        CORE_STRINGS[resolved]?.en,
    );
  }

  t(key: string, vars?: Record<string, string | number>): string {
    const resolved = ALIASES[key] ?? key;
    const web = WEB_STRINGS[this.language] || WEB_STRINGS.en;
    let value =
      web?.[resolved] ??
      CORE_STRINGS[resolved]?.[this.language] ??
      WEB_STRINGS.en?.[resolved] ??
      CORE_STRINGS[resolved]?.en ??
      resolved;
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
