/* ===== a.js arabic language ===== */
/**
 * Lampa: Arabic interface language plugin (code "ar", label العربية).
 *
 * Install: Lampa > Settings > Extensions > Add extension, paste this file URL, restart Lampa.
 * Then: Settings > Interface > Language > العربية (Lampa restarts itself).
 *
 * Table: 1473 keys, translated from the Russian table embedded in
 * sunic007/lampa-samsung 2.4.57 (Lampa core). Registers via Lampa.Lang.addCodes + AddTranslation.
 */
(function () {
  'use strict';

  if (typeof window === "undefined" || !window.Lampa || !Lampa.Lang) return;

  var AR = {
    lang_choice_title: "مرحباً",
    lang_choice_subtitle: "اختر لغتك",
    more: "المزيد",
    show_more: "عرض المزيد",
    more_results: "عرض نتائج أكثر",
    loading: "جار التحميل",
    nofind_movie: "لم يتم العثور على الفيلم.",
    noname: "بلا عنوان",
    nochoice: "غير محدد",
    cancel: "إلغاء",
    confirm: "تأكيد",
    sure: "هل أنت متأكد؟",
    nodata: "لا توجد بيانات",
    back: "رجوع",
    ready: "تم",
    close_app_modal: "هل تريد فعلاً الخروج من التطبيق؟",
    connected_seeds: "متصل",
    search: "بحث",
    search_input: "أدخل النص",
    search_empty: "سجل البحث فارغ.",
    search_delete: "يسار - حذف",
    search_start_typing: "ابدأ بكتابة نص للبحث.",
    search_searching: "جار البحث...",
    search_start: "بدء البحث",
    search_nofound: "لا نتائج تطابق بحثك.",
    global_search: "بحث شامل",
    full_genre: "النوع",
    full_production: "الإنتاج",
    full_date_of_release: "تاريخ الإصدار",
    full_budget: "الميزانية",
    full_countries: "الدول",
    full_like: "المفضلة",
    full_torrents: "التورنت",
    full_trailers: "المقاطع الدعائية",
    full_detail: "التفاصيل",
    full_notext: "بدون وصف.",
    full_series_release: "صدور الحلقات",
    full_next_episode: "التالية",
    full_episode_days_left: "الأيام المتبقية",
    full_trailer_official: "رسمي",
    full_trailer_no_official: "غير رسمي",
    full_season: "الموسم",
    full_episode: "الحلقة",
    full_directing: "الإخراج",
    full_writing: "السيناريو",
    full_keywords: "الكلمات المفتاحية",
    full_crew: "الطاقم",
    full_editing: "المونتاج",
    full_creator: "المنشئ",
    settings_cub_sync: "المزامنة",
    settings_cub_sync_descr: "المزامنة مع خدمة CUB: مزامنة المفضلة وسجل المشاهدة والعلامات والأوقات.",
    settings_cub_account: "الحساب",
    settings_cub_logged_in_as: "متصل باسم",
    settings_cub_profile: "الملف الشخصي",
    settings_cub_sync_btn: "مزامنة",
    settings_cub_sync_btn_descr: "حفظ المفضلة المحلية في حساب CUB",
    settings_cub_backup: "نسخ احتياطي",
    settings_cub_backup_descr: "حفظ نسخة من البيانات أو تحميلها",
    settings_cub_logout: "تسجيل الخروج",
    settings_cub_signin: "تسجيل الدخول",
    settings_cub_not_specified: "غير محدد",
    settings_cub_password: "كلمة المرور",
    settings_cub_status: "الحالة",
    settings_cub_backup_import: "استيراد",
    settings_cub_backup_export: "تصدير",
    settings_cub_backup_export_descr: "حفظ الإعدادات في السحابة",
    settings_cub_backup_import_descr: "استعادة الإعدادات من السحابة",
    settings_cub_sync_filters: "مزامنة الفلاتر",
    settings_cub_sync_calendar: "مزامنة التقويم",
    settings_cub_sync_quality: "مزامنة علامات الجودة",
    settings_cub_sync_search: "مزامنة سجل البحث",
    settings_cub_sync_recomends: "مزامنة التوصيات",
    settings_cub_sync_timecodes: "مزامنة أوقات المشاهدة",
    settings_cub_signin_button: "تسجيل الدخول",
    settings_cub_domain: "النطاق الرئيسي",
    settings_input_links: "المفضلة",
    settings_interface_type: "النسخة الخفيفة",
    settings_interface_size: "حجم الواجهة",
    settings_interface_menu_always: "إظهار القائمة الجانبية دائماً",
    settings_interface_background: "الخلفية",
    settings_interface_background_use: "إظهار الخلفية",
    settings_interface_background_type: "نوع الخلفية",
    settings_interface_performance: "الأداء",
    settings_interface_animation: "الحركة",
    settings_interface_advanced_animation: "حركات متقدمة",
    settings_interface_animation_descr: "حركة البطاقات والمحتوى",
    settings_interface_attenuation: "التلاشي",
    settings_interface_attenuation_descr: "تلاشي تدريجي للبطاقات من الأعلى والأسفل",
    settings_interface_scroll: "نوع التمرير",
    settings_interface_view_card: "عرض البطاقات",
    settings_interface_view_card_descr: "تحميل البطاقات تدريجياً أثناء التمرير أو تحميلها كلها",
    settings_interface_lang: "لغة الواجهة",
    settings_interface_lang_reload: "يجب إعادة تشغيل التطبيق، اضغط «موافق» لإعادة التشغيل",
    settings_interface_card_interfice: "واجهة البطاقات",
    settings_interface_card_poster: "إظهار الملصق",
    settings_interface_card_cover: "إظهار الغلاف",
    settings_interface_card_reactions: "إظهار التفاعلات",
    settings_interface_glass: "الزجاج",
    settings_interface_glass_descr: "إظهار الواجهة بأسلوب زجاجي",
    settings_interface_glass_opacity: "شفافية الزجاج",
    settings_interface_black_style: "النمط الأسود",
    settings_interface_hide_outside_the_screen: "إخفاء البطاقات خارج الشاشة",
    settings_interface_hide_outside_the_screen_descr: "يسرّع عرض الواجهة ويحسّن الأداء",
    settings_interface_sound: "أصوات النظام",
    settings_interface_sound_play: "الانتقالات",
    settings_interface_sound_level: "مستوى الصوت",
    settings_main_account: "الحساب",
    settings_main_interface: "الواجهة",
    settings_main_player: "المشغل",
    settings_main_parser: "المحلل",
    settings_main_torrserver: "TorrServer",
    settings_main_plugins: "الملحقات",
    settings_main_rest: "أخرى",
    settings_rest_start: "صفحة البداية",
    settings_rest_start_descr: "الصفحة التي تظهر عند التشغيل",
    settings_rest_source: "المصدر",
    settings_rest_source_use: "المصدر الرئيسي",
    settings_rest_source_descr: "من أين تُؤخذ معلومات الأفلام",
    settings_rest_tmdb_lang: "لغة بيانات TMDB",
    settings_rest_tmdb_prox: "بروكسي TMDB",
    settings_rest_tmdb_prox_auto: "تفعيل البروكسي تلقائياً",
    settings_rest_tmdb_only_released: "إظهار الإصدارات فقط",
    settings_rest_tmdb_only_released_descr: "إخفاء الأفلام التي لا تزال في الصالات والمسلسلات قبل عرضها الأول",
    settings_rest_tmdb_posters: "دقة ملصقات TMDB",
    settings_rest_screensaver: "شاشة التوقف",
    settings_rest_screensaver_use: "إظهار شاشة التوقف عند الخمول",
    settings_rest_screensaver_type: "نوع شاشة التوقف",
    settings_rest_screensaver_time: "دقائق قبل تشغيل شاشة التوقف",
    settings_rest_helper: "التلميحات",
    settings_rest_helper_use: "إظهار التلميحات",
    settings_rest_helper_reset: "إظهار التلميحات من جديد",
    settings_rest_pages: "عدد الصفحات المحفوظة",
    settings_rest_pages_descr: "يحفظ الصفحات كما تركتها.",
    settings_rest_time: "إزاحة الوقت",
    settings_rest_navigation: "نوع التنقل",
    settings_rest_keyboard: "نوع لوحة المفاتيح",
    settings_rest_device: "اسم الجهاز",
    settings_rest_device_placeholder: "مثال: Lampa الخاصة بي",
    settings_rest_cache: "تفريغ الذاكرة المؤقتة",
    settings_rest_tmdb_example: "مثال:",
    settings_rest_tmdb_api_descr: "للحصول على البيانات",
    settings_rest_tmdb_image_descr: "للحصول على الصور",
    settings_rest_card_quality: "علامات الجودة",
    settings_rest_card_quality_descr: "إظهار علامات الجودة على البطاقات",
    settings_rest_card_episodes: "علامات الحلقات",
    settings_rest_card_episodes_descr: "إظهار علامات الحلقات على البطاقات",
    settings_rest_cache_images: "ذاكرة الصور",
    settings_rest_cache_images_descr: "تخزين الملصقات والخلفيات محلياً",
    settings_rest_protocol_use: "اتصال آمن",
    settings_rest_protocol_descr: "استخدام HTTPS",
    settings_rest_cache_only: "الذاكرة المؤقتة فقط",
    settings_rest_cache_only_descr: "ستُحفظ الإعدادات الأساسية",
    settings_rest_cache_all: "الذاكرة والبيانات",
    settings_rest_cache_all_descr: "ستُحذف كل الإعدادات والبيانات",
    settings_rest_cache_calculate: "المساحة المتبقية",
    settings_request_caching_use: "تخزين الطلبات مؤقتاً",
    settings_request_caching_descr: "حفظ ردود الخوادم مؤقتاً لتسريع التطبيق",
    settings_parser_use: "استخدام المحلل",
    settings_parser_use_descr: "بتفعيل هذا الخيار توافق على تحمل كامل المسؤولية عن استخدام روابط عامة لمشاهدة محتوى التورنت والإنترنت.",
    settings_parser_type: "نوع محلل التورنت",
    settings_parser_jackett_placeholder: "مثال: 192.168.x",
    settings_parser_jackett_link: "الرابط",
    settings_parser_jackett_link_descr: "رابط سكربت Jackett",
    settings_parser_prowlarr_link_descr: "رابط خادم Prowlarr",
    settings_parser_jackett_key_placeholder: "مثال: sa0sk83d..",
    settings_parser_jackett_key: "مفتاح API",
    settings_parser_jackett_key_descr: "موجود في Jackett",
    settings_parser_prowlarr_key_descr: "موجود في إعدادات Prowlarr ضمن القسم الرئيسي",
    settings_parser_torlook_type: "طريقة تحليل موقع TorLook",
    settings_parser_scraperapi_placeholder: "مثال: scraperapi.com",
    settings_parser_scraperapi_link: "رابط محلل المواقع",
    settings_parser_scraperapi_descr: "سجّل في scraperapi.com وأدخل الرابط api.scraperapi.com?api_key=...&url={q}<br>سيُرسل الموقع w41.torlook.info في {q}",
    settings_parser_search: "البحث",
    settings_parser_search_descr: "بأي لغة يتم البحث؟",
    settings_parser_in_search: "المحلل في البحث",
    settings_parser_in_search_descr: "إظهار النتائج في البحث؟",
    settings_parser_timeout_title: "مهلة المحلل",
    settings_parser_timeout_descr: "مدة الانتظار بالثواني لرد الخادم",
    settings_player_type: "نوع المشغل",
    settings_player_type_descr: "المشغل المستخدم لتشغيل الفيديو",
    settings_infuse_launch_mode: "التشغيل في Infuse",
    settings_infuse_launch_mode_descr: "ما يحدث عند فتح فيديو في Infuse. التورنت يُشغّل دائماً مباشرة",
    settings_infuse_launch_ask: "السؤال عند التشغيل",
    settings_infuse_launch_play: "تشغيل",
    settings_infuse_launch_save_and_play: "حفظ وتشغيل",
    settings_player_iptv_type: "مشغل IPTV",
    settings_player_iptv_type_descr: "المشغل المستخدم لقنوات IPTV",
    settings_player_torrent_type: "مشغل التورنت",
    settings_player_torrent_type_descr: "المشغل المستخدم لملفات التورنت",
    settings_player_torrent_gst_warning: "تنبيه المشغل بدون تحويل",
    settings_player_torrent_gst_warning_descr: "إظهار تنبيه عند تشغيل تورنت في المشغل المدمج إذا كان التحويل معطلاً أو غير متاح",
    settings_player_reset: "إعادة تعيين المشغل",
    settings_player_reset_descr: "يعيد ضبط مشغل أندرويد المحدد في التطبيق",
    settings_player_path: "مسار المشغل",
    settings_player_path_descr: "حدد مسار ملف المشغل التنفيذي",
    settings_player_external_header: "مشغل خارجي",
    settings_player_external_fullscreen: "التشغيل بملء الشاشة",
    settings_player_normalization: "تطبيع الصوت",
    settings_player_normalization_descr: "يوحّد مستوى الصوت: يخفض العالي ويرفع المنخفض.",
    settings_player_next_episode: "الحلقة التالية",
    settings_player_next_episode_descr: "الانتقال تلقائياً إلى الحلقة التالية عند انتهاء الحالية",
    settings_player_timecode: "استئناف المشاهدة",
    settings_player_timecode_descr: "المتابعة من آخر موضع مشاهدة",
    settings_player_scale: "طريقة التحجيم",
    settings_player_scale_descr: "كيفية حساب تحجيم الفيديو",
    settings_player_subs: "الترجمة",
    settings_player_subs_use: "تفعيل",
    settings_player_subs_use_descr: "تفعيل الترجمة دائماً بعد بدء الفيديو",
    settings_player_subs_lang: "لغة الترجمة",
    settings_player_subs_lang_descr: "أي ترجمة تُفعّل تلقائياً عند توفر عدة لغات",
    settings_param_subtitles_lang_auto: "لغة الواجهة",
    settings_player_subs_ass_mode: "تنسيق ASS",
    settings_player_subs_ass_mode_descr: "كيف تُعرض ترجمة ASS: بالتنسيق والمواضع أو كنص عادي",
    settings_param_subtitles_ass_mode_auto: "تلقائي",
    settings_param_subtitles_ass_mode_full: "كامل (libass)",
    settings_param_subtitles_ass_mode_simple: "مبسّط",
    settings_param_subtitles_ass_mode_text: "نص عادي",
    settings_player_subs_ass_fonts: "خطوط التورنت",
    settings_player_subs_ass_fonts_descr: "تحميل الخطوط من التورنت لترجمة ASS ليظهر النص كما أراده المؤلف",
    settings_player_subs_source: "مصدر ترجمة التورنت",
    settings_player_subs_source_descr: "من أين تُؤخذ الترجمة الخارجية من التورنت. وضع TorrServer يتطلب إصدار MatriX.147 أو أحدث. «مدمج» هي طريقة Lampa القديمة (مهجورة، بدون تنسيق ASS)",
    settings_param_subtitles_source_torserver: "TorrServer",
    settings_param_subtitles_source_legacy: "مدمج (مهجور)",
    settings_player_subs_torserver_version: "تعذّر الحصول على الترجمة من TorrServer. يتطلب إصدار MatriX.147 أو أحدث. تُستخدم الطريقة المدمجة",
    settings_player_subs_ass_readable: "وضوح حوارات ASS",
    settings_player_subs_ass_readable_descr: "تطبيق إعدادات ترجمة Lampa على الحوارات الرئيسية: الحجم والإطار والخلفية. لا تتغير اللوحات والأغاني والنصوص الموضّعة",
    settings_player_subs_size: "الحجم",
    settings_player_subs_size_descr: "حجم الترجمة على الشاشة",
    settings_player_subs_stroke_use: "استخدام الإطار",
    settings_player_subs_stroke_use_descr: "تُحاط الترجمة بإطار أسود لتحسين القراءة",
    settings_player_subs_backdrop_use: "استخدام الخلفية",
    settings_player_subs_backdrop_use_descr: "تظهر الترجمة على خلفية شبه شفافة لتحسين القراءة",
    settings_player_quality: "جودة الفيديو الافتراضية",
    settings_player_quality_descr: "الجودة المفضلة للمشاهدة",
    settings_player_hls_title: "معالجة بث .m3u8",
    settings_player_hls_descr: "لا تغيّر هذا الإعداد إن لم تكن تعرف الغرض منه.",
    settings_player_rewind_title: "القفز",
    settings_player_rewind_descr: "فترة القفز بالثواني",
    settings_player_launch_trailers: "مشغل المقاطع الدعائية",
    settings_plugins_notice: "يجب إعادة تشغيل التطبيق لتطبيق تغييرات الملحقات",
    settings_plugins_add: "إضافة ملحق",
    settings_plugins_add_descr: "لحذف ملحق مضاف اضغط مطولاً أو مرتين على زر (OK) عليه",
    settings_plugins_install: "تثبيت ملحق",
    settings_plugins_install_descr: "التثبيت من قائمة الملحقات المتاحة",
    settings_server_link: "استخدام الرابط",
    settings_server_links: "الروابط",
    settings_server_placeholder: "مثال: 192.168.x",
    settings_server_link_one: "الرابط الرئيسي",
    settings_server_link_one_descr: "الرابط الرئيسي لسكربت TorrServer",
    settings_server_link_two: "رابط إضافي",
    settings_server_link_two_descr: "رابط إضافي لسكربت TorrServer",
    settings_server_additionally: "إضافي",
    settings_server_client: "العميل المدمج",
    settings_server_client_descr: "استخدام عميل JS المدمج لـ TorrServer، وإلا يُشغّل عميل النظام.",
    settings_server_base: "الحفظ في قاعدة البيانات",
    settings_server_base_descr: "سيُضاف التورنت إلى قاعدة بيانات TorrServer",
    settings_server_preload: "استخدام ذاكرة التحميل المسبق",
    settings_server_preload_descr: "انتظار امتلاء ذاكرة التحميل المسبق في TorrServer قبل التشغيل",
    torrent_preload_seeds: "المصادر",
    torrent_preload_sec: "ث",
    settings_server_auth: "المصادقة",
    settings_server_password_use: "الدخول بكلمة المرور",
    settings_server_login: "اسم المستخدم",
    settings_server_password: "كلمة المرور",
    settings_server_not_specified: "غير محدد",
    settings_server_search_type: "نوع البحث",
    settings_server_search_type_descr: "أين يُبحث عن التورنت: rutor المدمج، أو فهارس Torznab في TorrServer، أو الاثنان.",
    settings_param_torrserver_search_rutor: "Rutor",
    settings_param_torrserver_search_torznab: "Torznab",
    settings_param_torrserver_search_both: "Rutor + Torznab",
    settings_server_gts: "التحويل",
    settings_server_gts_descr: "تحويل الفيديو تلقائياً إلى صيغة متوافقة عند الحاجة.",
    settings_server_tracktimecode: "تفعيل TrackTimecode",
    settings_server_tracktimecode_descr: "يحفظ تقدم مشاهدة الأفلام والمسلسلات على خادم TorrServer. يجب تفعيل هذا الخيار أيضاً في TorrServer.",
    settings_webos_launcher: "تشغيل التطبيق",
    settings_webos_launcher_add_device: "التثبيت كتطبيق بدء",
    settings_webos_launcher_remove_device: "الإزالة من تطبيقات البدء",
    settings_parental_control_param_time_always: "دائماً",
    settings_parental_control_param_time_once: "مرة واحدة",
    settings_parental_control_param_time_10: "بعد 10 دقائق",
    settings_parental_control_param_time_20: "بعد 20 دقيقة",
    settings_parental_control_param_time_30: "بعد 30 دقيقة",
    settings_parental_control_param_time_60: "بعد ساعة",
    settings_parental_control_param_time_120: "بعد ساعتين",
    settings_parental_control_change_pin: "تغيير رمز PIN",
    settings_parental_control_demand_title: "متى يُطلب",
    settings_parental_control_demand_descr: "المدة قبل طلب رمز PIN",
    settings_parental_control_enabled: "مفعّل",
    settings_parental_control_disabled: "معطّل",
    settings_parental_control_where: "أين يُطلب رمز PIN",
    settings_lgbt_content_block: "حجب محتوى LGBT",
    parental_control_input_new_code: "أدخل رمز PIN الجديد",
    parental_control_confirm_new_code: "أعد إدخال رمز PIN",
    parental_control_no_match_code: "رمز PIN لا يطابق السابق",
    parental_control_input_code: "أدخل رمز PIN",
    parental_control_input_error: "أدخلت رمز PIN خاطئاً",
    torent_nohash_reasons: "الأسباب",
    torent_nohash_reason_one: "لم يتمكن TorrServer من تحميل ملف التورنت",
    torent_nohash_reason_two: "رد TorrServer",
    torent_nohash_reason_three: "الرابط",
    torent_nohash_do: "ما العمل؟",
    torent_nohash_do_one: "تحقق من صحة إعداد Jackett",
    torent_nohash_do_two: "قد لا توفر المصادر الخاصة رابطاً مباشراً للملف",
    torent_nohash_do_three: "تأكد أن Jackett يستطيع تحميل الملف أيضاً",
    torent_nohash_do_four: "راسل مجموعة تلغرام: @lampa_group",
    torent_nohash_do_five: "حدد الفيلم والتورنت وأرفق صورة له إن أمكن",
    torrent_error_text: "تعذّر الاتصال بـ TorrServer. لنمر سريعاً على الأسباب المحتملة ونتحقق من كل شيء.",
    torrent_error_step_1: "هل TorrServer يعمل",
    torrent_error_step_2: "عنوان IP متغير",
    torrent_error_step_3: "البروتوكول والمنفذ",
    torrent_error_step_4: "الحجب بمضاد الفيروسات",
    torrent_error_step_5: "تحقق من التوفر",
    torrent_error_step_6: "لا يزال لا يعمل",
    torrent_error_info_1: "تأكد من تشغيل TorrServer على الجهاز المثبت عليه.",
    torrent_error_info_2: "خطأ شائع: تغيّر عنوان IP لجهاز TorrServer. تأكد أن العنوان الذي أدخلته - {ip} - يطابق عنوان الجهاز المثبت عليه TorrServer.",
    torrent_error_info_3: "للاتصال بـ TorrServer يجب إدخال البروتوكول http:// في البداية والمنفذ :8090 في النهاية. تأكد من ذكر المنفذ بعد عنوان IP، عنوانك الحالي - {ip}",
    torrent_error_info_4: "أمر شائع: قد يحجب مضاد الفيروسات أو الجدار الناري الوصول عبر IP، جرّب تعطيلهما.",
    torrent_error_info_5: "على أي جهاز آخر في نفس الشبكة، افتح العنوان {ip} في المتصفح وتحقق من توفر واجهة TorrServer.",
    torrent_error_info_6: "إذا استمر خطأ الاتصال بعد كل الفحوصات، أعد تشغيل TorrServer ومحول الإنترنت.",
    torrent_error_info_7: "إن لم تُحل المشكلة، راسل مجموعة تلغرام @lampa_group بالنص (Lampa لا يتصل بـ TorrServer بعد كل الفحوصات، العنوان الحالي {ip})",
    torrent_error_start: "بدء الفحص",
    torrent_error_nomatrix: "تعذّر تأكيد إصدار Matrix",
    torrent_error_made: "تم",
    torrent_error_from: "من",
    torrent_error_next: "التالي",
    torrent_error_complite: "إنهاء",
    torrent_error_connect: "خطأ الاتصال",
    torrent_error_check_no_auth: "استجاب الخادم للطلب لكن تعذّر اجتياز المصادقة",
    torrent_install_need: "TorrServer مطلوب",
    torrent_install_text: "TorrServer تطبيق يتيح مشاهدة محتوى ملفات التورنت مباشرة.<br><br>ستجد معلومات أوفى عن التثبيت في مجموعات تلغرام المذكورة أدناه.",
    torrent_install_contact: "مجموعات تلغرام",
    torrent_item_bitrate: "معدل البت",
    torrent_item_seeds: "المصادر",
    torrent_item_grabs: "الأقران",
    torrent_item_mb: "ميغابت/ث",
    torrent_serial_episode: "الحلقة",
    torrent_serial_season: "الموسم",
    torrent_serial_date: "الصدور",
    torrent_get_magnet: "جار جلب رابط magnet",
    torrent_remove_title: "حذف",
    torrent_remove_descr: "سيُحذف التورنت من قائمتك",
    torrent_parser_any_one: "الكل",
    torrent_parser_any_two: "الكل",
    torrent_parser_no_choice: "غير محدد",
    torrent_parser_yes: "نعم",
    torrent_parser_no: "لا",
    torrent_parser_quality: "الجودة",
    torrent_parser_subs: "الترجمة",
    torrent_parser_voice: "الدبلجة",
    torrent_parser_tracker: "المتتبع",
    torrent_parser_year: "السنة",
    torrent_parser_season: "الموسم",
    torrent_parser_sort_by_seeders: "حسب المصادر",
    torrent_parser_sort_by_size: "حسب الحجم",
    torrent_parser_sort_by_name: "حسب الاسم",
    torrent_parser_sort_by_tracker: "حسب المصدر",
    torrent_parser_sort_by_date: "حسب التاريخ",
    torrent_parser_sort_by_viewed: "المشاهد",
    torrent_parser_voice_dubbing: "دبلجة",
    torrent_parser_voice_polyphonic: "متعدد الأصوات",
    torrent_parser_voice_two: "صوتان",
    torrent_parser_voice_amateur: "هاوٍ",
    torrent_parser_reset: "إعادة ضبط الفلتر",
    torrent_parser_empty: "لم يتم الحصول على نتائج",
    torrent_parser_no_hash: "تعذّر الحصول على HASH، جرّب إعادة تحميل TorrServer",
    torrent_parser_added_to_mytorrents: "أضيف إلى «تورنتاتي»",
    torrent_parser_add_to_mytorrents: "إضافة إلى «تورنتاتي»",
    torrent_parser_label_title: "وضع علامة",
    torrent_parser_label_descr: "وضع علامة (تمت المشاهدة) على التورنت",
    torrent_parser_label_cancel_title: "إزالة العلامة",
    torrent_parser_label_cancel_descr: "إزالة علامة (تمت المشاهدة)",
    torrent_parser_timeout: "انتهت مدة الانتظار",
    torrent_parser_nofiles: "تعذّر استخراج ملفات مناسبة",
    torrent_parser_set_link: "حدد رابطاً للتحليل",
    torrent_parser_request_error: "خطأ في الطلب",
    torrent_parser_magnet_error: "تعذّر الحصول على رابط magnet",
    torrent_parser_no_responce: "المحلل لا يستجيب للطلب",
    torrent_parser_torlook_fallback_search_notification: "محلل Jackett غير متاح أو إعدادات الاتصال غير صحيحة. جار البحث في Torlook...",
    about_text: "التطبيق مجاني بالكامل ويستخدم روابط عامة للحصول على معلومات الفيديو والجديد والأفلام الشائعة وغيرها. كل المعلومات المتاحة تُستخدم لأغراض معرفية فقط، والتطبيق لا يستخدم خوادمه الخاصة لنشر المعلومات.",
    about_channel: "قناتنا",
    about_group: "المجموعة",
    about_version: "الإصدار",
    about_donate: "تبرع",
    title_watched: "شوهد",
    title_settings: "الإعدادات",
    title_collections: "مجموعات",
    title_company: "الشركة",
    title_actors: "الممثلون",
    title_actor: "ممثل",
    title_actress: "ممثلة",
    title_person: "شخص",
    title_persons: "الأشخاص",
    title_person_about: "عن الشخص",
    title_comments: "التعليقات",
    title_torrents: "التورنت",
    title_trailers: "المقاطع الدعائية",
    title_watch: "مشاهدة",
    title_error: "خطأ",
    title_links: "الروابط",
    title_choice: "اختيار",
    title_main: "الرئيسية",
    title_book: "المفضلة",
    title_like: "يعجبني",
    title_wath: "لاحقاً",
    title_look: "أشاهده",
    title_scheduled: "مجدول",
    episode_mark_watched: "وضع علامة كمشاهدة",
    episode_mark_unwatched: "إزالة علامة المشاهدة",
    title_viewed: "تمت المشاهدة",
    title_thrown: "متروك",
    title_continued: "يتبع",
    title_history: "سجل المشاهدة",
    title_mytorrents: "تورنتاتي",
    title_last: "الأخير",
    title_action: "إجراء",
    title_action_infuse: "إجراء Infuse",
    title_producer: "المخرج",
    title_collection: "المجموعة",
    title_recomendations: "التوصيات",
    title_similar: "مشابه",
    title_about: "عن التطبيق",
    title_timetable: "الجدول",
    title_relises: "الإصدارات الرقمية",
    title_catalog: "الكتالوج",
    title_category: "الفئة",
    title_parser: "المحلل",
    title_type: "النوع",
    title_menu: "القائمة",
    title_rating: "التقييم",
    title_country: "البلد",
    title_year: "السنة",
    title_genre: "النوع",
    title_filter: "فلتر",
    title_notice: "الإشعارات",
    title_files: "الملفات",
    title_now_watch: "يُشاهد الآن",
    title_latest: "أحدث الإضافات",
    title_continue: "متابعة المشاهدة",
    title_recomend_watch: "ننصح بالمشاهدة",
    title_new_episodes: "حلقات جديدة",
    title_popular: "الرائج",
    title_popular_movie: "أفلام رائجة",
    title_popular_tv: "مسلسلات رائجة",
    title_new_this_year: "جديد هذه السنة",
    title_hight_voite: "الأعلى تقييماً",
    title_new: "الجديد",
    title_trend_day: "رائج اليوم",
    title_trend_week: "رائج هذا الأسبوع",
    title_upcoming: "قريباً في الصالات",
    title_top_movie: "أفضل الأفلام",
    title_top_tv: "أفضل المسلسلات",
    title_tv_today: "اليوم على التلفاز",
    title_this_week: "هذا الأسبوع",
    title_in_top: "في المقدمة",
    title_out: "خروج",
    title_out_confirm: "نعم، خروج",
    title_continue_two: "متابعة",
    title_choice_language: "اختيار اللغة",
    title_subscribe: "اشتراك",
    title_subscribes: "الاشتراكات",
    title_unsubscribe: "إلغاء الاشتراك",
    title_language: "اللغة الأصلية",
    title_language_short: "اللغة",
    title_ongoing: "مستمر",
    title_pgrating: "تحديد العمر",
    title_card: "البطاقة",
    title_seasons: "المواسم",
    title_episodes: "الحلقات",
    title_rewiews: "المراجعات",
    title_channel: "القناة",
    title_in_high_quality: "بجودة عالية",
    title_author: "المؤلف",
    title_buffer: "المخزن المؤقت",
    title_upcoming_episodes: "أقرب الحلقات القادمة",
    title_recent_episodes: "الحلقات الصادرة حديثاً",
    title_reactions: "التفاعلات",
    title_last_year: "السنة الماضية",
    title_reset: "إعادة التشغيل",
    title_left: "المتبقي",
    title_parental_control: "الرقابة الأبوية",
    title_worth_rewatch: "يستحق إعادة المشاهدة",
    title_fire: "نار!",
    title_top_100: "أفضل 100",
    title_ai_assistant: "مساعد AI",
    title_facts: "حقائق طريفة",
    title_anons: "إعلان",
    title_developer: "المطوّر",
    title_navigation: "التنقل",
    title_page: "الصفحة",
    title_channels: "القنوات",
    title_best_of_2000: "ذهبيات 2000",
    title_best_of_2010: "نجاحات 2010",
    title_best_of_2015: "كلاسيكيات حديثة",
    title_comedy_of_2000: "ضحك 2000",
    title_comedy_of_2010: "فكاهة 2010",
    title_comedy_of_2015: "كوميديا حديثة",
    title_metadata: "البيانات الوصفية",
    title_moods: "الأمزجة",
    title_meta_violence: "العنف",
    title_meta_fear: "الخوف",
    title_meta_profanity: "اللغة",
    title_meta_sadness: "الحزن",
    title_meta_sex: "الجنس",
    title_meta_humor: "الفكاهة",
    title_meta_tension: "التوتر",
    title_meta_romance: "الرومانسية",
    title_meta_pace: "الإيقاع",
    title_meta_importance: "مشاهد مهمة",
    title_meta_action: "أكشن",
    reactions_none: "لا تفاعلات",
    reactions_fire: "ممتاز",
    reactions_nice: "جيد",
    reactions_think: "مقبول",
    reactions_bore: "ممل",
    reactions_shit: "سيئ",
    reactions_ready: "لقد أضفت تفاعلك بالفعل",
    reactions_ask_movie: "ما رأيك في الفيلم الذي شاهدته؟",
    reactions_ask_tv: "ما رأيك في المسلسل الذي شاهدته؟",
    subscribe_success: "تم الاشتراك بنجاح",
    subscribe_error: "حدث خطأ أثناء الاشتراك، جرّب لاحقاً",
    subscribe_noinfo: "تعذّر الحصول على المعلومات، جرّب لاحقاً",
    subscribe_info: "في قسم (الاشتراكات) ستظهر كل اشتراكاتك في الدبلجات. عند صدور حلقة جديدة بالدبلجة المختارة ستصلك إشعارات.",
    company_headquarters: "المقر",
    company_homepage: "الموقع",
    company_country: "البلد",
    country_ad: "أندورا",
    country_ae: "الإمارات",
    country_af: "أفغانستان",
    country_al: "ألبانيا",
    country_am: "أرمينيا",
    country_ao: "أنغولا",
    country_ar: "الأرجنتين",
    country_at: "النمسا",
    country_au: "أستراليا",
    country_aw: "أروبا",
    country_az: "أذربيجان",
    country_bа: "البوسنة والهرسك",
    country_bd: "بنغلاديش",
    country_be: "بلجيكا",
    country_bg: "بلغاريا",
    country_bh: "البحرين",
    country_bi: "بوروندي",
    country_bj: "بنين",
    country_bo: "بوليفيا",
    country_br: "البرازيل",
    country_bs: "جزر البهاما",
    country_bt: "بوتان",
    country_bw: "بوتسوانا",
    country_by: "بيلاروسيا",
    country_ca: "كندا",
    country_ch: "سويسرا",
    country_cl: "تشيلي",
    country_cm: "الكاميرون",
    country_cn: "الصين",
    country_co: "كولومبيا",
    country_cr: "كوستاريكا",
    country_cu: "كوبا",
    country_cv: "الرأس الأخضر",
    country_cy: "قبرص",
    country_cz: "التشيك",
    country_de: "ألمانيا",
    country_dj: "جيبوتي",
    country_dk: "الدنمارك",
    country_do: "الدومينيكان",
    country_dz: "الجزائر",
    country_ec: "الإكوادور",
    country_ee: "إستونيا",
    country_eg: "مصر",
    country_es: "إسبانيا",
    country_et: "إثيوبيا",
    country_fi: "فنلندا",
    country_fo: "جزر فارو",
    country_fr: "فرنسا",
    country_ga: "الغابون",
    country_gb: "المملكة المتحدة",
    country_ge: "جورجيا",
    country_gh: "غانا",
    country_gl: "غرينلاند",
    country_gp: "غوادلوب",
    country_gr: "اليونان",
    country_gt: "غواتيمالا",
    country_hk: "هونغ كونغ",
    country_hr: "كرواتيا",
    country_ht: "هايتي",
    country_hu: "هنغاريا",
    country_id: "إندونيسيا",
    country_ie: "أيرلندا",
    country_il: "إسرائيل",
    country_in: "الهند",
    country_iq: "العراق",
    country_ir: "إيران",
    country_is: "آيسلندا",
    country_it: "إيطاليا",
    country_jm: "جامايكا",
    country_jo: "الأردن",
    country_jp: "اليابان",
    country_ke: "كينيا",
    country_kg: "قيرغيزستان",
    country_kh: "كمبوديا",
    country_kp: "كوريا الشمالية",
    country_kr: "كوريا الجنوبية",
    country_kz: "كازاخستان",
    country_kw: "الكويت",
    country_la: "لاوس",
    country_lb: "لبنان",
    country_li: "ليختنشتاين",
    country_lk: "سريلانكا",
    country_lr: "ليبيريا",
    country_lt: "ليتوانيا",
    country_lu: "لوكسمبورغ",
    country_lv: "لاتفيا",
    country_ly: "ليبيا",
    country_ma: "المغرب",
    country_mc: "موناكو",
    country_md: "مولدوفا",
    country_me: "الجبل الأسود",
    country_mk: "مقدونيا",
    country_mm: "ميانمار",
    country_mn: "منغوليا",
    country_mo: "ماكاو",
    country_mt: "مالطا",
    country_mu: "موريشيوس",
    country_mv: "المالديف",
    country_mw: "مالاوي",
    country_mx: "المكسيك",
    country_my: "ماليزيا",
    country_mz: "موزمبيق",
    country_na: "ناميبيا",
    country_ne: "النيجر",
    country_ng: "نيجيريا",
    country_ni: "نيكاراغوا",
    country_nl: "هولندا",
    country_no: "النرويج",
    country_np: "نيبال",
    country_nz: "نيوزيلندا",
    country_om: "عُمان",
    country_pa: "بنما",
    country_pe: "بيرو",
    country_pg: "بابوا غينيا الجديدة",
    country_ph: "الفلبين",
    country_pk: "باكستان",
    country_pl: "بولندا",
    country_pr: "بورتوريكو",
    country_ps: "فلسطين",
    country_pt: "البرتغال",
    country_py: "باراغواي",
    country_qa: "قطر",
    country_ro: "رومانيا",
    country_rs: "صربيا",
    country_ru: "روسيا",
    country_rw: "رواندا",
    country_sa: "السعودية",
    country_sd: "السودان",
    country_se: "السويد",
    country_sg: "سنغافورة",
    country_si: "سلوفينيا",
    country_sk: "سلوفاكيا",
    country_sn: "السنغال",
    country_su: "الاتحاد السوفيتي",
    country_sv: "السلفادور",
    country_sy: "سوريا",
    country_th: "تايلاند",
    country_tj: "طاجيكستان",
    country_tm: "تركمانستان",
    country_tn: "تونس",
    country_tr: "تركيا",
    country_tw: "تايوان",
    country_tz: "تنزانيا",
    country_ua: "أوكرانيا",
    country_ug: "أوغندا",
    country_us: "الولايات المتحدة",
    country_uy: "أوروغواي",
    country_uz: "أوزبكستان",
    country_ve: "فنزويلا",
    country_vn: "فيتنام",
    country_ws: "ساموا",
    country_xk: "كوسوفو",
    country_ye: "اليمن",
    country_yu: "يوغوسلافيا",
    country_za: "جنوب أفريقيا",
    country_zm: "زامبيا",
    country_zw: "زيمبابوي",
    filter_clarify: "تحديد",
    filter_clarify_two: "تحديد البحث",
    filter_set_name: "تحديد العنوان",
    filter_sorted: "ترتيب",
    filter_filtred: "تصفية",
    filter_any: "الكل",
    filter_combinations: "التوليفات",
    filter_alt_names: "أسماء أخرى",
    filter_rating_from: "من",
    filter_rating_to: "إلى",
    filter_lang_af: "الأفريكانية",
    filter_lang_ar: "العربية",
    filter_lang_az: "الأذربيجانية",
    filter_lang_ba: "الباشكيرية",
    filter_lang_be: "البيلاروسية",
    filter_lang_bg: "البلغارية",
    filter_lang_bn: "البنغالية",
    filter_lang_bs: "البوسنية",
    filter_lang_ca: "الكتالانية",
    filter_lang_ce: "الشيشانية",
    filter_lang_cs: "التشيكية",
    filter_lang_da: "الدنماركية",
    filter_lang_de: "الألمانية",
    filter_lang_el: "اليونانية",
    filter_lang_en: "الإنجليزية",
    filter_lang_es: "الإسبانية",
    filter_lang_et: "الإستونية",
    filter_lang_fa: "الفارسية",
    filter_lang_fi: "الفنلندية",
    filter_lang_fr: "الفرنسية",
    filter_lang_ga: "الأيرلندية",
    filter_lang_gl: "الغاليسية",
    filter_lang_gn: "الغوارانية",
    filter_lang_he: "العبرية",
    filter_lang_hi: "الهندية",
    filter_lang_hr: "الكرواتية",
    filter_lang_hu: "الهنغارية",
    filter_lang_hy: "الأرمينية",
    filter_lang_id: "الإندونيسية",
    filter_lang_is: "الآيسلندية",
    filter_lang_it: "الإيطالية",
    filter_lang_ja: "اليابانية",
    filter_lang_ka: "الجورجية",
    filter_lang_kk: "الكازاخية",
    filter_lang_ko: "الكورية",
    filter_lang_ks: "الكشميرية",
    filter_lang_ku: "الكردية",
    filter_lang_ky: "القيرغيزية",
    filter_lang_lt: "الليتوانية",
    filter_lang_lv: "اللاتفية",
    filter_lang_mi: "الماورية",
    filter_lang_mk: "المقدونية",
    filter_lang_mn: "المنغولية",
    filter_lang_mt: "المالطية",
    filter_lang_ne: "النيبالية",
    filter_lang_nl: "الهولندية",
    filter_lang_no: "النرويجية",
    filter_lang_pa: "البنجابية",
    filter_lang_pl: "البولندية",
    filter_lang_ps: "البشتوية",
    filter_lang_pt: "البرتغالية",
    filter_lang_ro: "الرومانية",
    filter_lang_ru: "الروسية",
    filter_lang_si: "السنهالية",
    filter_lang_sk: "السلوفاكية",
    filter_lang_sl: "السلوفينية",
    filter_lang_sm: "الساموية",
    filter_lang_so: "الصومالية",
    filter_lang_sq: "الألبانية",
    filter_lang_sr: "الصربية",
    filter_lang_sv: "السويدية",
    filter_lang_sw: "السواحيلية",
    filter_lang_ta: "التاميلية",
    filter_lang_tg: "الطاجيكية",
    filter_lang_th: "التايلاندية",
    filter_lang_tk: "التركمانية",
    filter_lang_tr: "التركية",
    filter_lang_tt: "التتارية",
    filter_lang_ur: "الأردية",
    filter_lang_uk: "الأوكرانية",
    filter_lang_uz: "الأوزبكية",
    filter_lang_vi: "الفيتنامية",
    filter_lang_yi: "اليديشية",
    filter_lang_zh: "الصينية",
    filter_genre_ac: "أكشن",
    filter_genre_ad: "مغامرات",
    filter_genre_mv: "رسوم متحركة",
    filter_genre_cm: "كوميديا",
    filter_genre_cr: "جريمة",
    filter_genre_dc: "وثائقي",
    filter_genre_dr: "دراما",
    filter_genre_fm: "عائلي",
    filter_genre_fe: "فانتازيا",
    filter_genre_hi: "تاريخي",
    filter_genre_ho: "رعب",
    filter_genre_mu: "موسيقى",
    filter_genre_de: "غموض",
    filter_genre_md: "ميلودراما",
    filter_genre_fa: "خيال علمي",
    filter_genre_tv: "فيلم تلفزيوني",
    filter_genre_tr: "إثارة",
    filter_genre_mi: "حربي",
    filter_genre_ve: "ويسترن",
    filter_genre_aa: "أكشن ومغامرات",
    filter_genre_ch: "أطفال",
    filter_genre_nw: "أخبار",
    filter_genre_rs: "تلفزيون الواقع",
    filter_genre_hf: "خيال علمي وفانتازيا",
    filter_genre_op: "مسلسل درامي طويل",
    filter_genre_tc: "برنامج حواري",
    filter_genre_mp: "حرب وسياسة",
    filter_keyword_sequel: "جزء ثانٍ",
    filter_keyword_based_comic: "مقتبس من قصص مصورة",
    filter_keyword_space: "الفضاء",
    filter_keyword_survival: "البقاء",
    filter_keyword_zombie: "زومبي",
    filter_keyword_school: "مدرسة",
    filter_keyword_revenge: "انتقام",
    filter_keyword_detective: "محقق",
    filter_keyword_robots: "روبوتات",
    filter_keyword_vampires: "مصاصو دماء",
    filter_keyword_aliens: "كائنات فضائية",
    filter_keyword_police: "شرطة",
    filter_keyword_reincarnation: "تقمص",
    filter_keyword_spy: "تجسس",
    filter_keyword_disaster: "كارثة",
    filter_keyword_christmas: "عيد الميلاد",
    empty_title: "فارغ",
    empty_text: "لا نتائج لهذا الفلتر، حدّده أكثر.",
    empty_title_two: "فارغ هنا",
    empty_text_two: "القائمة فارغة حالياً.",
    empty_subscribes_title: "اشتراكاتك في الدبلجات",
    empty_subscribes_text: "اشترك في الدبلجة المفضلة وسنخبرك عند صدور حلقة جديدة.",
    empty_history_title: "سجل مشاهدتك",
    empty_history_text: "سيظهر سجل مشاهدتك هنا.",
    empty_bookmark_title: "مفضلتك",
    empty_bookmark_text: "أضف الأفلام والمسلسلات التي تعجبك إلى المفضلة لتجدها هنا بسرعة.",
    empty_mytorrents_title: "تورنتاتك",
    empty_mytorrents_text: "ستظهر هنا التورنتات التي حمّلتها عبر TorrServer.",
    back_to_card: "رجوع إلى البطاقة",
    menu_main: "الرئيسية",
    menu_movies: "أفلام",
    menu_tv: "مسلسلات",
    menu_catalog: "الكتالوج",
    menu_filter: "فلتر",
    menu_collections: "مجموعات",
    menu_relises: "الإصدارات",
    menu_anime: "أنيمي",
    menu_bookmark: "المفضلة",
    menu_like: "يعجبني",
    menu_time: "لاحقاً",
    menu_history: "السجل",
    menu_timeline: "الجدول",
    menu_torrents: "التورنت",
    menu_settings: "الإعدادات",
    menu_about: "معلومات",
    menu_console: "الكونسول",
    console_subtitle: "سجل عمل التطبيق",
    console_all: "كل الأحداث",
    console_errors: "الأخطاء",
    console_warnings: "التحذيرات",
    console_total: "مجموع السجلات",
    console_send: "إرسال إلى المطورين",
    console_clear: "مسح",
    console_close: "إغلاق",
    console_new_records: "سجلات جديدة",
    console_new_back: "ارجع إلى أعلى القائمة",
    console_hint: "يسار-يمين للتنقل بين القوائم، «OK» لفتح السجل كاملاً، «رجوع» للخروج",
    console_empty: "لا سجلات",
    console_open_url: "فتح الرابط",
    menu_multmovie: "رسوم متحركة",
    menu_multtv: "مسلسلات رسوم متحركة",
    menu_feed: "الموجز",
    lampa_movie_title: "سينما Lampa",
    lampa_movie_descr: "تابع الجديد على هاتفك. <br>تلغرام: <b>@lampa_movie</b>",
    plugins_catalog_work: "ملحقات تعمل",
    plugins_catalog_work_descr: "ملحقات تعمل فعلاً في Lampa.",
    plugins_catalog_popular: "ملحقات شائعة بين المستخدمين",
    plugins_catalog_popular_descr: "التثبيت من مصادر مجهولة قد يسبب خللاً في التطبيق.",
    plugins_online: "المشاهدة عبر الإنترنت",
    plugins_check_fail: "تعذّر التحقق من عمل الملحق. هذا لا يعني أنه لا يعمل. أعد تشغيل التطبيق لمعرفة إن كان يُحمّل.",
    plugins_need_reload: "يجب إعادة تشغيل التطبيق لتطبيق الملحق.",
    plugins_install: "تثبيت",
    plugins_install_ready: "هذا الملحق مثبّت بالفعل.",
    plugins_installed: "التثبيتات",
    plugins_load_from: "محمّل من CUB",
    plugins_ok_for_check: "اضغط (OK) لفحص الملحق",
    plugins_no_loaded: "عند تشغيل التطبيق تعذّر تحميل بعض الملحقات",
    plugins_remove: "حذف الملحقات",
    plugins_add_success: "تم ربط الملحق بنجاح",
    time_viewed: "شوهد",
    time_from: "من",
    time_reset: "إعادة ضبط وقت المشاهدة",
    settings_clear_cache: "تم مسح الذاكرة والبيانات",
    settings_clear_cache_only: "تم مسح الذاكرة المؤقتة",
    settings_user_links: "رابط مخصص",
    settings_for_local: "لـ TorrServer المحلي",
    settings_add: "إضافة",
    settings_remove: "حذف",
    settings_this_value: "القيمة الحالية",
    settings_added: "أضيف",
    settings_removed: "حُذف",
    settings_reset: "إعادة ضبط الإعدادات",
    settings_param_player_inner: "مدمج",
    settings_param_player_outside: "خارجي",
    settings_param_player_inner_tvos: "مدمج",
    settings_param_yes: "نعم",
    settings_param_no: "لا",
    settings_param_interface_size_small: "أصغر",
    settings_param_interface_size_normal: "عادي",
    settings_param_interface_size_bigger: "أكبر",
    settings_param_poster_quality_low: "منخفضة",
    settings_param_poster_quality_average: "متوسطة",
    settings_param_poster_quality_high: "عالية",
    settings_param_parse_directly: "مباشرة",
    settings_param_parse_api: "عبر API الموقع",
    settings_param_background_complex: "معقّدة",
    settings_param_background_simple: "بسيطة",
    settings_param_background_image: "صورة",
    settings_param_link_use_one: "الرئيسي",
    settings_param_link_use_two: "الإضافي",
    settings_param_link_use_both: "الاثنان",
    settings_param_subtitles_size_small: "صغير",
    settings_param_subtitles_size_normal: "عادي",
    settings_param_subtitles_size_bigger: "كبير",
    settings_param_screensaver_nature: "الطبيعة",
    settings_param_torrent_lang_orig: "الأصل",
    settings_param_player_timecode_again: "البدء من البداية",
    settings_param_player_timecode_continue: "المتابعة",
    settings_param_player_timecode_ask: "السؤال",
    settings_param_player_scale_method: "الحساب",
    settings_param_player_hls_app: "النظام",
    settings_param_player_hls_js: "البرنامج",
    settings_param_card_view_load: "التحميل التدريجي",
    settings_param_card_view_all: "عرض الكل",
    settings_param_navigation_remote: "الريموت",
    settings_param_navigation_mouse: "ريموت بفأرة",
    settings_param_navigation_touch: "اللمس",
    settings_param_keyboard_lampa: "مدمجة",
    settings_param_keyboard_system: "النظام",
    settings_param_card_interface_old: "القديم",
    settings_param_card_interface_new: "الجديد",
    settings_param_glass_easy: "شفاف",
    settings_param_glass_medium: "شبه شفاف",
    settings_param_glass_blacked: "معتم",
    settings_param_jackett_interview_all: "الكل",
    settings_param_jackett_interview_healthy: "المتاح فقط",
    settings_parser_jackett_interview: "استعلام المتتبعات",
    helper_keyboard: "بعد إدخال القيمة اضغط «رجوع» للحفظ",
    helper_torrents: "اضغط مطولاً على (OK) لإظهار قائمة الخيارات",
    helper_cleared: "تم، ستظهر التلميحات من جديد.",
    helper_torrents_view: "لإعادة ضبط وقت المشاهدة وإظهار القائمة اضغط مطولاً على (OK)",
    fav_sync_title: "مزامنة المفضلة",
    fav_sync_text: "مفضلتك معك دائماً. فعّل المزامنة وشاهدها على أي جهاز. <br><br>سجّل في موقع {site}، أنشئ ملفاً شخصياً ثم سجّل الدخول في التطبيق.",
    fav_sync_site: "الموقع",
    fav_remove_title: "حذف من السجل",
    fav_remove_descr: "حذف البطاقة المحددة",
    fav_clear_title: "مسح السجل",
    fav_clear_confirm: "سيُمسح سجل المشاهدة. هل تريد مسحه؟",
    fav_clear_descr: "حذف كل البطاقات من السجل",
    fav_clear_restore: "يمكنك استعادة السجل خلال {days} يوماً.",
    fav_restore_title: "استعادة السجل",
    fav_restore_descr: "إرجاع السجل الممسوح في آخر {days} يوماً",
    fav_restore_confirm: "إرجاع سجل المشاهدة الممسوح؟ الاستعادة متاحة حتى {date}.",
    fav_restore_done: "تمت استعادة السجل",
    fav_restore_empty: "لا سجل ممسوح في آخر {days} يوماً",
    fav_restore_account: "استعادة السجل متاحة مع حساب CUB",
    fav_restore_error: "تعذّرت استعادة السجل. جرّب لاحقاً",
    fav_clear_label_title: "مسح العلامات",
    fav_clear_label_descr: "مسح علامات المشاهدة",
    fav_clear_time_title: "مسح أوقات المشاهدة",
    fav_clear_time_descr: "مسح كل أوقات المشاهدة",
    fav_label_cleared: "تم مسح العلامات",
    fav_time_cleared: "تم مسح أوقات المشاهدة",
    timetable_empty: "سيظهر هنا موعد صدور الحلقات الجديدة",
    player_quality: "الجودة",
    player_flow: "البث",
    player_tracks: "المسارات الصوتية",
    player_audio_original: "الأصل",
    player_audio_external_error: "تعذّر تشغيل المسار الصوتي الخارجي: الجهاز لا يدعم صيغته",
    player_playback_info: "معلومات التشغيل",
    playback_info_stream: "بث TorrServer",
    playback_info_transcode: "التحويل",
    playback_info_direct: "عادي",
    playback_info_output: "بث HLS",
    playback_info_file: "ملف",
    playback_info_container: "الحاوية",
    playback_info_duration: "المدة",
    playback_info_video: "فيديو",
    playback_info_audio: "صوت",
    playback_info_subs: "الترجمة",
    playback_info_codec: "الترميز",
    playback_info_resolution: "الدقة",
    playback_info_color: "اللون",
    playback_info_average: "متوسط الملف",
    playback_info_kbps: "كيلوبت/ث",
    playback_info_track: "المسار",
    playback_info_embedded: "مدمجة (في ملف الفيديو)",
    playback_info_external_api: "خارجية (TorrServer /subs)",
    playback_info_external_name: "خارجية (ملفات التورنت، حسب الاسم)",
    playback_info_hint: "أعلى/أسفل للتمرير، رجوع للإغلاق",
    playback_info_nodata: "لا بيانات عن التشغيل",
    playback_info_noprobe: "معلومات المسارات غير متاحة: الخادم لا يحتوي ffprobe أو gstreamer",
    playback_info_speed: "سرعة التحميل",
    playback_info_avg: "متوسطة",
    playback_info_max: "قصوى",
    player_disabled: "معطّل",
    player_unknown: "غير معروف",
    player_subs: "الترجمة",
    player_size_default_title: "الافتراضي",
    player_size_default_descr: "حجم الفيديو الافتراضي",
    player_size_cover_title: "توسيع",
    player_size_cover_descr: "يوسّع الفيديو إلى ملء الشاشة",
    player_size_fill_title: "ملء",
    player_size_fill_descr: "ملاءمة الفيديو للشاشة",
    player_size_s115_title: "تكبير 115%",
    player_size_s115_descr: "تكبير الفيديو 115%",
    player_size_s130_title: "تكبير 130%",
    player_size_s130_descr: "تكبير الفيديو 130%",
    player_size_v115_title: "عمودي 115%",
    player_size_v115_descr: "تكبير الفيديو عمودياً 115%",
    player_size_v130_title: "عمودي 130%",
    player_size_v130_descr: "تكبير الفيديو عمودياً 130%",
    player_video_size: "حجم الفيديو",
    player_playlist: "قائمة التشغيل",
    player_error_one: "تعذّر فك ترميز الفيديو",
    player_error_two: "الفيديو غير موجود أو تالف",
    player_start_from: "متابعة المشاهدة من",
    player_not_found: "المشغل غير موجود",
    player_lauch: "تشغيل المشغل",
    player_speed_default_title: "عادي",
    player_speed_two_descr: "التشغيل بدون صوت",
    player_video_speed: "سرعة التشغيل",
    player_share_title: "مشاركة",
    player_share_descr: "تشغيل هذا الفيديو على جهاز آخر",
    player_normalization_power_title: "قوة التطبيع",
    player_normalization_smooth_title: "سرعة التطبيع",
    player_normalization_step_none: "معدومة",
    player_normalization_step_low: "منخفضة",
    player_normalization_step_medium: "متوسطة",
    player_normalization_step_hight: "عالية",
    player_normalization: "التطبيع",
    player_normalization_type_title: "نوع التطبيع",
    player_normalization_type_all: "الكل",
    player_normalization_type_up: "الرفع فقط",
    player_normalization_type_down: "الخفض فقط",
    player_normalization_preset_title: "الوضع",
    player_normalization_preset_normal: "عادي",
    player_normalization_preset_normal_descr: "يوازن الصوت: يخفض العالي ويرفع المنخفض",
    player_normalization_preset_voice: "خفض الأصوات",
    player_normalization_preset_voice_descr: "الأصوات والدبلجة أخفض، والموسيقى والمحيط أعلى. يعمل على الستيريو إذا كان الصوت في الوسط",
    player_normalization_voice_title: "قوة خفض الصوت",
    player_normalization_preset_loud: "خفض الأصوات العالية",
    player_normalization_preset_loud_descr: "الانفجارات والموسيقى العالية أخفض، والحوار كما هو، للمشاهدة ليلاً",
    player_normalization_loud_title: "قوة خفض الأصوات العالية",
    player_youtube_no_played: "للأسف هذا الفيديو غير متاح في منطقتك، ربما حُجب أو حُذف.",
    player_youtube_start_play: "لبدء تشغيل الفيديو اضغط زر \"تشغيل\"",
    player_youtube_no_support: "جهازك لا يدعم تشغيل فيديو YouTube، تحقق من اتصال الإنترنت.",
    player_segments_title: "المقاطع",
    player_segments_descr: "تخطي المقدمة وأجزاء أخرى من الفيديو",
    player_segments_ad_title: "الإعلانات المدرجة",
    player_segments_skip_title: "المقدمة وغيرها",
    player_segments_value_none: "بدون تخطي",
    player_segments_value_auto: "تخطي تلقائي",
    player_segments_value_user: "مخصص",
    player_segments_skiped: "تم تخطي المقطع",
    player_segments_skip_now: "تخطي",
    player_segments_skip_in: "التخطي بعد",
    player_segments_skip_intro: "تخطي المقدمة",
    player_segments_next: "الحلقة التالية",
    player_segments_next_in: "الحلقة التالية بعد",
    player_pip: "تصغير",
    player_volume: "الصوت",
    player_time_end: "ينتهي في",
    broadcast_open: "فتح البطاقة على جهاز آخر",
    broadcast_play: "اختر جهاز العرض",
    card_new_episode: "حلقة جديدة",
    card_book_remove: "إزالة من المفضلة",
    card_book_add: "إلى المفضلة",
    card_book_descr: "شاهدها في قائمة (المفضلة)",
    card_like_remove: "إزالة من يعجبني",
    card_like_add: "يعجبني",
    card_like_descr: "شاهدها في قائمة (يعجبني)",
    card_wath_remove: "إزالة من لاحقاً",
    card_wath_add: "مشاهدة لاحقاً",
    card_wath_descr: "شاهدها في قائمة (لاحقاً)",
    card_history_remove: "إزالة من السجل",
    card_history_add: "إلى السجل",
    card_history_descr: "شاهدها في قائمة (السجل)",
    keyboard_listen: "تكلّم، أنا أسمع...",
    keyboard_nomic: "لا وصول إلى الميكروفون",
    notice_new_quality: "جودة جديدة متاحة",
    notice_quality: "الجودة",
    notice_new_episode: "حلقة جديدة",
    notice_none: "ليس لديك إشعارات بعد، سجّل في موقع <b>{site}</b> لمتابعة الحلقات والإصدارات الجديدة.",
    notice_in_quality: "بجودة",
    notice_none_account: "ليس لديك إشعارات بعد، أضف المسلسلات إلى المفضلة وانتظر إشعارات الحلقات الجديدة.",
    notice_none_system: "حالياً لا توجد لديك إشعارات. سنخبرك بالتأكيد عند وصول إشعارات جديدة.",
    notice_discuss_reply: "رد على تعليقك",
    notice_socket_reply: "ردّ على تعليقك في «{title}»",
    notice_friend_recommend: "توصية صديق",
    notice_friend_recommend_text: "ينصح بمشاهدة",
    watch_history_all: "الكل",
    watch_history_of_total: "{watched} من {total} {episodes}",
    watch_history_episodes: "حلقة",
    watch_history_episodes_of: "حلقة",
    watch_history_seasons: "موسم",
    watch_history_views: "مشاهدة",
    watch_history_days: "يوم",
    watch_history_today: "اليوم",
    watch_history_yesterday: "أمس",
    watch_history_season_n: "الموسم {n}",
    watch_history_seasons_range: "المواسم {from}–{to}",
    watch_history_episode_n: "الحلقة {n}",
    watch_history_episodes_range: "الحلقات {from}–{to}",
    watch_history_open: "فتح",
    watch_history_done: "مكتملة",
    watch_history_done_one: "مكتملة",
    watch_history_now: "الآن",
    watch_history_ahead: "قادمة",
    watch_history_finished: "كل الحلقات مشاهدة",
    watch_history_last_episode: "آخر ما شوهد",
    watch_history_by_days: "السجل حسب الأيام",
    watch_history_watched_since: "شوهدت {days}، من {date}",
    watch_history_view: "مشاهدة",
    empty_watch_history_title: "لا مشاهدات بعد",
    empty_watch_history_text: "يُحفظ هنا كل مشاهدة بتاريخها، والمشاهدات المتكررة والحلقات منفصلة. يمكنك إضافة مشاهدة أو تعديلها في موقع CUB في قسم «السجل».",
    copy_link: "نسخ رابط الفيديو",
    copy_secuses: "تم نسخ الرابط إلى الحافظة",
    copy_error: "خطأ أثناء نسخ الرابط",
    copy_link_buffer: "نسخ الرابط",
    account_sync_to_profile: "ستُنقل كل المفضلة إلى الملف الشخصي",
    account_sync_secuses: "تم نقل كل المفضلة بنجاح",
    settings_cub_sync_timeline_btn: "مزامنة أوقات المشاهدة",
    settings_cub_sync_timeline_btn_descr: "نقل أوقات المشاهدة إلى حساب CUB",
    account_sync_timeline_to_profile: "ستُنقل أوقات المشاهدة من هذا الجهاز إلى الملف الشخصي",
    account_sync_timeline_secuses: "تم نقل أوقات المشاهدة",
    account_sync_timeline_empty: "لا أوقات مشاهدة على هذا الجهاز",
    account_profiles: "الملفات الشخصية",
    account_profiles_empty: "تعذّر الحصول على قائمة الملفات",
    account_authorized: "مصرّح",
    account_logged_in: "أنت مسجل الدخول بالحساب",
    account_login_failed: "لم يتم الدخول",
    account_login_wait: "في انتظار تسجيل الدخول",
    account_profile_main: "عام",
    account_profile_child: "أطفال",
    account_profile_add: "إضافة ملف شخصي",
    account_profile_name: "اسم الملف",
    account_profile_created: "تم إنشاء الملف الشخصي بنجاح",
    account_profile_limited: "تم بلوغ الحد الأقصى للملفات: {count}",
    account_profile_info: "يمكنك إدارة الملفات في إعدادات الحساب، انتقل إلى الموقع <span class=\"account-modal__site\">{site}/profiles</span>",
    account_export_secuses: "تم التصدير بنجاح",
    account_export_fail: "خطأ أثناء التصدير",
    account_export_fail_500: "خطأ غير معروف",
    account_export_fail_610: "استنفدت حد اليوم",
    account_export_fail_200: "خطأ في قاعدة البيانات، جرّب لاحقاً",
    account_export_fail_600: "خطأ، تعذّر تحميل الملف",
    account_export_fail_620: "خطأ، لم يُرسل الملف",
    account_import_secuses: "تم الاستيراد بنجاح",
    account_import_fail: "خطأ أثناء الاستيراد",
    account_imported: "مستورد",
    account_reload_after: "إعادة التشغيل خلال 5 ثوان",
    account_create: "افتح إمكانات أكثر مع حساب CUB. سجّل في الموقع <span class=\"account-modal__site\">{site}</span> واحصل على مزامنة المفضلة وأوقات المشاهدة وغيرها من ميزات حساب CUB.",
    account_premium: "اكتشف آفاقاً جديدة مع حساب CUB Premium! استمتع بحدود أعلى وميزات أغنى. انتقل إلى <span class=\"account-modal__site\">{site}/premium</span> واعرف المزيد عن مزايا الحساب المميز.",
    account_premium_more: "المزيد عن CUB Premium",
    account_limited: "بلغت الحد الأقصى. ارفع الحد مع حساب CUB Premium. التفاصيل على <span class=\"account-modal__site\">{site}/premium</span>",
    account_premium_include_1: "زيادة عدد المفضلة",
    account_premium_include_2: "توسيع سجل المشاهدة",
    account_premium_include_3: "زيادة أوقات المشاهدة",
    account_premium_include_4: "عدد الملفات الشخصية للحساب",
    account_premium_include_5: "الإشعارات",
    account_premium_include_6: "مزامنة البيانات",
    account_premium_include_text_1: "مفضلة أكبر تعني إمكانات أكثر! احفظ أفلامك ومسلسلاتك المفضلة، وأنشئ قوائم مشاهدة، واستمتع في أي وقت.",
    account_premium_include_text_2: "وسّع سجل المشاهدة في التطبيق وتابع ما شاهدته. اعثر على أفلامك ومسلسلاتك المفضلة وأعد مشاهدتها بسهولة.",
    account_premium_include_text_3: "لا تخشَ فقدان أي مشهد مهم! زد عدد أوقات المشاهدة في التطبيق وتابع بسهولة موضع توقفك في أفلامك ومسلسلاتك المفضلة.",
    account_premium_include_text_4: "احصل على حرية أكبر مع الوصول المميز! زد عدد الملفات الشخصية في حسابك واسمح لأصدقائك وأقاربك بمشاركة الأفلام والمسلسلات معك. بلا قيود، استمتع بالمشاهدة مع من تحب.",
    account_premium_include_text_5: "لا تفوّت أي حلقة أو دبلجة جديدة! تصلك الإشعارات في وقتها وكن على علم بكل الجديد. زد متعة السينما معنا واستقبل إشعارات الحلقات والدبلجات الجديدة على هاتفك.",
    account_premium_include_text_6: "زامن بياناتك بين أجهزتك مع الوصول المميز! لا حاجة للبحث عن آخر حلقة توقفت عندها. مع حسابنا المميز يمكنك مزامنة بياناتك بين الأجهزة ومتابعة المشاهدة من حيث توقفت على أي جهاز فيه التطبيق.",
    account_code_enter: "أدخل الرمز المكوّن من ستة أرقام",
    account_code_error: "ربما أدخلت رمزاً خاطئاً أو منتهي الصلاحية",
    account_code_wrong: "ربما الصيغة غير صحيحة",
    account_code_where: "انتقل إلى الموقع <span class=\"account-add-device__site\">{site}/add</span> وأدخل الرمز الظاهر هناك.",
    account_code_input: "إدخال الرمز",
    account_qr_premium: "امسح رمز QR لمعرفة المزيد عن CUB Premium",
    account_qr_code: "امسح رمز QR للحصول على رمز إضافة الجهاز",
    account_qr_create: "امسح رمز QR لإنشاء حساب",
    account_add_device_title: "إضافة جهاز",
    account_add_device_text: "انتقل إلى الرابط <span class=\"account-modal__site\">{site}/add</span> للحصول على رمز إضافة الجهاز.",
    account_device_code_text: "افتح على هاتفك أو حاسوبك <span class=\"account-modal__site\">{site}/activate</span> وأدخل الرمز:",
    account_device_code_qr: "أو امسح رمز QR وسيُملأ الرمز تلقائياً",
    account_device_code_wait: "في انتظار التأكيد على الموقع…",
    account_device_code_denied: "رُفض الدخول على الموقع، ويظهر رمز جديد",
    account_device_code_open: "فتح الموقع",
    account_device_code_manual: "إدخال الرمز من الموقع",
    account_none_title: "ليس لديك حساب بعد؟",
    account_none_include_1: "المفضلة وسجل المشاهدة في السحابة",
    account_none_include_2: "مزامنة بين الأجهزة",
    account_none_include_3: "إشعارات الحلقات والإصدارات الجديدة",
    account_none_include_4: "إنشاء عدة ملفات شخصية في حساب واحد",
    account_discuss_add_qr: "امسح رمز QR",
    account_discuss_add_title: "تريد ترك تعليق؟",
    account_discuss_add_text: "امسح رمز QR للانتقال إلى التطبيق وإضافة تعليق على هذا الفيلم أو المسلسل. <br><br> - خذ هاتفك أو جهازك اللوحي <br> - افتح الكاميرا <br> - وجّهها إلى رمز QR <br> - اتبع الرابط الذي سيظهر على الشاشة",
    account_discuss_added: "شكراً على تعليقك!",
    account_discuss_added_ready: "لقد تركت تعليقاً على هذا المحتوى بالفعل.",
    network_noconnect: "لا اتصال بالشبكة",
    network_404: "الصفحة المطلوبة غير موجودة. [404]",
    network_401: "فشلت المصادقة",
    network_500: "خطأ داخلي في الخادم. [500]",
    network_parsererror: "فشل تحليل JSON المطلوب.",
    network_timeout: "انتهت مهلة الطلب.",
    network_abort: "تم إلغاء الطلب.",
    network_error: "خطأ غير معروف",
    size_zero: "0 بايت",
    size_byte: "بايت",
    size_kb: "ك.ب",
    size_mb: "م.ب",
    size_gb: "غ.ب",
    size_tb: "ت.ب",
    size_pp: "ب.ب",
    speed_bit: "بت/ث",
    speed_kb: "كيلوبت/ث",
    speed_mb: "ميغابت/ث",
    speed_gb: "غيغابت/ث",
    speed_tb: "تيرابت/ث",
    speed_pp: "بيتابت/ث",
    month_1: "يناير",
    month_2: "فبراير",
    month_3: "مارس",
    month_4: "أبريل",
    month_5: "مايو",
    month_6: "يونيو",
    month_7: "يوليو",
    month_8: "أغسطس",
    month_9: "سبتمبر",
    month_10: "أكتوبر",
    month_11: "نوفمبر",
    month_12: "ديسمبر",
    day_1: "الاثنين",
    day_2: "الثلاثاء",
    day_3: "الأربعاء",
    day_4: "الخميس",
    day_5: "الجمعة",
    day_6: "السبت",
    day_7: "الأحد",
    month_1_e: "يناير",
    month_2_e: "فبراير",
    month_3_e: "مارس",
    month_4_e: "أبريل",
    month_5_e: "مايو",
    month_6_e: "يونيو",
    month_7_e: "يوليو",
    month_8_e: "أغسطس",
    month_9_e: "سبتمبر",
    month_10_e: "أكتوبر",
    month_11_e: "نوفمبر",
    month_12_e: "ديسمبر",
    week_1: "اثن",
    week_2: "ثلا",
    week_3: "أرب",
    week_4: "خمي",
    week_5: "جمع",
    week_6: "سبت",
    week_7: "أحد",
    time_h: "س",
    time_m: "د",
    time_s: "ث",
    extensions_enable: "تفعيل",
    extensions_disable: "تعطيل",
    extensions_check: "فحص الحالة",
    extensions_install: "تثبيت",
    extensions_info: "معلومات",
    extensions_edit: "تعديل",
    extensions_change_name: "تغيير الاسم",
    extensions_change_link: "تغيير الرابط",
    extensions_remove: "حذف",
    extensions_set_name: "أدخل اسم الملحق",
    extensions_set_url: "أدخل عنوان الملحق",
    extensions_ready: "هذا الملحق مثبّت بالفعل",
    extensions_no_info: "بلا معلومات",
    extensions_no_name: "بلا اسم",
    extensions_worked: "يعمل",
    extensions_no_plugin: "غير مؤكد",
    extensions_add: "إضافة ملحق",
    extensions_from_memory: "المثبتة في الذاكرة",
    extensions_from_cub: "المثبتة من CUB",
    extensions_from_popular: "ملحقات شائعة",
    extensions_from_lib: "مكتبة الملحقات",
    extensions_from_connected: "الملحقات المتصلة",
    extensions_hpu_best: "الشائعة",
    extensions_hpu_recomend: "ننصح بها",
    extensions_hpu_theme: "السمات",
    extensions_hpu_screensaver: "شاشة التوقف",
    extensions_hpu_video: "فيديو",
    extensions_hpu_control: "التحكم",
    extensions_hpu_other: "متنوع",
    extensions_price_free: "مجاني",
    extensions_price_shareware: "مجاني جزئياً",
    extensions_price_paid: "مدفوع",
    full_add_source: "إضافة مصدر",
    full_watch_kinopoisk: "المشاهدة على Kinopoisk",
    extensions_hpu_: "أخرى",
    speedtest_connect: "الاتصال",
    speedtest_test: "جار الاختبار",
    speedtest_ready: "جاهز",
    speedtest_button: "اختبار السرعة",
    change_source_on_cub: "تغيير المصدر إلى CUB",
    tv_status_returning_series: "مستمر",
    tv_status_planned: "مخطط",
    tv_status_in_production: "قيد الإنتاج",
    tv_status_ended: "منتهي",
    tv_status_canceled: "ملغى",
    tv_status_pilot: "حلقة تجريبية",
    tv_status_released: "صادر",
    tv_status_rumored: "شائعات",
    tv_status_post_production: "قريباً",
    input_detection_touch: "تريد التبديل إلى التحكم باللمس؟",
    input_detection_mouse: "تريد التبديل إلى التحكم بالفأرة؟",
    input_detection_remote: "تريد التبديل إلى التحكم بالريموت؟",
    https_text: "تستخدم بروتوكول HTTPS، وLampa لا يعمل معه بشكل صحيح. ليعمل التطبيق بشكل سليم استخدم عنواناً ببروتوكول HTTP",
    premiere_author_recomend_1: "اطلب بيتزا واستعد للحماس.",
    premiere_author_recomend_2: "الحفلة بدأت للتو.",
    premiere_author_recomend_3: "استعد للأدرينالين.",
    premiere_author_recomend_4: "مستعد لأمسية لا تُنسى؟",
    premiere_author_recomend_5: "أنصح بمشاهدته.",
    premiere_title: "العرض الأول",
    termsofuse_t_01: "قواعد الاستخدام",
    termsofuse_t_02: "Lampa أداة مريحة للتعرف على جديد السينما، من أفلام ومسلسلات ورسوم متحركة وغيرها. تُؤخذ معلومات الأفلام من مصدر مفتوح هو موقع themoviedb.org",
    termsofuse_t_03: "المحتوى",
    termsofuse_t_04: "يستخدم Lampa واجهة API من كتالوج themoviedb.org للحصول على معلومات الأفلام والمسلسلات، ولمشاهدة الملفات المرتبطة بها كالملصقات والمقاطع الدعائية وغيرها.",
    termsofuse_t_05: "تتيح واجهة API من themoviedb.org للتطبيق الوصول إلى قاعدة بيانات الأفلام والمسلسلات، مع إمكانية البحث في الملفات وعرض معلوماتها.",
    termsofuse_t_06: "يتم التفاعل بين Lampa وthemoviedb.org عبر طلبات API تُرسل من التطبيق إلى خوادم themoviedb.org لجلب المعلومات والملفات. يعالج themoviedb.org الطلبات ويعيد البيانات المطلوبة إلى التطبيق.",
    termsofuse_t_07: "وهكذا، وبفضل واجهة API من themoviedb.org، يتيح Lampa للمستخدمين الوصول إلى قاعدة بيانات واسعة من الأفلام والمسلسلات، مع احترام شروط الاستخدام والقيود التي يفرضها صاحب الحقوق.",
    termsofuse_t_08: "الملحقات",
    termsofuse_t_09: "الملحقات أداة قوية توفرها Lampa، تتيح للمستخدمين توسيع إمكاناته وإضافة وظائف وتغيير المحتوى حسب حاجاتهم.",
    termsofuse_t_10: "لكن يجب التنبيه إلى أن المستخدمين يثبتون الملحقات على مسؤوليتهم. كل النتائج الناشئة عن استخدام الملحقات تقع على المستخدم. ننصح بالحذر عند تثبيت الملحقات واستخدامها، وتقييم موثوقيتها وسلامتها بعناية.",
    termsofuse_t_11: "انتهاكات حقوق النشر",
    termsofuse_t_12: "إذا وجدت انتهاكاً لحقوق النشر في Lampa فتواصل مع المطورين عبر قسم الاتصال في التطبيق. لكن يجب الانتباه إلى أن Lampa يستخدم واجهة API من كتالوج themoviedb.org الذي يوفر وصولاً مفتوحاً لمعلومات الأفلام والمسلسلات. هذا يعني أن المعلومات المعروضة في Lampa متاحة للعموم ولا تنتهك حقوق النشر.",
    termsofuse_t_13: "إن كنت ترى أن في Lampa محتوى ينتهك حقوق النشر فتواصل مع صاحب حقوق ذلك المحتوى لطلب حذفه من صفحات themoviedb.org. ومن جهتها يمكن Lampa حذف المحتوى عند تلقي إشعار مناسب بانتهاك حقوق النشر.",
    install_app_apk_title: "كيف تثبت Lampa على أندرويد",
    install_app_apk_text: "لاحظنا أنك تستخدم MediaStationX لتشغيل Lampa على أندرويد. ننصحك بتثبيت Lampa كتطبيق APK. هذا يضمن عملاً أكثر استقراراً ووصولاً إلى كل ميزات التطبيق. <br><br>انتقل إلى مجموعة <span class=\"account-modal__site\">@lampa_group</span> في تلغرام لتحميل أحدث نسخة APK وتعليمات التثبيت.",
    install_app_apk_qr: "امسح رمز QR لتحميل Lampa APK",
    ad: "إعلان",
    ad_disable: "بالاشتراك في CUB Premium ستنسى الإعلانات.",
    ad_plugin: "إعلان من الملحق",
    ad_after: "إعلان بعد",
    ad_skip: "تخطي",
    ad_continue_after: "سيبدأ العرض بعد",
    discuss_rules_title: "اتبع القواعد واحترم الآخرين، نصنع الراحة معاً!",
    discuss_rules_rule_1: "لا تستخدم كلمات مكوّنة من أرقام فقط.",
    discuss_rules_rule_2: "اكتب بلغة واحدة، واستخدم كلمات من 5 أحرف أو أكثر.",
    discuss_rules_rule_3: "استخدم علامات الترقيم وأنهِ الجمل بنقاط.",
    discuss_rules_rule_4: "تجنب الرموز غير المفهومة !?#%",
    discuss_rules_rule_5: "اكتب جملاً كاملة، واستخدم جملة من 5 كلمات أو أكثر.",
    discuss_rules_rule_6: "لا تستخدم كلمات طويلة جداً.",
    discuss_rules_rule_7: "حاول ألا تتجاوز 300 حرف.",
    discuss_voited: "شكراً على تقييمك! صوتك يساعد في تحسين المحتوى.",
    confirm_open_player: "جهاز آخر يطلب الوصول إلى المشغل. تريد تشغيل الفيديو؟",
    pincode_use_remote: "استخدم الريموت لإدخال الرمز، بالضغط على الأسهم لاختيار الرقم.",
    pincode_use_toggle: "اضغط مطولاً على زر OK لتغيير التخطيط.",
    storage_quota_exceeded: "تم تجاوز حد التخزين. امسح الذاكرة المؤقتة وأعد المحاولة.",
    ai_search_start_typing: "اسأل مساعد AI عن الأفلام التي تريدها. مثلاً: \"أفلام عن الفضاء\"",
    ai_search_limit: "تم تجاوز حد الطلبات. جرّب إعادة الطلب لاحقاً. مع اشتراك CUB Premium ترتفع الحدود ولن تحتاج إلى الانتظار!",
    ai_subscribe_title: "افتح إمكانات أكثر مع AI",
    ai_subscribe_descr: "اشترك في CUB Premium وزد عدد طلبات AI. مع AI سنختار لك أفضل الأفلام الممكنة.",
    dmca_title: "المحتوى محجوب",
    dmca_descr: "هذه المادة غير متاحة للمشاهدة. حُجبت بطلب من صاحب الحقوق وفق قوانين حقوق النشر.",
    dmca_title_lgbt: "المحتوى محدود",
    dmca_descr_lgbt: "المشاهدة غير متاحة في منطقتك لأن المحتوى قد يحتوي مواد LGBT. في بعض الدول قد تكون هذه المواد محظورة أو محدودة.",
    loading_progress_step_0: "التحضير",
    loading_progress_step_1: "تحميل اللغات",
    loading_progress_step_2: "البحث عن مرايا",
    loading_progress_step_3: "تحضير الملحقات",
    loading_progress_step_4: "بقي القليل",
    loading_progress_step_5: "بعد قليل",
    install_extension_rule_1: "تثبيت ملحق من طرف ثالث",
    install_extension_rule_2: "الملحقات يصنعها مطورون مستقلون، وLAMPA لا تفحص محتواها. بتثبيتها توافق على ما يلي:",
    install_extension_rule_3: "- بعض الملحقات قد تطلب الوصول إلى بياناتك أو تتعامل مع مصادر غير موثوقة.",
    install_extension_rule_4: "- إذا كان الملحق الذي تثبته ينتهك حقوق النشر أو قوانين أخرى فالمسؤولية الكاملة عن استخدامه عليك.",
    install_extension_rule_5: "- ثبّت الملحقات من مصادر موثوقة فقط. إن شككت في سلامة الملحق أو قانونيته فالأفضل ألا تثبته.",
    install_extension_rule_6: "LAMPA لا تدعم الملحقات المرتبطة بمحتوى القرصنة ولا توافق عليها.",
    install_extension_rule_7: "بالمتابعة أنت تؤكد أنك تفهم هذه المخاطر.",
    terminal_title: "الطرفية",
    terminal_no_access: "بلا وصول",
    terminal_confirm: "السماح",
    terminal_deny: "منع",
    terminal_update: "تحديث",
    terminal_code: "رمز الوصول",
    terminal_text: "أنت تطلب الوصول إلى الطرفية. يمكن للمطورين الوصول إلى جهازك والتحكم فيه. قد يكون هذا مفيداً للتشخيص وحل المشاكل، لكنه قد يمثل خطراً أمنياً. تأكد أنك تثق بالمطورين قبل منح الوصول. <br><br>يمكنك في أي وقت إيقاف هذه الميزة بالضغط على زر \"منع\".",
    developer_param_enabled: "وضع المطور",
    developer_param_nopremium: "تعطيل CUB Premium",
    developer_param_nodemo: "تعطيل الوضع التجريبي",
    developer_param_ads: "إظهار الإعلانات",
    developer_param_fps: "إظهار FPS",
    developer_trigger_help_1: "كدت تخمّن :)",
    developer_trigger_help_2: "قليلاً بعد :)",
    developer_trigger_help_3: "هل تريد فعلاً دخول وضع المطور؟",
    developer_trigger_help_4: "تم تفعيل وضع المطور",
    remote_helper_long: "اضغط مطولاً على (OK) لإظهار القائمة",
    no_watch_history: "لا سجل مشاهدة",
    adult_content_title: "محتوى للبالغين",
    adult_content_text_warning: "قد يحتوي المحتوى على مواد للبالغين قد لا تناسب بعض المشاهدين.",
    adult_content_text_modal: "هذا الفيلم أو المسلسل موسوم بأنه يحتوي محتوى للبالغين. لمشاهدة هذه المادة يجب أن يكون عمرك 18 سنة أو أكثر. يرجى تأكيد بلوغك السن القانونية للمتابعة.",
    adult_content_confirm: "عمري 18 سنة أو أكثر",
    adult_content_deny: "عمري أقل من 18 سنة",
    inner_player_disclaimer_title: "تنبيه المشغل",
    inner_player_disclaimer_text: "أفهم أنني أشغّل مشغلاً بدعم غير كامل، وأفهم أن ذلك قد يسبب سلوكاً غير معتاد في الجهاز. الأفضل الانتقال إلى مشغلات عائلة tvOS أو بدائل أخرى.",
    inner_player_disclaimer_change_player: "تغيير المشغل",
    inner_player_torrent_disclaimer_title: "مشغل مدمج بدون تحويل",
    inner_player_torrent_disclaimer_text: "التحويل على TorrServer معطّل أو غير متاح. المشغل المدمج سيشغّل فقط الصيغ والترميزات التي يدعمها WebView هذا الجهاز: بعض الفيديو (مثل HEVC) أو الصوت (AC3، DTS) قد لا يعمل. فعّل «التحويل» في إعدادات TorrServer أو اختر مشغلاً خارجياً.",
    inner_player_torrent_disclaimer_dont_ask: "نعم، لا تسأل مجدداً",
    remote_configuration_settings_title: "الإعداد عن بُعد",
    remote_configuration_registration_text: "يمنح الإعداد عن بُعد وصولاً مؤقتاً إلى تطبيقك، فيمكن لتطبيق آخر تثبيت ملحقات وضبط الإعدادات.",
    remote_configuration_waite_text: "يمكنك الآن تمرير هذا الرمز إلى تطبيق آخر لمنحه الوصول إلى الإعدادات.",
    remote_configuration_open_button: "فتح الوصول",
    remote_configuration_code_life: "الرمز صالح",
    remote_configuration_notice_nocode: "تعذّر فتح الوصول",
    player_ai_agent_info: "تريد معرفة المزيد عن الفيديو؟ اسأل مساعد AI وسيعطيك مخطط الأمزجة وملخص القصة واللحظات الممتعة.",
    player_ai_agent_ask_plot: "ملخص القصة",
    player_ai_agent_ask_moods: "عرض المخطط",
    player_ai_agent_ask_highlights: "لحظات ممتعة",
    player_ai_agent_ask: "اسأل",
    player_ai_agent_processing: "جار التحليل...",
    player_ai_agent_no_data: "لا بيانات للعرض.",
    player_ai_agent_no_analysis: "تعذّر تحليل الفيديو.",
    player_ai_agent_quota: "تم تجاوز حد الطلبات. جرّب لاحقاً.",
    player_ai_agent_working: "ما زلت أعمل عليه...",
    friends_title: "الأصدقاء",
    friends_requests: "طلبات الصداقة",
    friends_add: "إضافة صديق",
    friends_add_text: "افتح على هاتفك أو حاسوبك <span class=\"account-modal__site\">{site}/friends</span>، وابحث عن صديق باسمه أو أرسل له دعوة. عندما يقبل صديقك الطلب سيظهر في هذه القائمة.",
    friends_add_qr: "امسح رمز QR لفتح صفحة الأصدقاء",
    friends_notice_pending: "طلبات صداقة جديدة: {count}",
    friends_notice_request: "{name} يريد إضافتك صديقاً",
    friends_notice_accept: "{name} قبل طلب صداقتك",
    friends_notice_invite: "{name} قبل دعوتك للصداقة",
    friends_notice_recommend: "{name} ينصح بمشاهدة «{title}»",
    friends_now_watching: "يشاهد الآن",
    friends_opened: "مفتوح للصديق",
    friends_opened_none: "لم تفتح شيئاً بعد",
    friends_since: "صديق منذ {date}",
    friends_tab_feed: "الموجز",
    friends_tab_bookmarks: "المفضلة",
    friends_tab_history: "السجل",
    friends_perm_recommends: "التوصيات",
    friends_perm_stats: "الإحصاءات",
    friends_closed: "{name} لم يفتح هذا القسم",
    friends_closed_text: "الأقسام يفتحها الصديق نفسه في صفحة «الأصدقاء» ضمن الأذونات.",
    friends_empty_feed: "لا أحداث في آخر 90 يوماً",
    friends_empty_bookmarks: "لا مفضلة بعد",
    friends_empty_history: "السجل فارغ",
    friends_feed_watched: "شاهد",
    friends_feed_like: "أضاف إلى يعجبني",
    friends_feed_bookmark: "أضاف إلى المفضلة",
    friends_feed_comment: "علّق",
    friends_feed_collection: "نشر مجموعة",
    friends_feed_collection_meta: "مجموعة",
    friends_feed_movie: "فيلم",
    friends_feed_tv: "مسلسل",
    friends_feed_episodes: "حلقات: {count}",
    friends_watching: "يشاهد «{title}»",
    friends_online: "في التطبيق",
    friends_last_seen: "كان منذ {time}",
    friends_last_seen_now: "كان الآن",
    friends_minutes: "دقيقة",
    friends_hours: "ساعة",
    friends_days: "يوم",
    friends_wants: "يريد إضافتك صديقاً",
    friends_accept: "قبول",
    friends_decline: "رفض",
    friends_empty: "لا أصدقاء بعد",
    friends_empty_text: "أضف أصدقاء على موقع CUB، وسيظهر هنا من هو في التطبيق وماذا يشاهد",
    friends_recommend_movie: "نصيحة فيلم للأصدقاء",
    friends_recommend_tv: "نصيحة مسلسل للأصدقاء",
    friends_recommend_title_movie: "نصيحة فيلم",
    friends_recommend_title_tv: "نصيحة مسلسل",
    friends_recommend_all: "نصيحة لكل الأصدقاء",
    friends_recommend_choose: "اختر الأصدقاء",
    friends_recommend_selected: "المحدد: {count}",
    friends_recommend_send: "نصيحة",
    friends_recommend_none: "اختر صديقاً واحداً على الأقل",
    friends_recommend_disabled: "لا يقبل النصائح",
    friends_recommend_sent_one: "أُرسلت النصيحة",
    friends_recommend_sent: "أُرسلت النصائح: {count}",
    friends_recommend_skipped: "لم تُرسل: {list}",
    friends_recommend_reason_disabled: "لا يقبل النصائح",
    friends_recommend_reason_repeat: "تلقى هذه النصيحة خلال 30 يوماً",
    friends_recommend_reason_not_friend: "ليس في أصدقائك",
    friends_count: "صديق",
    content_rows_order: "ترتيب القنوات في الرئيسية",
    content_rows_order_empty: "افتح الرئيسية أولاً لترى قنواتها",
    content_rows_order_saved: "تم حفظ ترتيب القنوات"
  };

  Lampa.Lang.addCodes({ ar: 'العربية' });
  Lampa.Lang.AddTranslation('ar', AR);

  try {
    var n = 0; for (var k in AR) { if (Object.prototype.hasOwnProperty.call(AR, k)) n++; }
    console.log('Lampa-AR', 'Arabic registered, keys:', n);
  } catch (e) {}
})();

;
/* ===== tr_v2.js arabic subtitles ===== */
(function () {
    'use strict';

    var PLUGIN_ID = 'arabic_auto';
    var PLUGIN_TITLE = 'ArabicSubs';
    var DEFAULT_LANG = 'ara';

    var ADDONS = [
        'https://opensubtitles-v3.strem.io'
    ];
    var API_BASE = 'https://api.thesubtitledb.org';

    var LANGUAGES = [
        { code: 'eng', iso2: 'en', name: 'English', aliases: ['english'] },
        { code: 'rus', iso2: 'ru', name: 'Русский', aliases: ['russian'] },
        { code: 'spa', iso2: 'es', name: 'Español', aliases: ['spanish'] },
        { code: 'fre', iso2: 'fr', name: 'Français', aliases: ['fra', 'french'] },
        { code: 'ger', iso2: 'de', name: 'Deutsch', aliases: ['deu', 'german'] },
        { code: 'ita', iso2: 'it', name: 'Italiano', aliases: ['italian'] },
        { code: 'por', iso2: 'pt', name: 'Português', aliases: ['portuguese', 'pob', 'pt-br'] },
        { code: 'pol', iso2: 'pl', name: 'Polski', aliases: ['polish'] },
        { code: 'ukr', iso2: 'uk', name: 'Українська', aliases: ['ukrainian'] },
        { code: 'tur', iso2: 'tr', name: 'Türkçe', aliases: ['turkish'] },
        { code: 'ara', iso2: 'ar', name: 'Arabic', aliases: ['arabic', 'ar', 'ara'] }
    ];

    var PLUGIN_VERSION = 'v21-title-search-stremio-addon';
    var EXTERNAL_SEARCH_TIMEOUT = 3500;
    var SERVICE_API_BASE = 'https://lampa-subs.194.67.101.239.sslip.io';
    var TELEGRAM_BOT_URL = 'https://t.me/LampaSubsBot';
    var SERVICE_POLL_INTERVAL = 2500;
    var SERVICE_POLL_TIMEOUT = 900000;
    var SERVICE_CREDIT_CHARS = 10000;

    var EXTRA_LANGUAGE_META = {
        jpn: { iso2: 'ja', name: 'Japanese', aliases: ['japanese'] },
        chi: { iso2: 'zh', name: 'Chinese', aliases: ['zho', 'chinese', 'mandarin', 'cn'] },
        kor: { iso2: 'ko', name: 'Korean', aliases: ['korean'] },
        ara: { iso2: 'ar', name: 'Arabic', aliases: ['arabic'] },
        hin: { iso2: 'hi', name: 'Hindi', aliases: ['hindi'] },
        dut: { iso2: 'nl', name: 'Dutch', aliases: ['nld', 'dutch', 'nederlands'] },
        swe: { iso2: 'sv', name: 'Swedish', aliases: ['swedish'] },
        nor: { iso2: 'no', name: 'Norwegian', aliases: ['norwegian', 'nb', 'nn'] },
        dan: { iso2: 'da', name: 'Danish', aliases: ['danish'] },
        fin: { iso2: 'fi', name: 'Finnish', aliases: ['finnish'] },
        rum: { iso2: 'ro', name: 'Romanian', aliases: ['ron', 'romanian'] },
        cze: { iso2: 'cs', name: 'Czech', aliases: ['ces', 'czech'] },
        hun: { iso2: 'hu', name: 'Hungarian', aliases: ['hungarian'] },
        gre: { iso2: 'el', name: 'Greek', aliases: ['ell', 'greek'] },
        heb: { iso2: 'he', name: 'Hebrew', aliases: ['hebrew', 'iw'] },
        vie: { iso2: 'vi', name: 'Vietnamese', aliases: ['vietnamese'] },
        tha: { iso2: 'th', name: 'Thai', aliases: ['thai'] },
        ind: { iso2: 'id', name: 'Indonesian', aliases: ['indonesian'] },
        may: { iso2: 'ms', name: 'Malay', aliases: ['msa', 'malay'] }
    };
    var LANGUAGE_META = buildLanguageMeta();

    if (!window.Lampa) return;

    /* Arabic webfont. Samsung Tizen (and most TV browsers) ship no Arabic font, so the
     * player's subtitle box would draw empty boxes for Arabic text. The font travels
     * inside this file and is limited by unicode-range to Arabic codepoints, so Latin
     * and Cyrillic subtitles keep the player's own font. */
    var ARABIC_FONT_B64 = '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';

    function injectArabicFont() {
        try {
            if (!document || !document.createElement || !document.head) return;
            if (document.getElementById('opensubtitles-arabic-font')) return;

            var css = '@font-face{font-family:"OpenSubtitlesArabic";'
                + 'src:url(data:font/woff;base64,' + ARABIC_FONT_B64 + ') format("woff");'
                + 'font-weight:600;font-style:normal;font-display:block;'
                + 'unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F;}'
                + '.player-video__subtitles,.player-video__subtitles-text{'
                + 'font-family:"OpenSubtitlesArabic","SegoeUI","Segoe UI",Roboto,Arial,sans-serif !important;'
                + 'unicode-bidi:plaintext;}';

            var style = document.createElement('style');
            style.id = 'opensubtitles-arabic-font';
            style.type = 'text/css';
            style.appendChild(document.createTextNode(css));
            document.head.appendChild(style);
        }
        catch (e) {}
    }

    injectArabicFont();

    if (window.console && window.console.log) {
        try { console.log('[OpenSubtitles]', 'plugin source loaded', PLUGIN_VERSION); } catch (e) {}
    }

    var Lampa = window.Lampa;
    var network = new Lampa.Reguest();
    var subtitleNetwork = new Lampa.Reguest();
    var serviceNetwork = new Lampa.Reguest();
    var activePlayerId = 0;
    var lastPlayerData = null;
    var lastKnownSubs = [];
    var stremioSubs = [];
    var translatedSubs = [];
    var searchState = 'idle';
    var injectingSubs = false;
    var nativeSubsSeen = false;
    var manualOverride = null;
    var titleSearchInProgress = false;
    var actionWasPicked = false;
    var ourLastPickAt = 0;
    var playerClosing = false;
    var latestPanelSubs = [];
    var translationMemory = {};
    var translationPending = {};
    var translationPrefetched = {};
    var translationCheckResults = {};
    var translationCheckInflight = {};
    var translationStatusNode = null;
    var translationStatusTextNode = null;

    var settingsIcon = '<svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="6" width="30" height="22" rx="4" stroke="white" stroke-width="3"/><path d="M9 32h20" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M11 13h16M11 19h11" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>';

    function buildLanguageMeta() {
        var meta = {};

        LANGUAGES.forEach(function (lang) {
            meta[lang.code] = {
                iso2: lang.iso2,
                name: lang.name,
                aliases: (lang.aliases || []).slice()
            };
        });

        for (var code in EXTRA_LANGUAGE_META) {
            if (Object.prototype.hasOwnProperty.call(EXTRA_LANGUAGE_META, code)) {
                meta[code] = EXTRA_LANGUAGE_META[code];
            }
        }

        return meta;
    }

    function storage(name, fallback) {
        return Lampa.Storage.get(name, fallback);
    }

    function localStorageGet(name) {
        try {
            if (!window.localStorage) return '';
            return window.localStorage.getItem(name) || '';
        }
        catch (e) {
            return '';
        }
    }

    function localStorageSet(name, value) {
        try {
            if (window.localStorage) window.localStorage.setItem(name, String(value || ''));
        }
        catch (e) {}
    }

    function localStorageRemove(name) {
        try {
            if (window.localStorage) window.localStorage.removeItem(name);
        }
        catch (e) {}
    }

    function persistentStorage(name, fallback) {
        var local = localStorageGet(name);
        var value;

        if (local !== '') {
            try { Lampa.Storage.set(name, local); } catch (e) {}
            return local;
        }

        value = storage(name, '');

        if (value !== '' && value !== null && typeof value !== 'undefined') {
            localStorageSet(name, value);
            return value;
        }

        return fallback;
    }

    function setPersistentStorage(name, value) {
        try { Lampa.Storage.set(name, String(value || '')); } catch (e) {}
        localStorageSet(name, value);
    }

    function clearPersistentStorage(name) {
        try { Lampa.Storage.set(name, ''); } catch (e) {}
        localStorageRemove(name);
    }

    function storageBool(name, fallback) {
        var value = Lampa.Storage.get(name, fallback ? 'true' : 'false');

        return value === true || value === 'true';
    }

    function notify(text) {
        if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(text);
        else if (Lampa.Bell && Lampa.Bell.push) Lampa.Bell.push({ text: text, icon: settingsIcon });
    }

    function logDebug() {
        if (window.console && console.log) {
            try {
                var args = Array.prototype.slice.call(arguments);
                args.unshift('[OpenSubtitles]');
                console.log.apply(console, args);
            }
            catch (e) {}
        }
    }

    function findLanguage(code) {
        code = (code || '').toLowerCase();

        for (var i = 0; i < LANGUAGES.length; i++) {
            if (LANGUAGES[i].code === code) return LANGUAGES[i];
        }

        return null;
    }

    function selectedLanguage() {
        return findLanguage(storage(PLUGIN_ID + '_lang', DEFAULT_LANG)) || findLanguage(DEFAULT_LANG);
    }

    function normalizeLangCode(rawLang) {
        var normalized = (rawLang || '').toLowerCase().trim().replace(/_/g, '-');
        var primary = normalized.split('-')[0];
        var parts = normalized ? [normalized, primary] : [];

        if (!normalized) return '';

        for (var code in LANGUAGE_META) {
            if (!Object.prototype.hasOwnProperty.call(LANGUAGE_META, code)) continue;

            var meta = LANGUAGE_META[code];
            var aliases = (meta.aliases || []).concat([code, meta.iso2, meta.name]);

            for (var i = 0; i < aliases.length; i++) {
                var alias = (aliases[i] || '').toLowerCase().replace(/_/g, '-');

                if (parts.indexOf(alias) >= 0 || (alias.length >= 3 && normalized.indexOf(alias) >= 0)) return code;
            }
        }

        return /^[a-z]{3}$/.test(primary) ? primary : '';
    }

    function languageName(code) {
        var meta = LANGUAGE_META[normalizeLangCode(code) || code];

        return meta && meta.name ? meta.name : (code || '').toUpperCase();
    }

    function promptLanguageName(code) {
        var names = {
            eng: 'English',
            rus: 'Russian',
            spa: 'Spanish',
            fre: 'French',
            ger: 'German',
            ita: 'Italian',
            por: 'Portuguese',
            pol: 'Polish',
            ukr: 'Ukrainian',
            tur: 'Turkish',
            ara: 'Arabic'
        };
        var normalized = normalizeLangCode(code) || code;

        return names[normalized] || languageName(normalized);
    }

    function matchesLanguage(rawLang, lang) {
        if (!lang) return true;

        var normalized = (rawLang || '').toLowerCase().trim().replace(/_/g, '-');
        var primary = normalized.split('-')[0];

        if (normalizeLangCode(rawLang) === lang.code) return true;
        if (normalized === lang.code || primary === lang.code) return true;
        if (normalized === lang.iso2 || primary === lang.iso2) return true;
        if (normalized === lang.name.toLowerCase()) return true;

        for (var i = 0; i < lang.aliases.length; i++) {
            if (normalized === lang.aliases[i] || primary === lang.aliases[i]) return true;
        }

        return false;
    }

    function addonBases() {
        return ADDONS.slice();
    }

    function languageOptions() {
        var values = {};

        LANGUAGES.forEach(function (lang) {
            values[lang.code] = lang.name;
        });

        return values;
    }

    function addSettings() {
        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            icon: settingsIcon,
            name: PLUGIN_TITLE,
            after: 'player'
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_enabled',
                type: 'trigger',
                default: true
            },
            field: {
                name: 'Включить поиск субтитров'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_lang',
                type: 'select',
                values: languageOptions(),
                default: DEFAULT_LANG
            },
            field: {
                name: 'Язык субтитров'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_limit',
                type: 'select',
                values: {
                    5: '5',
                    10: '10',
                    15: '15',
                    25: '25',
                    50: '50'
                },
                default: '15'
            },
            field: {
                name: 'Сколько вариантов показывать'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_android_external',
                type: 'trigger',
                default: true
            },
            field: {
                name: 'Android: передавать во внешние плееры'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_translate_enabled',
                type: 'trigger',
                default: true
            },
            field: {
                name: 'Arabic translation when no Arabic track exists',
                description: 'Free translation, done on the TV itself'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_clear_cache',
                type: 'button'
            },
            field: {
                name: 'Очистить кеш переводов',
                description: translationCacheStatusText()
            },
            onRender: function (item) {
                updateCacheStatusText(item);
            },
            onChange: function () {
                var removed = clearTranslationCache();
                if (removed) notify('Локальный кеш очищен: удалено ' + removed + '. Серверные переводы остаются доступны мгновенно');
                else notify('Кеш и так пуст');
                refreshAllCacheStatusTexts();
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_debug',
                type: 'trigger',
                default: false
            },
            field: {
                name: 'Показывать ошибки поиска'
            }
        });
    }

    var cacheStatusElements = [];

    function updateCacheStatusText(item) {
        if (!item || !item.find) return;
        try {
            var description = item.find('.settings-param__descr, .settings-param__description, .settings-param__info, .settings--descr').first();
            var text = translationCacheStatusText();

            if (description.length) {
                description.text(text);
                if (cacheStatusElements.indexOf(description[0]) === -1) cacheStatusElements.push(description[0]);
            }
            else {
                item.append('<div class="settings-param__descr opensub-cache-state">' + escapeHtml(text) + '</div>');
            }
        }
        catch (e) {}
    }

    function refreshAllCacheStatusTexts() {
        var text = translationCacheStatusText();
        for (var i = cacheStatusElements.length - 1; i >= 0; i--) {
            try {
                if (!cacheStatusElements[i] || !cacheStatusElements[i].isConnected) {
                    cacheStatusElements.splice(i, 1);
                    continue;
                }
                cacheStatusElements[i].textContent = text;
            }
            catch (e) {}
        }
    }

    function decodeError(xhr) {
        try {
            if (xhr && xhr.responseText) {
                var json = JSON.parse(xhr.responseText);
                return json.message || (json.error && (json.error.message || json.error)) || 'ошибка запроса';
            }
        }
        catch (e) {}

        if (network && network.errorDecode) {
            try {
                return network.errorDecode(xhr);
            }
            catch (e2) {}
        }

        return 'ошибка запроса';
    }

    function isEnabled() {
        return storageBool(PLUGIN_ID + '_enabled', true);
    }

    function translationEnabled() {
        return storageBool(PLUGIN_ID + '_translate_enabled', true);
    }

    function serviceBaseUrl() {
        return (SERVICE_API_BASE || '').trim().replace(/\/+$/, '');
    }

    function telegramBotUrl() {
        return (TELEGRAM_BOT_URL || '').trim().replace(/\/+$/, '');
    }

    function deviceToken() {
        return (persistentStorage(PLUGIN_ID + '_device_token', '') || '').trim();
    }

    function saveDeviceToken(token) {
        if (token) setPersistentStorage(PLUGIN_ID + '_device_token', token);
    }

    function isAccountLinked() {
        return persistentStorage(PLUGIN_ID + '_account_linked', 'false') === 'true';
    }

    function aiAccountSettingsName() {
        return isAccountLinked() ? 'Отвязать устройство' : 'Включить ИИ перевод субтитров';
    }

    var accountSettingsItem = null;

    function updateAccountSettingsName(item) {
        var target = item || accountSettingsItem;
        if (!target || !target.find) return;
        try {
            var nameEl = target.find('.settings-param__name').first();
            if (nameEl.length) nameEl.text(aiAccountSettingsName());
        }
        catch (e) {}
    }

    function refreshAccountSettingsItem() {
        if (!accountSettingsItem) return;
        updateAccountSettingsName(accountSettingsItem);
        updateAccountSettingsText(accountSettingsItem);
    }

    function unlinkAccount() {
        clearDeviceToken();
        setPersistentStorage(PLUGIN_ID + '_account_linked', 'false');
        setPersistentStorage(PLUGIN_ID + '_account_unlimited', 'false');
        clearPersistentStorage(PLUGIN_ID + '_account_balance');
        clearPersistentStorage(PLUGIN_ID + '_free_used');
        clearPersistentStorage(PLUGIN_ID + '_free_limit');
    }

    function clearDeviceToken() {
        clearPersistentStorage(PLUGIN_ID + '_device_token');
    }

    function accountStatusText() {
        var linked = persistentStorage(PLUGIN_ID + '_account_linked', 'false') === 'true';
        var unlimited = persistentStorage(PLUGIN_ID + '_account_unlimited', 'false') === 'true';
        var balance = persistentStorage(PLUGIN_ID + '_account_balance', '');
        var freeUsed = parseInt(persistentStorage(PLUGIN_ID + '_free_used', '0'), 10) || 0;
        var freeLimit = parseInt(persistentStorage(PLUGIN_ID + '_free_limit', '3'), 10) || 3;
        var freeLeft = Math.max(0, freeLimit - freeUsed);

        if (linked && unlimited) return 'Баланс: безлимит';
        if (linked && balance !== '') return 'Баланс: ' + balance + ' кредитов';

        return 'Без привязки: доступно ' + freeLeft + ' из ' + freeLimit + ' бесплатных ИИ-переводов';
    }

    function saveAccountState(account) {
        if (!account) return;

        setPersistentStorage(PLUGIN_ID + '_account_linked', account.linked ? 'true' : 'false');

        if (account.linked) {
            setPersistentStorage(PLUGIN_ID + '_account_unlimited', account.unlimited ? 'true' : 'false');
            if (typeof account.balance !== 'undefined') setPersistentStorage(PLUGIN_ID + '_account_balance', String(account.balance));
        }

        if (account.free_trial) {
            setPersistentStorage(PLUGIN_ID + '_free_used', String(account.free_trial.used || 0));
            setPersistentStorage(PLUGIN_ID + '_free_limit', String(account.free_trial.limit || 3));
        }

        try { refreshAccountSettingsItem(); }
        catch (e) {}
    }

    function updateAccountSettingsText(item) {
        if (!item || !item.find) return;

        try {
            var description = item.find('.settings-param__descr, .settings-param__description, .settings-param__info, .settings--descr').first();
            var text = accountStatusText();

            if (description.length) description.text(text);
            else item.append('<div class="settings-param__descr opensub-account-state">' + escapeHtml(text) + '</div>');
        }
        catch (e) {}
    }

    function refreshAccountState(done, fail) {
        serviceRequest('/v1/account?device_id=' + encodeURIComponent(deviceId()), false, function (account) {
            saveAccountState(account);
            if (done) done(account);
        }, function (xhr) {
            if (xhr && xhr.status === 401) {
                clearDeviceToken();
                setPersistentStorage(PLUGIN_ID + '_account_linked', 'false');
            }
            if (fail) fail(xhr);
        }, {
            timeout: 15000
        });
    }

    function deviceId() {
        var key = PLUGIN_ID + '_device_id';
        var id = persistentStorage(key, '');

        if (!id) {
            id = 'lmp-' + Math.random().toString(36).slice(2) + '-' + Date.now().toString(36);
        }

        setPersistentStorage(key, id);
        return id;
    }

    function platformName() {
        var names = ['android', 'webos', 'tizen', 'apple_tv', 'browser', 'msx'];

        if (!Lampa.Platform || !Lampa.Platform.is) return 'unknown';

        for (var i = 0; i < names.length; i++) {
            try {
                if (Lampa.Platform.is(names[i])) return names[i];
            }
            catch (e) {}
        }

        return 'unknown';
    }

    function serviceUrl(path) {
        return serviceBaseUrl() + path;
    }

    function serviceRequest(path, body, done, fail, options) {
        var params = {
            dataType: 'json',
            headers: {
                'Content-Type': 'application/json'
            }
        };
        var token = options && options.token !== false ? deviceToken() : '';
        var postData = body ? JSON.stringify(body) : false;
        var net = new Lampa.Reguest();

        if (token) params.headers.Authorization = 'Bearer ' + token;
        if (body) params.type = 'POST';

        net.timeout(options && options.timeout || 45000);
        net.silent(serviceUrl(path), done, fail, postData, params);

        return net;
    }

    function activeCard(data) {
        var activity = Lampa.Activity && Lampa.Activity.active ? Lampa.Activity.active() : {};

        return (data && (data.card || data.movie)) ||
            (activity && (activity.movie || activity.card)) ||
            {};
    }

    function isSeries(card, data) {
        // Явные признаки фильма (TMDB / Lampa.Activity / URL ?media=movie). Они должны выигрывать
        // у эвристики "у card.name значит сериал", иначе мы насильно тащим фильм через серийную
        // ветку и шлём в SubDL фиктивные season=1/episode=1.
        if (card) {
            if (card.media_type === 'movie') return false;
            if (card.media_type === 'tv') return true;
            if (card.first_air_date && !card.release_date) return true;
            if (card.release_date && !card.first_air_date && !card.number_of_seasons) return false;
            if (card.number_of_seasons) return true;
        }
        if (data) {
            if (data.media === 'movie' || data.movie_type === 'movie') return false;
            if (data.media === 'tv' || data.movie_type === 'tv') return true;
        }
        try {
            var activity = Lampa.Activity && Lampa.Activity.active ? Lampa.Activity.active() : null;
            if (activity) {
                if (activity.media === 'movie' || activity.movie_type === 'movie') return false;
                if (activity.media === 'tv' || activity.movie_type === 'tv') return true;
            }
        }
        catch (e) {}

        return Boolean(
            (card && (card.name || card.original_name || card.number_of_seasons)) ||
            (data && (data.season || data.episode || data.season_number || data.episode_number))
        );
    }

    function parseEpisode(data) {
        var dataSeason = parseInt((data && (data.season || data.season_number)) || 0, 10) || 0;
        var dataEpisode = parseInt((data && (data.episode || data.episode_number)) || 0, 10) || 0;
        var titleText = String((data && data.title) || '');
        // Берём ВСЕ доступные пути одновременно — для многосерийных торрентов сезон
        // обычно сидит в названии родительского каталога, а fname это просто "01.mkv".
        var fileSources = [data && data.fname, data && data.path, data && data.url].filter(Boolean);
        var fileText = fileSources.map(function (s) {
            try { return decodeURIComponent(String(s)); } catch (e) { return String(s); }
        }).join(' ');
        try { titleText = decodeURIComponent(titleText); } catch (e) {}
        // Не дай резрешению вроде "1920x1080" или "1280x720" попасть в матч N×N.
        var resolutionStripped = (titleText + ' ' + fileText)
            .replace(/\b\d{3,4}x\d{3,4}\b/gi, ' ');
        var match;
        var fileSeason = 0;
        var fileEpisode = 0;

        match = resolutionStripped.match(/[Ss](\d{1,2})[ ._-]*[Ee](\d{1,3})/);
        if (match) {
            fileSeason = parseInt(match[1], 10);
            fileEpisode = parseInt(match[2], 10);
        }

        if (!fileSeason || !fileEpisode) {
            match = resolutionStripped.match(/(?:^|[^\d])(\d{1,2})x(\d{1,3})(?!\d)/i);
            if (match) {
                fileSeason = fileSeason || parseInt(match[1], 10);
                fileEpisode = fileEpisode || parseInt(match[2], 10);
            }
        }

        // Сезон из текста: "Season 3", "3rd Season", "Сезон 3", "S03". И title, и весь путь.
        if (!fileSeason) {
            var seasonText = titleText + ' ' + fileText;
            match = seasonText.match(/(?:season|сезон)\s*(\d{1,2})\b/i)
                || seasonText.match(/\b(\d{1,2})(?:st|nd|rd|th)\s*season\b/i)
                || seasonText.match(/(?:^|[^A-Za-z\d])S(\d{1,2})(?:[^A-Za-z\d]|$)/);
            if (match) {
                var maybeSeason = parseInt(match[1], 10);
                if (maybeSeason > 0 && maybeSeason < 30) fileSeason = maybeSeason;
            }
        }

        // Эпизод из имени файла: "01.mkv", "[Group] 01 [tag].mkv", "Title - 01.mkv", "Title 01v2.mkv".
        if (!fileEpisode) {
            var basename = fileText.replace(/^.*[\/\\]/, '').replace(/\.[a-z0-9]{2,4}$/i, '');
            var stripped = basename.replace(/\[[^\]]*\]/g, ' ').replace(/\([^)]*\)/g, ' ');
            match = stripped.match(/(?:^|[\s_\-.])(\d{1,3})(?:v\d)?(?=[\s_\-.]|$)/);
            if (match) {
                var maybeEpisode = parseInt(match[1], 10);
                if (maybeEpisode > 0 && maybeEpisode < 1000) fileEpisode = maybeEpisode;
            }
        }

        // Эпизод нашли, а сезон нет — почти всегда сезон 1 (типично для аниме первого сезона).
        if (fileEpisode && !fileSeason) fileSeason = 1;

        // Приоритет: если из имени файла достали что-то осмысленное — используем именно его.
        // Lampa для movie-карточек прокидывает data.season=1, data.episode=1 как дефолты,
        // и они полностью перекрывают реальные значения из торрента-сериала. Поэтому
        // file-extracted данные имеют приоритет.
        if (fileSeason || fileEpisode) {
            return {
                season: fileSeason || dataSeason || 0,
                episode: fileEpisode || dataEpisode || 0
            };
        }

        return { season: dataSeason, episode: dataEpisode };
    }

    function cleanShowName(text) {
        var base = String(text || '');
        base = base.replace(/\[[^\]]*\]/g, ' ').replace(/\([^)]*\)/g, ' ');
        base = base.replace(/\b(?:season|сезон)\s*\d+.*/i, '');
        base = base.replace(/\b\d{1,2}(?:st|nd|rd|th)\s*season.*/i, '');
        base = base.replace(/\bs\d{1,2}(?:\s*e\d{1,3})?\b.*/i, '');
        base = base.replace(/\b\d{1,2}x\d{1,3}\b.*/i, '');
        base = base.replace(/\bpart\s*\d+\b.*/i, '');
        base = base.replace(/\s+-\s+\d{1,3}(?:v\d)?(\s.*)?$/i, '');
        base = base.replace(/\b(720p|1080p|2160p|4k|bdrip|bluray|webrip|webdl|hdtv|hevc|h264|h265|x264|x265|10bit|flac|aac|ac3|dts|multi|dual|dub|sub|raw|ova|oad|movie|complete)\b.*/gi, '');
        base = base.replace(/\b\d{3,4}x\d{3,4}\b.*/i, '');
        base = base.replace(/\b(?:19|20)\d{2}\b/g, '');
        // Хвостовой "3rd" / "2nd" / "1st" / "4th" без "Season" — обычно остаток от
        // обрезанного "3rd Season". Срезаем, если оно последнее слово.
        base = base.replace(/\s+\d{1,2}(?:st|nd|rd|th)\s*$/i, '');
        base = base.replace(/[._]/g, ' ').replace(/\s+/g, ' ').trim();
        base = base.replace(/^[-:\s]+|[-:\s]+$/g, '');
        if (base.length < 3 || /^\d+$/.test(base)) return '';
        return base;
    }

    // Достаём очищенное имя шоу из имени файла / торрента / папки. Помогает в кейсах,
    // когда Lampa сматчила контент с не той карточкой TMDB (типичная история для аниме):
    // имя файла либо родительский каталог торрента содержит правильное имя шоу.
    function extractShowFromFilename(data) {
        if (!data) return '';
        // Порядок: файл/путь/url раньше title.
        var sources = [data.fname, data.path, data.url, data.title].filter(Boolean);
        for (var i = 0; i < sources.length; i++) {
            var raw = String(sources[i] || '');
            try { raw = decodeURIComponent(raw); } catch (e) {}
            // Разбиваем на сегменты пути и идём от файла к корню — обычно имя шоу в
            // родительском каталоге, а файл это просто "01.mkv".
            var segments = raw.split(/[\/\\]/).filter(Boolean);
            for (var j = segments.length - 1; j >= 0; j--) {
                var seg = segments[j];
                // На последнем сегменте отрезаем расширение.
                if (j === segments.length - 1) seg = seg.replace(/\.[a-z0-9]{2,4}$/i, '');
                var cleaned = cleanShowName(seg);
                if (cleaned) return cleaned;
            }
        }
        return '';
    }

    function normalizeImdb(imdb) {
        if (!imdb) return '';

        imdb = (imdb + '').trim();
        if (!/^tt\d+/i.test(imdb)) imdb = 'tt' + imdb.replace(/\D/g, '');

        return /^tt\d+/i.test(imdb) ? imdb : '';
    }

    function loadImdbIfNeeded(card, data, done) {
        if (card && card.imdb_id) return done(normalizeImdb(card.imdb_id));
        if (!card || !card.id || !Lampa.TMDB || !Lampa.TMDB.external_imdb_id) return done('');

        Lampa.TMDB.external_imdb_id({
            type: isSeries(card, data) ? 'tv' : 'movie',
            id: card.id
        }, function (imdb) {
            imdb = normalizeImdb(imdb);

            if (imdb && card) card.imdb_id = imdb;

            done(imdb);
        });
    }

    function stremioRequestId(card, data, imdb) {
        var type = isSeries(card, data) ? 'series' : 'movie';
        var id = imdb;

        if (manualOverride && manualOverride.type) type = manualOverride.type;
        if (!id) return null;

        if (type === 'series') {
            var season = manualOverride && manualOverride.season;
            var episode = manualOverride && manualOverride.episode;

            if (!season || !episode) {
                var auto = parseEpisode(data || {});
                season = season || auto.season;
                episode = episode || auto.episode;
            }

            if (!season || !episode) return null;
            id += ':' + season + ':' + episode;
        }

        return { type: type, id: id };
    }

    function buildAddonUrl(base, type, id) {
        return base + '/subtitles/' + type + '/' + encodeURIComponent(id) + '.json';
    }

    function buildRestUrl(type, id, langCode) {
        var parts = id.split(':');
        var imdbDigits = parts[0].replace(/^tt/i, '');

        if (type === 'series' && parts.length >= 3) {
            return 'https://rest.opensubtitles.org/search/episode-' + parts[2] +
                '/imdbid-' + imdbDigits +
                '/season-' + parts[1] +
                '/sublanguageid-' + langCode;
        }
        return 'https://rest.opensubtitles.org/search/imdbid-' + imdbDigits + '/sublanguageid-' + langCode;
    }

    // REST OpenSubtitles по IMDb БЕЗ season/episode — отдаёт ВСЕ субтитры показа сразу.
    function buildRestUrlByImdb(imdb, langCode) {
        var digits = String(imdb || '').replace(/^tt/i, '').replace(/\D/g, '');
        if (!digits) return '';
        return 'https://rest.opensubtitles.org/search/imdbid-' + digits + '/sublanguageid-' + langCode;
    }

    function subtitleDownloadUrl(url) {
        var value = (url || '').trim();
        var query = '';
        var hash = '';
        var hashIndex;
        var queryIndex;

        if (!value || /\.srt(?:[?#]|$)/i.test(value)) return value;
        if (!/subs\d*\.strem\.io\/.*\/file\/[^/?#]+/i.test(value)) return value;

        hashIndex = value.indexOf('#');
        if (hashIndex >= 0) {
            hash = value.substring(hashIndex);
            value = value.substring(0, hashIndex);
        }

        queryIndex = value.indexOf('?');
        if (queryIndex >= 0) {
            query = value.substring(queryIndex);
            value = value.substring(0, queryIndex);
        }

        return value + '.srt' + query + hash;
    }

    function mapRestItems(items) {
        if (!items || !items.length) return [];
        var mapped = [];
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (!item || !item.IDSubtitleFile) continue;
            var source = item._source || 'opensubtitles';
            var url;
            if (source === 'subdl') {
                url = item.SubDownloadLink || '';
            }
            else {
                // rest.opensubtitles.org отдаёт .gz, который Lampa.Reguest читает как мусор и
                // парсер выдаёт "Файл субтитров пустой или не распознан". Поэтому всегда тянем
                // через Stremio CDN — там тот же файл, распакованный и нормализованный в UTF-8.
                url = 'https://subs5.strem.io/en/download/subencoding-stremio-utf8/src-api/file/' + item.IDSubtitleFile + '.srt';
            }
            if (!url) continue;
            mapped.push({
                id: item.IDSubtitle || item.IDSubtitleFile,
                url: url,
                lang: item.SubLanguageID || '',
                SubEncoding: 'utf-8',
                m: 'i',
                g: String(parseInt(item.SubDownloadsCnt, 10) || 0),
                _source: source,
                // Имя файла и release-метка из SubDL — чтобы пикер мог их показать.
                release: String(item.MovieReleaseName || '').trim(),
                filename: String(item.MovieName || '').trim(),
                // IMDb который сервер достал через title-резолв (у SubDL результатов).
                resolvedImdb: String(item._resolved_imdb || '').trim()
            });
        }
        return mapped;
    }

    // Stremio-аддон и REST OpenSubtitles возвращают один и тот же саб с разными URL
    // (например `subs5.strem.io/.../file/123456.srt` vs `subs7.strem.io/.../file/123456.srt`).
    // Чтобы дедуп их склеил, ключ берём по числовому IDSubtitleFile из URL/id.
    function subtitleDedupeKey(item, url) {
        if (item && item._source === 'subdl') return 'subdl|' + url;
        var fromUrl = String(url || '').match(/\/(?:file|sub|subtitles)\/(\d{3,})/i);
        if (fromUrl) return 'os|' + fromUrl[1];
        var rawId = String(item && item.id || '');
        if (/^\d{3,}$/.test(rawId)) return 'os|' + rawId;
        return 'url|' + (url || rawId);
    }

    function searchFor(data) {
        var playerId = activePlayerId;
        var card = activeCard(data);

        stremioSubs = [];
        translatedSubs = [];
        searchState = 'searching';
        installToPanel();


        loadImdbIfNeeded(card, data, function (imdb) {
            if (playerId !== activePlayerId) return;

            var request = stremioRequestId(card, data, imdb);

            if (!request) {
                // Без IMDb Stremio-аддоны и REST OpenSubtitles не работают, но SubDL умеет
                // искать по tmdb_id/названию. Дёрнем его напрямую, если есть что искать.
                var hasFallbackId = card && (card.id || card.name || card.original_name || card.title || card.original_title);
                var auto = parseEpisode(data || {});
                var hasEpisode = (manualOverride && manualOverride.season && manualOverride.episode) || (auto.season && auto.episode);

                if (hasFallbackId && (hasEpisode || !isSeries(card, data))) {
                    logDebug('search without IMDb, trying SubDL only');
                    fetchFromSubdl(card, null, function (extra) {
                        if (playerId !== activePlayerId) return;
                        stremioSubs = mapStremioResults(extra || []);
                        translatedSubs = mapTranslationCandidates(extra || [], card);
                        searchState = stremioSubs.length || translatedSubs.length ? 'ready' : 'empty';
                        installToPanel();
                        if (manualOverride) {
                            if (stremioSubs.length) notify('Найдено ' + stremioSubs.length + ' субтитров');
                            else if (translatedSubs.length) notify(selectedLanguage().name + ' не найдены, доступен автоперевод с ' + languageName(translatedSubs[0].sourceLang));
                            else notify(selectedLanguage().name + ' не найдены для S' + manualOverride.season + 'E' + manualOverride.episode);
                        }
                    });
                    return;
                }

                searchState = isSeries(card, data) ? 'no-episode' : 'no-imdb';
                installToPanel();
                if (manualOverride) {
                    notify(PLUGIN_TITLE + ': не удалось определить шоу для поиска');
                }
                return;
            }

            var bases = addonBases();
            var lang = selectedLanguage();
            // REST OS принимает один язык за раз. Дёргаем И целевой, И исходный,
            // чтобы у OS было откуда давать ИИ-кандидатов, когда Stremio-аддон
            // молчит/недоступен. Иначе единственный источник на перевод — SubDL.
            var sourceLang = effectiveSourceLanguage(originalLanguageCode(card));
            var restLangs = [lang.code];
            if (sourceLang && sourceLang !== lang.code) restLangs.push(sourceLang);
            var pending = bases.length + restLangs.length;
            var rawList = [];
            var anySuccess = false;
            var lastError = null;
            var subdlAttempted = false;

            logDebug('search', request.type, request.id, 'across', bases.length, 'addons + rest.opensubtitles.org for langs', restLangs.join(','));

            bases.forEach(function (base) {
                var url = buildAddonUrl(base, request.type, request.id);
                var net = new Lampa.Reguest();

                net.timeout(15000);
                net.silent(url, function (json) {
                    if (playerId !== activePlayerId) return;

                    anySuccess = true;
                    var items = json && json.subtitles ? json.subtitles : [];

                    items.forEach(function (item) { item._addon = base; });
                    rawList = rawList.concat(items);

                    logDebug('addon', base, 'returned', items.length);

                    if (--pending === 0) finalize();
                }, function (xhr) {
                    if (playerId !== activePlayerId) return;

                    lastError = xhr;
                    logDebug('addon error', base, xhr && xhr.status);

                    if (--pending === 0) finalize();
                });
            });

            restLangs.forEach(function (langCode) {
                var url = buildRestUrl(request.type, request.id, langCode);
                var net = new Lampa.Reguest();

                net.timeout(15000);
                net.silent(url, function (items) {
                    if (playerId !== activePlayerId) return;

                    anySuccess = true;
                    var mapped = mapRestItems(items);
                    rawList = rawList.concat(mapped);

                    logDebug('rest.opensubtitles.org returned', mapped.length, 'items for', langCode);

                    if (--pending === 0) finalize();
                }, function (xhr) {
                    if (playerId !== activePlayerId) return;

                    lastError = lastError || xhr;
                    logDebug('rest.opensubtitles.org error', langCode, xhr && xhr.status);

                    if (--pending === 0) finalize();
                });
            });

            var tsdbArabicTried = false;
            var tsdbEnglishTried = false;

            function tsdbUrl(lang) {
                var parts = String(request.id).split(':');
                var base = API_BASE + '/v1/by-imdb/' + parts[0];

                if (request.type === 'series' && parts[1] && parts[2]) {
                    base += '/season/' + parts[1] + '/episode/' + parts[2];
                }

                return base + '?lang=' + lang + '&limit=' + (lang === 'ar' ? 30 : 5);
            }

            /* second Arabic source: The Subtitle DB, no key */
            function fetchTsdb(lang, doneTsdb) {
                var net = new Lampa.Reguest();

                net.timeout(12000);
                net.silent(tsdbUrl(lang), function (json) {
                    if (playerId !== activePlayerId) return;

                    var items = (json && json.subtitles && json.subtitles.items) || [];
                    var out = [];

                    items.forEach(function (it) {
                        if (!it || !it.download_url) return;

                        var release = String(it.release_name || '').trim();

                        out.push({
                            id: it.id || it.download_url,
                            url: it.download_url,
                            lang: lang === 'ar' ? 'ara' : 'eng',
                            SubEncoding: it.encoding || '',
                            g: String(it.downloads || 0),
                            release: release,
                            filename: release
                        });
                    });

                    logDebug('subtitledb', lang, '→', out.length, 'items');
                    doneTsdb(out);
                }, function (xhr) {
                    logDebug('subtitledb error', lang, xhr && xhr.status);
                    doneTsdb([]);
                });
            }

            function finalize() {
                stremioSubs = mapStremioResults(rawList);
                translatedSubs = mapTranslationCandidates(rawList, card);

                if (!stremioSubs.length && !tsdbArabicTried) {
                    tsdbArabicTried = true;
                    fetchTsdb('ar', function (extra) {
                        if (playerId !== activePlayerId) return;
                        if (extra.length) { anySuccess = true; rawList = rawList.concat(extra); }
                        finishUp();
                    });
                    return;
                }

                finishUp();
            }

            function finishUp() {
                stremioSubs = mapStremioResults(rawList);
                translatedSubs = mapTranslationCandidates(rawList, card);

                logDebug('merged', rawList.length, '→ arabic', stremioSubs.length, 'translatable', translatedSubs.length);

                if (!stremioSubs.length && !translatedSubs.length && !subdlAttempted) {
                    subdlAttempted = true;
                    fetchFromSubdl(card, request, function (extra) {
                        if (playerId !== activePlayerId) return;
                        if (extra && extra.length) { anySuccess = true; rawList = rawList.concat(extra); }
                        finishUp();
                    });
                    return;
                }

                if (!stremioSubs.length && !translatedSubs.length && !tsdbEnglishTried) {
                    tsdbEnglishTried = true;
                    fetchTsdb('en', function (extra) {
                        if (playerId !== activePlayerId) return;
                        if (extra.length) { anySuccess = true; rawList = rawList.concat(extra); }
                        finishUp();
                    });
                    return;
                }

                if (!anySuccess) searchState = 'error';
                else searchState = stremioSubs.length || translatedSubs.length ? 'ready' : 'empty';

                installToPanel();

                if (manualOverride) {
                    if (stremioSubs.length) notify('Найдено ' + stremioSubs.length + ' субтитров');
                    else if (translatedSubs.length) notify(PLUGIN_TITLE + ': no Arabic track, translating one now');
                    else notify(PLUGIN_TITLE + ': nothing found for this film');
                }

                /* without being asked: play the Arabic track if there is one, translate one if there is not */
                if (stremioSubs.length) autoPickArabic(stremioSubs[0]);
                else if (translatedSubs.length) autoTranslate(translatedSubs[0]);
            }
        });
    }

    /* Was the SubDL proxy: now a free title lookup on The Subtitle DB, no key and no
     * account. Covers the case where the card carries no IMDb id at all. */
    function normalizeTitle(text) {
        return String(text || '').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF ]+/g, ' ').replace(/\s+/g, ' ').trim();
    }

    /* The search endpoint's own order is unreliable: take the name that matches. */
    function pickBestTitle(results, query) {
        var q = normalizeTitle(query);
        var exact = null, partial = null, first = null;

        for (var i = 0; i < results.length; i++) {
            var r = results[i];
            if (!r || !r.imdb) continue;
            if (!first) first = r;

            var name = normalizeTitle(r.name || r.original_title);
            if (!name) continue;
            if (!exact && name === q) exact = r;
            else if (!partial && (name.indexOf(q) === 0 || q.indexOf(name) === 0)) partial = r;
        }

        return exact || partial || first;
    }

    function fetchFromSubdl(card, request, done) {
        var titleSearch = manualOverride && manualOverride.type === 'titleSearch';
        var cardTitle = (card && (card.name || card.original_name || card.title || card.original_title)) || '';
        var filenameShow = extractShowFromFilename(lastPlayerData);
        var query = (titleSearch && manualOverride.query) || filenameShow || cardTitle;

        if (!query) {
            logDebug('title lookup skipped — nothing to search by');
            done([]);
            return;
        }

        var parts = String(request && request.id || '').split(':');
        var season = parts[1] || (manualOverride && manualOverride.season) || '';
        var episode = parts[2] || (manualOverride && manualOverride.episode) || '';

        if (!season || !episode) {
            var auto = parseEpisode(lastPlayerData || {});
            season = season || auto.season || '';
            episode = episode || auto.episode || '';
        }

        logDebug('title lookup', query, season && episode ? ('S' + season + 'E' + episode) : '');

        var net = new Lampa.Reguest();
        net.timeout(12000);
        net.silent(API_BASE + '/v1/by-search?query=' + encodeURIComponent(query), function (json) {
            var results = (json && json.results) || [];
            var pick = pickBestTitle(results, query);

            if (!pick) { done([]); return; }

            logDebug('title lookup match', pick.name, pick.imdb, 'vs', query);

            function list(lang, next) {
                var listUrl = API_BASE + '/v1/by-imdb/' + pick.imdb;
                if (season && episode) listUrl += '/season/' + season + '/episode/' + episode;

                var listNet = new Lampa.Reguest();
                listNet.timeout(12000);
                listNet.silent(listUrl + '?lang=' + lang + '&limit=' + (lang === 'ar' ? 20 : 5), function (listJson) {
                    var items = (listJson && listJson.subtitles && listJson.subtitles.items) || [];
                    var out = [];

                    items.forEach(function (it) {
                        if (!it || !it.download_url) return;
                        var release = String(it.release_name || '').trim();
                        out.push({
                            id: it.id || it.download_url,
                            url: it.download_url,
                            lang: lang === 'ar' ? 'ara' : 'eng',
                            SubEncoding: it.encoding || '',
                            g: String(it.downloads || 0),
                            release: release,
                            filename: release
                        });
                    });

                    logDebug('title lookup', lang, '→', out.length, 'items');
                    next(out);
                }, function () { next([]); });
            }

            list('ar', function (arabic) {
                if (arabic.length) return done(arabic);
                /* no Arabic for it: take English so it can be translated */
                list('en', function (english) { done(english); });
            });
        }, function (xhr) {
            logDebug('title lookup failed', xhr && xhr.status);
            done([]);
        });
    }

    function searchExternalSubs(data, done) {
        var card = activeCard(data);
        var finished = false;
        var nets = [];
        var timer = setTimeout(function () {
            finish([], 'timeout');
        }, EXTERNAL_SEARCH_TIMEOUT);

        function finish(list, state) {
            if (finished) return;

            finished = true;
            clearTimeout(timer);

            nets.forEach(function (net) {
                try { net.clear(); } catch (e) {}
            });

            done(list || [], state || 'empty');
        }

        loadImdbIfNeeded(card, data, function (imdb) {
            if (finished) return;

            var savedManualOverride = manualOverride;
            var request;

            try {
                manualOverride = null;
                request = stremioRequestId(card, data, imdb);
            }
            finally {
                manualOverride = savedManualOverride;
            }

            if (!request) {
                finish([], isSeries(card, data) ? 'no-episode' : 'no-imdb');
                return;
            }

            var bases = addonBases();
            var lang = selectedLanguage();
            var pending = bases.length + 1;
            var rawList = [];
            var anySuccess = false;

            function finalize() {
                var mapped = mapStremioResults(rawList);

                finish(mapped, anySuccess ? (mapped.length ? 'ready' : 'empty') : 'error');
            }

            logDebug('external android: search', request.type, request.id, 'across', bases.length, 'addons + rest.opensubtitles.org');

            bases.forEach(function (base) {
                var url = buildAddonUrl(base, request.type, request.id);
                var net = new Lampa.Reguest();

                nets.push(net);
                net.timeout(EXTERNAL_SEARCH_TIMEOUT);
                net.silent(url, function (json) {
                    if (finished) return;

                    anySuccess = true;
                    rawList = rawList.concat(json && json.subtitles ? json.subtitles : []);

                    if (--pending === 0) finalize();
                }, function () {
                    if (finished) return;

                    if (--pending === 0) finalize();
                });
            });

            (function fetchRest() {
                var url = buildRestUrl(request.type, request.id, lang.code);
                var net = new Lampa.Reguest();

                nets.push(net);
                net.timeout(EXTERNAL_SEARCH_TIMEOUT);
                net.silent(url, function (items) {
                    if (finished) return;

                    anySuccess = true;
                    rawList = rawList.concat(mapRestItems(items));

                    if (--pending === 0) finalize();
                }, function () {
                    if (finished) return;

                    if (--pending === 0) finalize();
                });
            })();
        });
    }

    function mapStremioResults(results) {
        // В title-search режиме показываем все результаты, не режем limit'ом.
        var limit = titleSearchInProgress ? 1000 : (parseInt(storage(PLUGIN_ID + '_limit', '15'), 10) || 15);
        var lang = selectedLanguage();
        var seen = {};
        var mapped = [];

        results.forEach(function (item) {
            var rawLang = (item && (item.lang || item.language || item.SubLanguageID || item.iso639)) || '';
            var url = subtitleDownloadUrl(item && item.url);

            if (!url || !matchesLanguage(rawLang, lang)) return;

            var key = subtitleDedupeKey(item, url);
            if (seen[key]) return;

            seen[key] = true;

            mapped.push({
                stremio: true,
                source: 'stremio-opensubtitles',
                origin: item && item._source === 'subdl' ? 'subdl' : 'opensubtitles',
                id: item.id || url,
                url: url,
                lang: lang.code,
                langCode: lang.code,
                encoding: item.SubEncoding || item.subEncoding || '',
                match: item.m || '',
                score: item.g || '',
                release: item.release || '',
                filename: item.filename || ''
            });
        });

        mapped.sort(function (a, b) {
            var ag = parseInt(a.score || '0', 10) || 0;
            var bg = parseInt(b.score || '0', 10) || 0;

            return bg - ag;
        });

        return mapped.slice(0, limit);
    }

    function itemLanguage(item) {
        return normalizeLangCode(item && (item.lang || item.language || item.srclang || item.SubLanguageID || item.iso639 || item.langCode || item.label || item.name || item.title));
    }

    function itemScore(item) {
        return parseInt(item && (item.g || item.score || item.SubDownloadsCnt || item.downloads) || '0', 10) || 0;
    }

    function originalLanguageCode(card) {
        var raw = card && (card.original_language || card.original_lang || card.originalLanguage);

        if (!raw && card && card.spoken_languages && card.spoken_languages.length) {
            var spoken = card.spoken_languages[0] || {};
            raw = spoken.iso_639_1 || spoken.iso_639_2 || spoken.name;
        }

        return normalizeLangCode(raw);
    }

    function effectiveSourceLanguage(original) {
        var code = String(original || '').toLowerCase();
        if (!code) return 'eng';
        if (code === 'jpn') return 'eng';
        return code;
    }

    function translationSourceRank(code, original, target) {
        var order = ['fre', 'spa', 'ger', 'ita', 'por', 'kor', 'chi', 'pol', 'ukr', 'tur', 'dut', 'swe', 'nor', 'dan', 'fin', 'jpn'];
        var index;

        if (!code || code === target) return 999;

        var effective = effectiveSourceLanguage(original);
        if (code === effective) return 0;
        if (code === 'eng') return 1;

        index = order.indexOf(code);
        return index >= 0 ? index + 2 : 100;
    }

    function mapTranslationCandidates(results, card) {
        if (!translationEnabled()) return [];

        var target = selectedLanguage();
        var original = originalLanguageCode(card);
        var seen = {};
        var mapped = [];

        results.forEach(function (item) {
            var sourceLang = itemLanguage(item);
            var url = subtitleDownloadUrl(item && item.url);
            var rank = translationSourceRank(sourceLang, original, target.code);

            if (!url || !sourceLang || sourceLang === target.code || rank >= 999) return;

            var key = subtitleDedupeKey(item, url);
            if (seen[key]) return;

            seen[key] = true;
            mapped.push({
                stremio: true,
                translated: true,
                source: 'stremio-opensubtitles-translated',
                origin: item && item._source === 'subdl' ? 'subdl' : 'opensubtitles',
                id: item.id || url,
                url: url,
                sourceUrl: url,
                sourceLang: sourceLang,
                targetLang: target.code,
                lang: target.code,
                langCode: target.code,
                encoding: item.SubEncoding || item.subEncoding || '',
                match: item.m || '',
                score: itemScore(item),
                rank: rank,
                release: item.release || '',
                filename: item.filename || ''
            });
        });

        mapped.sort(function (a, b) {
            if (a.rank !== b.rank) return a.rank - b.rank;
            // При равном языковом ранге предпочитаем OpenSubtitles над SubDL: пользователь
            // явно просил OS как основной источник, SubDL только когда у OS нечего взять.
            if (a.origin !== b.origin) return a.origin === 'subdl' ? 1 : -1;
            return b.score - a.score;
        });

        // В title-search режиме показываем все кандидаты, в обычном — только лучший.
        var keepAll = titleSearchInProgress;
        return keepAll ? mapped : mapped.slice(0, 1);
    }

    function cueTimeValue(value, fromSeconds) {
        var parsed;

        if (typeof value === 'string') {
            if (value.indexOf(':') >= 0) return timeToMs(value);
            parsed = parseFloat(value.replace(',', '.'));
            if (!Number.isFinite(parsed)) return 0;
            return fromSeconds ? Math.round(parsed * 1000) : Math.round(parsed);
        }

        parsed = Number(value || 0);
        if (!Number.isFinite(parsed)) return 0;

        return fromSeconds ? Math.round(parsed * 1000) : Math.round(parsed);
    }

    function normalizeCueArray(cues) {
        var result = [];

        if (!cues || typeof cues.length === 'undefined') return result;

        Array.prototype.slice.call(cues || []).forEach(function (cue) {
            var hasMs = typeof cue.start_ms !== 'undefined' || typeof cue.end_ms !== 'undefined' || typeof cue.startMs !== 'undefined' || typeof cue.endMs !== 'undefined';
            var hasSeconds = typeof cue.startTime !== 'undefined' || typeof cue.endTime !== 'undefined';
            var start = hasMs ? cueTimeValue(cue.start_ms || cue.startMs, false) : cueTimeValue(hasSeconds ? cue.startTime : cue.start, hasSeconds);
            var end = hasMs ? cueTimeValue(cue.end_ms || cue.endMs, false) : cueTimeValue(hasSeconds ? cue.endTime : cue.end, hasSeconds);
            var text = cue.text || cue.value || cue.content || cue.label || '';

            if (!text && cue.getCueAsHTML) {
                try { text = cue.getCueAsHTML().textContent || ''; }
                catch (e) {}
            }

            text = cleanSubtitleText(text);

            if (end > start && text) {
                result.push({
                    start: start,
                    end: end,
                    text: text
                });
            }
        });

        return result;
    }

    function textTrackCues(track) {
        var cues = [];
        var previousMode;

        if (!track) return cues;

        try {
            previousMode = track.mode;
            if (track.mode === 'disabled') track.mode = 'hidden';
        }
        catch (e) {}

        try {
            cues = normalizeCueArray(track.cues || track.activeCues || []);
        }
        catch (e2) {
            cues = [];
        }

        try {
            if (previousMode === 'disabled' && track.mode === 'hidden') track.mode = 'disabled';
        }
        catch (e3) {}

        return cues;
    }

    function currentVideoTextTracks() {
        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
        var tracks = video && video.textTracks;

        return tracks && tracks.length ? Array.prototype.slice.call(tracks) : [];
    }

    var COMMON_FRAMERATES = [23.976, 24, 25, 29.97, 30, 50, 60];
    var ASSUMED_SUBTITLE_FPS = 23.976;

    function detectVideoFps(video) {
        if (!video) return null;
        var elapsed = video.currentTime;
        if (!elapsed || elapsed < 10) return null;

        var frames = null;
        try {
            if (typeof video.getVideoPlaybackQuality === 'function') {
                var q = video.getVideoPlaybackQuality();
                if (q && q.totalVideoFrames) frames = q.totalVideoFrames;
            }
        }
        catch (e) {}
        if (!frames && typeof video.webkitDecodedFrameCount === 'number') frames = video.webkitDecodedFrameCount;
        if (!frames && typeof video.mozDecodedFrames === 'number') frames = video.mozDecodedFrames;

        if (!frames || frames < 100) return null;

        var measuredFps = frames / elapsed;
        var bestFps = null;
        var bestDiff = 0.1;
        for (var i = 0; i < COMMON_FRAMERATES.length; i++) {
            var diff = Math.abs(measuredFps - COMMON_FRAMERATES[i]);
            if (diff < bestDiff) {
                bestDiff = diff;
                bestFps = COMMON_FRAMERATES[i];
            }
        }
        return bestFps;
    }

    function detectFramerateInfo(cues) {
        if (!cues || !cues.length) return null;

        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
        if (!video) return null;

        var videoFps = detectVideoFps(video);
        if (!videoFps) return null;

        var ratio = ASSUMED_SUBTITLE_FPS / videoFps;
        if (Math.abs(ratio - 1) < 0.005) return { videoFps: videoFps, ratio: 1, shouldRescale: false };

        var duration = video.duration;
        if (duration && isFinite(duration) && duration > 60) {
            var lastEndSec = cues[cues.length - 1].end / 1000;
            var rescaledEnd = lastEndSec * ratio;
            if (rescaledEnd < duration * 0.5 || rescaledEnd > duration * 1.05) {
                return { videoFps: videoFps, ratio: 1, shouldRescale: false };
            }
        }

        return { videoFps: videoFps, ratio: ratio, shouldRescale: true };
    }

    function rescaleCues(cues, ratio) {
        if (!cues || !cues.length || ratio === 1) return cues;
        return cues.map(function (cue) {
            return {
                start: Math.round(cue.start * ratio),
                end: Math.round(cue.end * ratio),
                text: cue.text
            };
        });
    }

    var SUBS_OFF_BODY_CLASS = 'opensubtitles-ru-subs-off';

    function ensureSubsOffStyles() {
        if (typeof document === 'undefined' || !document.head) return;
        if (document.getElementById('opensubtitles-ru-subs-off-styles')) return;

        var hideRule = 'display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important;';
        var prefix = 'body.' + SUBS_OFF_BODY_CLASS + ' ';

        var style = document.createElement('style');
        style.id = 'opensubtitles-ru-subs-off-styles';
        style.textContent =
            prefix + '.subtitles,' +
            prefix + '.player-subtitles,' +
            prefix + '.player .subtitles,' +
            prefix + '.player-video .subtitles,' +
            prefix + '.player-position .subtitles,' +
            prefix + '[class*="subtitle"]:not([class*="settings"]):not([class*="opensubtitles"]):not([class*="opensub-"]),' +
            prefix + '[class*="caption"]:not([class*="settings"]):not([class*="opensubtitles"]):not([class*="opensub-"]),' +
            prefix + 'video::cue,' +
            prefix + 'video::-webkit-media-text-track-container,' +
            prefix + 'video::-webkit-media-text-track-display,' +
            prefix + 'video::-webkit-media-text-track-display-backdrop {' +
                hideRule +
            '}';
        document.head.appendChild(style);
    }

    function isOurDomElement(el) {
        if (!el || !el.className) return false;
        var cls = typeof el.className === 'string' ? el.className : (el.className.baseVal || '');
        return cls.indexOf('opensubtitles') >= 0 || cls.indexOf('opensub-') >= 0;
    }

    function looksLikeSubtitleNode(el) {
        if (!el || el.nodeType !== 1) return false;
        if (isOurDomElement(el)) return false;
        var cls = (typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal || '')).toLowerCase();
        if (!cls) return false;
        if (cls.indexOf('settings') >= 0) return false;
        return cls.indexOf('subtitle') >= 0 || cls.indexOf('caption') >= 0;
    }

    function forceHideSubtitleNodes() {
        if (typeof document === 'undefined') return;
        var nodes;
        try {
            nodes = document.querySelectorAll('[class*="subtitle"],[class*="caption"]');
        }
        catch (e) { return; }
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (!looksLikeSubtitleNode(el)) continue;
            try {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
            }
            catch (e) {}
        }
    }

    function restoreSubtitleNodes() {
        if (typeof document === 'undefined') return;
        var nodes;
        try {
            nodes = document.querySelectorAll('[class*="subtitle"],[class*="caption"]');
        }
        catch (e) { return; }
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (!looksLikeSubtitleNode(el)) continue;
            try {
                el.style.removeProperty('display');
                el.style.removeProperty('visibility');
            }
            catch (e) {}
        }
    }

    function setSubsContainerHidden(hidden) {
        if (typeof document === 'undefined' || !document.body) return;
        ensureSubsOffStyles();
        try {
            if (hidden) {
                document.body.classList.add(SUBS_OFF_BODY_CLASS);
                forceHideSubtitleNodes();
            }
            else {
                document.body.classList.remove(SUBS_OFF_BODY_CLASS);
                restoreSubtitleNodes();
            }
        }
        catch (e) {}
    }

    function disableWebosNativeSubtitles() {
        if (!Lampa.Platform || typeof Lampa.Platform.is !== 'function' || !Lampa.Platform.is('webos')) return;

        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
        if (!video) return;

        try {
            var subs = video.webos_subs;
            if (subs && subs.length) {
                for (var i = 0; i < subs.length; i++) {
                    try { subs[i].selected = false; }
                    catch (e) {}
                }
                for (var j = 0; j < subs.length; j++) {
                    if (subs[j] && subs[j].index === -1) {
                        try { subs[j].mode = 'showing'; }
                        catch (e) {}
                        try { subs[j].selected = true; }
                        catch (e) {}
                        break;
                    }
                }
            }
        }
        catch (e) {}

        try {
            if (typeof window !== 'undefined' && window.webOS && window.webOS.service && video.mediaId) {
                window.webOS.service.request('luna://com.webos.media', {
                    method: 'setSubtitleEnable',
                    parameters: { mediaId: video.mediaId, enable: false },
                    onSuccess: function () {},
                    onFailure: function () {}
                });
            }
        }
        catch (e) {}
    }

    function silenceNativeTextTracks() {
        var tracks = currentVideoTextTracks();
        for (var i = 0; i < tracks.length; i++) {
            var track = tracks[i];
            if (!track) continue;
            try {
                if (track.mode === 'showing') track.mode = 'disabled';
            }
            catch (e) {}
        }

        var lists = [latestPanelSubs, lastKnownSubs];
        for (var p = 0; p < lists.length; p++) {
            var list = lists[p] || [];
            for (var j = 0; j < list.length; j++) {
                var item = list[j];
                if (!item || isOurSub(item)) continue;
                try { if (item.mode === 'showing') item.mode = 'disabled'; }
                catch (e) {}
                try { if (item.selected === true) item.selected = false; }
                catch (e) {}
            }
        }

        if (Lampa.PlayerVideo && typeof Lampa.PlayerVideo.customSubs === 'function') {
            try { Lampa.PlayerVideo.customSubs([]); }
            catch (e) {}
        }
    }

    function watchNativeTextTracksForUserPicks() {
        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
        if (!video) return;
        var tracks = video.textTracks;
        if (!tracks || typeof tracks.addEventListener !== 'function') return;
        if (tracks._opensub_change_hook === PLUGIN_VERSION) return;

        tracks.addEventListener('change', function () {
            for (var i = 0; i < tracks.length; i++) {
                if (tracks[i] && tracks[i].mode === 'showing') {
                    setSubsContainerHidden(false);
                    if (renderer.current) {
                        logDebug('native textTrack went showing, yielding our renderer');
                        renderer.disable();
                    }
                    return;
                }
            }
        });

        tracks._opensub_change_hook = PLUGIN_VERSION;
    }

    function isOurSub(item) {
        return item && (item.stremio || item.source === 'stremio-opensubtitles');
    }

    function normalizeExternalSubtitle(item) {
        var url = typeof item === 'string' ? item : item && (item.url || item.src);

        if (!url) return null;

        return {
            url: url,
            label: item && (item.label || item.title || item.name) || PLUGIN_TITLE,
            language: item && (item.language || item.lang) || ''
        };
    }

    function externalSubtitleItem(item, index, total) {
        var lang = selectedLanguage();
        var label = PLUGIN_TITLE + ' ' + lang.name;

        if (total > 1) label += ' #' + (index + 1);

        return {
            url: item.url,
            label: label,
            language: item.lang || lang.code
        };
    }

    function mergeSubtitleLists(existing, additions) {
        var result = [];
        var seen = {};

        (Array.isArray(existing) ? existing : []).forEach(function (item) {
            var sub = normalizeExternalSubtitle(item);

            if (!sub || seen[sub.url]) return;

            seen[sub.url] = true;
            result.push(sub);
        });

        additions.forEach(function (item) {
            var sub = normalizeExternalSubtitle(item);

            if (!sub || seen[sub.url]) return;

            seen[sub.url] = true;
            result.push(sub);
        });

        return result;
    }

    function normalizeVideoUrl(url) {
        return (url || '').replace('&preload', '&play');
    }

    function attachExternalSubtitles(data, items) {
        if (!data || !items || !items.length) return 0;

        var additions = items.map(function (item, index) {
            return externalSubtitleItem(item, index, items.length);
        });
        var playlist = Array.isArray(data.playlist) ? data.playlist : [];
        var currentUrl = normalizeVideoUrl(data.url);
        var attachedToPlaylist = false;

        data.subtitles = mergeSubtitleLists(data.subtitles, additions);

        playlist.forEach(function (item) {
            if (!item || !item.url) return;

            if (normalizeVideoUrl(item.url) === currentUrl) {
                item.subtitles = mergeSubtitleLists(item.subtitles, additions);
                attachedToPlaylist = true;
            }
        });

        if (!attachedToPlaylist && playlist.length === 1) {
            playlist[0].subtitles = mergeSubtitleLists(playlist[0].subtitles, additions);
        }

        return additions.length;
    }

    function normalExistingSubs() {
        var base = [];
        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
        var tracks = video && (video.customSubs || video.textTracks) || [];

        if (lastKnownSubs && lastKnownSubs.length) base = Array.prototype.slice.call(lastKnownSubs);
        else if (tracks && tracks.length) base = Array.prototype.slice.call(tracks);

        return base.filter(function (item) {
            return item && !isOurSub(item) && item.index !== -1;
        });
    }

    function disabledItem() {
        var item = {
            title: 'Отключено',
            index: -1,
            stremio: true,
            source: 'stremio-opensubtitles',
            isDisabled: true
        };

        Object.defineProperty(item, 'selected', {
            configurable: true,
            set: function () {},
            get: function () {
                if (renderer.current) return false;
                for (var i = 0; i < lastKnownSubs.length; i++) {
                    try {
                        if (lastKnownSubs[i] && lastKnownSubs[i].selected === true) return false;
                    }
                    catch (e) {}
                }
                return true;
            }
        });

        Object.defineProperty(item, 'mode', {
            configurable: true,
            set: function (value) {
                if (value !== 'showing') return;
                playerClosing = false;
                if (renderer.current) {
                    logDebug('disabled picked: stopping renderer');
                    renderer.disable();
                }
                silenceNativeTextTracks();
                disableWebosNativeSubtitles();
                if (Lampa.PlayerVideo && typeof Lampa.PlayerVideo.subsview === 'function') {
                    try { Lampa.PlayerVideo.subsview(false); }
                    catch (e) {}
                }
                setSubsContainerHidden(true);
            },
            get: function () { return ''; }
        });

        return item;
    }

    function separatorItem(title) {
        return {
            title: title,
            separator: true,
            index: -1,
            stremio: true,
            source: 'stremio-opensubtitles',
            selected: false
        };
    }

    function searchItem() {
        var item = {
            title: 'Поиск по названию',
            index: -1,
            stremio: true,
            source: 'stremio-opensubtitles',
            isPicker: true,
            onSelect: function () {
                if (renderer.current && Lampa.PlayerVideo && Lampa.PlayerVideo.subsview) {
                    Lampa.PlayerVideo.subsview(true);
                }
                runTitleSearch();
            }
        };

        Object.defineProperty(item, 'selected', {
            configurable: true,
            get: function () { return false; },
            set: function () {}
        });

        Object.defineProperty(item, 'mode', {
            configurable: true,
            set: function (value) {
                if (value === 'showing') {
                    actionWasPicked = true;
                    setTimeout(function () { actionWasPicked = false; }, 200);
                }
            },
            get: function () { return 'disabled'; }
        });

        return item;
    }

    function returnToController(name) {
        if (!Lampa.Controller) return;

        var candidates = [name, 'player_panel', 'player', 'content'].filter(function (n) {
            return n && n !== 'select';
        });

        for (var i = 0; i < candidates.length; i++) {
            var target = candidates[i];
            try {
                Lampa.Controller.toggle(target);
            }
            catch (e) {
                logDebug('Controller.toggle threw for', target, e && e.message);
                continue;
            }

            try {
                var nowName = Lampa.Controller.enabled && Lampa.Controller.enabled().name;
                if (nowName && nowName !== 'select') return;
            }
            catch (e) {}
        }

        logDebug('returnToController: no target accepted, last try was', candidates[candidates.length - 1]);
    }

    function captureController() {
        if (!Lampa.Controller || !Lampa.Controller.enabled) return 'player_panel';

        try {
            var current = Lampa.Controller.enabled();
            var name = current && current.name;
            if (name && name !== 'select') return name;
        }
        catch (e) {}

        if (Lampa.Platform && Lampa.Platform.screen && Lampa.Platform.screen('mobile')) return 'player';
        return 'player_panel';
    }

    // Строим запрос для title-search: ОРИГИНАЛЬНОЕ название (без года, год отдельно).
    // Приоритет:
    //  1. Имя шоу из имени файла/торрента (часто Latin romaji, идеально для SubDL/OS).
    //  2. card.original_title / card.original_name из TMDB.
    //  3. card.title / card.name (локализованное — последний фоллбек).
    // Среди всех кандидатов предпочитаем тот, что содержит латиницу (SubDL/OS их индексируют
    // лучше, чем кириллицу/иероглифы).
    function buildTitleSearchQuery(card, data) {
        var candidates = [
            extractShowFromFilename(data),
            card && card.original_title,
            card && card.original_name,
            card && card.title,
            card && card.name
        ].map(function (s) { return String(s || '').trim(); }).filter(Boolean);

        if (!candidates.length) return '';

        for (var i = 0; i < candidates.length; i++) {
            if (/[A-Za-z]/.test(candidates[i])) return candidates[i];
        }
        return candidates[0];
    }

    // Год для title-search передаём отдельным параметром. SubDL принимает `year` как
    // подсказку (не строгий фильтр), это улучшает релевантность без риска отбить
    // правильный результат при mismatched-карточке.
    function buildTitleSearchYear(card, data) {
        var fileText = String((data && (data.fname || data.path || data.url || data.title)) || '');
        try { fileText = decodeURIComponent(fileText); } catch (e) {}
        var m = fileText.match(/\b(?:19|20)\d{2}\b/);
        if (m) return m[0];

        if (card) {
            var date = card.release_date || card.first_air_date || '';
            if (/^\d{4}/.test(date)) return date.slice(0, 4);
        }
        return '';
    }

    function runTitleSearch() {
        var card = activeCard(lastPlayerData);
        var query = buildTitleSearchQuery(card, lastPlayerData);
        var year = buildTitleSearchYear(card, lastPlayerData);

        if (!query) {
            notify(PLUGIN_TITLE + ': не удалось определить название для поиска');
            return;
        }

        notify('Поиск: ' + query + (year ? ' (' + year + ')' : ''));
        logDebug('runTitleSearch query=', query, 'year=', year);

        var lang = selectedLanguage();
        var raw = [];

        titleSearchInProgress = true;
        manualOverride = { type: 'titleSearch', query: query, year: year };

        function finalize() {
            var stremioMapped = mapStremioResults(raw);
            var translatedMapped = mapTranslationCandidates(raw, card);

            titleSearchInProgress = false;
            manualOverride = null;

            var combined = stremioMapped.concat(translatedMapped);
            if (!combined.length) {
                notify('Ничего не найдено по "' + query + '"');
                return;
            }

            openTitleResultsSelect(query, combined, card);
        }

        // Шаг 1: SubDL по названию — заодно зарезолвит правильный IMDb шоу.
        fetchFromSubdl(card, null, function (subdlItems) {
            if (subdlItems && subdlItems.length) raw = raw.concat(subdlItems);
            logDebug('title-search SubDL returned', (subdlItems || []).length, 'items');

            // Шаг 2: REST OpenSubtitles по IMDb (от SubDL или из карточки) — без season/episode.
            var imdb = '';
            for (var i = 0; i < (subdlItems || []).length; i++) {
                if (subdlItems[i] && subdlItems[i].resolvedImdb) { imdb = subdlItems[i].resolvedImdb; break; }
            }
            if (!imdb && card && card.imdb_id) imdb = card.imdb_id;

            if (!imdb) { finalize(); return; }

            // Stremio-аддон OS использует современный API OpenSubtitles и для свежих
            // сериалов (Invincible S04 и т.п.) почти всегда имеет сабы, в отличие от
            // legacy rest.opensubtitles.org. Без него title-search не получает ИИ-кандидатов
            // от OS на новом контенте и юзер видит только SubDL.
            // manualOverride сейчас type='titleSearch', stremioRequestId это спутает, поэтому
            // временно скрываем его, чтобы получить нормальный series/imdb:S:E request.
            var savedOverride = manualOverride;
            manualOverride = null;
            var stremioReq;
            try { stremioReq = stremioRequestId(card, lastPlayerData, imdb); }
            finally { manualOverride = savedOverride; }

            var bases = addonBases();
            var sourceLang = effectiveSourceLanguage(originalLanguageCode(card));
            var langsToFetch = [lang.code];
            if (sourceLang && sourceLang !== lang.code) langsToFetch.push(sourceLang);

            var pending = langsToFetch.length + (stremioReq ? bases.length : 0);
            if (!pending) { finalize(); return; }

            if (stremioReq) {
                bases.forEach(function (base) {
                    var url = buildAddonUrl(base, stremioReq.type, stremioReq.id);
                    logDebug('title-search Stremio addon', base, stremioReq.type, stremioReq.id);

                    var net = new Lampa.Reguest();
                    net.timeout(15000);
                    net.silent(url, function (json) {
                        var items = json && json.subtitles ? json.subtitles : [];
                        items.forEach(function (item) { item._addon = base; });
                        raw = raw.concat(items);
                        logDebug('title-search Stremio addon returned', items.length, 'items');
                        if (--pending === 0) finalize();
                    }, function (xhr) {
                        logDebug('title-search Stremio addon error', base, xhr && xhr.status);
                        if (--pending === 0) finalize();
                    });
                });
            }

            // REST OS как fallback — может пригодиться для старого контента, где Stremio-аддон
            // молчит.
            langsToFetch.forEach(function (langCode) {
                var url = buildRestUrlByImdb(imdb, langCode);
                if (!url) { if (--pending === 0) finalize(); return; }
                logDebug('title-search REST OS by imdb', imdb, langCode);

                var net = new Lampa.Reguest();
                net.timeout(15000);
                net.silent(url, function (items) {
                    var mapped = mapRestItems(items);
                    raw = raw.concat(mapped);
                    logDebug('title-search REST OS returned', mapped.length, 'items for', langCode);
                    if (--pending === 0) finalize();
                }, function (xhr) {
                    logDebug('title-search REST OS error', langCode, xhr && xhr.status);
                    if (--pending === 0) finalize();
                });
            });
        });
    }

    // Lampa.Select с результатами title-search: пользователь видит все варианты с
    // именами файлов и сам выбирает подходящий. Выбранный саб попадает в основной
    // пикер и активируется тем же путём, что обычный пункт.
    function openTitleResultsSelect(query, results, card) {
        if (!Lampa.Select || !Lampa.Select.show) return;

        var prevController = captureController();
        var nextIndex = 1000;

        var items = results.map(function (rawItem) {
            var panelItem = rawItem.translated
                ? createTranslatedSubtitleItem(rawItem, nextIndex++)
                : createSubtitleItem(rawItem, nextIndex++);
            return {
                title: panelItem.label || panelItem.title || 'Без названия',
                _panelItem: panelItem,
                _raw: rawItem
            };
        });

        Lampa.Select.show({
            title: 'Субтитры: ' + query,
            items: items,
            onBack: function () { returnToController(prevController); },
            onSelect: function (selected) {
                returnToController(prevController);
                if (!selected) return;

                // Поместим выбранный саб в основной пикер, чтобы он отображался как активный.
                if (selected._raw && selected._raw.translated) {
                    translatedSubs = [selected._raw];
                }
                else if (selected._raw) {
                    stremioSubs = [selected._raw];
                }
                installToPanel();

                if (selected._panelItem && selected._panelItem.onSelect) {
                    selected._panelItem.onSelect();
                }
            }
        });
    }

    function statusSubtitle(index) {
        var lang = selectedLanguage();
        var text = PLUGIN_TITLE;

        if (searchState === 'searching') text += ': поиск ' + lang.name + '...';
        else return null;

        return {
            stremio: true,
            source: 'stremio-opensubtitles',
            index: index,
            language: lang.code,
            label: text,
            title: text,
            selected: false,
            noenter: true,
            ghost: true,
            mode: 'disabled'
        };
    }

    function providerName(item) {
        return item && item.origin === 'subdl' ? 'SubDL' : PLUGIN_TITLE;
    }

    // Имя саб-файла из release/filename — то, что пользователь видит на сайте SubDL/OS.
    // Помогает выбрать правильный саб когда title-search возвращает много вариантов.
    function subFileLabel(item) {
        if (!item) return '';
        var release = String(item.release || '').trim();
        var filename = String(item.filename || '').trim();
        // Предпочитаем имя файла, если оно содержит SxxExx или похожий маркер.
        if (filename && /s\d{1,2}\s*e\d{1,3}/i.test(filename)) return filename;
        if (release) return release;
        if (filename) return filename;
        return '';
    }

    function createSubtitleItem(item, index) {
        var fileLabel = subFileLabel(item);
        var label = providerName(item) + (fileLabel ? ' · ' + fileLabel : '');
        var sub = {
            stremio: true,
            source: 'stremio-opensubtitles',
            index: index,
            language: item.lang || selectedLanguage().code,
            label: label,
            title: label,
            url: item.url,
            onSelect: function () {
                renderer.select(sub);
            }
        };

        Object.defineProperty(sub, 'selected', {
            configurable: true,
            set: function () {},
            get: function () {
                return Boolean(renderer.current && renderer.current.url === sub.url && !renderer.current.translated);
            }
        });

        Object.defineProperty(sub, 'mode', {
            configurable: true,
            set: function (value) {
                if (value === 'showing') {
                    playerClosing = false;
                    ourLastPickAt = Date.now();
                    renderer.select(sub);
                }
            },
            get: function () {
                return renderer.current && renderer.current.url === sub.url && !renderer.current.translated ? 'showing' : 'disabled';
            }
        });

        return sub;
    }

    function isRendererPanelItem(item) {
        if (!renderer.current || !item || !item.url) return false;

        return item.url === renderer.current.url &&
            Boolean(item.translated) === Boolean(renderer.current.translated);
    }

    function selectedPanelItem() {
        var first = null;

        for (var i = 0; i < latestPanelSubs.length; i++) {
            try {
                if (latestPanelSubs[i] && latestPanelSubs[i].selected === true) {
                    if (isRendererPanelItem(latestPanelSubs[i])) return latestPanelSubs[i];
                    if (!first) first = latestPanelSubs[i];
                }
            }
            catch (e) {}
        }

        return first;
    }

    function createTranslatedSubtitleItem(item, index) {
        var sourceName = languageName(item.sourceLang);
        var target = selectedLanguage();
        var fileLabel = subFileLabel(item);
        var baseTitle = 'Arabic, translated from ' + sourceName + (fileLabel ? ' · ' + fileLabel : '');
        var label = baseTitle + translatedItemTitleSuffix(item);
        var sub = {
            stremio: true,
            translated: true,
            native: item.native,
            source: item.source || 'stremio-opensubtitles-translated',
            index: index,
            language: target.code,
            label: label,
            title: label,
            url: item.url,
            sourceKey: item.sourceKey,
            sourceUrl: item.sourceUrl || (item.native ? '' : item.url),
            sourceText: item.sourceText,
            sourceCues: item.sourceCues,
            sourceChars: item.sourceChars,
            sourceItem: item.sourceItem,
            subFilename: fileLabel,
            sourceLang: item.sourceLang,
            targetLang: target.code,
            onSelect: function () {
                renderer.selectTranslated(sub);
            }
        };

        Object.defineProperty(sub, 'selected', {
            configurable: true,
            set: function () {},
            get: function () {
                return Boolean(renderer.current && renderer.current.url === sub.url && renderer.current.translated);
            }
        });

        Object.defineProperty(sub, 'mode', {
            configurable: true,
            set: function (value) {
                if (value === 'showing') {
                    playerClosing = false;
                    ourLastPickAt = Date.now();
                    renderer.selectTranslated(sub);
                }
            },
            get: function () {
                return renderer.current && renderer.current.url === sub.url && renderer.current.translated ? 'showing' : 'disabled';
            }
        });

        return sub;
    }

    function dispatchSubs(list) {
        if (!Lampa.PlayerVideo || !Lampa.PlayerVideo.listener) return;

        injectingSubs = true;

        try {
            Lampa.PlayerVideo.listener.send('subs', { subs: list });
        }
        catch (e) {
            logDebug('dispatch error', e && e.message);
        }

        if (Lampa.PlayerPanel && Lampa.PlayerPanel.setSubs) {
            try { Lampa.PlayerPanel.setSubs(list); } catch (e) {}
        }

        injectingSubs = false;
    }

    function hookPanelSetSubs() {
        if (!Lampa.PlayerPanel || !Lampa.PlayerPanel.setSubs) return;
        if (Lampa.PlayerPanel.setSubs._opensub_version === PLUGIN_VERSION) return;

        var original = Lampa.PlayerPanel.setSubs;

        var wrapper = function (list) {
            var arr = Array.prototype.slice.call(list || []);
            latestPanelSubs = arr;

            var nonOurs = arr.filter(function (item) { return item && !isOurSub(item); });
            var hasOurs = arr.length !== nonOurs.length;

            if (!injectingSubs && !hasOurs) {
                lastKnownSubs = nonOurs;
                if (nonOurs.length) nativeSubsSeen = true;
                logDebug('hook setSubs: captured', nonOurs.length, 'native subs');
            }

            var result = original.call(this, list);

            if (!injectingSubs && !hasOurs && nonOurs.length && (stremioSubs.length || searchState !== 'idle')) {
                setTimeout(installToPanel, 0);
            }

            return result;
        };

        wrapper._opensub_version = PLUGIN_VERSION;
        Lampa.PlayerPanel.setSubs = wrapper;

        logDebug('hookPanelSetSubs: installed', PLUGIN_VERSION);
    }

    function hookVideoSubsview() {
        if (!Lampa.PlayerVideo || typeof Lampa.PlayerVideo.subsview !== 'function') {
            logDebug('hookVideoSubsview: Lampa.PlayerVideo.subsview not available');
            return;
        }
        if (Lampa.PlayerVideo.subsview._opensub_version === PLUGIN_VERSION) return;

        var original = Lampa.PlayerVideo.subsview;

        var wrapper = function (status) {
            var picked;
            logDebug('Lampa.PlayerVideo.subsview status=' + status + ' actionPicked=' + actionWasPicked + ' rendererActive=' + (!!renderer.current));

            var playerOpened = Lampa.Player && typeof Lampa.Player.opened === 'function' ? Lampa.Player.opened() : true;

            if (!playerOpened) {
                return original.call(this, status);
            }

            if (status === false && renderer.current && !actionWasPicked && playerOpened) {
                picked = selectedPanelItem();

                if (picked && !picked.isDisabled && isRendererPanelItem(picked)) {
                    logDebug('Lampa.PlayerVideo.subsview: overriding to true (our sub active)');
                    status = true;
                }
                else if (picked && !picked.isDisabled && picked.url && !isRendererPanelItem(picked)) {
                    logDebug('Lampa.PlayerVideo.subsview: different sub picked, disabling our renderer');
                    renderer.disable();
                }
                else if (!picked || picked.isDisabled) {
                    logDebug('Lampa.PlayerVideo.subsview: nothing or disabled picked, disabling our renderer');
                    renderer.disable();
                }
            }

            if (status === true && playerOpened) {
                setSubsContainerHidden(false);
                if (!renderer.internalSubsviewCall && renderer.current && Date.now() - ourLastPickAt > 500 && !actionWasPicked) {
                    logDebug('subsview enabled but our pick is stale → other sub picked, disabling renderer');
                    renderer.disable();
                }
            }

            return original.call(this, status);
        };

        wrapper._opensub_version = PLUGIN_VERSION;
        Lampa.PlayerVideo.subsview = wrapper;

        logDebug('hookVideoSubsview: installed', PLUGIN_VERSION);
    }

    function hookSubsviewSignal() {
        if (!Lampa.PlayerPanel || !Lampa.PlayerPanel.listener) {
            logDebug('hookSubsviewSignal: no Lampa.PlayerPanel.listener available');
            return;
        }

        var bus = Lampa.PlayerPanel.listener;
        var prev = Lampa.PlayerPanel._opensub_subsview_listener;

        if (prev && typeof bus.remove === 'function') {
            try { bus.remove('subsview', prev); }
            catch (e) {}
        }

        var listenerFn = function (event) {
            var status = event && event.status;

            logDebug('subsview event fired status=' + status + ' actionPicked=' + actionWasPicked);

            if (actionWasPicked) return;

            setTimeout(function () {
                if (!renderer.current) {
                    logDebug('subsview check: no renderer.current');
                    return;
                }

                var picked = selectedPanelItem();

                if (!picked || picked.isDisabled) {
                    if (status === false) {
                        logDebug('subsview disable: nothing selected or disabled item picked');
                        renderer.disable();
                    }
                    else {
                        logDebug('subsview keep: no selected panel item while enabling');
                    }
                }
                else if (isRendererPanelItem(picked)) {
                    logDebug('subsview keep: our sub still picked');
                }
                else {
                    logDebug('subsview disable: different item picked', picked.title);
                    renderer.disable();
                }
            }, 0);
        };

        bus.follow('subsview', listenerFn);
        Lampa.PlayerPanel._opensub_subsview_listener = listenerFn;
        Lampa.PlayerPanel._opensub_subsview_version = PLUGIN_VERSION;

        logDebug('hookSubsviewSignal: installed');
    }

    function currentSubtitleShift() {
        return parseFloat(storage('player_subs_shift_time', '0')) || 0;
    }

    function formatShiftLabel(sec) {
        if (!sec) return '0 sec.';
        var sign = sec > 0 ? '+' : '−';
        var abs = Math.abs(sec);
        var fixed = abs % 1 === 0 ? String(abs) : abs.toFixed(1);
        return sign + fixed + ' sec.';
    }

    function buildSubtitleDelaySteps() {
        var steps = [-120, -90, -60, -30, -15];
        for (var i = -20; i <= 20; i++) steps.push(Math.round(i * 5) / 10);
        var positiveWide = [15, 30, 60, 90, 120];
        for (var j = 0; j < positiveWide.length; j++) steps.push(positiveWide[j]);
        return steps;
    }

    function looksLikeLampaSubtitleDelayMenu(params) {
        if (!params || !Array.isArray(params.items) || params.items.length < 5) return false;

        var values = [];
        for (var i = 0; i < params.items.length; i++) {
            var raw = params.items[i] && params.items[i].value;
            if (typeof raw !== 'number') return false;
            values.push(raw);
        }

        if (values[0] !== -120 || values[values.length - 1] !== 120) return false;
        if (values.indexOf(0) === -1) return false;

        return true;
    }

    function patchSubtitleDelayMenu(params) {
        if (!looksLikeLampaSubtitleDelayMenu(params)) return params;

        var current = currentSubtitleShift();
        params.items = buildSubtitleDelaySteps().map(function (sec) {
            return {
                title: formatShiftLabel(sec),
                value: sec,
                selected: Math.abs(sec - current) < 0.01
            };
        });

        logDebug('hookSubtitleDelayPicker: replaced ' + params.items.length + ' delay options, current=' + current);
        return params;
    }

    function beginPlayerClose() {
        if (playerClosing) return;
        playerClosing = true;
        logDebug('player closing — eager cleanup before Lampa teardown');

        try { renderer.disable(); }
        catch (e) {}

        try { setSubsContainerHidden(false); }
        catch (e) {}

        try {
            latestPanelSubs = [];
            lastKnownSubs = [];
            stremioSubs = [];
            translatedSubs = [];
        }
        catch (e) {}
    }

    function hookPlayerClose() {
        if (!Lampa.Player || typeof Lampa.Player.close !== 'function') return;
        if (Lampa.Player.close._opensub_close_hook === PLUGIN_VERSION) return;

        var original = Lampa.Player.close._opensub_close_original || Lampa.Player.close;

        var wrapper = function () {
            try { beginPlayerClose(); }
            catch (e) { logDebug('beginPlayerClose error', e && e.message); }
            return original.apply(this, arguments);
        };

        wrapper._opensub_close_hook = PLUGIN_VERSION;
        wrapper._opensub_close_original = original;
        Lampa.Player.close = wrapper;

        logDebug('hookPlayerClose: installed');
    }

    function hookSubtitleDelayPicker() {
        if (!Lampa.Select || typeof Lampa.Select.show !== 'function') return;
        if (Lampa.Select.show._opensub_delay_hook === PLUGIN_VERSION) return;

        var original = Lampa.Select.show._opensub_delay_original || Lampa.Select.show;

        var wrapper = function (params) {
            try { params = patchSubtitleDelayMenu(params); }
            catch (e) { logDebug('hookSubtitleDelayPicker error', e && e.message); }
            return original.call(this, params);
        };

        wrapper._opensub_delay_hook = PLUGIN_VERSION;
        wrapper._opensub_delay_original = original;
        Lampa.Select.show = wrapper;

        logDebug('hookSubtitleDelayPicker: installed');
    }

    function hookAndroidOpenPlayer() {
        if (!Lampa.Android || typeof Lampa.Android.openPlayer !== 'function') {
            logDebug('hookAndroidOpenPlayer: Lampa.Android.openPlayer not available');
            return;
        }
        if (Lampa.Android.openPlayer._opensub_version === PLUGIN_VERSION) return;

        var original = Lampa.Android.openPlayer._opensub_original || Lampa.Android.openPlayer;

        var wrapper = function (link, data) {
            var self = this;
            var payload = data;

            if (!isEnabled() ||
                !storageBool(PLUGIN_ID + '_android_external', true) ||
                !Lampa.Platform ||
                !Lampa.Platform.is ||
                !Lampa.Platform.is('android') ||
                typeof window.AndroidJS === 'undefined' ||
                !payload ||
                typeof payload !== 'object') {
                return original.apply(self, arguments);
            }

            if (!payload.url && link) payload.url = link;

            logDebug('external android: preparing subtitles for', payload.title || payload.path || payload.url);

            searchExternalSubs(payload, function (items, state) {
                if (items && items.length) {
                    var count = attachExternalSubtitles(payload, items);
                    logDebug('external android: attached', count, 'subs');
                }
                else {
                    logDebug('external android: launch without subtitles, state=' + state);
                }

                original.call(self, link, payload);
            });
        };

        wrapper._opensub_version = PLUGIN_VERSION;
        wrapper._opensub_original = original;
        Lampa.Android.openPlayer = wrapper;

        logDebug('hookAndroidOpenPlayer: installed', PLUGIN_VERSION);
    }

    function installToPanel() {
        if (!Lampa.Player || !Lampa.Player.opened || !Lampa.Player.opened()) return;

        var base = normalExistingSubs();
        var nextIndex = 0;

        base.forEach(function (item, pos) {
            if (typeof item.index === 'undefined') item.index = pos;
            nextIndex = Math.max(nextIndex, parseInt(item.index, 10) + 1 || pos + 1);
        });

        var hasResults = stremioSubs.length > 0;
        var externalTranslated = translatedSubs;
        var hasTranslated = externalTranslated.length > 0;

        if (renderer.current) {
            base.forEach(function (item) {
                try { item.selected = false; } catch (e) {}
            });
        }

        var mixed = [];
        mixed.push(disabledItem());

        base.forEach(function (item) { mixed.push(item); });

        if (hasResults) {
            stremioSubs.forEach(function (item) {
                mixed.push(createSubtitleItem(item, nextIndex++));
            });
        }

        externalTranslated.forEach(function (item) {
            mixed.push(createTranslatedSubtitleItem(item, nextIndex++));
            prefetchTranslationSource(item);
            checkServerTranslationCache(item);
        });

        if (!hasResults && !hasTranslated) {
            var status = statusSubtitle(nextIndex++);
            if (status) mixed.push(status);
        }

        // Кнопка "Поиск по названию" — нужна и для фильмов, и для сериалов.
        mixed.push(searchItem());

        logDebug('install panel: native=' + base.length + ' stremio=' + stremioSubs.length + ' translated=' + translatedSubs.length + ' state=' + searchState);

        if (mixed.length) dispatchSubs(mixed);
    }

    function cueTextToPlain(text) {
        return unescapeHtml((text || '').replace(/<br\s*\/?>/gi, '\n'));
    }

    function unescapeHtml(text) {
        var textarea;

        if (!text) return '';

        if (typeof document !== 'undefined' && document.createElement) {
            textarea = document.createElement('textarea');
            textarea.innerHTML = text;
            return textarea.value;
        }

        return text
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#039;/g, "'")
            .replace(/&amp;/g, '&');
    }

    function ensureTranslationStatusStyles() {
        if (typeof document === 'undefined' || !document.createElement || !document.head) return;
        if (document.getElementById('opensubtitles-translation-status-styles')) return;

        var style = document.createElement('style');
        style.id = 'opensubtitles-translation-status-styles';
        style.textContent =
            '@keyframes opensubtitles-spin{to{transform:rotate(360deg)}}' +
            '@keyframes opensubtitles-status-fade{from{opacity:0;transform:translate(-50%,-50%) scale(0.96)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}' +
            '@keyframes opensubtitles-pulse{0%,100%{opacity:0.55}50%{opacity:1}}' +
            '.opensubtitles-translation-status{' +
                'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);' +
                'z-index:2147483647;min-width:18em;max-width:84vw;' +
                'padding:1.6em 1.8em;border-radius:0.7em;' +
                'background:rgba(13,16,22,0.94);color:#fff;' +
                'font-size:1.05em;line-height:1.35;text-align:center;' +
                'box-shadow:0 1em 2.6em rgba(0,0,0,0.55);' +
                'pointer-events:none;' +
                'animation:opensubtitles-status-fade 0.18s ease-out;' +
            '}' +
            '.opensubtitles-translation-status__spinner{' +
                'display:block;margin:0 auto 0.85em;width:2.2em;height:2.2em;' +
                'border-radius:50%;' +
                'border:0.22em solid rgba(255,255,255,0.18);' +
                'border-top-color:#7cc4ff;' +
                'animation:opensubtitles-spin 0.85s linear infinite;' +
            '}' +
            '.opensubtitles-translation-status__text{display:block;animation:opensubtitles-pulse 2.2s ease-in-out infinite}';
        document.head.appendChild(style);
    }

    function showTranslationStatus(text) {
        if (typeof document === 'undefined' || !document.createElement || !document.body) return;

        ensureTranslationStatusStyles();

        if (!translationStatusNode) {
            translationStatusNode = document.createElement('div');
            translationStatusNode.className = 'opensubtitles-translation-status';

            var spinner = document.createElement('div');
            spinner.className = 'opensubtitles-translation-status__spinner';
            translationStatusNode.appendChild(spinner);

            translationStatusTextNode = document.createElement('span');
            translationStatusTextNode.className = 'opensubtitles-translation-status__text';
            translationStatusNode.appendChild(translationStatusTextNode);
            document.body.appendChild(translationStatusNode);
        }

        if (translationStatusTextNode) translationStatusTextNode.textContent = text || '';
    }

    function updateTranslationStatus(text) {
        showTranslationStatus(text);
    }

    function hideTranslationStatus() {
        if (!translationStatusNode) return;

        try {
            if (translationStatusNode.parentNode) translationStatusNode.parentNode.removeChild(translationStatusNode);
        }
        catch (e) {}

        translationStatusNode = null;
        translationStatusTextNode = null;
    }

    function translationCacheKey(item, targetLang) {
        return [
            serviceBaseUrl(),
            deviceId(),
            item && (item.sourceKey || item.sourceUrl || item.url),
            item && item.sourceLang,
            targetLang || selectedLanguage().code
        ].join('|');
    }

    function cloneCues(cues) {
        return (cues || []).map(function (cue) {
            return {
                start: cue.start,
                end: cue.end,
                text: cue.text
            };
        });
    }

    var TRANSLATION_CACHE_PREFIX = PLUGIN_ID + '_tr_cache:';

    function cacheStorageKey(key) {
        return TRANSLATION_CACHE_PREFIX + key;
    }

    function listTranslationCacheKeys() {
        var keys = [];
        try {
            if (!window.localStorage) return keys;
            for (var i = 0; i < window.localStorage.length; i++) {
                var k = window.localStorage.key(i);
                if (k && k.indexOf(TRANSLATION_CACHE_PREFIX) === 0) keys.push(k);
            }
        }
        catch (e) {}
        return keys;
    }

    function loadTranslationCacheFromStorage() {
        var keys = listTranslationCacheKeys();
        var loaded = 0;
        for (var i = 0; i < keys.length; i++) {
            try {
                var raw = window.localStorage.getItem(keys[i]);
                if (!raw) continue;
                var cues = JSON.parse(raw);
                if (Array.isArray(cues) && cues.length) {
                    translationMemory[keys[i].slice(TRANSLATION_CACHE_PREFIX.length)] = cues;
                    loaded++;
                }
            }
            catch (e) {}
        }
        if (loaded) logDebug('translation cache: loaded', loaded, 'entries from storage');
    }

    function persistTranslation(key, cues) {
        if (!key || !cues || !cues.length) return;
        try {
            if (!window.localStorage) return;
            window.localStorage.setItem(cacheStorageKey(key), JSON.stringify(cues));
        }
        catch (e) {
            logDebug('persistTranslation failed', e && e.message);
        }
    }

    function translationCacheStats() {
        var keys = listTranslationCacheKeys();
        var bytes = 0;
        for (var i = 0; i < keys.length; i++) {
            try {
                var v = window.localStorage.getItem(keys[i]);
                if (v) bytes += v.length;
            }
            catch (e) {}
        }
        return { count: keys.length, bytes: bytes };
    }

    function formatCacheSize(bytes) {
        if (!bytes) return '0 КБ';
        if (bytes < 1024) return bytes + ' Б';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' КБ';
        return (bytes / 1024 / 1024).toFixed(2) + ' МБ';
    }

    function translationCacheStatusText() {
        var stats = translationCacheStats();
        if (!stats.count) return 'Кеш пуст';
        return stats.count + ' переводов · ' + formatCacheSize(stats.bytes);
    }

    function clearTranslationCache() {
        var keys = listTranslationCacheKeys();
        for (var i = 0; i < keys.length; i++) {
            try { window.localStorage.removeItem(keys[i]); }
            catch (e) {}
        }
        translationMemory = {};
        translationCheckResults = {};
        translationCheckInflight = {};
        logDebug('translation cache: cleared', keys.length, 'entries');
        return keys.length;
    }

    function cachedTranslation(key) {
        if (translationMemory[key] && translationMemory[key].length) return cloneCues(translationMemory[key]);
        return null;
    }

    function rememberTranslation(key, cues) {
        translationMemory[key] = cloneCues(cues);
        persistTranslation(key, translationMemory[key]);
        try { refreshAllCacheStatusTexts(); }
        catch (e) {}
    }

    function isAccountUnlimited() {
        return persistentStorage(PLUGIN_ID + '_account_unlimited', 'false') === 'true';
    }

    function cuesCharCount(cues) {
        if (!cues || !cues.length) return 0;
        var total = 0;
        for (var i = 0; i < cues.length; i++) {
            total += cueTextToPlain(cues[i] && cues[i].text || '').length;
        }
        return total;
    }

    function estimateCreditsForChars(chars) {
        if (!chars) return 0;
        return Math.max(1, Math.ceil(chars / SERVICE_CREDIT_CHARS));
    }

    function prefetchTranslationSource(item) {
        if (!item || !item.translated) return;
        if (item.sourceChars > 0 || (item.sourceCues && item.sourceCues.length)) return;

        var url = item.sourceUrl || item.url;
        if (!url || /^native:\/\//i.test(url)) return;
        if (translationPrefetched[url] === 'pending' || translationPrefetched[url] === 'failed') return;

        if (translationPrefetched[url] && typeof translationPrefetched[url] === 'object') {
            var prev = translationPrefetched[url];
            item.sourceText = prev.text;
            item.sourceCues = prev.cues;
            item.sourceChars = prev.chars;
            return;
        }

        translationPrefetched[url] = 'pending';

        subtitleNetwork.timeout(20000);
        subtitleNetwork.silent(url, function (text) {
            var parsed = parseSubtitles(text || '');
            var chars = cuesCharCount(parsed) || (text || '').length;

            translationPrefetched[url] = {
                text: text || '',
                cues: parsed,
                chars: chars
            };

            item.sourceText = text || '';
            item.sourceCues = parsed;
            item.sourceChars = chars;

            try { installToPanel(); }
            catch (e) {}
        }, function () {
            translationPrefetched[url] = 'failed';
        }, false, {
            dataType: 'text'
        });
    }

    function checkServerTranslationCache(item) {
        /* the paid subtitle service is not used: translation is done locally against
         * the free Google endpoint, so there is no server-side cache to ask. */
        return;
    }

    function translationCompletionText(result) {
        var parts = ['Автоперевод готов'];
        if (!result) return parts.join('');

        var unlimited = isAccountUnlimited() || result.unlimited === true;
        var anonymous = result.anonymous === true;
        var spent = Number(result.credits_spent) || 0;

        if (spent > 0) {
            parts.push('Списано ' + spent + ' кр.');
        }
        else if (!unlimited && !anonymous) {
            parts.push('Бесплатно');
        }

        if (unlimited) {
            parts.push('Безлимит');
        }
        else if (anonymous && result.free_trial) {
            var remaining = Math.max(0, (result.free_trial.limit || 0) - (result.free_trial.used || 0));
            parts.push('Осталось бесплатных: ' + remaining + ' из ' + (result.free_trial.limit || 0));
        }
        else if (typeof result.balance !== 'undefined' && result.balance !== null) {
            parts.push('Баланс: ' + result.balance + ' кр.');
        }

        return parts.join(' · ');
    }

    function translatedItemTitleSuffix(item) {
        if (!item || !item.translated) return '';

        var targetLang = item.targetLang || selectedLanguage().code;
        var key = translationCacheKey(item, targetLang);

        if (translationMemory[key] && translationMemory[key].length) return ' · ready';

        return '';
    }

    function serviceBotLink(code) {
        var base = telegramBotUrl();
        var joiner = base.indexOf('?') >= 0 ? '&' : '?';

        return base + joiner + 'start=' + encodeURIComponent(code || '');
    }

    function telegramBotName() {
        var match = telegramBotUrl().match(/t\.me\/([^/?#]+)/i);
        return match ? '@' + match[1] : 'Telegram-бот';
    }

    function pausePlayback() {
        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;

        try {
            if (video && typeof video.pause === 'function' && !video.paused) video.pause();
        }
        catch (e) {}

        try {
            if (Lampa.Player && typeof Lampa.Player.pause === 'function') Lampa.Player.pause();
        }
        catch (e2) {}
    }

    function showServiceConnectModal(onLinked) {
        var base = serviceBaseUrl();
        var prevController = captureController();

        if (!base || /example\.com/i.test(base)) {
            notify('Укажите адрес сервера перевода в настройках ' + PLUGIN_TITLE);
            return;
        }

        pausePlayback();
        notify('Создаю код подключения...');

        serviceRequest('/v1/devices/session', {
            device_id: deviceId(),
            plugin_version: PLUGIN_VERSION,
            platform: platformName(),
            target_language: selectedLanguage().code
        }, function (session) {
            var code = session && (session.code || session.link_code);
            var sessionId = session && (session.session_id || session.id);
            var qrLink = session && session.bot_url || serviceBotLink(code);
            var visibleLink = telegramBotUrl() || qrLink;
            var botName = telegramBotName();
            var html;
            var timer = 0;
            var started = Date.now();

            if (!code || !sessionId) {
                notify(PLUGIN_TITLE + ': сервер не вернул код подключения');
                return;
            }

            html = $('<div class="account-modal-split opensub-service-connect">' +
                '<div class="account-modal-split__qr">' +
                    '<div class="account-modal-split__qr-code"></div>' +
                    '<div class="account-modal-split__qr-text">Сканируйте QR-код: код привязки уже внутри</div>' +
                '</div>' +
                '<div class="account-modal-split__info">' +
                    '<div class="account-modal-split__title">ИИ перевод субтитров</div>' +
                    '<div class="account-modal-split__text">' +
                        '<div style="font-size:2.2em;font-weight:700;letter-spacing:.12em;margin:.6em 0">' + escapeHtml(code) + '</div>' +
                        '<p><b>Баланс:</b> <span class="opensub-service-balance-value">' + escapeHtml(accountStatusText()) + '</span></p>' +
                        '<p>Бот ' + escapeHtml(botName) + ' привязывает Lampa к вашему балансу, показывает кредиты и помогает купить переводы после бесплатного лимита.</p>' +
                        '<p>Без привязки доступны 3 бесплатных ИИ-перевода на этом устройстве. После привязки переводы списываются с баланса кредитов.</p>' +
                        '<p>Откройте бота и отправьте код выше или просто отсканируйте QR-код.</p>' +
                        '<p style="word-break:break-all">' + escapeHtml(visibleLink) + '</p>' +
                    '</div>' +
                '</div>' +
            '</div>');

            function updateBalanceLine(account) {
                if (account) saveAccountState(account);
                html.find('.opensub-service-balance-value').text(accountStatusText());
            }

            if (Lampa.Utils && Lampa.Utils.qrcode) {
                Lampa.Utils.qrcode(qrLink, html.find('.account-modal-split__qr-code'), function () {
                    html.find('.account-modal-split__qr-code').text(code);
                });
            }

            function closeModal() {
                clearInterval(timer);
                if (Lampa.Modal && Lampa.Modal.close) Lampa.Modal.close();
                returnToController(prevController);
            }

            function checkSession() {
                if (Date.now() - started > SERVICE_POLL_TIMEOUT) {
                    clearInterval(timer);
                    notify('Код подключения устарел. Создайте новый код.');
                    return;
                }

                serviceRequest('/v1/devices/session/' + encodeURIComponent(sessionId), false, function (status) {
                    var token = status && (status.device_token || status.token);
                    var balance = status && (typeof status.balance !== 'undefined' ? status.balance : status.credits);

                    if (status && (status.status === 'linked' || token)) {
                        saveDeviceToken(token);
                        saveAccountState({
                            linked: true,
                            balance: balance,
                            unlimited: status.unlimited
                        });
                        updateBalanceLine();
                        clearInterval(timer);
                        notify('Telegram подключен' + (status.unlimited ? '. Баланс: безлимит' : (typeof balance !== 'undefined' ? '. Баланс: ' + balance + ' кредитов' : '')));
                        closeModal();
                        if (onLinked) onLinked(status);
                    }
                }, function (xhr) {
                    logDebug('device session check error', xhr && xhr.status);
                }, {
                    token: false,
                    timeout: 15000
                });
            }

            if (Lampa.Modal && Lampa.Modal.open) {
                Lampa.Modal.open({
                    title: '',
                    html: html,
                    size: 'full',
                    scroll: {
                        nopadding: true
                    },
                    onBack: closeModal
                });
            }
            else notify('Откройте Telegram: ' + visibleLink + ' и отправьте код ' + code);

            timer = setInterval(checkSession, SERVICE_POLL_INTERVAL);
            refreshAccountState(updateBalanceLine, function () {
                updateBalanceLine();
            });
            checkSession();
        }, function (xhr) {
            notify(PLUGIN_TITLE + ': ' + decodeError(xhr));
        }, {
            token: false
        });
    }

    function mediaYear(card) {
        var raw = card && (card.release_date || card.first_air_date || card.year) || '';
        var match = String(raw).match(/(\d{4})/);
        return match ? match[1] : '';
    }

    function mediaGenres(card) {
        if (!card || !card.genres || !card.genres.length) return [];
        return card.genres.map(function (genre) {
            return genre && (genre.name || genre.title || '') || '';
        }).filter(Boolean).slice(0, 5);
    }

    function serviceMediaInfo() {
        var card = activeCard(lastPlayerData);
        var series = isSeries(card, lastPlayerData);
        var episode = series ? parseEpisode(lastPlayerData || {}) : { season: 0, episode: 0 };

        // Карточка может быть «голой» (торрент без TMDB, прямое открытие файла) — там нет ни
        // title/name, ни original_title. Подставляем имя файла, чтобы бот не показывал
        // «Без названия» в уведомлении админов.
        var title = (card && (card.title || card.name))
            || (lastPlayerData && lastPlayerData.title)
            || (card && (card.original_title || card.original_name))
            || extractShowFromFilename(lastPlayerData)
            || '';

        return {
            imdb_id: card && card.imdb_id || '',
            tmdb_id: card && card.id || '',
            type: series ? 'series' : 'movie',
            title: title,
            original_title: card && (card.original_title || card.original_name) || '',
            original_language: originalLanguageCode(card),
            year: mediaYear(card),
            genres: mediaGenres(card),
            season: episode.season,
            episode: episode.episode
        };
    }

    function sourceCuePayload(cues) {
        return cues.map(function (cue) {
            return {
                start: cue.start,
                end: cue.end,
                text: cueTextToPlain(cue.text)
            };
        });
    }

    function serviceCues(result) {
        var cues = result && (result.cues || result.items || result.subtitles);

        if (!cues && result && result.translation) cues = result.translation.cues || result.translation.items;
        if (!cues && result && result.subtitle_text) return parseSubtitles(result.subtitle_text);
        if (!Array.isArray(cues)) return [];

        return cues.map(function (cue) {
            var start = Number(cue.start_ms || cue.start || 0);
            var end = Number(cue.end_ms || cue.end || 0);
            var text = cue.text || cue.value || '';

            return {
                start: start,
                end: end,
                text: cleanSubtitleText(text)
            };
        }).filter(function (cue) {
            return cue.end > cue.start && cue.text;
        });
    }

    function saveTranslationAccountState(result) {
        if (!result) return;

        saveAccountState({
            linked: !result.anonymous && (typeof result.balance !== 'undefined' || result.unlimited),
            balance: result.balance,
            unlimited: result.unlimited,
            free_trial: result.free_trial
        });
    }

    function announceFreeTranslation(result) {
        if (!result || !result.anonymous || !result.free_trial_activated || !result.free_trial || !result.free_trial.used) return;

        notify(result.free_trial.used + ' из ' + result.free_trial.limit + ' бесплатных переводов активировано');
    }

    function isServiceAuthError(xhr) {
        var message = xhr && xhr.message ? xhr.message : decodeError(xhr);
        var status = xhr && xhr.status;

        return status === 401 ||
            status === 402 ||
            /device token|кредит|бесплатн|привяж|telegram/i.test(message || '');
    }

    function handleServiceAccessError(xhr, retry) {
        if (!isServiceAuthError(xhr)) return false;

        if (xhr && xhr.status === 401) clearDeviceToken();

        pausePlayback();
        showServiceConnectModal(retry);
        return true;
    }

    function resolvePendingTranslation(cacheKey, cues, result) {
        var pending = translationPending[cacheKey];

        delete translationPending[cacheKey];

        if (!pending) return;

        rememberTranslation(cacheKey, cues);

        pending.done.forEach(function (callback) {
            callback(cloneCues(cues), result, false);
        });

        try { installToPanel(); }
        catch (e) {}
    }

    function rejectPendingTranslation(cacheKey, xhr) {
        var pending = translationPending[cacheKey];

        delete translationPending[cacheKey];

        if (!pending) return;

        pending.fail.forEach(function (callback) {
            callback(xhr);
        });
    }

    function emitPendingProgress(cacheKey, state) {
        var pending = translationPending[cacheKey];

        if (!pending) return;

        pending.progress.forEach(function (callback) {
            callback(state);
        });
    }

    /* ---------------------------------------------------------------------------
     * Free machine translation, no key, no account: Google's public translate
     * endpoint. Cue texts are sent in batches of a few thousand characters, one
     * cue per line, and the line count is restored if the engine merges or splits
     * a line, so every cue keeps its own timing.
     * ------------------------------------------------------------------------- */

    var GOOGLE_TR = 'https://translate.googleapis.com/translate_a/single';
    var TR_MAX_CHARS = 3500;
    var TR_MAX_CUES = 40;

    var GOOGLE_LANG = {
        eng: 'en', rus: 'ru', fre: 'fr', fra: 'fr', ger: 'de', deu: 'de', spa: 'es', ita: 'it',
        por: 'pt', pol: 'pl', ukr: 'uk', tur: 'tr', dut: 'nl', nld: 'nl', swe: 'sv', nor: 'no',
        dan: 'da', fin: 'fi', jpn: 'ja', kor: 'ko', chi: 'zh', zho: 'zh', heb: 'he', hin: 'hi',
        ara: 'ar', ar: 'ar', ces: 'cs', cze: 'cs', hun: 'hu', ell: 'el', gre: 'el', ron: 'ro',
        rum: 'ro', vie: 'vi', tha: 'th', ind: 'id', may: 'ms', msa: 'ms', bul: 'bg', srp: 'sr',
        hrv: 'hr', slk: 'sk', slo: 'sk', slv: 'sl', lit: 'lt', lav: 'lv', est: 'et', fas: 'fa',
        per: 'fa', urd: 'ur', ben: 'bn', tam: 'ta', tel: 'te', mal: 'ml', kat: 'ka', hye: 'hy'
    };

    function googleLang(code) {
        var c = String(code || '').toLowerCase();
        return GOOGLE_LANG[c] || (c.length === 2 ? c : c.slice(0, 2));
    }

    function googleTranslate(lines, from, to, done, fail, attempt) {
        var body = 'client=gtx&sl=' + encodeURIComponent(from) + '&tl=' + encodeURIComponent(to)
            + '&dt=t&q=' + encodeURIComponent(lines.join('\n'));
        var xhr = new XMLHttpRequest();
        var finished = false;

        attempt = attempt || 0;

        function end(err, value) {
            if (finished) return;
            finished = true;
            if (err) {
                /* the free endpoint throttles bursts: wait and try the same batch again */
                if ((!err.status || err.status >= 300) && attempt < 2) {
                    logDebug('translate throttled, retry', attempt + 1, err.status || err.message);
                    return setTimeout(function () {
                        googleTranslate(lines, from, to, done, fail, attempt + 1);
                    }, attempt === 0 ? 1200 : 3500);
                }
                if (fail) fail(err);
            }
            else done(value);
        }

        try {
            xhr.open('POST', GOOGLE_TR, true);
            xhr.timeout = 20000;
            xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
            xhr.onreadystatechange = function () {
                if (xhr.readyState !== 4) return;
                if (xhr.status < 200 || xhr.status >= 300) return end({ status: xhr.status, message: 'HTTP ' + xhr.status });

                var json;
                try { json = JSON.parse(xhr.responseText); }
                catch (e) { return end({ message: 'bad translation response' }); }

                var out = '';
                var parts = (json && json[0]) || [];
                for (var i = 0; i < parts.length; i++) {
                    if (parts[i] && parts[i][0]) out += parts[i][0];
                }

                end(null, out);
            };
            xhr.onerror = function () { end({ message: 'network error' }); };
            xhr.ontimeout = function () { end({ message: 'translation timeout' }); };
            xhr.send(body);
        }
        catch (e) {
            end({ message: e && e.message });
        }
    }

    function translationBatches(texts) {
        var batches = [], cur = [], chars = 0;

        for (var i = 0; i < texts.length; i++) {
            var t = texts[i];
            if (cur.length && (chars + t.length > TR_MAX_CHARS || cur.length >= TR_MAX_CUES)) {
                batches.push(cur);
                cur = [];
                chars = 0;
            }
            cur.push(t);
            chars += t.length + 1;
        }

        if (cur.length) batches.push(cur);
        return batches;
    }

    /* one line per cue even when the engine merges or splits lines */
    function spreadTranslation(original, lines) {
        if (lines.length === original.length) return lines;

        var joined = lines.join(' ').replace(/\s+/g, ' ').trim();
        if (!joined) return original.map(function () { return ''; });

        var total = 0, i;
        for (i = 0; i < original.length; i++) total += (original[i] || '').length || 1;

        var out = [], pos = 0;
        for (i = 0; i < original.length; i++) {
            var share = Math.max(1, Math.round(joined.length * (((original[i] || '').length || 1) / total)));
            out.push(joined.substr(pos, share).trim());
            pos += share;
        }

        return out;
    }

    function translateCues(cues, fromCode, toCode, progress, done, fail) {
        var from = googleLang(fromCode || 'eng');
        var to = googleLang(toCode || 'ara');
        var texts = cues.map(function (cue) { return cueTextToPlain(cue.text).replace(/\s+/g, ' ').trim(); });
        var batches = translationBatches(texts);
        var out = new Array(cues.length);
        var pos = 0;
        var count = 0;
        var started = Date.now();

        logDebug('translate', cues.length, 'cues in', batches.length, 'batches', from, '→', to);

        function next() {
            if (pos >= batches.length) {
                var translated = [];
                for (var i = 0; i < cues.length; i++) {
                    translated.push({
                        start: cues[i].start,
                        end: cues[i].end,
                        text: cleanSubtitleText(out[i] || '')
                    });
                }
                logDebug('translation finished in', Math.round((Date.now() - started) / 100) / 10, 's');
                return done(translated);
            }

            var batch = batches[pos];
            var offset = count;

            googleTranslate(batch, from, to, function (text) {
                var spread = spreadTranslation(batch, String(text || '').split('\n'));

                for (var i = 0; i < batch.length; i++) out[offset + i] = spread[i] || '';

                count += batch.length;
                pos++;

                if (progress) progress({ done: count, total: cues.length });

                /* a small gap keeps the free endpoint from throttling a whole film */
                if (pos < batches.length) setTimeout(next, 200);
                else next();
            }, function (error) {
                fail(error);
            });
        }

        next();
    }

    /**
     * No Arabic track anywhere: show the source subtitle at once and swap in the
     * Arabic one when the translation lands, without the person doing anything.
     */
    /**
     * An Arabic track exists: start it without waiting for the person to pick one.
     * The menu still lists every track, so another can be chosen at any time.
     */
    function autoPickArabic(item) {
        if (!item) return;
        if (renderer.current || renderer.loading) return;
        if (!Lampa.Player || !Lampa.Player.opened || !Lampa.Player.opened()) return;

        logDebug('auto-pick arabic', item.url);
        renderer.select(item);
    }

    /* Translation impossible: his order is Arabic, then French, then English. */
    function translationFallback() {
        var order = ['fre', 'fra', 'eng'];

        for (var i = 0; i < order.length; i++) {
            for (var j = 0; j < translatedSubs.length; j++) {
                var item = translatedSubs[j];
                if (!item || item.sourceLang !== order[i]) continue;
                logDebug('translation failed, showing', order[i]);
                renderer.select(item);
                return order[i];
            }
        }

        return '';
    }

    function autoTranslate(item) {
        if (!item || !translationEnabled()) return;
        if (renderer.current || renderer.loading) return;

        var cacheKey = translationCacheKey(item, item.targetLang || selectedLanguage().code);

        logDebug('auto-translate', item.sourceUrl, item.sourceLang);

        renderer.disable(false);
        renderer.current = item;
        renderer.loading = true;

        try { item.selected = true; } catch (e) {}

        loadTranslationSource(item, function (source) {
            if (renderer.current !== item) return;

            /* the film plays with the original track while the Arabic is being made */
            renderer.cues = cloneCues(source.cues);
            renderer.loading = false;
            renderer.start();

            updateTranslationStatus('Arabic subtitles: translating…');

            startServiceTranslation(cacheKey, item, source.rawText || '', source.cues,
                function (state) {
                    if (state && state.total) {
                        updateTranslationStatus('Arabic subtitles: ' + Math.min(99, Math.round((state.done / state.total) * 100)) + '%');
                    }
                },
                function (translated) {
                    if (renderer.current !== item) return;

                    renderer.cues = translated;
                    renderer.lastText = null;
                    renderer.calibrated = false;
                    renderer.update();
                    hideTranslationStatus();

                    logDebug('auto-translate ready', translated.length, 'cues');
                    notify(PLUGIN_TITLE + ': Arabic subtitles ready');
                },
                function (error) {
                    hideTranslationStatus();
                    logDebug('auto-translate failed', error && (error.status || error.message));

                    var shown = translationFallback();
                    notify(PLUGIN_TITLE + (shown ? ': no Arabic, showing the ' + languageName(shown) + ' track' : ': Arabic translation failed'));
                });
        }, function (error) {
            logDebug('auto-translate source failed', error && error.message);
            renderer.disable();
        });
    }

    function startServiceTranslation(cacheKey, item, rawText, cues, progress, done, fail) {
        var cached = cachedTranslation(cacheKey);

        if (cached) {
            done(cached, { cached: true }, true);
            return;
        }

        if (translationPending[cacheKey]) {
            translationPending[cacheKey].done.push(done);
            translationPending[cacheKey].fail.push(fail);
            if (progress) translationPending[cacheKey].progress.push(progress);
            return;
        }

        var source = cues && cues.length ? cloneCues(cues) : parseSubtitles(rawText || '');

        if (!source.length) {
            fail({ message: 'no subtitle cues to translate' });
            return;
        }

        translationPending[cacheKey] = {
            done: [done],
            fail: [fail],
            progress: progress ? [progress] : []
        };

        translateCues(source, (item && item.sourceLang) || 'eng', (item && (item.targetLang || selectedLanguage().code)) || 'ara',
            function (state) {
                emitPendingProgress(cacheKey, state);
            },
            function (translated) {
                resolvePendingTranslation(cacheKey, translated, { engine: 'google-free' });
            },
            function (error) {
                rejectPendingTranslation(cacheKey, error);
            });
    }

    function pollServiceTranslation(jobId, progress, done, fail) {
        var started = Date.now();

        function tick() {
            if (Date.now() - started > SERVICE_POLL_TIMEOUT) {
                fail({ message: 'перевод ещё идёт на сервере. Откройте «ИИ перевод» повторно через минуту — результат должен подхватиться из кеша.' });
                return;
            }

            serviceRequest('/v1/translations/' + encodeURIComponent(jobId) + '?device_id=' + encodeURIComponent(deviceId()), false, function (result) {
                var status = result && result.status;
                var message = result && (result.message || result.error);

                if (status === 'completed' || result.cues || result.subtitle_text || result.translation) {
                    done(serviceCues(result), result);
                    return;
                }

                if (status === 'failed' || status === 'error') {
                    fail({ message: message || 'ошибка перевода' });
                    return;
                }

                if (progress) progress(result && (result.progress || result.stage || status || 'processing'));

                setTimeout(tick, SERVICE_POLL_INTERVAL);
            }, fail, {
                timeout: 30000
            });
        }

        tick();
    }

    function loadTranslationSource(item, done, fail) {
        var cues = item && item.sourceCues && item.sourceCues.length ? cloneCues(item.sourceCues) : [];
        var rawText = item && item.sourceText || '';
        var sourceUrl = item && item.sourceUrl || '';

        if (!cues.length && rawText) cues = parseSubtitles(rawText);

        if (cues.length) {
            done({
                rawText: rawText,
                cues: cues
            });
            return;
        }

        if (!sourceUrl || /^native:\/\//i.test(sourceUrl)) {
            fail({ message: 'не удалось прочитать встроенные субтитры' });
            return;
        }

        subtitleNetwork.timeout(20000);
        subtitleNetwork.silent(sourceUrl, function (text) {
            var parsed = parseSubtitles(text || '');

            if (!parsed.length) {
                fail({ message: 'файл субтитров пустой или не распознан' });
                return;
            }

            done({
                rawText: text || '',
                cues: parsed
            });
        }, fail, false, {
            dataType: 'text'
        });
    }

    var renderer = {
        current: null,
        cues: [],
        timer: 0,
        loading: false,
        lastText: null,
        requestId: 0,
        select: function (item) {
            var self = this;

            logDebug('renderer.select', item && item.url);

            if (self.current === item && (self.loading || self.cues.length)) {
                logDebug('renderer.select skipped: already current');
                silenceNativeTextTracks();
                return;
            }

            self.disable(false);
            self.current = item;
            self.loading = true;
            self.lastText = null;
            item.selected = true;

            showSubtitleText('');

            subtitleNetwork.timeout(20000);
            subtitleNetwork.silent(item.url, function (text) {
                if (self.current !== item) {
                    logDebug('renderer.select fetch ignored: current changed');
                    return;
                }

                self.cues = parseSubtitles(text || '');
                self.loading = false;

                logDebug('renderer.select parsed', self.cues.length, 'cues from', (text || '').length, 'chars');

                if (!self.cues.length) {
                    notify(PLUGIN_TITLE + ': файл субтитров пустой или не распознан');
                    self.disable();
                    return;
                }

                self.start();
            }, function (xhr) {
                if (self.current !== item) return;

                logDebug('renderer.select fetch error', xhr && xhr.status);
                notify(PLUGIN_TITLE + ': ' + decodeError(xhr));
                self.disable();
            }, false, {
                dataType: 'text'
            });
        },
        selectTranslated: function (item) {
            var self = this;
            var targetLang = item.targetLang || selectedLanguage().code;
            var cacheKey = translationCacheKey(item, targetLang);
            var cached = cachedTranslation(cacheKey);
            var requestId;

            logDebug('renderer.selectTranslated', item && item.url, item && item.sourceLang, '→', targetLang);

            if (cached) {
                self.disable(false);
                self.current = item;
                self.cues = cached;
                self.loading = false;
                self.lastText = null;
                item.selected = true;
                showSubtitleText('');
                logDebug('renderer.selectTranslated: loaded from cache', cached.length, 'cues');
                self.start();
                return;
            }

            if (self.current === item && (self.loading || self.cues.length)) {
                logDebug('renderer.selectTranslated skipped: already current');
                silenceNativeTextTracks();
                return;
            }

            self.disable(false);
            self.requestId++;
            requestId = self.requestId;
            self.current = item;
            self.loading = true;
            self.lastText = null;
            item.selected = true;

            showSubtitleText('');
            showTranslationStatus('Перевожу субтитры целиком. Субтитры появятся после полной готовности.');

            if (translationPending[cacheKey]) {
                logDebug('renderer.selectTranslated: joining pending translation');
                updateTranslationStatus('Перевод уже идет. Субтитры появятся после полной готовности.');

                translationPending[cacheKey].done.push(function (translatedCues, result, fromCache) {
                    if (self.requestId !== requestId || self.current !== item) return;

                    hideTranslationStatus();
                    self.cues = cloneCues(translatedCues);
                    self.loading = false;

                    if (!self.cues.length) {
                        notify(PLUGIN_TITLE + ': сервер вернул пустой перевод');
                        self.disable();
                        return;
                    }

                    if (!fromCache) notify(translationCompletionText(result));
                    self.start();
                });
                translationPending[cacheKey].fail.push(function (xhr) {
                    if (self.requestId !== requestId || self.current !== item) return;

                    hideTranslationStatus();
                    logDebug('renderer.selectTranslated pending error', xhr && (xhr.status || xhr.message));
                    if (handleServiceAccessError(xhr, function () {
                        renderer.selectTranslated(item);
                    })) {
                        self.disable();
                        return;
                    }
                    notify(PLUGIN_TITLE + ': ' + (xhr && xhr.message ? xhr.message : decodeError(xhr)));
                    self.disable();
                });
                translationPending[cacheKey].progress.push(function (state) {
                    if (self.requestId !== requestId || self.current !== item) return;

                    updateTranslationStatus('Перевожу субтитры целиком: ' + state + '. Субтитры появятся после полной готовности.');
                });
                return;
            }

            notify('Отправляю субтитры на перевод...');

            loadTranslationSource(item, function (source) {
                if (self.requestId !== requestId || self.current !== item) {
                    logDebug('renderer.selectTranslated source ignored: current changed');
                    return;
                }

                logDebug('renderer.selectTranslated source parsed', source.cues.length, 'cues', item.native ? 'from native track' : 'from external file');

                if (!source.cues.length) {
                    hideTranslationStatus();
                    notify(PLUGIN_TITLE + ': файл субтитров пустой или не распознан');
                    self.disable();
                    return;
                }

                startServiceTranslation(cacheKey, item, source.rawText || '', source.cues, function (state) {
                    if (self.requestId === requestId && self.current === item) updateTranslationStatus('Перевожу субтитры целиком: ' + state + '. Субтитры появятся после полной готовности.');
                }, function (translatedCues, result, fromCache) {
                    if (self.requestId !== requestId || self.current !== item) return;

                    hideTranslationStatus();
                    self.cues = cloneCues(translatedCues);
                    self.loading = false;

                    if (!self.cues.length) {
                        notify(PLUGIN_TITLE + ': сервер вернул пустой перевод');
                        self.disable();
                        return;
                    }

                    if (!fromCache) notify(translationCompletionText(result));
                    self.start();
                }, function (xhr) {
                    if (self.requestId !== requestId || self.current !== item) return;

                    hideTranslationStatus();
                    logDebug('renderer.selectTranslated error', xhr && (xhr.status || xhr.message));
                    if (handleServiceAccessError(xhr, function () {
                        renderer.selectTranslated(item);
                    })) {
                        self.disable();
                        return;
                    }
                    notify(PLUGIN_TITLE + ': ' + (xhr && xhr.message ? xhr.message : decodeError(xhr)));
                    self.disable();
                });
            }, function (xhr) {
                if (self.requestId !== requestId || self.current !== item) return;

                hideTranslationStatus();
                logDebug('renderer.selectTranslated source error', xhr && (xhr.status || xhr.message));
                notify(PLUGIN_TITLE + ': ' + (xhr && xhr.message ? xhr.message : decodeError(xhr)));
                self.disable();
            });
        },
        start: function () {
            var self = this;

            logDebug('renderer.start: timer fires every 50ms');

            if (Lampa.PlayerVideo && typeof Lampa.PlayerVideo.subsview === 'function') {
                self.internalSubsviewCall = true;
                try { Lampa.PlayerVideo.subsview(true); } catch (e) {}
                self.internalSubsviewCall = false;
            }

            setTimeout(function () {
                try { installToPanel(); }
                catch (e) { logDebug('renderer.start install panel error', e && e.message); }
            }, 200);

            silenceNativeTextTracks();
            setSubsContainerHidden(false);
            watchNativeTextTracksForUserPicks();

            self.calibrated = false;
            self.tryCalibrate();

            clearInterval(self.timer);
            self.timer = setInterval(function () {
                self.update();
            }, 50);

            self.update();
        },
        tryCalibrate: function () {
            if (this.calibrated || !this.cues.length) return;

            this.calibrationAttempts = (this.calibrationAttempts || 0) + 1;
            if (this.calibrationAttempts > 1200) {
                this.calibrated = true;
                logDebug('framerate auto-calibration: gave up, FPS unmeasurable');
                return;
            }

            var info = detectFramerateInfo(this.cues);
            if (!info) return;

            this.calibrated = true;
            if (info.shouldRescale) {
                this.cues = rescaleCues(this.cues, info.ratio);
                logDebug('framerate calibrated: video=' + info.videoFps + 'fps, ratio=' + info.ratio.toFixed(5) + ', ' + this.cues.length + ' cues');
                notify('Тайминги выровнены под ' + info.videoFps + 'fps');
            }
            else {
                logDebug('framerate calibrated: video=' + info.videoFps + 'fps, no rescale needed');
            }
        },
        update: function () {
            /* On a TV the video element is destroyed and rebuilt on source, quality and
             * audio-track changes, and the player reports closed for a moment. Dropping the
             * track there is what made the subtitles show and then vanish: skip the tick,
             * keep the track, and draw again as soon as the element is back. */
            if (Lampa.Player && typeof Lampa.Player.opened === 'function' && !Lampa.Player.opened()) {
                this.misses = (this.misses || 0) + 1;
                if (this.misses > 600) this.disable();
                return;
            }

            var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
            if (!video) {
                this.misses = (this.misses || 0) + 1;
                if (this.misses > 600) this.disable();
                return;
            }

            this.misses = 0;

            var shift = currentSubtitleShift();
            var time = typeof video.currentTime === 'number' ? (video.currentTime - shift) * 1000 : 0;
            var text = '';

            if (!this.current || !this.cues.length) return;

            if (!this.calibrated) this.tryCalibrate();

            for (var i = 0; i < this.cues.length; i++) {
                if (time >= this.cues[i].start && time <= this.cues[i].end) {
                    text = this.cues[i].text;
                    break;
                }
            }

            if (this.lastText === text) return;

            logDebug('cue change at ' + Math.round(time) + 'ms: "' + (text ? text.substring(0, 40) : '<empty>') + '"');

            this.lastText = text;
            showSubtitleText(text);
        },
        /**
         * The player rebuilt its video element or re-opened: put our track back on screen.
         */
        reassert: function () {
            if (!this.current || !this.cues.length) return;
            if (Lampa.Player && typeof Lampa.Player.opened === 'function' && !Lampa.Player.opened()) return;

            logDebug('renderer.reassert', this.current && this.current.url);

            this.misses = 0;
            this.lastText = null;
            this.calibrated = false;

            if (Lampa.PlayerVideo && typeof Lampa.PlayerVideo.subsview === 'function') {
                this.internalSubsviewCall = true;
                try { Lampa.PlayerVideo.subsview(true); } catch (e) {}
                this.internalSubsviewCall = false;
            }

            setSubsContainerHidden(false);
            silenceNativeTextTracks();
            watchNativeTextTracksForUserPicks();

            if (!this.timer) {
                var self = this;
                this.timer = setInterval(function () { self.update(); }, 50);
            }

            this.update();

            try { installToPanel(); } catch (e) {}
        },

        disable: function (clearText) {
            if (this.current || this.cues.length || this.loading) {
                logDebug('renderer.disable', this.current && this.current.url);
            }

            this.requestId++;
            clearInterval(this.timer);
            subtitleNetwork.clear();
            serviceNetwork.clear();
            hideTranslationStatus();

            this.timer = 0;
            this.cues = [];
            this.loading = false;
            this.calibrated = false;
            this.calibrationAttempts = 0;

            if (this.current) this.current.selected = false;
            this.current = null;
            this.lastText = null;

            if (clearText !== false) showSubtitleText('');
        },
        destroy: function () {
            this.disable();
        }
    };

    var firstDispatchLogged = false;

    function showSubtitleText(text) {
        var video = Lampa.PlayerVideo && Lampa.PlayerVideo.video ? Lampa.PlayerVideo.video() : null;
        if (!video) {
            if (!firstDispatchLogged) { logDebug('showSubtitleText: no video element'); firstDispatchLogged = true; }
            return;
        }
        if (typeof video.dispatchEvent !== 'function') {
            if (!firstDispatchLogged) { logDebug('showSubtitleText: no dispatchEvent on video'); firstDispatchLogged = true; }
            return;
        }

        try {
            var event = new Event('subtitle');
            event.text = text || '';
            video.dispatchEvent(event);

            if (!firstDispatchLogged) {
                firstDispatchLogged = true;
                logDebug('showSubtitleText: first dispatch ok, currentTime=' + video.currentTime + ' text="' + (text || '').substring(0, 30) + '"');
            }
        }
        catch (e) {
            logDebug('subtitle dispatch error', e && e.message);
        }

        /* Some players (the ipTV one) have no .player-video__subtitles layer.
           When that element is missing, draw the same text in our own layer. */
        try {
            if (!document.querySelector('.player-video__subtitles')) {
                var own = document.getElementById('ar-auto-subs');
                if (!own) {
                    own = document.createElement('div');
                    own.id = 'ar-auto-subs';
                    own.style.cssText = 'position:fixed;left:0;right:0;bottom:6vh;z-index:99999;text-align:center;'
                        + 'pointer-events:none;direction:rtl;unicode-bidi:plaintext;'
                        + 'font-family:"OpenSubtitlesArabic","Segoe UI",Roboto,Arial,sans-serif;'
                        + 'font-size:4.2vh;line-height:1.35;color:#fff;'
                        + 'text-shadow:0 2px 6px rgba(0,0,0,.95),0 0 2px #000;padding:0 4vw;';
                    document.body.appendChild(own);
                }
                own.textContent = text || '';
            }
            else {
                var stale = document.getElementById('ar-auto-subs');
                if (stale) stale.textContent = '';
            }
        }
        catch (e) {}
    }

    function parseSubtitles(raw) {
        raw = (raw || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');

        if (/^\s*\[Script Info\]/i.test(raw) || /^\s*\[V4\+? Styles\]/im.test(raw) || /^Dialogue:/m.test(raw)) {
            return parseAssBlocks(raw);
        }

        return parseByBlocks(raw, /^\s*WEBVTT/i.test(raw));
    }

    function parseAssBlocks(raw) {
        var lines = raw.split('\n');
        var cues = [];
        var startIdx = 1, endIdx = 2, textIdx = 9;
        var formatSeen = false;

        for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            if (!formatSeen && /^Format:/i.test(line) && /\b(start|end|text)\b/i.test(line)) {
                var fields = line.substring(7).split(',').map(function (s) { return s.trim().toLowerCase(); });
                var fs = fields.indexOf('start');
                var fe = fields.indexOf('end');
                var ft = fields.indexOf('text');
                if (fs >= 0) startIdx = fs;
                if (fe >= 0) endIdx = fe;
                if (ft >= 0) textIdx = ft;
                formatSeen = true;
                continue;
            }
            if (!/^Dialogue:/i.test(line)) continue;
            var parts = line.substring(9).split(',');
            if (parts.length < Math.max(startIdx, endIdx, textIdx) + 1) continue;
            var text = parts.slice(textIdx).join(',').trim();
            text = text
                .replace(/\{[^}]*\}/g, '')
                .replace(/\\N/g, '\n')
                .replace(/\\n/gi, '\n')
                .replace(/\\h/g, ' ')
                .trim();
            if (!text) continue;
            cues.push({
                start: assTimeMs(parts[startIdx]),
                end: assTimeMs(parts[endIdx]),
                text: cleanSubtitleText(text)
            });
        }

        cues.sort(function (a, b) { return a.start - b.start; });
        return cues.filter(function (cue) { return cue.end > cue.start && cue.text; });
    }

    function assTimeMs(t) {
        var match = String(t || '').trim().match(/^(\d+):(\d{1,2}):(\d{1,2})\.(\d{1,3})$/);
        if (!match) return 0;
        return (Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3])) * 1000 + Number((match[4] + '00').slice(0, 3));
    }

    function parseByBlocks(raw, isVtt) {
        var blocks = raw.split(/\n{2,}/);
        var cues = [];

        blocks.forEach(function (block) {
            var lines = block.split('\n').map(function (line) {
                return line.trim();
            }).filter(Boolean);
            var timeIndex = -1;
            var timeMatch;

            if (!lines.length) return;
            if (isVtt && /^(WEBVTT|NOTE|STYLE|REGION)/i.test(lines[0])) return;

            for (var i = 0; i < lines.length; i++) {
                timeMatch = lines[i].match(/((?:\d{1,2}:)?\d{2}:\d{2}[\.,]\d{3})\s+-->\s+((?:\d{1,2}:)?\d{2}:\d{2}[\.,]\d{3})/);
                if (timeMatch) {
                    timeIndex = i;
                    break;
                }
            }

            if (timeIndex < 0 || !timeMatch) return;

            cues.push({
                start: timeToMs(timeMatch[1]),
                end: timeToMs(timeMatch[2]),
                text: cleanSubtitleText(lines.slice(timeIndex + 1).join('\n'))
            });
        });

        return cues.filter(function (cue) {
            return cue.end > cue.start && cue.text;
        });
    }

    function timeToMs(value) {
        var parts = value.replace(',', '.').split(':');
        var sec = parts.pop().split('.');
        var seconds = parseInt(sec[0], 10) || 0;
        var ms = parseInt((sec[1] || '0').slice(0, 3), 10) || 0;
        var minutes = parseInt(parts.pop() || '0', 10) || 0;
        var hours = parseInt(parts.pop() || '0', 10) || 0;

        return hours * 3600000 + minutes * 60000 + seconds * 1000 + ms;
    }

    function cleanSubtitleText(text) {
        return escapeHtml(
            (text || '')
                .replace(/\\N/g, '\n')
                .replace(/\{\\[^}]+\}/g, '')
                .replace(/<[^>]+>/g, '')
                .trim()
        ).replace(/\n/g, '<br>');
    }

    function escapeHtml(text) {
        return (text || '').replace(/[&<>"']/g, function (char) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[char];
        });
    }

    function startPlayer(data) {
        if (!isEnabled()) return;

        activePlayerId++;
        lastPlayerData = data || {};
        lastKnownSubs = [];
        stremioSubs = [];
        translatedSubs = [];
        searchState = 'idle';
        nativeSubsSeen = false;
        manualOverride = null;

        renderer.destroy();

        setTimeout(function () {
            if (!Lampa.Player || !Lampa.Player.opened || !Lampa.Player.opened()) return;

            searchFor(lastPlayerData);
        }, 600);
    }

    function destroyPlayer() {
        activePlayerId++;
        playerClosing = false;
        lastKnownSubs = [];
        lastPlayerData = null;
        stremioSubs = [];
        translatedSubs = [];
        searchState = 'idle';
        nativeSubsSeen = false;
        manualOverride = null;
        renderer.destroy();
        network.clear();
        serviceNetwork.clear();
    }

    function injectOriginalTitle(body, movie) {
        if (!body || !body.find || !movie) return;

        var displayTitle = (movie.title || movie.name || '').trim();
        var origTitle = (movie.original_title || movie.original_name || '').trim();

        if (!origTitle || origTitle === displayTitle) return;

        body.find('.opensub-original-title-row').remove();

        var head = body.find('.full-start-new__head').first();
        if (!head.length) return;

        var span = $('<span class="opensub-original-title-row"></span>').text(origTitle + ', ');
        head.prepend(span);
        head.removeClass('hide');
    }

    if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
        if (Lampa.Listener._opensub_full_listener) {
            try { Lampa.Listener.remove('full', Lampa.Listener._opensub_full_listener); }
            catch (e) {}
        }

        var fullListener = function (event) {
            if (event && (event.type === 'complite' || event.type === 'build') && event.body && event.data && event.data.movie) {
                injectOriginalTitle(event.body, event.data.movie);
            }
        };

        Lampa.Listener.follow('full', fullListener);
        Lampa.Listener._opensub_full_listener = fullListener;
    }

    loadTranslationCacheFromStorage();
    addSettings();
    hookPanelSetSubs();
    hookSubsviewSignal();
    hookVideoSubsview();
    hookAndroidOpenPlayer();
    hookSubtitleDelayPicker();
    hookPlayerClose();

    Lampa.Player.listener.follow('ready', function (data) {
        playerClosing = false;
        setTimeout(function () { renderer.reassert(); }, 300);
        hookPanelSetSubs();
        hookSubsviewSignal();
        hookVideoSubsview();
        hookAndroidOpenPlayer();
        hookSubtitleDelayPicker();
        hookPlayerClose();
        startPlayer(data);
    });
    /* Not every player fires 'ready' for us: start the search on 'start' too. */
    Lampa.Player.listener.follow('start', function () {
        setTimeout(function () {
            if (searchState !== 'idle') return;
            if (!Lampa.Player || !Lampa.Player.opened || !Lampa.Player.opened()) return;
            var data = (Lampa.Player.playdata && Lampa.Player.playdata()) || lastPlayerData || {};
            startPlayer(data);
        }, 1200);
    });

    /* the video element is replaced on source changes: re-attach our track every time */
    Lampa.PlayerVideo.listener.follow('loadeddata', function () { renderer.reassert(); });
    Lampa.PlayerVideo.listener.follow('canplay', function () { renderer.reassert(); });

    Lampa.Player.listener.follow('destroy', destroyPlayer);

    if (Lampa.PlayerVideo && Lampa.PlayerVideo.listener) {
        var bus = Lampa.PlayerVideo.listener;
        var prev = Lampa.PlayerVideo._opensub_subs_listener;

        if (prev && typeof bus.remove === 'function') {
            try { bus.remove('subs', prev); } catch (e) {}
        }

        var subsListener = function (event) {
            if (injectingSubs) return;
            if (!event || !event.subs) return;

            lastKnownSubs = Array.prototype.slice.call(event.subs).filter(function (item) {
                return item && !isOurSub(item);
            });
            nativeSubsSeen = true;

            logDebug('captured native subs', lastKnownSubs.length);

            if (stremioSubs.length || searchState !== 'idle') {
                setTimeout(installToPanel, 0);
            }
        };

        bus.follow('subs', subsListener);
        Lampa.PlayerVideo._opensub_subs_listener = subsListener;
    }
})();

;
/* ===== iptv_ar_v11.js arabic ipTV ===== */
/*!
 * Lampa ipTV plugin v2.0.0
 * Сборка из tv_plugin/src — не редактировать вручную (npm run build)
 */
!function(){"use strict";"function"!=typeof Object.assign&&(Object.assign=function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];if(i)for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t}),Array.prototype.fill||Object.defineProperty(Array.prototype,"fill",{value:function(t){for(var e=0;e<this.length;e++)this[e]=t;return this}});var t="my_iptv_ar2",e="ipTV",i="2.0.0",n='<svg height="244" viewBox="0 0 260 244" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;" fill="currentColor"><path d="M259.5 47.5v114c-1.709 14.556-9.375 24.723-23 30.5a2934.377 2934.377 0 0 1-107 1.5c-35.704.15-71.37-.35-107-1.5-13.625-5.777-21.291-15.944-23-30.5v-115c1.943-15.785 10.61-25.951 26-30.5a10815.71 10815.71 0 0 1 208 0c15.857 4.68 24.523 15.18 26 31.5zm-230-13a4963.403 4963.403 0 0 0 199 0c5.628 1.128 9.128 4.462 10.5 10 .667 40 .667 80 0 120-1.285 5.618-4.785 8.785-10.5 9.5-66 .667-132 .667-198 0-5.715-.715-9.215-3.882-10.5-9.5-.667-40-.667-80 0-120 1.35-5.18 4.517-8.514 9.5-10z"/><path d="M70.5 71.5c17.07-.457 34.07.043 51 1.5 5.44 5.442 5.107 10.442-1 15-5.991.5-11.991.666-18 .5.167 14.337 0 28.671-.5 43-3.013 5.035-7.180 6.202-12.5 3.5a11.529 11.529 0 0 1-3.5-4.5 882.407 882.407 0 0 1-.5-42c-5.676.166-11.343 0-17-.5-4.569-2.541-6.069-6.375-4.5-11.5 1.805-2.326 3.972-3.992 6.500-5zM137.5 73.5c4.409-.882 7.909.452 10.5 4a321.009 321.009 0 0 0 16 30 322.123 322.123 0 0 0 16-30c2.602-3.712 6.102-4.879 10.5-3.5 5.148 3.334 6.314 7.834 3.5 13.5a1306.032 1306.032 0 0 0-22 43c-5.381 6.652-10.715 6.652-16 0a1424.647 1424.647 0 0 0-23-45c-1.691-5.369-.191-9.369 4.5-12zM57.5 207.5h144c7.788 2.242 10.288 7.242 7.5 15a11.532 11.532 0 0 1-4.5 3.5c-50 .667-100 .667-150 0-6.163-3.463-7.496-8.297-4-14.5 2.025-2.064 4.358-3.398 7-4z"/></svg>',s=1800,r=500,o=2e3,a=700,l=900,h=2e3,c=350,u=90,p=35,d=1500,v=700;function f(t){return Lampa.Utils.protocol()+"epg.rootu.top"+t}var m={"favorites":["Избранное","Вибране","Выбранае","Favorites","المفضلة"],"all_channels":["Все каналы","Усі канали","Усе каналы","All channels","كل القنوات"],"categories":["Категории","Категорії","Катэгорыі","Categories","التصنيفات"],"channel":["Канал","Канал","Канал","Channel","قناة"],"no_epg":["Нет программы передач","Немає програми передач","Няма праграмы перадач","No program guide","لا يوجد دليل برامج"],"live":["Эфир","Ефір","Эфір","Live","مباشر"],"archive":["Архив","Архів","Архіў","Archive","الأرشيف"],"next":["Далее","Далі","Далей","Next","التالي"],"today":["Сегодня","Сьогодні","Сёння","Today","اليوم"],"yesterday":["Вчера","Вчора","Учора","Yesterday","أمس"],"tomorrow":["Завтра","Завтра","Заўтра","Tomorrow","غدًا"],"weekday_0":["Вс","Нд","Нд","Sun","الأحد"],"weekday_1":["Пн","Пн","Пн","Mon","الاثنين"],"weekday_2":["Вт","Вт","Аў","Tue","الثلاثاء"],"weekday_3":["Ср","Ср","Ср","Wed","الأربعاء"],"weekday_4":["Чт","Чт","Чц","Thu","الخميس"],"weekday_5":["Пт","Пт","Пт","Fri","الجمعة"],"weekday_6":["Сб","Сб","Сб","Sat","السبت"],"month_0":["янв.","січ.","студз.","Jan","يناير"],"month_1":["февр.","лют.","лют.","Feb","فبراير"],"month_2":["марта","бер.","сак.","Mar","مارس"],"month_3":["апр.","квіт.","крас.","Apr","أبريل"],"month_4":["мая","трав.","мая","May","مايو"],"month_5":["июня","черв.","чэрв.","Jun","يونيو"],"month_6":["июля","лип.","ліп.","Jul","يوليو"],"month_7":["авг.","серп.","жн.","Aug","أغسطس"],"month_8":["сент.","вер.","вер.","Sep","سبتمبر"],"month_9":["окт.","жовт.","кастр.","Oct","أكتوبر"],"month_10":["нояб.","лист.","ліст.","Nov","نوفمبر"],"month_11":["дек.","груд.","снеж.","Dec","ديسمبر"],"settings_autoplay":["Запускать последний канал","Запускати останній канал","Запускаць апошні канал","Start last channel","فتح آخر قناة"],"settings_autoplay_desc":["При открытии плейлиста сразу включать последний канал вместо списка каналов","Під час відкриття плейлиста одразу вмикати останній канал замість списку","Пры адкрыцці плэйліста адразу ўключаць апошні канал замест спісу","Open the last channel instead of the channel list","افتح آخر قناة بدل قائمة القنوات"],"settings_up_action":["Клавиша ↑ в плеере","Клавіша ↑ у плеєрі","Клавіша ↑ у плэеры","Up key in player","زر الأعلى في المشغّل"],"up_archive":["Программа и архив","Програма та архів","Праграма і архіў","Schedule & archive","البرامج والأرشيف"],"up_history":["Недавние каналы","Нещодавні канали","Нядаўнія каналы","Recent channels","القنوات الأخيرة"],"schedule":["Программа","Програма","Праграма","Schedule","البرامج"],"paused":["Пауза","Пауза","Паўза","Paused","متوقف مؤقتًا"],"reminders":["Напоминания","Нагадування","Напаміны","Reminders","التذكيرات"],"reminder":["Напоминание","Нагадування","Напамін","Reminder","تذكير"],"reminders_hint":["Передачи, о которых напомнить","Передачі, про які нагадати","Перадачы, пра якія нагадаць","Programs to remind about","برامج للتذكير بها"],"reminders_empty":["Напоминаний нет. Добавьте их в карточке будущей передачи.","Нагадувань немає. Додайте їх у картці майбутньої передачі.","Напамінаў няма. Дадайце іх у картцы будучай перадачы.","No reminders. Add one from an upcoming program card.","لا توجد تذكيرات. أضف تذكيرًا من بطاقة برنامج قادم."],"reminders_settings_desc":["Список запланированных передач (общий для всех плейлистов)","Список запланованих передач (спільний для всіх плейлистів)","Спіс запланаваных перадач (агульны для ўсіх плэйлістаў)","Scheduled programs (shared by all playlists)","البرامج المجدولة (مشتركة بين كل القوائم)"],"remind_add":["Напомнить","Нагадати","Нагадаць","Remind me","ذكّرني"],"remind_del":["Удалить напоминание","Видалити нагадування","Выдаліць напамін","Remove reminder","حذف التذكير"],"remind_added":["Напоминание добавлено","Нагадування додано","Напамін дададзены","Reminder added","تمت إضافة التذكير"],"remind_in":["через","через","праз","in","بعد"],"remind_started":["уже идёт","вже йде","ужо ідзе","already on","بدأ الآن"],"until_start":["до начала","до початку","да пачатку","starts in","يبدأ بعد"],"snooze":["Отложить на 5 мин","Відкласти на 5 хв","Адкласці на 5 хв","Snooze 5 min","تأجيل 5 دقائق"],"close":["Закрыть","Закрити","Закрыць","Close","إغلاق"],"channel_missing":["Канал не найден в плейлисте","Канал не знайдено в плейлисті","Канал не знойдзены ў плэйлісце","Channel not found in playlist","القناة غير موجودة في القائمة"],"settings_remind_before":["Напоминать о передаче","Нагадувати про передачу","Нагадваць пра перадачу","Remind before program","التذكير قبل البرنامج"],"remind_at_start":["Когда начнётся","Коли почнеться","Калі пачнецца","When it starts","عند بدايته"],"unit_d":["д","д","д","d","ي"],"unit_h":["ч","г","г","h","س"],"unit_m":["м","хв","хв","m","د"],"hide_channel":["Скрыть канал","Приховати канал","Схаваць канал","Hide channel","إخفاء القناة"],"hide_group":["Скрыть категорию","Приховати категорію","Схаваць катэгорыю","Hide category","إخفاء التصنيف"],"hidden_list":["Скрытое","Приховане","Схаванае","Hidden","المخفية"],"hidden_done":["Скрыто. Вернуть — «Скрытое» в меню","Приховано. Повернути — «Приховане» в меню","Схавана. Вярнуць — «Схаванае» ў меню","Hidden. Restore via “Hidden” in the menu","أُخفيت. استعدها من «المخفية» في القائمة"],"unhidden_done":["Возвращено","Повернуто","Вернута","Restored","تمت الاستعادة"],"lock_channel":["Заблокировать канал","Заблокувати канал","Заблакаваць канал","Lock channel","قفل القناة"],"unlock_channel":["Разблокировать канал","Розблокувати канал","Разблакаваць канал","Unlock channel","إلغاء قفل القناة"],"lock_group":["Заблокировать категорию","Заблокувати категорію","Заблакаваць катэгорыю","Lock category","قفل التصنيف"],"unlock_group":["Разблокировать категорию","Розблокувати категорію","Разблакаваць катэгорыю","Unlock category","إلغاء قفل التصنيف"],"locked_done":["Заблокировано: смотреть только с PIN","Заблоковано: дивитися лише з PIN","Заблакавана: глядзець толькі з PIN","Locked: PIN required to watch","مقفلة: يلزم رمز PIN للمشاهدة"],"locked_short":["заблок.","заблок.","заблак.","locked","مقفلة"],"parental_off":["Включите родительский контроль: Настройки Lampa → Родительский контроль","Увімкніть батьківський контроль: Налаштування Lampa → Батьківський контроль","Уключыце бацькоўскі кантроль: Налады Lampa → Бацькоўскі кантроль","Enable parental control: Lampa settings → Parental control","لتفعيل الرقابة الأبوية: إعدادات لامبا ← الرقابة الأبوية"],"adaptive_sort":["Адаптивная сортировка","Адаптивне сортування","Адаптыўнае сартаванне","Adaptive sorting","ترتيب تلقائي"],"adaptive_desc":["Каналы, которые смотрят дольше 5 минут, поднимаются выше в категории","Канали, які дивляться довше 5 хвилин, піднімаються вище в категорії","Каналы, якія глядзяць даўжэй за 5 хвілін, падымаюцца вышэй у катэгорыі","Channels watched for over 5 minutes move up in their category","القنوات التي شوهدت أكثر من 5 دقائق تنتقل للأعلى داخل تصنيفها"],"adaptive_reset":["Сбросить адаптивную сортировку","Скинути адаптивне сортування","Скінуць адаптыўнае сартаванне","Reset adaptive sorting","إعادة ضبط الترتيب التلقائي"],"adaptive_reset_done":["Адаптивная сортировка сброшена","Адаптивне сортування скинуто","Адаптыўнае сартаванне скінута","Adaptive sorting reset","تمت إعادة ضبط الترتيب التلقائي"],"settings_hidden":["Скрытые категории и каналы","Приховані категорії та канали","Схаваныя катэгорыі і каналы","Hidden categories and channels","التصنيفات والقنوات المخفية"],"settings_hidden_desc":["Вернуть скрытое во всех плейлистах","Повернути приховане в усіх плейлистах","Вярнуць схаванае ва ўсіх плэйлістах","Restore hidden items in all playlists","استعادة العناصر المخفية في كل القوائم"],"hidden_empty":["Ничего не скрыто","Нічого не приховано","Нічога не схавана","Nothing is hidden","لا شيء مخفي"],"settings_animations":["Плавные анимации","Плавні анімації","Плаўныя анімацыі","Smooth animations","حركات سلسة"],"settings_animations_desc":["Выключите на слабых телевизорах","Вимкніть на слабких телевізорах","Выключыце на слабых тэлевізарах","Turn off on slow TVs","أطفئها على الأجهزة الضعيفة"],"category":["Категория","Категорія","Катэгорыя","Category","تصنيف"],"yes":["Да","Так","Так","Yes","نعم"],"no":["Нет","Ні","Не","No","لا"],"loading":["Загрузка плейлиста…","Завантаження плейлиста…","Загрузка плэйліста…","Loading playlist…","جارٍ تحميل القائمة…"],"err_title":["Не удалось открыть плейлист","Не вдалося відкрити плейлист","Не ўдалося адкрыць плэйліст","Unable to open playlist","تعذّر فتح القائمة"],"err_no_url":["Не указан адрес плейлиста. Добавьте его в настройках плагина.","Не вказано адресу плейлиста. Додайте її в налаштуваннях плагіна.","Не ўказаны адрас плэйліста. Дадайце яго ў наладах плагіна.","Playlist URL is not set. Add it in the plugin settings.","لم يُحدَّد رابط القائمة. أضفه في إعدادات الإضافة."],"err_network":["Сервер плейлиста не отвечает или недоступен.","Сервер плейлиста не відповідає або недоступний.","Сервер плэйліста не адказвае альбо недаступны.","The playlist server is not responding.","خادم القائمة لا يستجيب."],"err_format":["Файл не похож на M3U-плейлист (нет заголовка #EXTM3U).","Файл не схожий на M3U-плейлист (немає заголовка #EXTM3U).","Файл не падобны на M3U-плэйліст (няма загалоўка #EXTM3U).","The file is not an M3U playlist (no #EXTM3U header).","الملف ليس قائمة M3U (لا يوجد سطر #EXTM3U)."],"err_drive":["Google Диск не отдаёт файл этой программе: браузер телевизора не может его скачать. Положите плейлист на обычную прямую ссылку на файл.","Google Диск не віддає файл цій програмі: браузер телевізора не може його завантажити. Розмістіть плейліст за звичайним прямим посиланням на файл.","Google Дыск не аддае файл гэтай праграме: браўзер тэлевізара не можа яго спампаваць. Размясціце плэйліст па звычайнай прамой спасылцы на файл.","Google Drive refuses this download from a TV browser. Put the playlist on a plain direct file link.","Google Drive يرفض تنزيل الملف من متصفح التلفاز. ضع القائمة على رابط ملف مباشر."],"err_html":["Ссылка вернула веб-страницу, а не файл плейлиста. Для Google Диска включите доступ «всем, у кого есть ссылка» и проверьте ссылку.","Посилання повернуло веб-сторінку, а не файл плейліста. Для Google Диска увімкніть доступ «усім, у кого є посилання».","Спасылка вярнула вэб-старонку, а не файл плэйліста. Для Google Дыска ўключыце доступ «усім, у каго ёсць спасылка».","The link returned a web page, not the playlist file. For Google Drive, set sharing to «anyone with the link» and check the link.","أعاد الرابط صفحة ويب وليس ملف القائمة. في Google Drive اجعل المشاركة «لأي شخص لديه الرابط»."],"err_empty":["В плейлисте нет каналов.","У плейлисті немає каналів.","У плэйлісце няма каналаў.","The playlist has no channels.","القائمة لا تحتوي على قنوات."],"retry":["Повторить","Повторити","Паўтарыць","Retry","إعادة المحاولة"],"open_settings":["Настройки","Налаштування","Налады","Settings","الإعدادات"],"play_error":["Ошибка воспроизведения","Помилка відтворення","Памылка прайгравання","Playback error","خطأ في التشغيل"],"empty_group":["В категории нет каналов","У категорії немає каналів","У катэгорыі няма каналаў","No channels in this category","لا توجد قنوات في هذا التصنيف"],"exit_hint":["Для выхода нажмите «Назад» ещё раз","Для виходу натисніть «Назад» ще раз","Для выхаду націсніце «Назад» яшчэ раз","Press Back again to exit","اضغط رجوع مرة أخرى للخروج"],"menu_title":["Меню канала","Меню каналу","Меню канала","Channel menu","قائمة القناة"],"about_program":["О передаче","Про передачу","Пра перадачу","About program","عن البرنامج"],"watch":["Смотреть","Дивитися","Глядзець","Watch","مشاهدة"],"watch_start":["Смотреть сначала","Дивитися спочатку","Глядзець з пачатку","Watch from start","مشاهدة من البداية"],"watch_live":["Смотреть эфир","Дивитися ефір","Глядзець эфір","Watch live","مشاهدة مباشرة"],"search_lampa":["Найти в Лампе","Знайти в Лампі","Знайсці ў Лампе","Search in Lampa","البحث في لامبا"],"view":["Вид","Вигляд","Выгляд","View","العرض"],"view_grid":["ТВ-гид","ТВ-гід","ТБ-гід","TV guide","دليل البرامج"],"view_list":["Список","Список","Спіс","List","قائمة"],"playlist":["Плейлист","Плейлист","Плэйліст","Playlist","قائمة القنوات"],"reload":["Обновить плейлист","Оновити плейлист","Абнавіць плэйліст","Reload playlist","تحديث القائمة"],"history":["Недавние каналы","Нещодавні канали","Нядаўнія каналы","Recent channels","القنوات الأخيرة"],"history_empty":["История пуста","Історія порожня","Гісторыя пустая","History is empty","السجل فارغ"],"archive_unavailable":["Канал не поддерживает архив","Канал не підтримує архів","Канал не падтрымлівае архіў","Channel has no archive","القناة لا تدعم الأرشيف"],"future_program":["Передача ещё не началась","Передача ще не почалася","Перадача яшчэ не пачалася","Program has not started yet","البرنامج لم يبدأ بعد"],"days":["дн.","дн.","дз.","d.","ي"],"favorites_add":["Добавить в избранное","Додати в обране","Дадаць у абранае","Add to favorites","إضافة إلى المفضلة"],"favorites_del":["Удалить из избранного","Видалити з вибраного","Выдаліць з абранага","Remove from favorites","حذف من المفضلة"],"favorites_clear":["Очистить избранное","Очистити вибране","Ачысціць выбранае","Clear favorites","تفريغ المفضلة"],"favorites_move_top":["В начало списка","На початок списку","Да пачатку спісу","To the top of the list","إلى بداية القائمة"],"favorites_move_up":["Сдвинуть вверх","Зрушити вгору","Ссунуць уверх","Move up","تحريك للأعلى"],"favorites_move_down":["Сдвинуть вниз","Зрушити вниз","Ссунуць уніз","Move down","تحريك للأسفل"],"favorites_move_end":["В конец списка","В кінець списку","У канец спісу","To the end of the list","إلى نهاية القائمة"],"guide":["Гид","Гід","Гід","Guide","الدليل"],"menu":["Меню","Меню","Меню","Menu","القائمة"],"settings_view":["Вид списка каналов","Вигляд списку каналів","Выгляд спісу каналаў","Channel list view","شكل قائمة القنوات"],"settings_info_timeout":["Скрывать инфопанель через","Ховати інфопанель через","Хаваць інфапанэль праз","Hide info panel after","إخفاء لوحة المعلومات بعد"],"settings_guide_hours":["Ширина ТВ-гида","Ширина ТВ-гіда","Шырыня ТБ-гіда","TV guide width","عرض دليل البرامج"],"hours":["ч.","год.","гадз.","h","س"],"min":["мин.","хв.","хв.","min","د"],"seconds":["сек.","сек.","сек.","sec","ث"],"settings_archive_days":["Глубина архива по умолчанию","Глибина архіву за замовчуванням","Глыбіня архіва па змаўчанні","Default archive depth","عمق الأرشيف الافتراضي"],"settings_archive_days_desc":["Для каналов с catchup без указания количества дней","Для каналів з catchup без вказання кількості днів","Для каналаў з catchup без колькасці дзён","For catchup channels without a day count","للقنوات التي تدعم الإرجاع بدون عدد أيام"],"max_ch_in_group":["Количество каналов в категории","Кількість каналів у категорії","Колькасць каналаў у катэгорыі","Number of channels in category","عدد القنوات في التصنيف"],"max_ch_in_group_desc":["Если количество превышено, категория разбивается на несколько. Уменьшите количество на слабых устройствах","Якщо кількість перевищена, категорія розбивається на кілька. Зменшіть кількість на слабких пристроях","Калі колькасць перавышана, катэгорыя разбіваецца на некалькі. Паменшыце колькасць на слабых прыладах","If the quantity is exceeded, the category is split into several. Reduce the number on weak devices","إذا تجاوز العدد هذا الحد، يُقسَّم التصنيف إلى عدة تصنيفات. قلّل الرقم على الأجهزة الضعيفة"],"all":["Все","Усі","Усе","All","الكل"],"settings_playlist_num_group":["Плейлист ","Плейлист ","Плэйліст ","Playlist ","قائمة "],"settings_list_name":["Название","Назва","Назва","Name","الاسم"],"settings_list_name_desc":["Название плейлиста в левом меню","Назва плейлиста у лівому меню","Назва плэйліста ў левым меню","Playlist name in the left menu","اسم القائمة في القائمة الجانبية"],"settings_list_url":["URL-адрес","URL-адреса","URL-адрас","URL","الرابط"],"settings_list_url_desc0":["Вставьте ссылку на свой плейлист. Подходит любой адрес, который открывает файл списка: m3u или m3u8, либо ссылка Google Диска с доступом «всем, у кого есть ссылка».","Вставте посилання на свій плейліст. Підходить будь-яка адреса, що відкриває файл списку: m3u або m3u8, або посилання Google Диска з доступом «усім, у кого є посилання».","Устаўце спасылку на свой плэйліст. Падыходзіць любы адрас, які адкрывае файл спісу: m3u або m3u8, або спасылка Google Дыска з доступам «усім, у каго ёсць спасылка».","Paste the link to your playlist. Any address that opens the list file works: m3u or m3u8, or a Google Drive link shared with «anyone with the link».","ضع رابط قائمتك. يكفي أي رابط يفتح ملف القائمة: m3u أو m3u8، أو رابط Google Drive متاح «لأي شخص لديه الرابط»."],"settings_list_url_desc1":["Ещё один плейлист. Подходит любая ссылка, которая открывает файл m3u или m3u8, включая Google Диск.","Ще один плейліст. Підходить будь-яке посилання, що відкриває файл m3u або m3u8, включно з Google Диском.","Яшчэ адзін плэйліст. Падыходзіць любая спасылка, якая адкрывае файл m3u або m3u8, уключаючы Google Дыск.","Another playlist. Any link that opens an m3u or m3u8 file works, Google Drive included.","قائمة أخرى. يكفي أي رابط يفتح ملف m3u أو m3u8، بما في ذلك Google Drive."],"default_playlist":["","","","",""],"uid":["UID","UID","UID","UID","UID"],"unique_id":["уникальный идентификатор (нужен для некоторых ссылок на плейлисты)","унікальний ідентифікатор (необхідний для деяких посилань на плейлисти)","унікальны ідэнтыфікатар (неабходны для некаторых спасылак на плэйлісты)","unique identifier (needed for some playlist links)","معرّف فريد (مطلوب لبعض روابط القوائم)"],"controls_title":["Управление","Керування","Кіраванне","Controls","التحكم"],"controls_desc":["Кнопки пульта в плеере, ТВ-гиде и окнах","Кнопки пульта в плеєрі, ТВ-гіді та вікнах","Кнопкі пульта ў плэеры, ТБ-гідзе і вокнах","Remote keys in the player, guide and windows","أزرار الريموت في المشغّل والدليل والنوافذ"]},g=["ru","uk","be","en","ar"];function _(e){var n=m[e];return n&&void 0!==n[4]?n[4]:Lampa.Lang.translate(t+"_"+e)}function y(e,i){return Lampa.Storage.get(t+"_"+e,i)}function w(e,i,n){return Lampa.Storage.set(t+"_"+e,i,n)}function b(e){return Lampa.Storage.field(t+"_"+e)}function k(t,e){var i=y(t,e);return!0===i||"true"===i}var x=document.createElement("div");function T(t){return x.textContent=null==t?"":String(t),x.innerHTML}function L(t){return("0"+t).slice(-2)}function C(t,e,i){return Math.max(e,Math.min(i,t))}function M(t){return(1*Lampa.Utils.hash(t)).toString(36)}var S=function(t){try{var e=window.sessionStorage.getItem(t);return e?JSON.parse(e):null}catch(i){return null}},I=function(t,e){try{window.sessionStorage.setItem(t,JSON.stringify(e))}catch(s){try{for(var i=window.sessionStorage.length-1;i>=0;i--){var n=window.sessionStorage.key(i);n&&0===n.indexOf("tvp\t")&&window.sessionStorage.removeItem(n)}window.sessionStorage.setItem(t,JSON.stringify(e))}catch(r){}}};var E={};function z(t,e){var i=function(t){for(var e=String(t||"").replace(/\s+\(([+-]?\d+)\)/," $1").replace(/[-.()\s]+/g," ").replace(/(^|\s+)(TV|ТВ)(\s+|$)/i,"$3").trim(),i=e.replace(/\s+/g,"").length>5?e.split(/\s+/).map(function(t){return/^(\+?\d+|[UF]?HD|4K)$/i.test(t)?t:t.substring(0,1).toUpperCase()}).join("").substring(0,6):e.replace(/\s+/g,""),n=(1*Lampa.Utils.hash(String(t))).toString(16);n.length<6;)n+=n;n=n.substring(0,6);var s=parseInt(n.slice(0,2),16),r=parseInt(n.slice(2,4),16),o=parseInt(n.slice(4,6),16);return{text:i||"?",background:"#"+n,color:.299*s+.587*r+.114*o>186?"#000":"#fff"}}(t.name),n='<span class="tvp-logo__stub" style="background:'+i.background+";color:"+i.color+'">'+T(i.text)+"</span>",s=(t.logos||(t.logo?[t.logo]:[])).filter(function(t){return!E[t]});if(!s.length)return'<span class="tvp-logo '+(e||"")+' tvp-logo--stub">'+n+"</span>";var r=s.length>1?' data-alt="'+T(s.slice(1).join(" "))+'"':"";return'<span class="tvp-logo '+(e||"")+'"><img src="'+T(s[0])+'"'+r+' onerror="tvpLogoError(this)" alt="">'+n+"</span>"}function H(t,e){e=null==e?"":String(e),t._tvpText!==e&&(t._tvpText=e,t.textContent=e)}function P(t,e){t._tvpHtml!==e&&(t._tvpHtml=e,t.innerHTML=e)}function N(t,e){t.className!==e&&(t.className=e)}function K(t,e,i){t.style[e]!==i&&(t.style[e]=i)}function O(t,e,i){for(;t&&t!==i&&t.getAttribute;){var n=t.getAttribute(e);if(null!==n)return{el:t,value:n};t=t.parentNode}return null}function R(){return k("animations",!0)}window.tvpLogoError=function(t){var e=t.getAttribute("src");e&&(E[e]=!0);var i=(t.getAttribute("data-alt")||"").split(" ").filter(Boolean),n=i.shift();if(n)return t.setAttribute("data-alt",i.join(" ")),void t.setAttribute("src",n);var s=t.parentNode;s&&(s.className+=" tvp-logo--stub",s.removeChild(t))};var A=window.requestAnimationFrame?function(t){return window.requestAnimationFrame(t)}:function(t){return setTimeout(t,16)},V=0,F=!1,D=[];function B(){return Math.floor((Date.now()+V)/1e3)}function G(){return parseInt(String(Lampa.Storage.get("time_offset","n0")).replace("n",""))||0}function U(t){return new Date(1e3*t+36e5*G())}function q(t){var e=U(t);return L(e.getHours())+":"+L(e.getMinutes())}function j(t){var e=U(t);return L(e.getHours())+":"+L(e.getMinutes())+":"+L(e.getSeconds())}function W(t){var e=U(t);return Math.floor((e.getTime()-6e4*e.getTimezoneOffset())/864e5)}function X(t){var e=U(t);return e.setHours(0,0,0,0),Math.floor((e.getTime()-36e5*G())/1e3)}function Y(t){var e=W(t)-W(B());return 0===e?_("today"):-1===e?_("yesterday"):1===e?_("tomorrow"):_("weekday_"+U(t).getDay())+", "+function(t){var e=U(t);return L(e.getDate())+"."+L(e.getMonth()+1)}(t)}function J(t,e){return t?C(100*(e-t.start)/Math.max(1,t.end-t.start),0,100):0}function Z(t,e){return q(t)+" – "+q(e)}function Q(t,e){return Y(t)+", "+Z(t,e)}function tt(t){var e=U(t);return _("weekday_"+e.getDay()).toLowerCase()+",\n"+e.getDate()+" "+_("month_"+e.getMonth())}function et(t){t=Math.max(0,Math.round(t));var e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=t%60;return(e?e+":"+L(i):i)+":"+L(n)}function it(t,e,i,n){var s=60*(parseInt(n||"0")||0);i||(s+=60*G()-(new Date).getTimezoneOffset());var r=new Date(6e4*(t+s)),o={yyyy:r.getUTCFullYear(),MM:L(r.getUTCMonth()+1),dd:L(r.getUTCDate()),HH:L(r.getUTCHours()),mm:L(r.getUTCMinutes()),ss:L(r.getUTCSeconds()),UTF:6e4*t},a=e||"";for(var l in o)a=a.split(l).join(o[l]);return a}var nt="";function st(){return nt||((nt=y("uid",""))?nt.length>12&&w("uid",nt=nt.substring(0,12)):w("uid",nt=Lampa.Utils.uid(10).toUpperCase().replace(/(.{4})/g,"$1-"))),nt}function rt(t){var e=B();return e.toString(36)+":"+M((t||"")+e+st())}var ot={uid:st,timestamp:B,token:function(){return rt(String(Lampa.Storage.field("account_email")||"").toLowerCase())},hash:function(t){return Lampa.Utils.hash(t)},hash36:M};var at=/([^\s=]+)=((["'])(.*?)\3|\S+)/g,lt=/([^\s=]+)=((["'])(.*?)\3|\S+)/;function ht(t,e){var i=t?t.match(at):null;if(!i)return e;for(var n=0;n<i.length;n++){var s=i[n].match(lt);s&&(e[s[1].toLowerCase()]=s[4]||(s[3]?"":s[2]))}return e}function ct(t){for(var e="",i=0;i<t.length;i++){var n=t.charAt(i);if(e)n===e&&(e="");else if('"'!==n&&"'"!==n||"="!==t.charAt(i-1)){if(","===n)return{head:t.substring(0,i),name:t.substring(i+1)}}else e=n}return null}var ut=["0","4v7a2u","skza0s","oj8j5z","sab9bx","rv7awh","2blr83"],pt=["godxcd"],dt={"ё":"e","у":"y","к":"k","е":"e","н":"h","ш":"w","з":"3","х":"x","ы":"bl","в":"b","а":"a","р":"p","о":"o","ч":"4","с":"c","м":"m","т":"t","ь":"b","б":"6"};function vt(t){return t.split("").map(function(t){return dt[t]||t}).join("")}function ft(t,e,i,n){var s=e.toLowerCase().replace(/\s+\(архив\)$/,"").replace(/\s+\((\+\d+)\)/g," $1").replace(/^телеканал\s+/,"").replace(/([!\s.,()–-]+|ⓢ|ⓖ|ⓥ|ⓞ|Ⓢ|Ⓖ|Ⓥ|Ⓞ)/g," ").trim().replace(/\s(канал|тв)(\s.+|\s*)$/,"$2").replace(/\s(50|orig|original)$/,"").replace(/\s(\d+)/g,"$1");if(""===s||!t[s[0]]&&!i)return 0;var r=s[0],o=function(t){for(var e in t){if(t[e]==n)return n;if(s===vt(e))return t[e]}return 0};if(t[r]){if(t[r][s])return t[r][s];if(s=vt(s),t[r][s])return t[r][s];if(i){var a=o(t[r]);if(a)return a}}if(s[0]!==r&&t[s[0]]){if(t[r=s[0]][s])return t[r][s];if(i)return o(t[r])}else if(i)for(var l in dt)if(dt[l]===r&&t[l]){var h=o(t[l]);if(h)return h}return 0}function mt(t,e){!function(t,e,i){var n="tvp\t"+t.replace(/([&?])sig=[^&]+&?/,"$1"),s=S(n);if(s)s[0]?e(s[1]):i&&i(s[1]);else{var r=new Lampa.Reguest;r.timeout(15e3),r.silent(t,function(t){I(n,[!0,t]),e(t)},function(t){I(n,[!1,null]),i&&i(t)})}}(t.channelsApi,function(t){return e(t&&"object"==typeof t?t:{})},function(){return e({})})}function gt(t,e){var i=t&&"object"==typeof t&&!Array.isArray(t)?t:{};for(var n in e)!Array.isArray(i[n])&&Array.isArray(e[n])&&(i[n]=e[n].slice());return i}function _t(t,e,i){var n=t.attrs,s=parseInt(n["catchup-days"]||n["tvg-rec"]||n.timeshift||e["catchup-days"]||e["tvg-rec"]||e.timeshift||"0")||0,r="catchup-enable"in n?parseInt(n["catchup-enable"])>0:s>0||!!(n.catchup||n["catchup-type"]||n["catchup-source"]),o=n.catchup||n["catchup-type"]||e.catchup||e["catchup-type"]||"";return r&&"disabled"!==o?(s||(s=i||1),{type:o,source:n["catchup-source"]||e["catchup-source"]||"",days:s}):null}var yt=function(){function t(t,e,i){var n=this;i=i||{},this.listId=t,this.cfg=e.cfg,this.epgPath="",this.channels=e.channels.map(function(t,n){return{id:n,num:t.num,key:(s=t.name,String(s||"").toLowerCase().replace(/[\s!-\/:-@\[-`{-~]+/g,"")),name:t.name,url:t.url,group:t.group,logo:t.attrs["tvg-logo"]||"",tvgId:t.attrs["tvg-id"]||"",epgId:"",catchup:_t(t,e.cfg,i.archiveDays),options:t.options};var s}),this.byKey={},this.channels.forEach(function(t){n.byKey[t.key]||(n.byKey[t.key]=t)}),this.favorites=y("favorite"+t,"[]"),Array.isArray(this.favorites)||(this.favorites=[]),this.history=y("history"+t,"[]"),Array.isArray(this.history)||(this.history=[]),this.hidden=gt(y("hidden"+t,"{}"),{groups:[],channels:[]}),this.locked=gt(y("locked"+t,"{}"),{groups:[],channels:[]}),this.scores=gt(y("scores"+t,"{}"),{}),this.buildGroups(i.maxInGroup||0)}var e=t.prototype;return e.buildGroups=function(t){var e=[],i={},n={};this.channels.forEach(function(s){n[s.group]=(n[s.group]||0)+1;var r=t?Math.floor((n[s.group]-1)/t):0,o=s.group+(r?" #"+(r+1):"");i[o]||(i[o]={key:o,title:o,channels:[]},e.push(i[o])),s.groupKey=o,i[o].channels.push(s)}),this.allGroups=e,this.favGroup={key:"",title:_("favorites"),channels:[],favorites:!0},this.refreshFavorites(),this.applyView()},e.applyView=function(){var t=this,e=this.hidden.groups.map(function(t){return t.key}),i=this.hidden.channels.map(function(t){return t.key}),n=k("adaptive_sort",!1),s=this.scores;this.groupList=[],this.groupMap={},this.allGroups.forEach(function(r){if(!(e.indexOf(r.key)>=0)){var o=r.channels.filter(function(t){return i.indexOf(t.key)<0});if(o.length){n&&(o=o.slice().sort(function(t,e){return(s[e.key]||0)-(s[t.key]||0)||t.num-e.num}));var a={key:r.key,title:r.title,channels:o};t.groupList.push(a),t.groupMap[r.key]=a}}})},e.refreshFavorites=function(){var t=this;this.favGroup.channels=this.favorites.map(function(e){return t.byKey[e]}).filter(Boolean)},e.groups=function(){var t=this.groupList.slice();return this.favGroup.channels.length&&t.unshift(this.favGroup),t},e.group=function(t){return""===t?this.favGroup.channels.length?this.favGroup:null:this.groupMap[t]||null},e.groupOf=function(t,e){var i=null!=e?this.group(e):null;if(i&&i.channels.indexOf(t)>=0)return i;for(var n=0;n<this.groupList.length;n++)if(this.groupList[n].channels.indexOf(t)>=0)return this.groupList[n];return this.groupList[0]||this.favGroup},e.byNum=function(t){for(var e=0;e<this.channels.length;e++)if(this.channels[e].num===t)return this.channels[e];return null},e.get=function(t){return this.channels[t]||null},e.isHidden=function(t){return this.hidden.channels.some(function(e){return e.key===t.key})},e.hideChannel=function(t){this.isHidden(t)||this.hidden.channels.push({key:t.key,name:t.name}),this.saveHidden()},e.hideGroup=function(t){""===t||this.hidden.groups.some(function(e){return e.key===t})||(this.hidden.groups.push({key:t,title:t}),this.saveHidden())},e.unhide=function(t,e){for(var i="group"===t?this.hidden.groups:this.hidden.channels,n=i.length-1;n>=0;n--)i[n].key===e&&i.splice(n,1);this.saveHidden()},e.hiddenCount=function(){return this.hidden.groups.length+this.hidden.channels.length},e.saveHidden=function(){w("hidden"+this.listId,this.hidden),this.applyView()},e.isLocked=function(t){return this.locked.channels.indexOf(t.key)>=0||this.locked.groups.indexOf(t.groupKey)>=0},e.isGroupLocked=function(t){return this.locked.groups.indexOf(t)>=0},e.setLocked=function(t,e,i){var n="group"===t?this.locked.groups:this.locked.channels,s=n.indexOf(e);i&&s<0&&n.push(e),!i&&s>=0&&n.splice(s,1),w("locked"+this.listId,this.locked)},e.addScore=function(t){this.scores[t.key]=(this.scores[t.key]||0)+1,w("scores"+this.listId,this.scores)},e.isFavorite=function(t){return this.favorites.indexOf(t.key)>=0},e.toggleFavorite=function(t){var e=this.favorites.indexOf(t.key);e>=0?this.favorites.splice(e,1):this.favorites.push(t.key),this.saveFavorites()},e.moveFavorite=function(t,e){var i=this.favorites.indexOf(t.key);i<0||(this.favorites.splice(i,1),this.favorites.splice(Math.max(0,Math.min(e,this.favorites.length)),0,t.key),this.saveFavorites())},e.clearFavorites=function(){this.favorites=[],this.saveFavorites()},e.saveFavorites=function(){w("favorite"+this.listId,this.favorites),this.refreshFavorites()},e.pushHistory=function(t){var e=this.history.indexOf(t.key);e>=0&&this.history.splice(e,1),this.history.unshift(t.key),this.history.length>11&&(this.history.length=11),w("history"+this.listId,this.history)},e.recent=function(t){var e=this;return this.history.map(function(t){return e.byKey[t]}).filter(function(e){return e&&e!==t}).slice(0,10)},e.lastChannel=function(){for(var t=0;t<this.history.length;t++)if(this.byKey[this.history[t]])return this.byKey[this.history[t]];return null},t}();function wt(t,e){var i,n={start:B,offset:0};if(e){var s=Math.round(e.start),r=Math.max(60,Math.round(e.duration)),o=s/60,a=Math.round(r/60);n={start:s,utc:s,end:s+r,utcend:s+r,offset:B()-s,duration:r,now:B,lutc:B,d:function(t){return function(t,e){for(var i in e)t=t.replace(new RegExp(i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g"),e[i]);return t}(t[6]||"",{M:a,S:r,h:Math.floor(a/60),m:L(a%60),s:"00"})},b:function(t){return it(o,t[6],t[4],t[5])},e:function(t){return it(o+a,t[6],t[4],t[5])},n:function(t){return it(B()/60,t[6],t[4],t[5])}}}for(var l=0;(i=t.match(/\${(\((([a-zA-Z\d]+?)(u)?)([+-]\d+)?\))?([^${}]+)}/))&&l++<50;){var h=void 0;h=i[2]&&"function"==typeof n[i[2]]?n[i[2]](i):i[3]&&"function"==typeof n[i[3]]?n[i[3]](i):i[6]in n?"function"==typeof n[i[6]]?n[i[6]]():n[i[6]]:i[2]&&"function"==typeof ot[i[2]]?ot[i[2]](i[6]):i[6]in ot?"function"==typeof ot[i[6]]?ot[i[6]]():ot[i[6]]:i[1]||"",t=t.replace(i[0],encodeURIComponent(h))}return t}function bt(t,e,i){i=i||"",(e=(e||"").toLowerCase())||(e=i?0===i.search(/^[?&/][^/]/)?"append":"default":t.indexOf("${")<0?"shift":"default");var n="";switch(e){case"append":if(i){n=(0===i.search(/^https?:\/\//i)?"":t)+i;break}case"timeshift":case"shift":return(n=i||t)+(n.indexOf("?")>=0?"&":"?")+"utc=${start}&lutc=${timestamp}";case"flussonic":case"flussonic-hls":case"flussonic-ts":case"fs":return t.replace(/\/(video|mono)\.(m3u8|ts)/,"/$1-${start}-${duration}.$2").replace(/\/(index|playlist)\.(m3u8|ts)/,"/archive-${start}-${duration}.$2").replace(/\/mpegts/,"/timeshift_abs-${start}.ts");case"xc":n=t.replace(/^(https?:\/\/[^/]+)(\/live)?(\/[^/]+\/[^/]+\/)([^/.]+)\.m3u8?$/,"$1/timeshift$3${(d)M}/${(b)yyyy-MM-dd:HH-mm}/$4.m3u8").replace(/^(https?:\/\/[^/]+)(\/live)?(\/[^/]+\/[^/]+\/)([^/.]+)(\.ts|)$/,"$1/timeshift$3${(d)M}/${(b)yyyy-MM-dd:HH-mm}/$4.ts");break;case"default":n=i||t;break;case"disabled":return!1;default:return console.log("ipTV",'unsupported catchup-type "'+e+'"'),!1}return n.indexOf("${")<0?bt(n,"shift"):n}var kt={};function xt(t,e,i){if(!t.url)return i("no_url");var n=kt[t.id];if(n&&n.url===t.url)return e(n.catalog);var s=null,ec="",r=2,o=function(c){if(c)ec=c;if(! --r){if(!1===s)return i(ec||"network");if(!function(t){return"string"==typeof t&&(function(h){return/^\s*#EXTM3U/i.test(h)||/#EXTM3U/i.test(h)||/#EXTINF/i.test(h)})(t.substr(0,2048).replace(/^﻿/,""))}(s))return i(/<(?:!doctype|html|head|body|meta)[\s>]/i.test(String(s).substr(0,2048))?"html":"format");var n;try{n=function(t,e){for(var i=(t=t.replace(/^﻿/,"")).split(/\r?\n/),n=ht(i[0].replace(/^\s*#EXTM3U/i,""),{}),s=[],r=e,o=null,a=1;a<i.length;a++){var l=i[a].trim();if(l){var h=void 0;if(h=l.match(/^#EXTGRP:\s*(.+?)\s*$/i))r=h[1];else if(/^#EXTINF:\s*-?\d+/i.test(l)&&(h=ct(l.replace(/^#EXTINF:\s*-?\d+/i,""))))o={name:h.name.trim(),attrs:ht(h.head,{}),options:{}};else if(h=l.match(/^#EXTVLCOPT:\s*([^\s=]+)=(.+)$/i))o&&(o.options[h[1].trim().toLowerCase()]=h[2].trim());else if("#"!==l.charAt(0)&&/^https?:\/\//i.test(l)){var c=o||{name:"",attrs:{},options:{}};if(o=null,/^https?:\/\/(www\.)?youtube\.com/i.test(l))continue;var u=s.length+1;var _nm=(c.name||"Ch "+u).replace(/\s+(\s|ⓢ|ⓖ|ⓥ|ⓞ|Ⓢ|Ⓖ|Ⓥ|Ⓞ)/g," ").trim();var _grp=String(c.attrs["group-title"]||r||e);if(/(radio|радио|радіо|радыё|راديو|إذاع|اذاع|רדיו)/i.test(_grp+" "+_nm))continue;s.push({num:u,name:_nm,url:l,group:_grp,attrs:c.attrs,options:c.options})}}}return{cfg:n,channels:s}}(s,"Other")}catch(u){return console.log("ipTV","parse error",u),i("format")}if(!n.channels.length)return i("empty");var o,a,l,h,c=(o=n.cfg,a=o["url-tvg"]||o["x-tvg-url"]||"",l=M(a.toLowerCase().replace(/https:\/\//g,"http://")),h="channels",/^https?:\/\/.+/i.test(a)&&a.length<8e3&&(h=l+"/channels?url="+encodeURIComponent(a)+"&uid="+st()+"&sig="+rt(a)),{url:a,code:l,isIt999:ut.indexOf(l)>=0,isYosso:pt.indexOf(l)>=0,channelsApi:f("/api/"+h)});mt(c,function(s){var r;try{(r=new yt(t.id,n,{maxInGroup:parseInt(b("max_ch_in_group"))||0,archiveDays:parseInt(b("archive_days"))||1})).epgPath=function(t,e,i,n){var s=(i=i||{}).id2epg||{},r=e.isIt999||e.isYosso;return t.forEach(function(t){var o=t.tvgId;t.epgId=r?o&&/^\d{1,4}$/.test(o)?o:ft(i,t.name,!0,o):s[o||""]||ft(i,t.name,n,o)||o||"",t.epgId=t.epgId?String(t.epgId):"";var a=[],l=function(t){t&&(0===t.indexOf("//")&&(t=Lampa.Utils.protocol()+t.substring(2)),t=t.replace(/ /g,"%20"),a.indexOf(t)<0&&a.push(t))};l(t.logo),t.epgId&&i.piconUrl&&l(Lampa.Utils.protocol()+i.piconUrl.replace("{picon}",i.id2picon&&i.id2picon[t.epgId]||t.epgId)),t.epgId&&(e.isIt999||n)&&/^\d{1,4}$/.test(t.epgId)&&l(Lampa.Utils.protocol()+"epg.one/img2/"+t.epgId+".png"),n&&!/^Ch \d+$/.test(t.name)&&l(f("/picon/"+encodeURIComponent(t.name)+".png")),t.logos=a,t.logo=a[0]||""}),i.epgPath?"/"+i.epgPath:""}(r.channels,c,s,["uk","ru","be"].indexOf(Lampa.Storage.field("language"))>=0)}catch(u){return console.log("ipTV","catalog error",u),i("format")}kt[t.id]={url:t.url,catalog:r},e(r)})}};!function(t){if(F)return t&&t();if(t&&D.push(t),!(D.length>1)){var e=function(){F=!0;var t=D;D=[],t.forEach(function(t){return t()})},i=Date.now(),n=new Lampa.Reguest;n.timeout(5e3),n.silent(f("/api/time"),function(t){var n=Date.now();(t=parseInt(t))&&(t<i||t>n)&&(V=t-n),e()},e)}}(o),function(u,e,i){var enc=encodeURIComponent,done=!1;var out=function(t){if(!done){done=!0,e(t)}};var bad=function(c){if(!done){done=!0,i(c||"")}};var fid=function(x){var m=x.match(/\/file\/d\/([-\w]{10,})/)||x.match(/[?&]id=([-\w]{10,})/)||x.match(/\/d\/([-\w]{10,})/);return m?m[1]:""};var isD=/^(?:https?:\/\/)?(?:drive|docs)\.google\.com\//i.test(u)||/drive\.usercontent\.google\.com/i.test(u);var tgt=u;if(isD){var id=fid(u);if(id)tgt="https://drive.usercontent.google.com/download?id="+id+"&export=download&confirm=t"}var m3u=function(x){var h=String(x||"").substr(0,2048);return/#EXTM3U/i.test(h)||/#EXTINF/i.test(h)};var conf=function(x){var h=String(x||"").substr(0,8000);return/drive\.usercontent\.google\.com\/download/i.test(h)&&(/confirm=/.test(h)||/name="confirm"/i.test(h)||/download-form/i.test(h))};var confUrl=function(x){var h=String(x||""),a=(h.match(/action="([^"]*download[^"]*)"/i)||[])[1]||"https://drive.usercontent.google.com/download",q=[],re=/name="([^"]+)"\s+value="([^"]*)"/gi,m;while(m=re.exec(h))q.push(enc(m[1])+"="+enc(m[2]));if(!/confirm=/.test(q.join("&")))q.push("confirm=t");return a+(a.indexOf("?")<0?"?":"&")+q.join("&")};var dec=function(c){var s="";if(c&&"object"==typeof c)c=c.contents||"";if("string"==typeof c&&/^\s*\{/.test(c)){try{c=(JSON.parse(c)||{}).contents||""}catch(x){c=""}}if("string"==typeof c&&c.indexOf("data:")===0)c=c.substr(c.indexOf(",")+1);if("string"==typeof c&&c){try{var d=atob(c.replace(/\s+/g,""));try{d=decodeURIComponent(escape(d))}catch(y){}s=d}catch(y){s=""}}return s};var req=function(url,cb,opt){var fin=function(t){if(opt&&opt.b64)return cb(dec(t));cb("string"==typeof t?t:"")};var x;try{x=new XMLHttpRequest()}catch(y){return fin("")}try{x.open("GET",url,!0)}catch(y){return fin("")}try{x.timeout=12e3}catch(y){}try{x.responseType="text"}catch(y){}x.onload=function(){try{fin(x.responseText||"")}catch(y){fin("")}};x.onerror=function(){fin("")};x.ontimeout=function(){fin("")};x.onabort=function(){fin("")};try{x.send(null)}catch(y){fin("")}};var html="",idx=0,routes=[];if(!isD)routes.push(u);routes.push("https://api.allorigins.win/raw?url="+enc(tgt));routes.push({b64:1,url:"https://api.allorigins.win/get?url="+enc(tgt)});routes.push(f("/cors.php?url="+enc(tgt)+"&uid="+st()+"&sig="+rt(tgt)));var step=function(){if(done)return;if(idx>=routes.length){if(html)return out(html);return bad(isD?"drive":"network")}var r0=routes[idx++],url=r0&&r0.url?r0.url:r0,ob=r0&&r0.b64?{b64:1}:null;req(url,function(txt){if(done)return;if(txt&&m3u(txt))return out(txt);if(txt&&conf(txt)){var cu=confUrl(txt);return req("https://api.allorigins.win/raw?url="+enc(cu),function(t2){if(done)return;if(t2&&m3u(t2))return out(t2);req(cu,function(t3){if(done)return;if(t3&&m3u(t3))return out(t3);if(!html)html=t2||txt;step()})})}if(txt&&!html)html=txt;step()},ob)};step()}(wt(t.url),function(t){s=t,o()},function(c){s=!1,o(c)})}function Tt(t){return kt[t]?kt[t].catalog:null}function Lt(t){if(null==t)for(var e in kt)delete kt[e];else delete kt[t]}function Ct(){return!!(window.Lampa&&Lampa.ParentalControl&&Lampa.ParentalControl.query)}function Mt(){return Ct()&&!!Lampa.ParentalControl.enabled()}function St(t,e){if(!Mt())return t();Lampa.ParentalControl.query(t,e||function(){})}var It=[],Et={openReminders:function(){},openHelp:function(){}};function zt(e,i){var n={component:t,param:{name:t+"_"+(i.name||""),type:e,values:i.values||"",placeholder:i.placeholder||"",default:void 0===i.default?"":i.default},field:{name:i.title||i.name||""}};i.description&&(n.field.description=i.description),i.onChange&&(n.onChange=i.onChange),i.onRender&&(n.onRender=i.onRender),Lampa.SettingsApi.addParam(n)}function Ht(t){var i=b("list_name_"+t);return i&&"undefined"!==i?i:t?"list "+(t+1):e}function Pt(i,n){Kt();var s=It.filter(function(t){return t.id===i})[0];if(!s)return Lampa.Noty.show(_("channel_missing"));w("last_list",i);var r=function(i){return{url:i.url,title:i.title+(i.title===e?"":" - "+e),component:t,id:i.id,page:1}}(s);if(n)for(var o in n)r[o]=n[o];var a,l,h=Lampa.Controller.enabled().name;a=function(){Lampa.Activity.active()&&Lampa.Activity.active().component===t?Lampa.Activity.replace(r):Lampa.Activity.push(r)},l=function(){return Lampa.Controller.toggle(h)},Ct()&&Lampa.ParentalControl.personal?Lampa.ParentalControl.personal(t,a,l||function(){}):a()}function Nt(){var t=[];if(Kt().forEach(function(e){var i=Tt(e.id),n=i?i.hidden:y("hidden"+e.id,"{}")||{};(n.groups||[]).forEach(function(i){return t.push({title:i.title,subtitle:e.title+" · "+_("category"),list:e.id,type:"group",key:i.key})}),(n.channels||[]).forEach(function(i){return t.push({title:i.name,subtitle:e.title+" · "+_("channel"),list:e.id,type:"channel",key:i.key})})}),!t.length)return Lampa.Noty.show(_("hidden_empty"));var e=Lampa.Controller.enabled().name;Lampa.Select.show({title:_("settings_hidden"),items:t,onSelect:function(t){var i=Tt(t.list);if(i)i.unhide(t.type,t.key);else{var n=y("hidden"+t.list,"{}")||{},s="group"===t.type?"groups":"channels";n[s]=(n[s]||[]).filter(function(e){return e.key!==t.key}),w("hidden"+t.list,n)}Lampa.Noty.show(_("unhidden_done")),Lampa.Controller.toggle(e)},onBack:function(){return Lampa.Controller.toggle(e)}})}function Kt(){return It.forEach(function(t){var e=b("list_url_"+t.id);t.url=/^https?:\/\/./i.test(e)?e:"",t.title=Ht(t.id)}),It.filter(function(t){return t.url}).map(function(t){return{id:t.id,title:t.title,url:t.url}})}function Ot(t){zt("title",{title:_("settings_playlist_num_group")+(t+1)});var i={id:t,title:"",url:""};zt("input",{title:_("settings_list_name"),name:"list_name_"+t,default:t?"":e,placeholder:t?"list "+(t+1):"",description:_("settings_list_name_desc"),onChange:function(){i.title=Ht(t),i.menuEl.find(".menu__text").text(i.title)}}),zt("input",{title:_("settings_list_url"),name:"list_url_"+t,default:t?"":_("default_playlist"),placeholder:t?"http://example.com/list.m3u8":"",description:t?y("list_url_"+t)?"":_("settings_list_url_desc1"):_("settings_list_url_desc0"),onChange:function(e){Lt(t),i.url=/^https?:\/\/./i.test(e)?e:"",i.menuEl.toggle(!!i.url)}}),i.title=Ht(t);var s=b("list_url_"+t);return/^https?:\/\/./i.test(s)&&(i.url=s),i.menuEl=$('<li class="menu__item selector"><div class="menu__ico">'+n+'</div><div class="menu__text">'+T(i.title)+"</div></li>"),i.menuEl.toggle(!!i.url),i.menuEl.on("hover:enter",function(){return Pt(t)}),It.push(i),i.url?t:t+1}function Rt(t){return t.replace(/\s*[[(]?(\d|1\d|2[0-5])\+[\])]?[.\s]*$/,"").replace(/^«([^»]+)».*$/,"$1").replace(/^"([^"]+)".*$/,"$1").replace(/\s*\((19\d\d|20[0-4]\d)\)\s*(\*\s.+)?$/,"").replace(/[.,]\s*(\d+(-й)?\s+(с-н|сезон)|(с-н|сезон)\s+\d+|[s][-.\s]*\d+(-й)?)?[-.,\s]*(\d+(-\d+|-я)?\s*(сери.|эпизоды?|episode|[cс]|ep?)\.?|(сери.|эпизоды?|episode|[cс]|ep?)[-.]?\s*\d+).*$/i,"").replace(/\s*(\d+(-й)?\s+(с-н|сезон)|(с-н|сезон)\s+\d+|[s][-.\s]*\d+(-й)?)?[-.,\s]*(\d+(-\d+|-я)?\s*(сери.|эпизоды?|episode|[cс]|ep?)\.?|(сери.|эпизоды?|episode|[cс]|ep?)[-.]?\s*\d+)\.?/i,"").replace(/\.\s+Дайджест\s*$/i,"").replace(/\.?\s*\(([cCсСeE](ерия|pisode)?[-.]?\s*\d+|\d+(-[^)\s]+)?\s+[Сс]ерия)\)/,"").replace(/\.[^.:]+:\s*[Чч](асть|\.)\s+\d+\S*$/,"").replace(/\.\s*Сборник\s+\d+\S*\s*$/i,"").replace(/\s*[[(]?(\d|1\d|2[0-5])\+[\])]?[.\s]*$/,"").replace(/\s*(\(\)|\[])/,"").trim()}var At={};function Vt(t){return String(t||"").toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9]+/gi," ").replace(/\s+/g," ").trim()}function Ft(t,e){return t=Vt(t),e=Vt(e),t&&e?1-function(t,e){if(t===e)return 0;if(!t.length)return e.length;if(!e.length)return t.length;for(var i=[],n=0;n<=e.length;n++)i[n]=n;for(var s=1;s<=t.length;s++){for(var r=[s],o=1;o<=e.length;o++)r[o]=Math.min(i[o]+1,r[o-1]+1,i[o-1]+(t.charAt(s-1)===e.charAt(o-1)?0:1));i=r}return i[e.length]}(t,e)/Math.max(t.length,e.length):0}function Dt(t,e){var i=Rt(t.title||"");if(Vt(i).length<3||!Lampa.TMDB)return e(null);var n,s,r,o=(n=t.title,s=t.desc,(r=String(n||"").match(/\((19\d\d|20\d\d)\)/))||(r=String(s||"").substr(0,200).match(/(?:^|[\s,(])((?:19|20)\d\d)(?:\s*г\.?)?(?=[\s,.)]|$)/))?parseInt(r[1]):0),a=Vt(i)+"|"+o;if(void 0!==At[a])return e(At[a]);var l=Lampa.Storage.field("tmdb_lang")||Lampa.Storage.get("language","ru")||"ru",h=Lampa.TMDB.api("search/multi?query="+encodeURIComponent(i)+"&language="+l+"&include_adult=false&api_key="+Lampa.TMDB.key()),c=new Lampa.Reguest;c.timeout(1e4),c.silent(h,function(t){var n=t&&Array.isArray(t.results)?t.results.filter(function(t){return"person"!==t.media_type}):[],s=function(t,e,i){if(!i){var n=t.filter(function(t){return!t.media_type||"movie"===t.media_type||"tv"===t.media_type});if(1!==n.length)return null;var s=n[0];return Math.max(Ft(e,s.title||s.name),Ft(e,s.original_title||s.original_name))>=.9?s:null}var r=null,o=0;return t.forEach(function(t){if(!t.media_type||"movie"===t.media_type||"tv"===t.media_type){var n=Math.max(Ft(e,t.title||t.name),Ft(e,t.original_title||t.original_name)),s=parseInt(String(t.release_date||t.first_air_date||"").substr(0,4))||0,a=0;if(i&&s&&(a=s===i?.15:Math.abs(s-i)<=1?.05:-.1),!(n<.72)||n>=.6&&i&&s===i){var l=n+a+(t.backdrop_path?.02:0);l>o&&(r=t,o=l)}}}),r}(n,i,o);At[a]=s?{title:s.title||s.name||"",original:s.original_title||s.original_name||"",year:String(s.release_date||s.first_air_date||"").substr(0,4),overview:s.overview||"",backdrop:s.backdrop_path?Lampa.TMDB.image("t/p/w780"+s.backdrop_path):"",poster:s.poster_path?Lampa.TMDB.image("t/p/w300"+s.poster_path):"",vote:s.vote_average?Math.round(10*s.vote_average)/10:0,unique:1===n.length}:null,e(At[a])},function(){return e(null)})}var Bt=3600,Gt=86400,$t={},Ut=[],qt=0,jt=Lampa.Subscribe();function Wt(t,e){return(t||"")+":"+e}function Xt(t){return $t[t]||($t[t]={list:[],covered:[],pending:{},failed:{},done:{}}),$t[t]}function Yt(t,e,i){var n=t.covered.concat([[e,i]]).sort(function(t,e){return t[0]-e[0]}),s=[];n.forEach(function(t){var e=s[s.length-1];e&&t[0]<=e[1]?e[1]=Math.max(e[1],t[1]):s.push([t[0],t[1]])}),t.covered=s}function Jt(t,e,i){for(var n=e,s=0;s<t.covered.length&&n<i;s++){var r=t.covered[s];r[0]<=n&&r[1]>n&&(n=r[1])}return n<i?n:-1}function Zt(){for(var t=function(){var t=Ut.shift();qt++;var e=new Lampa.Reguest;e.timeout(15e3),e.silent(t.url,function(e){qt--,t.done(Array.isArray(e)?e:[]),Zt()},function(){qt--,t.fail(),Zt()})};qt<4&&Ut.length;)t()}function Qt(t,e,i,n,s){var r=Xt(t),o=n+s;if(r.pending[o]||r.done[o])return!1;if(r.failed[o]&&r.failed[o]>B())return!1;r.pending[o]=!0;var a="day"===n?Gt:Bt;return Ut.push({url:f("/api"+(e||"")+"/epg/"+encodeURIComponent(i)+"/"+n+"/"+s),done:function(e){if(delete r.pending[o],r.done[o]=!0,function(t,e){if(e.length){var i=e.map(function(t){return{start:60*t[0],end:60*(t[0]+t[1]),title:String(t[2]||""),desc:String(t[3]||"")}}).filter(function(t){return t.end>t.start}),n={};t.list.forEach(function(t){n[t.start]=t}),i.forEach(function(t){n[t.start]=t});var s=[];for(var r in n)s.push(n[r]);s.sort(function(t,e){return t.start-e.start});for(var o=0;o<s.length-1;o++)s[o].end>s[o+1].start&&(s[o].end=s[o+1].start);t.list=s.filter(function(t){return t.end>t.start})}}(r,e),e.length){var i=e[e.length-1];Yt(r,Math.min(s*a,60*e[0][0]),60*(i[0]+i[1]))}else Yt(r,s*a,(s+1)*a);jt.send("update",{key:t})},fail:function(){delete r.pending[o],r.failed[o]=B()+300,jt.send("update",{key:t,error:!0})}}),Zt(),!0}function te(t,e){var i=t.epgPath,n=e.epgId;return{key:Wt(i,n),has:!!n,need:function(t,e){return function(t,e,i,n){if(e){var s=Wt(t,e),r=Xt(s),o=Jt(r,i,n);if(!(o<0))if(n-o>14400)for(var a=Math.floor(o/Gt),l=Math.floor((n-1)/Gt)+1,h=a;h<=l&&h-a<9;h++)Jt(r,Math.max(o,h*Gt),Math.min(n,(h+1)*Gt))>=0&&Qt(s,t,e,"day",h);else for(var c=Math.floor(o/Bt),u=c;u<c+3&&u*Bt<n;u++){if(r.pending["hour"+u])return;if(Qt(s,t,e,"hour",u))return}}}(i,n,t,e)},at:function(t){return n?function(t,e,i){var n=$t[Wt(t,e)];if(!n)return null;for(var s=n.list,r=0,o=s.length-1;r<=o;){var a=r+o>>1;if(s[a].end<=i)r=a+1;else{if(!(s[a].start>i))return s[a];o=a-1}}return null}(i,n,t):null},after:function(t){return n?function(t,e,i){var n=$t[Wt(t,e)];if(!n)return null;for(var s=0;s<n.list.length;s++)if(n.list[s].start>i)return n.list[s];return null}(i,n,t):null},range:function(t,e){return n?function(t,e,i,n){var s=$t[Wt(t,e)];if(!s)return[];for(var r=[],o=0;o<s.list.length;o++){var a=s.list[o];if(!(a.end<=i)){if(a.start>=n)break;r.push(a)}}return r}(i,n,t,e):[]},loading:function(){return!!n&&function(t,e){var i=$t[Wt(t,e)];if(!i)return!1;for(var n in i.pending)return!0;return!1}(i,n)}}}var ee=function(){function t(){var t=this;for(var e in this.listener=Lampa.Subscribe(),this.active=!1,this.closing=!1,this.inner=!1,this.onPlayer={ready:function(){t.active&&(t.inner=!0,Lampa.PlayerVideo.speed&&Lampa.PlayerVideo.speed("default"),t.listener.send("ready",{}))},external:function(){t.active&&(t.inner=!1,t.listener.send("external",{}))},destroy:function(){t.active&&t.inner&&(t.inner=!1,t.closing||t.listener.send("closed",{}))}},this.onVideo={timeupdate:function(e){return t.inner&&t.listener.send("time",{current:e.current,duration:e.duration})},progress:function(e){return t.inner&&t.listener.send("buffer",{percent:parseFloat(e.down)||0})},videosize:function(e){return t.inner&&t.listener.send("size",{width:e.width,height:e.height})},error:function(e){return t.inner&&t.listener.send("error",{error:e.error,fatal:e.fatal})},ended:function(){return t.inner&&t.listener.send("ended",{})},loadeddata:function(){return t.inner&&t.listener.send("loaded",{})}},this.onPlayer)Lampa.Player.listener.follow(e,this.onPlayer[e]);for(var i in this.onVideo)Lampa.PlayerVideo.listener.follow(i,this.onVideo[i])}var e=t.prototype;return e.runas=function(){Lampa.Player.runas&&Lampa.Player.runas(Lampa.Storage.field("player_iptv"))},e.play=function(t){if(this.active=!0,this.inner&&Lampa.Player.opened())return Lampa.PlayerVideo.destroy(),void Lampa.PlayerVideo.url(t.url);var e={url:t.url,title:t.title,thumbnail:t.logo,iptv:!0,tv:!0};t.playlist&&(e.playlist=t.playlist),this.runas(),Lampa.Player.play(e),this.runas(),t.playlist&&Lampa.Player.playlist(t.playlist)},e.video=function(){return Lampa.PlayerVideo.video?Lampa.PlayerVideo.video():null},e.pause=function(){Lampa.PlayerVideo.pause()},e.resume=function(){Lampa.PlayerVideo.play()},e.playpause=function(){Lampa.PlayerVideo.playpause()},e.paused=function(){var t=this.video();return!(!t||!t.paused)},e.seekRange=function(){var t=this.video();if(!t)return null;try{if(t.seekable&&t.seekable.length){var e=t.seekable.start(0),i=t.seekable.end(t.seekable.length-1);if(isFinite(e)&&isFinite(i)&&i>e)return{start:e,end:i}}}catch(s){}var n=t.duration;return isFinite(n)&&n>0&&n<86400?{start:0,end:n}:null},e.isLiveLike=function(){var t=this.video();return!(!t||isFinite(t.duration)&&t.duration>0)},e.currentTime=function(){var t=this.video();return t&&t.currentTime||0},e.seek=function(t){Lampa.PlayerVideo.to(t)},e.close=function(){this.closing=!0,Lampa.Player.opened()&&Lampa.Player.close(),Lampa.Player.runas&&Lampa.Player.runas(""),this.closing=!1,this.active=!1,this.inner=!1},e.destroy=function(){for(var t in this.close(),this.onPlayer)Lampa.Player.listener.remove(t,this.onPlayer[t]);for(var e in this.onVideo)Lampa.PlayerVideo.listener.remove(e,this.onVideo[e])},t}(),ie={37:"left",4:"left",39:"right",5:"right",38:"up",29460:"up",40:"down",29461:"down",33:"pgup",427:"pgup",34:"pgdown",428:"pgdown"},ne=function(){function t(t,e){this.isActive=t,this.getHandler=e,this.held=null,this.repeat=null,this.onDown=this.onDown.bind(this),this.onUp=this.onUp.bind(this),Lampa.Keypad.listener.follow("keydown",this.onDown),Lampa.Keypad.listener.follow("keyup",this.onUp)}var e=t.prototype;return e.onDown=function(t){if(this.isActive()){var e=t.code,i=ie[e],n=-1;if(e>=48&&e<=57?n=e-48:e>=96&&e<=105&&(n=e-96),i||!(n<0)){t.event&&t.event.preventDefault();var s=this.getHandler();if(s){if(n>=0)return s.key("digit",!1,n);if(!this.held||this.held.name!==i)if(s.hasLong&&s.hasLong(i)){this.release();var o=this.held={name:i,handler:s,fired:!1};o.timer=setTimeout(function(){o.fired=!0,s.key(i,!0)},r)}else{if(this.repeat&&this.repeat.name===i)return void(this.repeat.last=Date.now());this.release(),s.key(i,!1),"up"!==i&&"down"!==i||this.startRepeat(i,s)}}}}},e.startRepeat=function(t,e){var i=this,n=Date.now(),s=this.repeat={name:t,handler:e,since:n+c,last:n},r=function(){if(i.repeat===s){var n=Date.now();if(n-s.last>v||!i.isActive()||i.getHandler()!==e)return i.stopRepeat();e.key(t,!1);var o=Math.min(1,(n-s.since)/d),a=Date.now()-n;s.timer=setTimeout(r,Math.max(16,u-(u-p)*o-a))}};s.timer=setTimeout(r,c)},e.stopRepeat=function(){this.repeat&&clearTimeout(this.repeat.timer),this.repeat=null},e.onUp=function(t){var e=this.held,i=ie[t.code];if(this.repeat&&this.repeat.name===i&&this.stopRepeat(),e&&i===e.name)this.held=null,clearTimeout(e.timer),!e.fired&&this.isActive()&&e.handler.key(e.name,!1);else{var n=i&&this.isActive()?this.getHandler():null;n&&n.keyUp&&n.keyUp(i)}},e.release=function(){this.held&&clearTimeout(this.held.timer),this.held=null,this.stopRepeat()},e.destroy=function(){this.release(),Lampa.Keypad.listener.remove("keydown",this.onDown),Lampa.Keypad.listener.remove("keyup",this.onUp)},t}();function se(t,e,i){for(var n=[],r=e,o=function(t){for(;r<t;){var e=Math.min(t,(Math.floor(r/s)+1)*s);n.push({start:r,end:e,title:"",program:null}),r=e}},a=0;a<t.length&&r<i;a++){var l=t[a];if(!(l.end<=r)){if(l.start>r&&o(Math.min(l.start,i)),r>=i)break;n.push({start:l.start,end:l.end,title:l.title,program:l}),r=l.end}}return o(i),n}function re(t,e){for(var i=0;i<t.length;i++){var n=t[i];if(n.start<=e&&e<n.end)return{start:n.start,end:n.end,title:n.title,program:n};if(n.start>e)return{start:Math.max(Math.floor(e/s)*s,i?t[i-1].end:-1/0),end:Math.min(n.start,Math.floor(e/s)*s+s),title:"",program:null}}var r=t.length?t[t.length-1].end:-1/0;return{start:Math.max(Math.floor(e/s)*s,r),end:Math.floor(e/s)*s+s,title:"",program:null}}function oe(t){return t.title||Z(t.start,t.end)}var ae=function(){function t(t,e){var i=this;this.visible=!1,this.timer=null,this.channelId=null,this.el=document.createElement("div"),this.el.className="tvp-info",this.more=!1,this.el.innerHTML='<div class="tvp-info__logo"></div><div class="tvp-info__body"><div class="tvp-info__line"><div class="tvp-info__channel"></div><div class="tvp-info__badges"></div><div class="tvp-info__clock"></div></div><div class="tvp-info__title"></div><div class="tvp-info__progress"><div class="tvp-info__time"></div><div class="tvp-bar"><div class="tvp-bar__buffer"></div><div class="tvp-bar__value"></div><div class="tvp-bar__seek"></div></div><div class="tvp-info__time tvp-info__time--end"></div></div><div class="tvp-info__next"></div><div class="tvp-info__actions"><div class="tvp-btn" data-a="prev">◀</div><div class="tvp-btn" data-a="pause">❚❚</div><div class="tvp-btn" data-a="next">▶</div><div class="tvp-btn" data-a="more">'+T(_("about_program"))+'</div><div class="tvp-btn" data-a="guide">'+T(_("guide"))+'</div><div class="tvp-btn" data-a="menu">'+T(_("menu"))+'</div><div class="tvp-btn" data-a="history">'+T(_("history"))+'</div></div></div><div class="tvp-info__more"><div class="tvp-more__banner"></div><div class="tvp-more__body"><div class="tvp-more__title"></div><div class="tvp-more__tags"></div><div class="tvp-more__text"></div></div></div>';var n=function(t){return i.el.querySelector(t)};this.n={logo:n(".tvp-info__logo"),channel:n(".tvp-info__channel"),badges:n(".tvp-info__badges"),clock:n(".tvp-info__clock"),title:n(".tvp-info__title"),start:n(".tvp-info__time"),end:n(".tvp-info__time--end"),bar:n(".tvp-bar"),buffer:n(".tvp-bar__buffer"),value:n(".tvp-bar__value"),seek:n(".tvp-bar__seek"),next:n(".tvp-info__next"),banner:n(".tvp-more__banner"),moreTitle:n(".tvp-more__title"),moreTags:n(".tvp-more__tags"),moreText:n(".tvp-more__text")},this.el.addEventListener("click",function(t){var n=O(t.target,"data-a",i.el),s=n&&n.value;t.stopPropagation(),i.show(i.lastTimeout),s&&e[s]&&e[s]()}),t.appendChild(this.el)}var e=t.prototype;return e.update=function(t){var e=t.channel;if(e){this.channelId!==e.id&&(this.channelId=e.id,this.n.logo.innerHTML=z(e)),P(this.n.channel,'<span class="tvp-info__num">'+e.num+".</span>"+T(e.name)),H(this.n.clock,q(B()));var i="";if(t.error&&(i+='<span class="tvp-badge tvp-badge--error">'+T(_("play_error"))+"</span>"),t.paused&&(i+='<span class="tvp-badge">❚❚</span>'),"archive"===t.mode?i+='<span class="tvp-badge tvp-badge--archive">'+T(_("archive"))+"</span>":i+='<span class="tvp-badge tvp-badge--live">'+T(_("live"))+"</span>",t.size&&t.size.height){var n=t.size.height;i+='<span class="tvp-badge">'+(n>=2e3?"4K":n>=1e3?"FHD":n>=700?"HD":"SD")+"</span>"}e.catchup&&(i+='<span class="tvp-badge">⟲ '+e.catchup.days+" "+T(_("days"))+"</span>"),P(this.n.badges,i);var s=t.program,r=t.position;H(this.n.title,s?s.title:"archive"===t.mode||null!=t.seek?_("archive")+" "+q(null!=t.seek?t.seek:r):_("no_epg"));var o=null!=t.seek?t.seek:r,a=s||re([],o),l=a.start,h=a.end,c=Math.max(1,h-l),u=function(t){return Math.round(10*C(100*(t-l)/c,0,100))/10};H(this.n.start,q(l)),H(this.n.end,q(h)),K(this.n.value,"width",u(r)+"%");var p=Math.max(0,t.ahead||0);if(K(this.n.buffer,"width",(p>0?Math.max(u(r+p),u(r)+1):u(r))+"%"),null!=t.seek){N(this.n.bar,"tvp-bar tvp-bar--seek"),K(this.n.seek,"left",u(t.seek)+"%");var d=t.seek-B();P(this.n.next,'<span class="tvp-info__seek">'+j(t.seek)+"</span> ("+(d<0?"−":"+")+et(Math.abs(d))+")")}else{N(this.n.bar,"tvp-bar");var v="";"archive"===t.mode&&(v=j(r)+" (−"+et(B()-r)+") · "),v+=_("next")+": "+(t.next?q(t.next.start)+" "+t.next.title:_("no_epg").toLowerCase()),P(this.n.next,T(v))}}},e.setMore=function(t){this.more=!!t,t&&(this.n.banner.innerHTML=t.image?'<img src="'+T(t.image)+'" alt="">':'<div class="tvp-more__logo">'+(t.logo||"")+"</div>",this.n.moreTitle.textContent=t.title||"",this.n.moreTags.textContent=t.tags||"",this.n.moreText.textContent=t.text||"",this.n.moreText.style.display=t.text?"":"none"),this.applyClass()},e.collapse=function(){this.more=!1,this.applyClass()},e.applyClass=function(){this.el.className="tvp-info"+(this.visible?" tvp-info--show":"")+(this.more?" tvp-info--more":"")+(this.sticky?" tvp-info--sticky":"")},e.show=function(t){var e=this;this.visible&&this.sticky&&0!==t||(this.lastTimeout=t,this.sticky=0===t,this.visible=!0,this.applyClass(),clearTimeout(this.timer),0!==t&&(this.timer=setTimeout(function(){return e.hide()},1e3*(t||5))))},e.hide=function(){clearTimeout(this.timer),this.onHide&&this.onHide(),this.visible=!1,this.sticky=!1,this.more=!1,this.applyClass()},e.destroy=function(){clearTimeout(this.timer),this.el.parentNode&&this.el.parentNode.removeChild(this.el)},t}(),le=function(){function t(t){this.visible=!1,this.ids=[],this.cardW=0,this.el=document.createElement("div"),this.el.className="tvp-carousel",this.el.innerHTML='<div class="tvp-carousel__track"></div>',this.track=this.el.firstChild,t.appendChild(this.el)}var e=t.prototype;return e.cardHtml=function(t){return'<div class="tvp-carousel__logo">'+z(t)+'</div><div class="tvp-carousel__name">'+T(t.name)+"</div>"},e.makeCard=function(t){var e=document.createElement("div");return e.className="tvp-carousel__card",e.innerHTML=this.cardHtml(t),e},e.show=function(t,e,i){var n=this,s=t.length;if(s){for(var r=s>1?3:0,o=[],a=-r;a<=r;a++)o.push(t[((e+a)%s+s)%s]);var l=o.map(function(t){return t.id}),h=this.track.children;if(this.visible&&i&&h.length===l.length&&l.length>1&&(i>0?this.ids.slice(1).join()===l.slice(0,-1).join():this.ids.slice(0,-1).join()===l.slice(1).join()))if(i>0){var c=h[0];c.innerHTML=this.cardHtml(o[o.length-1]),this.track.appendChild(c)}else{var u=h[h.length-1];u.innerHTML=this.cardHtml(o[0]),this.track.insertBefore(u,h[0])}else this.ids.join()!==l.join()&&(this.track.innerHTML="",o.forEach(function(t){return n.track.appendChild(n.makeCard(t))}));this.ids=l;for(var p=0;p<h.length;p++)N(h[p],"tvp-carousel__card"+(p===r?" tvp-carousel__card--current":""));if(this.visible||(this.visible=!0,this.el.className="tvp-carousel tvp-carousel--show"),i&&h.length>1){this.cardW||(this.cardW=h[1].offsetLeft-h[0].offsetLeft||h[0].offsetWidth);var d=this.track;d.style.transition=d.style.webkitTransition="none",d.style.transform=d.style.webkitTransform="translateX("+i*this.cardW+"px)";var v=this.anim={};A(function(){return A(function(){n.anim===v&&(d.style.transition=d.style.webkitTransition="",d.style.transform=d.style.webkitTransform="translateX(0)")})})}}},e.place=function(t){K(this.el,"bottom",Math.max(0,Math.round(t))+"px")},e.hide=function(){this.visible&&(this.visible=!1,this.el.className="tvp-carousel")},e.destroy=function(){this.el.parentNode&&this.el.parentNode.removeChild(this.el)},t}();function he(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t,ce(t,e)}function ce(t,e){return ce=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},ce(t,e)}var ue=function(){function t(t,e,i){var n=this;this.disposers=[],this.el=document.createElement("div"),this.el.className="tvp-popup"+(e?" "+e:""),this.el.innerHTML=i,this.box=this.el.querySelector(".tvp-popup__box")||this.el,t.appendChild(this.el),this.el.addEventListener("click",function(t){n.box.contains(t.target)?n.onClick(t.target):n.back()})}var e=t.prototype;return e.onClick=function(){},e.own=function(t,e,i){return t.follow(e,i),this.disposers.push(function(){return t.remove(e,i)}),i},e.onDispose=function(t){this.disposers.push(t)},e.key=function(){},e.hasLong=function(){return!1},e.enter=function(){},e.long=function(){},e.back=function(){},e.destroy=function(){var t=this.disposers;this.disposers=[],t.forEach(function(t){return t()});var e=this.el,i=function(){return e.parentNode&&e.parentNode.removeChild(e)};if(!R())return i();e.className+=" tvp-popup--closing",setTimeout(i,140)},t}();var pe=function(t){function e(e,i){var n,s,r,o=i.buttons||[],a=i.focus||0,l=i.channel,h=i.program,c=B(),u="",p="";h&&(u=Q(h.start,h.end)+" ("+(s=h.end-h.start,((r=Math.round(s/60))>=60?Math.floor(r/60)+" "+_("hours")+(r%60?" "+r%60+" "+_("min"):""):r+" "+_("min"))+")"),h.start<=c&&c<h.end&&(p='<div class="tvp-bar"><div class="tvp-bar__value" style="width:'+J(h,c)+'%"></div></div>'));var d=h&&h.desc?"<p>"+T(h.desc).replace(/\n+/g,"</p><p>")+"</p>":'<p style="opacity:.5">'+T(h?"":_("no_epg"))+"</p>";return(n=t.call(this,e,"tvp-details",'<div class="tvp-popup__box"><div class="tvp-popup__head">'+z(l)+'<div class="tvp-popup__title">'+T(h?h.title:l.name)+'</div><div class="tvp-popup__sub">'+T(l.name)+"</div></div>"+(i.kicker?'<div class="tvp-details__kicker">'+T(i.kicker)+"</div>":"")+'<div class="tvp-details__meta">'+T(u)+p+'</div><div class="tvp-details__desc"><div class="tvp-details__desc-inner">'+d+'</div></div><div class="tvp-details__buttons">'+o.map(function(t,e){return'<div class="tvp-btn'+(e===a?" focus":"")+'" data-b="'+e+'">'+T(t.title)+"</div>"}).join("")+"</div></div>")||this).params=i,n.buttons=o,n.index=a,n.offset=0,n.descBox=n.el.querySelector(".tvp-details__desc"),n.descInner=n.el.querySelector(".tvp-details__desc-inner"),n}he(e,t);var i=e.prototype;return i.onClick=function(t){var e=O(t,"data-b",this.el);e&&(this.index=parseInt(e.value),this.enter())},i.focusButton=function(t){if(!(t<0||t>=this.buttons.length)){for(var e=this.el.querySelectorAll(".tvp-btn"),i=0;i<e.length;i++)e[i].className="tvp-btn"+(i===t?" focus":"");this.index=t}},i.scrollDesc=function(t){var e=Math.max(0,this.descInner.offsetHeight-this.descBox.clientHeight+16);this.offset=C(this.offset+t*this.descBox.clientHeight*.6,0,e),this.descInner.style.top=-this.offset+"px"},i.key=function(t){"left"===t?this.focusButton(this.index-1):"right"===t?this.focusButton(this.index+1):"up"===t||"pgup"===t?this.scrollDesc(-1):"down"!==t&&"pgdown"!==t||this.scrollDesc(1)},i.enter=function(){var t=this.buttons[this.index];t?this.params.onAction(t.action):this.back()},i.back=function(){this.params.onBack()},e}(ue),de=Lampa.Subscribe(),ve=null,fe=null,me={};function ge(){return ve||(ve=y("reminders","[]"),Array.isArray(ve)||(ve=[])),ve}function _e(){w("reminders",ve),de.send("change",{}),Le()}function ye(t,e){return t+":"+e}function we(){return ge().slice().sort(function(t,e){return t.start-e.start})}function be(t,e){return!!function(t,e){for(var i=ye(t.key,e),n=ge(),s=0;s<n.length;s++)if(n[s].id===i)return n[s];return null}(t,e)}function ke(t){for(var e=ge(),i=e.length-1;i>=0;i--)e[i].id===t&&e.splice(i,1);delete me[t],_e()}function xe(){for(var t=ge(),e=B(),i=t.length,n=t.length-1;n>=0;n--)t[n].end<=e&&t.splice(n,1);t.length!==i&&_e()}function Te(){xe();var t=B();we().forEach(function(e){!me[e.id]&&function(t){var e=60*(parseInt(b("remind_before"))||0);return t.snooze||t.start-e}(e)<=t&&t<e.end&&(me[e.id]=!0,de.send("due",{reminder:e}))})}function Le(){var t=ge().length>0;t&&!fe?fe=setInterval(Te,3e4):!t&&fe&&(clearInterval(fe),fe=null)}var Ce='<span class="tvp-ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></span>',Me='<span class="tvp-ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg></span>',Se='<span class="tvp-ico tvp-ico--remind"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg></span>',Ie='<span class="tvp-ico tvp-ico--lock"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg></span>',Ee=86400,ze=function(){function t(t,e){var i=this;this.app=e,this.visible=!1,this.view="grid",this.zone="channels",this.groups=[],this.groupIndex=0,this.channels=[],this.index=0,this.top=0,this.rowsVisible=8,this.rows=[],this.span=7200,this.winStart=0,this.live=!0,this.focusTime=0,this.el=document.createElement("div"),this.el.className="tvp-guide",this.el.innerHTML='<div class="tvp-guide__close">✕</div><div class="tvp-guide__top"><div class="tvp-guide__top-logo"></div><div class="tvp-guide__top-body"><div class="tvp-guide__top-channel"></div><div class="tvp-guide__top-title"></div><div class="tvp-guide__top-time"></div><div class="tvp-guide__top-desc"></div></div><div class="tvp-guide__clock"></div></div><div class="tvp-guide__head"><div class="tvp-guide__cat"><div class="tvp-guide__cat-arrow" data-cat="-1">‹</div><div class="tvp-guide__cat-title"></div><div class="tvp-guide__cat-arrow" data-cat="1">›</div></div><div class="tvp-guide__ruler"></div></div><div class="tvp-guide__body"><div class="tvp-guide__rows"></div><div class="tvp-guide__nowbox"><div class="tvp-guide__now"></div></div><div class="tvp-guide__side"></div></div>';var n=function(t){return i.el.querySelector(t)};this.n={topLogo:n(".tvp-guide__top-logo"),topChannel:n(".tvp-guide__top-channel"),topTitle:n(".tvp-guide__top-title"),topTime:n(".tvp-guide__top-time"),topDesc:n(".tvp-guide__top-desc"),clock:n(".tvp-guide__clock"),cat:n(".tvp-guide__cat-title"),ruler:n(".tvp-guide__ruler"),rows:n(".tvp-guide__rows"),now:n(".tvp-guide__now"),side:n(".tvp-guide__side"),body:n(".tvp-guide__body")},t.appendChild(this.el),this.bindPointer(),this.onEpg=function(){i.visible&&(clearTimeout(i.epgTimer),i.epgTimer=setTimeout(function(){return i.refresh()},150))},jt.follow("update",this.onEpg),de.follow("change",this.onEpg),this.onResize=function(){return i.visible&&i.layout()},window.addEventListener("resize",this.onResize)}var e=t.prototype;return e.epg=function(t){return te(this.app.catalog,t)},e.focused=function(){return this.channels[this.index]||null},e.setView=function(t){this.view="list"===t?"list":"grid","list"===this.view&&(this.zone="channels"),this.updateClass(),this.visible&&this.layout()},e.updateClass=function(){this.el.className="tvp-guide"+(this.visible?" tvp-guide--show":this.hiding?" tvp-guide--hiding":"")+" tvp-guide--"+this.view+("channels"===this.zone?" tvp-guide--chfocus":" tvp-guide--gridfocus")},e.open=function(t){t=t||{};var e=this.app.catalog;this.groups=e.groups();var i=0,n=t.channel;if(n){var s=e.groupOf(n,t.groupKey);i=Math.max(0,this.groups.indexOf(s))}else if(null!=t.groupKey)for(var r=0;r<this.groups.length;r++)this.groups[r].key===t.groupKey&&(i=r);this.visible=!0,this.hiding=!1,clearTimeout(this.hideTimer),this.zone="channels",this.resetTime(),this.setGroup(i,n),this.updateClass(),this.layout(),"grid"===t.zone&&"grid"===this.view&&this.toGrid()},e.close=function(){var t=this;this.visible&&(this.visible=!1,this.hiding=R(),this.updateClass(),clearInterval(this.tick),clearTimeout(this.hideTimer),this.hiding&&(this.hideTimer=setTimeout(function(){t.hiding=!1,t.updateClass()},160)))},e.resetTime=function(){this.live=!0,this.winStart=this.liveStart(),this.focusTime=B()},e.liveStart=function(){return B()-s},e.setGroup=function(t,e){var i=this.groups.length;if(!i)return this.channels=[],void(this.index=0);this.groupIndex=(t%i+i)%i;var n=this.groups[this.groupIndex];this.channels=n.channels;var s=e?this.channels.indexOf(e):-1;s<0&&this.app.state.channel&&(s=this.channels.indexOf(this.app.state.channel)),this.index=Math.max(0,s),this.top=0,this.n.cat.innerHTML=T(n.title)+'<span class="tvp-guide__cat-count">'+this.channels.length+"</span>",this.ensureVisible()},e.groupKey=function(){var t=this.groups[this.groupIndex];return t?t.key:null},e.layout=function(){var t=this,e=this.n.rows.clientHeight;if(!this.rowH){var i=this.makeRow();this.n.rows.appendChild(i);var n=window.getComputedStyle(i);this.rowH=i.offsetHeight+(parseFloat(n.marginBottom)||0),this.n.rows.removeChild(i)}var s=Math.max(1,Math.floor(e/(this.rowH||40)));if(s!==this.rows.length){this.n.rows.innerHTML="",this.rows=[];for(var r=0;r<s;r++){var o=this.makeRow();this.rows.push(o),this.n.rows.appendChild(o)}}this.rowsVisible=s,this.ensureVisible(),this.refresh(),clearInterval(this.tick),this.tick=setInterval(function(){return t.refresh()},1e4)},e.makeRow=function(){var t=document.createElement("div");return t.className="tvp-row",t.innerHTML='<div class="tvp-row__ch"><span class="tvp-row__num"></span><span class="tvp-row__logo"></span><span class="tvp-row__name"></span><span class="tvp-row__icons"></span></div><div class="tvp-row__epg"></div><div class="tvp-row__now"><div class="tvp-row__now-title"></div><div class="tvp-bar"><div class="tvp-bar__value"></div></div></div>',t.chId=null,t.n={num:t.querySelector(".tvp-row__num"),logo:t.querySelector(".tvp-row__logo"),name:t.querySelector(".tvp-row__name"),icons:t.querySelector(".tvp-row__icons"),epg:t.querySelector(".tvp-row__epg"),nowTitle:t.querySelector(".tvp-row__now-title"),nowBar:t.querySelector(".tvp-row__now .tvp-bar__value")},t},e.ensureVisible=function(){var t=this.rowsVisible,e=Math.max(0,this.channels.length-t);this.index<this.top+1&&(this.top=this.index-1),this.index>this.top+t-2&&(this.top=this.index-t+2),this.top=C(this.top,0,e)},e.refresh=function(){if(this.visible){var t=B();if(this.live&&(this.winStart=this.liveStart()),"grid"!==this.zone&&this.focusCellEl&&(this.focusCellEl.className=this.focusCellEl.className.replace(" tvp-prog--focus",""),this.focusCellEl=null),H(this.n.clock,q(t)),!this.channels.length)return this.rows.forEach(function(t){return K(t,"display","none")}),this.emptyEl||(this.emptyEl=document.createElement("div"),this.emptyEl.className="tvp-guide__empty",this.emptyEl.textContent=_("empty_group")),this.n.rows.appendChild(this.emptyEl),void this.renderTop();this.emptyEl&&this.emptyEl.parentNode&&this.emptyEl.parentNode.removeChild(this.emptyEl),this.renderRuler();for(var e=0;e<this.rows.length;e++)this.renderRow(this.rows[e],this.channels[this.top+e],this.top+e);this.renderTop(),"list"===this.view&&this.renderSide()}},e.renderRuler=function(){if("grid"===this.view){for(var t=this.winStart,e=t+this.span,i="",n=Math.ceil(t/s)*s;n<e;n+=s)i+='<div class="tvp-guide__tick" style="left:'+100*(n-t)/this.span+'%">'+q(n)+"</div>";Y(t)!==_("today")&&(i+='<div class="tvp-guide__day">'+T(Y(t+this.span/2))+"</div>"),P(this.n.ruler,i);var r=B(),o=r>=t&&r<e;N(this.n.now,"tvp-guide__now"+(o?" tvp-guide__now--show":"")),K(this.n.now,"bottom","auto"),K(this.n.now,"height",Math.min(this.rowsVisible,this.channels.length-this.top)*(this.rowH||40)+"px"),o&&K(this.n.now,"left",(100*(r-t)/this.span).toFixed(3)+"%")}},e.renderRow=function(t,e,i){if(!e)return K(t,"display","none"),void(t.chId=null);K(t,"display","");var n=this.app,r=n.state.channel===e;N(t,"tvp-row"+(i===this.index?" tvp-row--focus":"")+(r?" tvp-row--current":"")),t._idx!==i&&(t._idx=i,t.setAttribute("data-idx",i));var o=n.catalog.isFavorite(e),a=n.catalog.isLocked(e),l=e.id+":"+o+":"+a;t.chId!==l&&(t.chId=l,H(t.n.num,e.num),P(t.n.logo,z(e)),H(t.n.name,e.name),P(t.n.icons,(a?Ie:"")+(o?Ce:"")+(e.catchup?Me:"")));var h=this.epg(e),c=B();if("grid"===this.view){var u=this.winStart,p=u+this.span;h.need(u-s,p+s);for(var d=se(h.range(u,p),u,p),v="grid"===this.zone&&i===this.index,f="archive"===n.state.mode&&r?n.position():-1,m="",g=0;g<d.length;g++){var y=d[g],w=100*(Math.max(y.start,u)-u)/this.span,b=100*(Math.min(y.end,p)-Math.max(y.start,u))/this.span,k="tvp-prog";y.program||(k+=" tvp-prog--empty"),y.end<=c?k+=" tvp-prog--past":y.start<=c&&(k+=" tvp-prog--now"),f>=y.start&&f<y.end&&(k+=" tvp-prog--playing"),y.start<u&&(k+=" tvp-prog--cut-left"),m+='<div class="'+k+'" data-t="'+y.start+'" style="left:'+w+"%;width:"+b+'%">'+(b>3?'<span class="tvp-prog__title">'+T(y.title)+"</span>":"")+(y.program&&y.start>c&&b>3&&be(e,y.start)?Se:"")+"</div>"}P(t.n.epg,m),v&&this.markFocusCell(t,d)}else{h.need(c-s,c+14400);var x=h.at(c);H(t.n.nowTitle,x?x.title:h.has?"":_("no_epg")),K(t.n.nowBar,"width",Math.round(J(x,c))+"%")}},e.markFocusCell=function(t,e){for(var i=null,n=0;n<e.length;n++)e[n].start<=this.focusTime&&this.focusTime<e[n].end&&(i=e[n].start);var s=null===i?null:t.n.epg.querySelector('[data-t="'+i+'"]');this.focusCellEl!==s&&(this.focusCellEl&&(this.focusCellEl.className=this.focusCellEl.className.replace(" tvp-prog--focus","")),this.focusCellEl=s,s&&(s.className+=" tvp-prog--focus"))},e.focusCell=function(){var t=this.focused();if(!t)return null;var e=this.epg(t),i="grid"===this.zone?this.focusTime:B();return"grid"!==this.zone&&this.app.state.channel===t&&"archive"===this.app.state.mode&&(i=this.app.position()),re(e.range(i-Ee,i+Ee),i)},e.renderTop=function(){var t=this.focused();if(!t)return P(this.n.topLogo,""),this.topCh=null,H(this.n.topChannel,""),H(this.n.topTitle,""),H(this.n.topTime,""),void H(this.n.topDesc,"");this.topCh!==t.id&&(this.topCh=t.id,P(this.n.topLogo,z(t)));var e=this.focusCell(),i=e&&e.program;H(this.n.topChannel,t.num+". "+t.name+(t.catchup?" · "+_("archive")+" "+t.catchup.days+" "+_("days"):"")),H(this.n.topTitle,i?i.title:_("no_epg")),H(this.n.topTime,e?Q(e.start,e.end):""),H(this.n.topDesc,i&&i.desc?i.desc:"")},e.renderSide=function(){var t=this.focused();if(t){var e=this.epg(t),i=B(),n=e.range(i,i+43200).slice(0,9),s='<div class="tvp-side__title">'+T(t.name)+"</div>";n.length||(s+='<div class="tvp-side__item"><div class="tvp-side__name" style="opacity:.6">'+T(e.loading()?"…":_("no_epg"))+"</div></div>"),n.forEach(function(t){var e=t.start<=i&&i<t.end;s+='<div class="tvp-side__item'+(e?" tvp-side__item--now":"")+'"><div class="tvp-side__time">'+q(t.start)+'</div><div class="tvp-side__name">'+T(t.title)+"</div></div>"}),P(this.n.side,s)}else P(this.n.side,"")},e.moveChannel=function(t){var e=this.channels.length;if(e){var i=this.index+t;i=1===Math.abs(t)?(i+e)%e:C(i,0,e-1),this.index=i,this.ensureVisible(),this.refresh()}},e.changeGroup=function(t){this.setGroup(this.groupIndex+t),this.refresh()},e.toGrid=function(){if("grid"===this.view&&this.focused()){this.zone="grid",this.live=!1;var t=this.app.state;this.focusTime=t.channel===this.focused()&&"archive"===t.mode?this.app.position():B(),this.showTime(this.focusTime),this.updateClass(),this.refresh()}},e.toChannels=function(){this.zone="channels",this.resetTime(),this.updateClass(),this.refresh()},e.showTime=function(t){var e=this.winStart;(t<e||t>=e+this.span)&&(this.winStart=Math.floor(t/s)*s-(t>=e+this.span?s:0))},e.limits=function(){var t=B();return{min:t-8*Ee,max:t+8*Ee}},e.moveTime=function(t){var e=this.focused();if(e){var i,n=this.epg(e),r=re(n.range(this.focusTime-Ee,this.focusTime+Ee),this.focusTime),o=this.limits();if(t>0){if(r.end>=o.max)return;i=re(n.range(r.end-Ee,r.end+Ee),r.end),this.focusTime=i.start,i.start>=this.winStart+this.span-600&&(this.winStart=Math.floor(i.start/s)*s-s)}else{if(r.start<=o.min)return;(i=re(n.range(r.start-1-Ee,r.start+Ee),r.start-1)).start<this.winStart&&(this.winStart=Math.floor(Math.max(i.start,i.end-this.span)/s)*s),this.focusTime=Math.max(i.start,this.winStart)}this.refresh()}},e.shiftWindow=function(t){this.live=!1,this.winStart+=t*s,"grid"===this.zone&&(this.focusTime=C(this.focusTime,this.winStart,this.winStart+this.span-1)),this.refresh()},e.focusNumber=function(t){var e=this.app.catalog.byNum(t);if(!e)return!1;var i=this.channels.indexOf(e);if(i<0){var n=this.app.catalog.groupOf(e);this.setGroup(this.groups.indexOf(n),e),i=this.channels.indexOf(e)}return this.index=Math.max(0,i),this.ensureVisible(),this.refresh(),!0},e.hasLong=function(t){return"channels"===this.zone&&("left"===t||"right"===t)},e.key=function(t,e){var i=Math.max(1,this.rowsVisible-1);if("up"===t)return this.moveChannel(-1);if("down"===t)return this.moveChannel(1);if("pgup"===t)return this.moveChannel(-i);if("pgdown"===t)return this.moveChannel(i);if("channels"===this.zone){if("left"===t)return e?this.app.openArchive(this.focused()):this.changeGroup(-1);if("right"===t)return e?this.toGrid():this.changeGroup(1)}else{if("left"===t)return this.moveTime(-1);if("right"===t)return this.moveTime(1)}},e.enter=function(){var t=this.focused();t&&("grid"===this.zone?this.app.openDetails(t,this.focusCell()):this.app.playChannel(t,{groupKey:this.groupKey(),fromGuide:!0}))},e.long=function(){var t=this.focused();t&&this.app.openMenu(t,{guide:!0,groupKey:this.groupKey()})},e.back=function(){"grid"===this.zone?this.toChannels():this.app.closeGuide()},e.bindPointer=function(){var t=this,e=this.el,i=function(t){var i=O(t,"data-idx",e);return i?parseInt(i.value):-1},n=null,r=!1,o=null;e.addEventListener("click",function(n){if(r)r=!1;else{var s=n.target;if("tvp-guide__close"===s.className)return t.app.closeGuide();var o=O(s,"data-cat",e),a=o&&o.value;if(a)return t.changeGroup(parseInt(a));var l=i(s);if(!(l<0)){t.index=l;var h,c=(h=O(s,"data-t",e))?parseInt(h.value):null;null!==c&&"grid"===t.view?(t.zone="grid",t.live=!1,t.focusTime=Math.max(c,t.winStart),t.updateClass(),t.refresh(),t.enter()):(t.zone="channels",t.updateClass(),t.refresh(),t.enter())}}}),e.addEventListener("contextmenu",function(e){var n=i(e.target);n<0||(e.preventDefault(),t.index=n,t.refresh(),t.long())}),e.addEventListener("wheel",function(e){Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey?t.shiftWindow((e.deltaX||e.deltaY)>0?1:-1):t.moveChannel(e.deltaY>0?1:-1),e.preventDefault()}),e.addEventListener("touchstart",function(e){var s=e.touches[0];n={x:s.clientX,y:s.clientY,moved:!1,rows:0,slots:0};var a=i(e.target);clearTimeout(o),a>=0&&(o=setTimeout(function(){n&&!n.moved&&(r=!0,t.index=a,t.refresh(),t.long())},650))}),e.addEventListener("touchmove",function(e){if(n){var i=e.touches[0],r=i.clientX-n.x,o=i.clientY-n.y;(Math.abs(r)>10||Math.abs(o)>10)&&(n.moved=!0);var a=t.rowH||40;if(Math.abs(o)>=Math.abs(r)){var l=Math.round(-o/a);l!==n.rows&&(t.top=C(t.top+l-n.rows,0,Math.max(0,t.channels.length-t.rowsVisible)),t.index=C(t.index,t.top,t.top+t.rowsVisible-1),n.rows=l,t.refresh())}else if("grid"===t.view){var h=t.n.ruler.clientWidth||600,c=Math.round(-r/(h*s/t.span));c!==n.slots&&(t.shiftWindow(c-n.slots),n.slots=c)}e.preventDefault()}}),e.addEventListener("touchend",function(){clearTimeout(o),n&&n.moved&&(r=!0),n=null,setTimeout(function(){r=!1},400)})},e.destroy=function(){clearInterval(this.tick),clearTimeout(this.epgTimer),jt.remove("update",this.onEpg),de.remove("change",this.onEpg),window.removeEventListener("resize",this.onResize),this.el.parentNode&&this.el.parentNode.removeChild(this.el)},t}(),He=function(t){function e(e,i){var n;return(n=t.call(this,e,i.className||"",'<div class="tvp-popup__box"><div class="tvp-popup__head">'+(i.logo||"")+'<div class="tvp-popup__title">'+T(i.title||"")+'</div><div class="tvp-popup__sub"></div></div><div class="tvp-popup__list"></div></div>')||this).params=i,n.items=[],n.index=0,n.list=n.el.querySelector(".tvp-popup__list"),n.sub=n.el.querySelector(".tvp-popup__sub"),n.list.addEventListener("wheel",function(t){n.move(t.deltaY>0?1:-1),t.preventDefault()}),n.setItems(i.items||[],i.focus),n}he(e,t);var i=e.prototype;return i.onClick=function(t){var e=O(t,"data-i",this.el);e&&(this.index=parseInt(e.value),this.enter())},i.setSub=function(t){this.sub.textContent=t||""},i.setItems=function(t,e){var i=this.items[this.index];this.items=t;var n=-1;if("number"==typeof e)n=e;else if(i&&null!=i.id)for(var s=0;s<t.length;s++)t[s].id===i.id&&(n=s);(n<0||!t[n]||t[n].separator)&&(n=this.nextSelectable(-1,1)),this.index=Math.max(0,n),this.render()},i.nextSelectable=function(t,e){for(var i=t+e;i>=0&&i<this.items.length;i+=e)if(!this.items[i].separator)return i;return-1},i.render=function(){var t=this;if(this.items.length){var e="";this.items.forEach(function(i,n){i.separator?e+='<div class="tvp-sep">'+T(i.title)+"</div>":e+='<div class="tvp-item'+(i.current?" tvp-item--current":"")+(n===t.index?" focus":"")+'" data-i="'+n+'">'+(i.logo||"")+(i.time?'<div class="tvp-item__time">'+T(i.time)+"</div>":"")+'<div class="tvp-item__body"><div class="tvp-item__title">'+T(i.title)+"</div>"+(i.sub?'<div class="tvp-item__sub">'+T(i.sub)+"</div>":"")+(null!=i.progress?'<div class="tvp-bar"><div class="tvp-bar__value" style="width:'+C(i.progress,0,100)+'%"></div></div>':"")+"</div></div>"}),this.list.innerHTML=e,this.scroll()}else this.list.innerHTML='<div class="tvp-popup__empty">'+T(this.params.empty||"")+"</div>"},i.focusIndex=function(t){if(!(t<0||t>=this.items.length||t===this.index)){var e=this.list.querySelector(".tvp-item.focus");e&&(e.className=e.className.replace(" focus","")),this.index=t;var i=this.list.querySelector('[data-i="'+t+'"]');i&&(i.className+=" focus"),this.scroll()}},i.scroll=function(){var t=this.list.querySelector(".tvp-item.focus");if(t){var e=this.list.clientHeight,i=t.offsetTop-e/2+t.offsetHeight/2;i=C(i,0,Math.max(0,this.list.scrollHeight-e)),this.list.scrollTop=i}},i.move=function(t){var e=this.nextSelectable(this.index,t);e>=0&&this.focusIndex(e)},i.jump=function(t){var e=this,i=[];this.items.forEach(function(t,n){t.separator||0!==n&&!e.items[n-1].separator||i.push(n)});var n=-1;if(t<0){for(var s=i.length-1;s>=0;s--)if(i[s]<this.index){n=i[s];break}}else for(var r=0;r<i.length;r++)if(i[r]>this.index){n=i[r];break}n>=0&&this.focusIndex(n)},i.key=function(t){if("up"===t)this.move(-1);else if("down"===t)this.move(1);else if("pgup"===t)for(var e=0;e<8;e++)this.move(-1);else if("pgdown"===t)for(var i=0;i<8;i++)this.move(1);else"left"===t?this.jump(-1):"right"===t&&this.jump(1)},i.enter=function(){var t=this.items[this.index];t&&!t.separator&&this.params.onSelect&&this.params.onSelect(t)},i.long=function(){var t=this.items[this.index];t&&!t.separator&&this.params.onLong&&this.params.onLong(t)},i.back=function(){this.params.onBack&&this.params.onBack()},e}(ue);function Pe(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function Ne(t){throw new Error('Could not dynamically require "'+t+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Ke={exports:{}};Ke.exports=function(){function t(e,i,n){function s(o,a){if(!i[o]){if(!e[o]){if(!a&&Ne)return Ne(o);if(r)return r(o,!0);var l=new Error("Cannot find module '"+o+"'");throw l.code="MODULE_NOT_FOUND",l}var h=i[o]={exports:{}};e[o][0].call(h.exports,function(t){return s(e[o][1][t]||t)},h,h.exports,t,e,i,n)}return i[o].exports}for(var r=Ne,o=0;o<n.length;o++)s(n[o]);return s}return t}()({1:[function(t,e,i){Object.defineProperty(i,"__esModule",{value:!0});var n=function(){function t(t,e){for(var i=0;i<e.length;i++){var n=e[i];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}return function(e,i,n){return i&&t(e.prototype,i),n&&t(e,n),e}}();function s(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function r(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}var o={width:"100%",height:"100%"},a=function(t){return Number(t)==Number(t)},l="classList"in document.documentElement?function(t,e){t.classList.add(e)}:function(t,e){var i=t.getAttribute("class")||"";t.setAttribute("class",i+" "+e)},h=function(){function t(e,i){var n=this;r(this,t),this._config={},this._lastRepaint=null,this._maxElementHeight=t.getMaxBrowserHeight(),this.refresh(e,i);var s=this._config;!function t(){var e=n._getScrollPosition(),i=n._lastRepaint;if(n._renderAnimationFrame=window.requestAnimationFrame(t),e!==i){var r=i?e-i:0;if(!i||r<0||r>n._averageHeight){var o=n._renderChunk();n._lastRepaint=e,!1!==o&&"function"==typeof s.afterRender&&s.afterRender()}}}()}return n(t,null,[{key:"create",value:function(e,i){return new t(e,i)}},{key:"mergeStyle",value:function(t,e){for(var i in e)t.style[i]!==e[i]&&(t.style[i]=e[i])}},{key:"getMaxBrowserHeight",value:function(){var e=document.createElement("div"),i=document.createElement("div");t.mergeStyle(e,{position:"absolute",height:"1px",opacity:0}),t.mergeStyle(i,{height:"1e7px"}),e.appendChild(i),document.body.appendChild(e);var n=i.offsetHeight;return document.body.removeChild(e),n}}]),n(t,[{key:"destroy",value:function(){window.cancelAnimationFrame(this._renderAnimationFrame)}},{key:"refresh",value:function(e,i){var n;if(Object.assign(this._config,o,i),!e||1!==e.nodeType)throw new Error("HyperList requires a valid DOM Node container");this._element=e;var r=this._config,l=this._scroller||r.scroller||document.createElement(r.scrollerTagName||"tr");if("boolean"!=typeof r.useFragment&&(this._config.useFragment=!0),!r.generate)throw new Error("Missing required `generate` function");if(!a(r.total))throw new Error("Invalid required `total` value, expected number");if(!Array.isArray(r.itemHeight)&&!a(r.itemHeight))throw new Error("\n        Invalid required `itemHeight` value, expected number or array\n      ".trim());a(r.itemHeight)?this._itemHeights=Array(r.total).fill(r.itemHeight):this._itemHeights=r.itemHeight,Object.keys(o).filter(function(t){return t in r}).forEach(function(t){var e=r[t],i=a(e);if(e&&"string"!=typeof e&&"number"!=typeof e)throw new Error("Invalid optional `"+t+"`, expected string or number");i&&(r[t]=e+"px")});var h=Boolean(r.horizontal),c=r[h?"width":"height"];if(c){var u=a(c),p=!u&&"%"===c.slice(-1),d=u?c:parseInt(c.replace(/px|%/,""),10),v=window[h?"innerWidth":"innerHeight"];this._containerSize=p?v*d/100:a(c)?c:d}var f=r.scrollContainer,m=r.itemHeight*r.total,g=this._maxElementHeight;m>g&&console.warn(["HyperList: The maximum element height",g+"px has","been exceeded; please reduce your item height."].join(" "));var _={width:""+r.width,height:f?m+"px":""+r.height,overflow:f?"none":"auto",position:"relative"};t.mergeStyle(e,_),f&&t.mergeStyle(r.scrollContainer,{overflow:"auto"});var y=(s(n={opacity:"0",position:"absolute"},h?"height":"width","1px"),s(n,h?"width":"height",m+"px"),n);t.mergeStyle(l,y),this._scroller||e.appendChild(l);var w=this._computeScrollPadding();this._scrollPaddingBottom=w.bottom,this._scrollPaddingTop=w.top,this._scroller=l,this._scrollHeight=this._computeScrollHeight(),this._itemPositions=this._itemPositions||Array(r.total).fill(0),this._computePositions(0),this._renderChunk(null!==this._lastRepaint),"function"==typeof r.afterRender&&r.afterRender()}},{key:"_getRow",value:function(e){var i=this._config,n=i.generate(e),r=n.height;if(void 0!==r&&a(r)?(n=n.element,r!==this._itemHeights[e]&&(this._itemHeights[e]=r,this._computePositions(e),this._scrollHeight=this._computeScrollHeight(e))):r=this._itemHeights[e],!n||1!==n.nodeType)throw new Error("Generator did not return a DOM Node for index: "+e);l(n,i.rowClassName||"vrow");var o=this._itemPositions[e]+this._scrollPaddingTop;return t.mergeStyle(n,s({position:"absolute"},i.horizontal?"left":"top",o+"px")),n}},{key:"_getScrollPosition",value:function(){var t=this._config;return"function"==typeof t.overrideScrollPosition?t.overrideScrollPosition():this._element[t.horizontal?"scrollLeft":"scrollTop"]}},{key:"_renderChunk",value:function(t){var e=this._config,i=this._element,n=this._getScrollPosition(),s=e.total,r=e.reverse?this._getReverseFrom(n):this._getFrom(n)-1;if((r<0||r-this._screenItemsLen<0)&&(r=0),!t&&this._lastFrom===r)return!1;this._lastFrom=r;var o=r+this._cachedItemsLen;(o>s||o+this._cachedItemsLen>s)&&(o=s);var a=e.useFragment?document.createDocumentFragment():[],l=this._scroller;a[e.useFragment?"appendChild":"push"](l);for(var h=r;h<o;h++){var c=this._getRow(h);a[e.useFragment?"appendChild":"push"](c)}if(e.applyPatch)return e.applyPatch(i,a);i.innerHTML="",i.appendChild(a)}},{key:"_computePositions",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,e=this._config,i=e.total,n=e.reverse;t<1&&!n&&(t=1);for(var s=t;s<i;s++)n?0===s?this._itemPositions[0]=this._scrollHeight-this._itemHeights[0]:this._itemPositions[s]=this._itemPositions[s-1]-this._itemHeights[s]:this._itemPositions[s]=this._itemHeights[s-1]+this._itemPositions[s-1]}},{key:"_computeScrollHeight",value:function(){var e,i=this,n=this._config,r=Boolean(n.horizontal),o=n.total,a=this._itemHeights.reduce(function(t,e){return t+e},0)+this._scrollPaddingBottom+this._scrollPaddingTop;t.mergeStyle(this._scroller,(s(e={opacity:0,position:"absolute",top:"0px"},r?"height":"width","1px"),s(e,r?"width":"height",a+"px"),e));var l=this._itemHeights.slice(0).sort(function(t,e){return t-e}),h=Math.floor(o/2),c=o%2==0?(l[h]+l[h-1])/2:l[h],u=r?"clientWidth":"clientHeight",p=n.scrollContainer?n.scrollContainer:this._element,d=p[u]?p[u]:this._containerSize;return this._screenItemsLen=Math.ceil(d/c),this._containerSize=d,this._cachedItemsLen=Math.max(this._cachedItemsLen||0,3*this._screenItemsLen),this._averageHeight=c,n.reverse&&window.requestAnimationFrame(function(){r?i._element.scrollLeft=a:i._element.scrollTop=a}),a}},{key:"_computeScrollPadding",value:function(){var t=this._config,e=Boolean(t.horizontal),i=t.reverse,n=window.getComputedStyle(this._element),s=function(t){var e=n.getPropertyValue("padding-"+t);return parseInt(e,10)||0};return e&&i?{bottom:s("left"),top:s("right")}:e?{bottom:s("right"),top:s("left")}:i?{bottom:s("top"),top:s("bottom")}:{bottom:s("bottom"),top:s("top")}}},{key:"_getFrom",value:function(t){for(var e=0;this._itemPositions[e]<t;)e++;return e}},{key:"_getReverseFrom",value:function(t){for(var e=this._config.total-1;e>0&&this._itemPositions[e]<t+this._containerSize;)e--;return e}}]),t}();i.default=h,e.exports=i.default},{}]},{},[1])(1);var Oe=Pe(Ke.exports),Re=function(t){function e(e,i){var n,s=i.views||[];return(n=t.call(this,e,"tvp-sched",'<div class="tvp-popup__box tvp-sched__box"><div class="tvp-popup__head"></div><div class="tvp-sched__body">'+(s.length>1?'<div class="tvp-sched__views">'+s.map(function(t,e){return'<div class="tvp-sched__view" data-view="'+e+'" title="'+T(t.title||"")+'">'+t.icon+"</div>"}).join("")+"</div>":"")+'<div class="tvp-sched__list"></div><div class="tvp-sched__tabs"></div></div></div>')||this).params=i,n.views=s.length>1?s:[],n.viewIndex=i.view||0,n.items=[],n.tabs=[],n.index=-1,n.zone="list",n.tabIndex=0,n.head=n.el.querySelector(".tvp-popup__head"),n.list=n.el.querySelector(".tvp-sched__list"),n.tabsEl=n.el.querySelector(".tvp-sched__tabs"),n.viewsEl=n.el.querySelector(".tvp-sched__views"),n.unwatch=null,n.list.addEventListener("wheel",function(t){n.move(t.deltaY>0?1:-1),t.preventDefault()}),n.onDispose(function(){return n.unwatch&&n.unwatch()}),n.setContent(i.content),n}he(e,t);var i=e.prototype;return i.setContent=function(t){var e=this;this.unwatch&&this.unwatch(),this.unwatch=null,this.content=t,this.head.innerHTML=(t.logo||"")+'<div class="tvp-sched__head"><div class="tvp-popup__title">'+T(t.title||"")+'</div><div class="tvp-sched__subtitle">'+T(t.subtitle||"")+'</div></div><div class="tvp-popup__sub"></div>',this.sub=this.head.querySelector(".tvp-popup__sub");var i=t.build();this.items=[],this.index=-1,this.list.scrollTop&&(this.list.scrollTop=0),this.setItems(i.items,i.tabs,i.focusId),this.setSub(t.sub?t.sub():""),this.renderViews(),t.watch&&(this.unwatch=t.watch(function(){return e.refresh()}))},i.refresh=function(){var t=this.content.build();this.setItems(t.items,t.tabs),this.setSub(this.content.sub?this.content.sub():"")},i.renderViews=function(){if(this.viewsEl)for(var t=this.viewsEl.children,e=0;e<t.length;e++)N(t[e],"tvp-sched__view"+(e===this.viewIndex?"views"===this.zone?" focus":" tvp-sched__view--active":""))},i.switchView=function(t){t<0||t>=this.views.length||t===this.viewIndex||(this.viewIndex=t,this.setContent(this.params.onView(t)))},i.toViews=function(){this.views.length&&(this.zone="views",this.applyFocus(),this.renderTabs(),this.renderViews())},i.fromViews=function(){this.zone="list",this.renderViews(),this.applyFocus(),this.scroll()},i.onClick=function(t){var e=O(t,"data-i",this.el);if(e)return this.focus(parseInt(e.value)),this.enter();var i=O(t,"data-view",this.el);if(i)return this.switchView(parseInt(i.value)),this.fromViews();var n=O(t,"data-day",this.el);n&&(this.zone="list",this.renderViews(),this.applyFocus(),this.toDay(parseInt(n.value)))},i.setSub=function(t){this.sub.textContent=t||""},i.setItems=function(t,e,i){var n=this.items[this.index],s=null!=i?i:n?n.id:null;this.items=t,this.tabs=e;var r=-1;if(null!=s)for(var o=0;o<t.length;o++)!t[o].separator&&t[o].id<=s&&(r=o);r<0&&(r=this.next(-1,1)),this.index=r,this.render()},i.next=function(t,e){for(var i=t+e;i>=0&&i<this.items.length;i+=e)if(!this.items[i].separator)return i;return-1},i.render=function(){var t=this;if(this.hl&&this.hl.destroy(),this.hl=null,this.tabsEl.innerHTML=this.tabs.map(function(t){return'<div class="tvp-sched__tab" data-day="'+t.day+'">'+T(t.label).replace(/\n/g,"<br>")+"</div>"}).join(""),!this.items.length)return this.list.innerHTML='<div class="tvp-popup__empty">'+T(this.content.empty||"…")+"</div>",this.renderTabs();var e=this.list.scrollTop;this.list.innerHTML="",this.measure(),this.height=this.list.clientHeight||400,this.hl=Oe.create(this.list,{itemHeight:this.heights.slice(),total:this.items.length,height:this.height,scrollerTagName:"div",rowClassName:"tvp-sched__vrow",generate:function(e){return t.makeItem(e)}}),this.list.scrollTop=e,this.scroll()},i.measure=function(){var t=this,e=function(e){var i=document.createElement("div");i.style.visibility="hidden",i.innerHTML=e,t.list.appendChild(i);var n=i.firstChild.offsetHeight;return t.list.removeChild(i),n},i={},n=function(t){return t.separator?"sep":t.logo||t.sub?"rich":"item"};this.heights=[],this.pos=[];for(var s=0,r=0;r<this.items.length;r++){var o=n(this.items[r]);null==i[o]&&(i[o]=e(this.itemHtml(r,!0))||40),this.pos.push(s),this.heights.push(i[o]),s+=i[o]}this.total=s},i.itemHtml=function(t,e){var i=this.items[t];if(i.separator){var n=!e&&"tabs"===this.zone&&this.tabs[this.tabIndex]?this.tabs[this.tabIndex].day:null;return'<div class="tvp-sched__sep'+(i.day===n?" focus":"")+'" data-sep="'+i.day+'">'+T(i.title)+"</div>"}var s="tvp-sitem";return i.past&&(s+=" tvp-sitem--past"),i.future&&(s+=" tvp-sitem--future"),i.live&&(s+=" tvp-sitem--live"),i.playing&&(s+=" tvp-sitem--playing"),i.logo&&(s+=" tvp-sitem--rich"),e||t!==this.index||"list"!==this.zone||(s+=" focus"),'<div class="'+s+'" data-i="'+t+'">'+(i.logo||"")+'<span class="tvp-sitem__time">'+T(i.time)+"</span>"+(i.logo?"":'<span class="tvp-sitem__arrow">›</span>')+(i.sub?'<span class="tvp-sitem__main"><span class="tvp-sitem__title">'+T(i.title)+'</span><span class="tvp-sitem__sub">'+T(i.sub)+"</span></span>":'<span class="tvp-sitem__title">'+T(i.title)+"</span>")+'<span class="tvp-sitem__icons">'+(i.playing?'<span class="tvp-sitem__play">▶</span>':"")+(i.remind?Se:"")+(i.archive&&!i.live?Me:"")+(i.live?'<span class="tvp-sitem__live">LIVE</span>':"")+"</span></div>"},i.makeItem=function(t){var e=document.createElement("div");e.innerHTML=this.itemHtml(t);var i=e.firstChild;return i.style.left="0.7em",i.style.right="0.7em",i},i.focus=function(t){t<0||t>=this.items.length||this.items[t].separator||(this.index=t,this.applyFocus(),this.scroll())},i.applyFocus=function(){var t=this.list.querySelector(".tvp-sitem.focus");if(t&&N(t,t.className.replace(" focus","")),"list"===this.zone){var e=this.list.querySelector('[data-i="'+this.index+'"]');e&&(e.className+=" focus")}},i.scroll=function(){this.index>=0&&this.scrollToIndex(this.index),this.renderTabs()},i.scrollToIndex=function(t){if(this.pos){var e=this.height,i=C(this.pos[t]-e/2+this.heights[t]/2,0,Math.max(0,this.total-e));Math.abs(this.list.scrollTop-i)>1&&(this.list.scrollTop=i)}},i.renderTabs=function(){for(var t=this.items[this.index],e=this.playingDay(),i=this.tabsEl.children,n=-1,s=0;s<i.length;s++){var r=parseInt(i[s].getAttribute("data-day")),o="list"===this.zone&&t&&r===t.day,a="tabs"===this.zone&&s===this.tabIndex;N(i[s],"tvp-sched__tab"+(r===e?" tvp-sched__tab--playing":"")+(o?" tvp-sched__tab--active":"")+(a?" focus":"")),(a||o)&&(n=s)}for(var l=this.list.querySelectorAll(".tvp-sched__sep"),h="tabs"===this.zone&&this.tabs[this.tabIndex]?this.tabs[this.tabIndex].day:null,c=0;c<l.length;c++)N(l[c],"tvp-sched__sep"+(parseInt(l[c].getAttribute("data-sep"))===h?" focus":""));if(n>=0){var u=this.tabsEl.clientHeight;this.tabsEl.scrollTop=C(i[n].offsetTop-u/2+i[n].offsetHeight/2,0,Math.max(0,this.tabsEl.scrollHeight-u))}},i.playingDay=function(){for(var t=0;t<this.items.length;t++)if(this.items[t].playing)return this.items[t].day;return null},i.move=function(t){var e=this.next(this.index,t);e>=0&&this.focus(e)},i.dayTarget=function(t){for(var e=-1,i=0;i<this.items.length;i++){var n=this.items[i];if(!n.separator&&n.day===t){if(n.playing)return i;e<0&&(e=i)}}return e},i.toDay=function(t){var e=this.dayTarget(t);e>=0&&this.focus(e)},i.toTabs=function(){if(this.tabs.length){var t=this.items[this.index],e=0;this.tabs.forEach(function(i,n){t&&i.day===t.day&&(e=n)}),this.zone="tabs",this.tabIndex=e,this.applyFocus(),this.renderTabs()}},i.toList=function(){this.zone="list";var t=this.tabs[this.tabIndex],e=t?this.dayTarget(t.day):-1;e>=0&&(this.index=e),this.applyFocus(),this.scroll()},i.moveTab=function(t){var e=C(this.tabIndex+t,0,this.tabs.length-1);if(e!==this.tabIndex){this.tabIndex=e;for(var i=0;i<this.items.length;i++)if(this.items[i].separator&&this.items[i].day===this.tabs[e].day){this.scrollToIndex(i);break}this.renderTabs()}},i.key=function(t){if("views"!==this.zone)if("tabs"!==this.zone)if("up"===t)this.move(-1);else if("down"===t)this.move(1);else if("pgup"===t)for(var e=0;e<8;e++)this.move(-1);else if("pgdown"===t)for(var i=0;i<8;i++)this.move(1);else"right"===t?this.toTabs():"left"===t&&this.toViews();else"up"===t?this.moveTab(-1):"down"===t?this.moveTab(1):"left"===t&&this.toList();else"up"===t?this.switchView(this.viewIndex-1):"down"===t?this.switchView(this.viewIndex+1):"right"===t&&this.fromViews()},i.enter=function(){if("views"===this.zone)return this.fromViews();if("tabs"===this.zone)return this.toList();var t=this.items[this.index];t&&!t.separator&&this.content.onSelect(t)},i.long=function(){if("list"===this.zone){var t=this.items[this.index];t&&!t.separator&&this.content.onLong&&this.content.onLong(t)}},i.back=function(){return"views"===this.zone?this.fromViews():"tabs"===this.zone?this.toList():void this.params.onBack()},i.destroy=function(){this.hl&&this.hl.destroy(),this.hl=null,t.prototype.destroy.call(this)},e}(ue),Ae=t+"_popup",Ve=null;function Fe(){var t=document.createElement("div");t.className="tvp tvp--host"+(R()?"":" tvp--noanim"),document.body.appendChild(t);var e=Lampa.Controller.enabled(),i={root:t,layers:[],previous:e?e.name:"content",push:function(t){this.layers.push(t),this.toggle()},remove:function(t){var e=this.layers.indexOf(t);e>=0&&this.layers.splice(e,1),t.destroy&&t.destroy(),this.layers.length?this.toggle():function(){if(!Ve)return;var t=Ve;Ve=null,Lampa.Controller.listener.remove("toggle",t.onToggle),t.root.parentNode&&t.root.parentNode.removeChild(t.root);Lampa.Controller.toggle(t.previous===Ae?"content":t.previous)}()},top:function(){return this.layers[this.layers.length-1]},toggle:function(){Lampa.Controller.toggle(Ae)}},n=function(t){return function(){var e=i.top();e&&e.key(t,!1)}};return i.onToggle=function(t){Ve===i&&t.name!==Ae&&(i.previous=t.name,setTimeout(function(){return Ve===i&&i.toggle()},0))},Lampa.Controller.listener.follow("toggle",i.onToggle),Lampa.Controller.add(Ae,{invisible:!0,toggle:function(){},up:n("up"),down:n("down"),left:n("left"),right:n("right"),enter:function(){return i.top()&&i.top().enter()},long:function(){return i.top()&&i.top().long()},back:function(){return i.top()&&i.top().back()}}),i}function De(){return Ve||(Ve=Fe()),Ve}var Be=null,Ge={open:function(){},lists:function(){return[]}},$e=[],Ue=null,qe=null;function je(t){Be=t}function We(t){return{id:"r",num:t.chNum,name:t.chName,logo:t.logo}}function Xe(t){return{start:t.start,end:t.end,title:t.title,desc:t.desc}}function Ye(t){t=Math.max(0,t);var e=Math.floor(t/86400),i=Math.floor(t%86400/3600),n=Math.ceil(t%3600/60),s=[];return e&&s.push(e+_("unit_d")),i&&s.push(i+_("unit_h")),!n&&s.length||s.push(n+_("unit_m")),s.join(" ")}function Je(t){var e=t.start-B();return e>0?_("until_start")+" "+Ye(e):_("remind_started")}function Ze(t){if(Ue)return $e.push(t);var e;Ue=t,(e=Lampa.Screensaver)&&(e.isWorked&&e.isWorked()&&e.stopSlideshow&&e.stopSlideshow(),e.resetTimer&&e.resetTimer(),clearInterval(qe),qe=setInterval(function(){return e.resetTimer&&e.resetTimer()},2e4));var i=De(),n=t.start<=B(),s=function(){i.remove(r),Ue=null,$e.length?Ze($e.shift()):function(){clearInterval(qe),qe=null;var t=Lampa.Screensaver;t&&t.resetTimer&&t.resetTimer()}()},r=new pe(i.root,{channel:We(t),program:Xe(t),kicker:_("reminder")+" · "+(n?_("remind_started"):_("remind_in")+" "+Ye(t.start-B()))+(t.listTitle?" · "+t.listTitle:""),buttons:[{title:_("watch"),action:"watch"},{title:_("snooze"),action:"snooze"},{title:_("close"),action:"close"}],onAction:function(e){"snooze"===e?function(t){for(var e=ge(),i=0;i<e.length;i++)if(e[i].id===t&&(e[i].snooze=B()+300,e[i].snooze>=e[i].end))return ke(t);delete me[t],_e()}(t.id):ke(t.id),s(),"watch"===e&&Qe(t)},onBack:function(){ke(t.id),s()}});i.push(r)}function Qe(t){if(Be&&Be.opened&&Be.list.id===t.listId){var e=Be.catalog.byKey[t.chKey];return e?(Be.playChannel(e),void Be.toggle()):Lampa.Noty.show(_("channel_missing"))}var i=function(){return Ge.open(t.listId,{play_key:t.chKey})};Be&&Be.opened?Be.exit(i):(Lampa.Player.opened()&&Lampa.Player.close(),i())}function ti(t){return{logo:'<span class="tvp-remind-head">'+Se+"</span>",title:_("reminders"),subtitle:_("reminders_hint"),empty:_("reminders_empty"),build:function(){var t=[],e=[],i=null;return we().forEach(function(n){var s=W(n.start);s!==i&&(i=s,t.push({separator:!0,title:Y(n.start),day:s}),e.push({day:s,label:tt(n.start)})),t.push({id:n.start,day:s,time:q(n.start),title:n.title,sub:n.chName+(Ge.lists().length>1&&n.listTitle?" · "+n.listTitle:"")+" · "+Je(n),logo:z(We(n)),live:!1,reminder:n})}),{items:t,tabs:e}},sub:function(){return String(we().length)},onSelect:function(e){return ei(t,e.reminder)},onLong:function(e){return ei(t,e.reminder)},watch:function(t){var e=setInterval(t,3e4);return de.follow("change",t),function(){clearInterval(e),de.remove("change",t)}}}}function ei(t,e){var i=[];e.start<=B()&&i.push({title:_("watch"),action:"watch"}),i.push({title:_("remind_del"),action:"remove"});var n=new pe(t.root,{channel:We(e),program:Xe(e),kicker:_("reminder")+" · "+Je(e)+(e.listTitle?" · "+e.listTitle:""),buttons:i,onAction:function(i){t.remove(n),"remove"===i?ke(e.id):"watch"===i&&(ke(e.id),Qe(e))},onBack:function(){return t.remove(n)}});t.push(n)}function ii(t){Ge.open=t.open,Ge.lists=t.lists,de.follow("due",function(t){return Ze(t.reminder)}),xe(),Le(),Te()}function ni(t,e,i){var n,r=function(){return t.remove(n)},o=function(i){return 0===i?function(t,e,i){var n=t.epg(e),r=B(),o=e.catchup?e.catchup.days:0,a=r-86400*o,l=X(r-86400*Math.max(o,1)),h=X(r)+691200;n.need(l,h);var c=t.state,u=function(){var i=B(),r=c.channel===e?t.position():-1,u=se(n.range(l,h),l,h).filter(function(t){return t.start>=l&&(t.program||o&&t.start>=a-s&&t.start<i)}),p=[],d=[],v=null,f=null;return u.forEach(function(t){var n=W(t.start);n!==v&&(v=n,p.push({separator:!0,title:Y(t.start),day:n}),d.push({day:n,label:tt(t.start)}));var o=t.start<=i&&i<t.end,l=r>=t.start&&r<t.end;(l||o&&null==f)&&(f=t.start),p.push({id:t.start,day:n,time:q(t.start),title:t.program?t.title:oe(t),past:t.end<=i,live:o,future:t.start>i,archive:!!e.catchup&&t.start>=a-s&&t.start<i,remind:t.start>i&&be(e,t.start),playing:l,cell:t})}),{items:p,tabs:d,focusId:f}};return{logo:z(e),title:e.num+"  "+e.name,subtitle:e.group+(e.catchup?" · "+_("archive")+" "+e.catchup.days+" "+_("days"):""),build:u,sub:function(){return n.loading()?"…":""},onSelect:function(n){return n.live?(i(),t.playChannel(e,{groupKey:c.channel===e?c.groupKey:null})):n.past&&n.archive?(i(),t.playArchive(e,n.cell.start,n.cell.program)):void t.openDetails(e,n.cell)},onLong:function(i){return t.openDetails(e,i.cell)},watch:function(t){var e=null,i=function(){clearTimeout(e),e=setTimeout(t,200)};return jt.follow("update",i),de.follow("change",i),function(){clearTimeout(e),jt.remove("update",i),de.remove("change",i)}}}}(t,e,r):ti(t)},a=e?i||0:1;return n=new Re(t.root,{views:e?[{icon:Me,title:_("up_archive")},{icon:Se,title:_("reminders")}]:[],view:a,content:o(a),onView:o,onBack:r}),t.info.hide(),n}function si(t,e,i){var n=B(),s=t.state,r=[],o=e.catchup&&i.start>=n-86400*e.catchup.days;return i.end<=n?o&&r.push({title:_("watch"),action:"archive"}):i.start<=n?(e.catchup&&r.push({title:_("watch_start"),action:"archive"}),s.channel===e&&"archive"===s.mode?r.push({title:_("watch_live"),action:"live"}):s.channel===e&&t.hasVideo()||r.push({title:_("watch"),action:"live"})):i.program&&(be(e,i.start)?r.push({title:_("remind_del"),action:"unremind"}):r.push({title:_("remind_add"),action:"remind"})),r}function ri(t,e,i){var n=[],s=t.isFavorite(e);n.push({title:_(s?"favorites_del":"favorites_add"),action:"ca:fav"});var r=""===i;if(s&&r&&t.favorites.length>1){var o=t.favorites.indexOf(e.key),a=t.favorites.length-1;o>0&&(n.push({title:_("favorites_move_top"),action:"ca:favmove",to:0}),n.push({title:_("favorites_move_up"),action:"ca:favmove",to:o-1})),o<a&&(n.push({title:_("favorites_move_down"),action:"ca:favmove",to:o+1}),n.push({title:_("favorites_move_end"),action:"ca:favmove",to:a}))}r&&t.favorites.length&&n.push({title:_("favorites_clear"),action:"ca:favclear"}),n.push({title:_("hide_channel"),action:"ca:hide"});var l=t.locked.channels.indexOf(e.key)>=0;return n.push({title:_(l?"unlock_channel":"lock_channel"),action:l?"ca:unlock":"ca:lock"}),oi(t,i).forEach(function(t){return n.push(t)}),n.push({title:_("adaptive_sort"),checkbox:!0,checked:k("adaptive_sort",!1),action:"ca:adaptive"}),n}function oi(t,e){var i=[];if(null!=e&&""!==e){i.push({title:_("hide_group"),subtitle:e,action:"ca:hidegroup"});var n=t.isGroupLocked(e);i.push({title:_(n?"unlock_group":"lock_group"),subtitle:e,action:n?"ca:unlockgroup":"ca:lockgroup"})}return t.hiddenCount()&&i.push({title:_("hidden_list"),subtitle:String(t.hiddenCount()),action:"ca:hidden"}),i}function ai(t){return t&&"string"==typeof t.action&&0===t.action.indexOf("ca:")}function li(t,e){var i=e.catalog,n=e.ch,s=e.groupKey;switch(t.action){case"ca:fav":return i.toggleFavorite(n),ci(e);case"ca:favmove":return i.moveFavorite(n,t.to),ci(e);case"ca:favclear":return i.clearFavorites(),ci(e);case"ca:hide":return i.hideChannel(n),Lampa.Noty.show(_("hidden_done")),ci(e);case"ca:hidegroup":return i.hideGroup(s),Lampa.Noty.show(_("hidden_done")),ci(e);case"ca:hidden":return function(t){var e=t.catalog,i=e.hidden.groups.map(function(t){return{title:t.title,subtitle:_("category"),type:"group",key:t.key}}).concat(e.hidden.channels.map(function(t){return{title:t.name,subtitle:_("channel"),type:"channel",key:t.key}}));Lampa.Select.show({title:_("hidden_list"),items:i,onSelect:function(i){e.unhide(i.type,i.key),Lampa.Noty.show(_("unhidden_done")),ci(t)},onBack:function(){return t.restore()}})}(e);case"ca:lock":case"ca:lockgroup":return Mt()?("ca:lock"===t.action?i.setLocked("channel",n.key,!0):i.setLocked("group",s,!0),Lampa.Noty.show(_("locked_done")),ci(e)):(Lampa.Noty.show(_("parental_off")),e.restore());case"ca:unlock":case"ca:unlockgroup":return St(function(){"ca:unlock"===t.action?i.setLocked("channel",n.key,!1):i.setLocked("group",s,!1),ci(e)},function(){return e.restore()});default:e.restore()}}function hi(t,e){"ca:adaptive"===t.action&&(w("adaptive_sort",!!t.checked),e.catalog.applyView(),e.sorted=!0)}function ci(t){t.restore(),t.changed()}var ui={ar:[["المشغّل",[["← / →","القناة السابقة / التالية في التصنيف (في الأرشيف: تقديم وإرجاع)"],["PG+ / PG−","القناة التالية / السابقة"],["0–9","القناة بالرقم؛ وعلى اليسار تلميحات للرقم التالي"],["OK","دليل البرامج؛ وعند فتح لوحة المعلومات: إيقاف مؤقت / متابعة"],["استمرار OK","قائمة القناة"],["↓","لوحة المعلومات؛ ومرة أخرى: وصف البرنامج"],["استمرار ↓","القنوات الأخيرة"],["↑","البرامج والأرشيف (أو القنوات الأخيرة حسب الإعدادات)؛ وعند فتح لوحة المعلومات: طيّ الوصف أو إغلاقه"],["استمرار ↑","التذكيرات"],["⏯ ⏪ ⏩","إيقاف مؤقت وتقديم وإرجاع (ومن البث المباشر إلى الأرشيف)"],["رجوع مرتين","العودة إلى صفحة القنوات"]]],["دليل البرامج",[["↑ / ↓","القناة"],["← / →","التصنيف"],["استمرار ←","البرامج والأرشيف"],["استمرار →","الدخول إلى شبكة البرامج"],["OK / استمرار OK","مشاهدة / قائمة القناة"],["داخل الشبكة","الأسهم للبرامج، وOK لبطاقة البرنامج، ورجوع للقنوات"],["رجوع","إغلاق الدليل"]]],["البرامج والأرشيف",[["↑ / ↓","البرنامج"],["→","إلى التواريخ: ↑/↓ لليوم، و← للعودة إلى القائمة"],["OK","الماضي: الأرشيف، والحاضر: مباشر، والقادم: بطاقة"],["استمرار OK","بطاقة البرنامج (مشاهدة من البداية، ذكّرني)"]]],["بطاقة البرنامج",[["← / →","الأزرار"],["↑ / ↓","تمرير الوصف"],["OK","تنفيذ الزر"]]],["التذكيرات",[["«ذكّرني»","من بطاقة برنامج قادم"],["نافذة التذكير","«مشاهدة»، «تأجيل 5 دقائق»، «إغلاق»"]]],["صفحة القناة",[["OK","مشاهدة القناة"],["استمرار OK","قائمة القناة: المفضلة وترتيبها، الإخفاء، القفل"],["↑ من الصف الأول","زر «التصنيفات»"],["استمرار OK في «التصنيفات»","إخفاء / قفل التصنيف"]]]],ru:[["Плеер",[["← / →","Предыдущий / следующий канал категории (в архиве — перемотка)"],["PG+ / PG−","Следующий / предыдущий канал"],["0–9","Канал по номеру; слева подсказки для следующей цифры"],["OK","ТВ-гид; при открытой инфопанели — пауза / продолжить"],["удерж. OK","Меню канала"],["↓","Инфопанель; ещё раз — описание передачи"],["удерж. ↓","Недавние каналы"],["↑","Программа и архив канала (в настройках — недавние каналы); при открытой инфопанели — свернуть описание / закрыть"],["удерж. ↑","Напоминания"],["⏯ ⏪ ⏩","Пауза, перемотка (из эфира — уход в архив)"],["Назад ×2","Выход на страницу каналов"]]],["ТВ-гид",[["↑ / ↓","Канал"],["← / →","Категория"],["удерж. ←","Программа и архив канала"],["удерж. →","Перейти в сетку программы"],["OK / удерж. OK","Смотреть / меню канала"],["В сетке","Стрелки — по передачам, OK — карточка передачи, Назад — к списку каналов"],["Назад","Закрыть гид"]]],["Программа и архив",[["↑ / ↓","Передача"],["→","К датам: ↑/↓ — день, ← — обратно в список"],["←","К вкладкам Архив / Напоминания: ↑/↓ — переключить, → — обратно в список"],["OK","Прошедшая — из архива, текущая — эфир, будущая — карточка"],["удерж. OK","Карточка передачи («Смотреть сначала», «Напомнить»)"]]],["Карточка передачи",[["← / →","Кнопки"],["↑ / ↓","Прокрутка описания"],["OK","Действие кнопки"]]],["Напоминания",[["«Напомнить»","В карточке будущей передачи"],["Окно напоминания","«Смотреть», «Отложить на 5 мин», «Закрыть»"]]],["Страница каналов",[["OK","Смотреть канал"],["удерж. OK","Меню канала: избранное и его порядок, скрыть, заблокировать"],["↑ из первого ряда","Кнопка «Категории»"],["удерж. OK в «Категориях»","Скрыть / заблокировать категорию"]]]],uk:[["Плеєр",[["← / →","Попередній / наступний канал категорії (в архіві — перемотування)"],["PG+ / PG−","Наступний / попередній канал"],["0–9","Канал за номером; ліворуч підказки для наступної цифри"],["OK","ТВ-гід; при відкритій інфопанелі — пауза / продовжити"],["утрим. OK","Меню каналу"],["↓","Інфопанель; ще раз — опис передачі"],["утрим. ↓","Нещодавні канали"],["↑","Програма та архів каналу (у налаштуваннях — нещодавні канали); при відкритій інфопанелі — згорнути опис / закрити"],["утрим. ↑","Нагадування"],["⏯ ⏪ ⏩","Пауза, перемотування (з ефіру — перехід в архів)"],["Назад ×2","Вихід на сторінку каналів"]]],["ТВ-гід",[["↑ / ↓","Канал"],["← / →","Категорія"],["утрим. ←","Програма та архів каналу"],["утрим. →","Перейти в сітку програми"],["OK / утрим. OK","Дивитися / меню каналу"],["У сітці","Стрілки — по передачах, OK — картка передачі, Назад — до списку каналів"],["Назад","Закрити гід"]]],["Програма та архів",[["↑ / ↓","Передача"],["→","До дат: ↑/↓ — день, ← — назад до списку"],["OK","Минула — з архіву, поточна — ефір, майбутня — картка"],["утрим. OK","Картка передачі («Дивитися спочатку», «Нагадати»)"]]],["Картка передачі",[["← / →","Кнопки"],["↑ / ↓","Прокручування опису"],["OK","Дія кнопки"]]],["Нагадування",[["«Нагадати»","У картці майбутньої передачі"],["Вікно нагадування","«Дивитися», «Відкласти на 5 хв», «Закрити»"]]],["Сторінка каналів",[["OK","Дивитися канал"],["утрим. OK","Меню каналу: обране та його порядок, приховати, заблокувати"],["↑ з першого ряду","Кнопка «Категорії»"],["утрим. OK у «Категоріях»","Приховати / заблокувати категорію"]]]],be:[["Плэер",[["← / →","Папярэдні / наступны канал катэгорыі (у архіве — перамотка)"],["PG+ / PG−","Наступны / папярэдні канал"],["0–9","Канал па нумары; злева падказкі для наступнай лічбы"],["OK","ТБ-гід; пры адкрытай інфапанэлі — паўза / працягнуць"],["утрым. OK","Меню канала"],["↓","Інфапанэль; яшчэ раз — апісанне перадачы"],["утрым. ↓","Нядаўнія каналы"],["↑","Праграма і архіў канала (у наладах — нядаўнія каналы); пры адкрытай інфапанэлі — згарнуць апісанне / закрыць"],["утрым. ↑","Напаміны"],["⏯ ⏪ ⏩","Паўза, перамотка (з эфіру — у архіў)"],["Назад ×2","Выхад на старонку каналаў"]]],["ТБ-гід",[["↑ / ↓","Канал"],["← / →","Катэгорыя"],["утрым. ←","Праграма і архіў канала"],["утрым. →","Перайсці ў сетку праграмы"],["OK / утрым. OK","Глядзець / меню канала"],["У сетцы","Стрэлкі — па перадачах, OK — картка перадачы, Назад — да спісу каналаў"],["Назад","Закрыць гід"]]],["Праграма і архіў",[["↑ / ↓","Перадача"],["→","Да дат: ↑/↓ — дзень, ← — назад да спісу"],["OK","Мінулая — з архіва, бягучая — эфір, будучая — картка"],["утрым. OK","Картка перадачы («Глядзець з пачатку», «Нагадаць»)"]]],["Картка перадачы",[["← / →","Кнопкі"],["↑ / ↓","Пракрутка апісання"],["OK","Дзеянне кнопкі"]]],["Напаміны",[["«Нагадаць»","У картцы будучай перадачы"],["Акно напаміну","«Глядзець», «Адкласці на 5 хв», «Закрыць»"]]],["Старонка каналаў",[["OK","Глядзець канал"],["утрым. OK","Меню канала: абранае і яго парадак, схаваць, заблакаваць"],["↑ з першага рада","Кнопка «Катэгорыі»"],["утрым. OK у «Катэгорыях»","Схаваць / заблакаваць катэгорыю"]]]],en:[["Player",[["← / →","Previous / next channel in category (seek in archive)"],["PG+ / PG−","Next / previous channel"],["0–9","Channel by number; hints for the next digit on the left"],["OK","TV guide; pause / resume while the info panel is open"],["hold OK","Channel menu"],["↓","Info panel; again — program description"],["hold ↓","Recent channels"],["↑","Schedule & archive (or recent channels — see settings); with the info panel open — collapse / close it"],["hold ↑","Reminders"],["⏯ ⏪ ⏩","Pause, seek (from live — into the archive)"],["Back ×2","Back to the channel page"]]],["TV guide",[["↑ / ↓","Channel"],["← / →","Category"],["hold ←","Schedule & archive"],["hold →","Into the program grid"],["OK / hold OK","Watch / channel menu"],["In the grid","Arrows — programs, OK — program card, Back — to channels"],["Back","Close the guide"]]],["Schedule & archive",[["↑ / ↓","Program"],["→","To dates: ↑/↓ — day, ← — back to the list"],["OK","Past — archive, current — live, future — card"],["hold OK",'Program card ("Watch from start", "Remind me")']]],["Program card",[["← / →","Buttons"],["↑ / ↓","Scroll description"],["OK","Button action"]]],["Reminders",[['"Remind me"',"In an upcoming program card"],["Reminder window",'"Watch", "Snooze 5 min", "Close"']]],["Channel page",[["OK","Watch channel"],["hold OK","Channel menu: favorites and their order, hide, lock"],["↑ from the first row",'"Categories" button'],['hold OK in "Categories"',"Hide / lock category"]]]]},pi=function(t){function n(n,s){var r,o=Lampa.Storage.get("language","ru"),a=ui.ar||ui[o]||ui.ru;return(r=t.call(this,n,"tvp-help",'<div class="tvp-popup__box tvp-help__box"><div class="tvp-popup__head"><div class="tvp-popup__title">'+T(_("controls_title"))+'</div><div class="tvp-popup__sub">'+T(e+" "+i)+'</div></div><div class="tvp-help__body">'+a.map(function(t){return'<div class="tvp-help__section">'+T(t[0])+"</div>"+t[1].map(function(t){return'<div class="tvp-help__row"><div class="tvp-help__key">'+T(t[0])+'</div><div class="tvp-help__text">'+T(t[1])+"</div></div>"}).join("")}).join("")+"</div></div>")||this).onClose=s,r.body=r.el.querySelector(".tvp-help__body"),r}he(n,t);var s=n.prototype;return s.scrollBy=function(t){var e=this.body.clientHeight;this.body.scrollTop=C(this.body.scrollTop+e*t,0,Math.max(0,this.body.scrollHeight-e))},s.key=function(t){"down"===t?this.scrollBy(.35):"up"===t?this.scrollBy(-.35):"pgdown"===t?this.scrollBy(.9):"pgup"===t&&this.scrollBy(-.9)},s.enter=function(){this.back()},s.back=function(){this.onClose()},n}(ue);function di(t){var e=new pi(t.root,function(){return t.remove(e)});t.push(e)}function vi(e,i,n){var s=e.state,r=e.catalog,o=s.channel===i,a=o?e.position():B(),l=e.epg(i).at(a),h=[];n.guide&&h.push({title:_("watch"),action:"play"}),h.push({title:_("about_program"),action:"details"}),i.catchup&&(l&&l.start<=B()&&B()<l.end&&h.push({title:_("watch_start"),action:"restart"}),h.push({title:_("archive"),subtitle:i.catchup.days+" "+_("days"),action:"archive"})),o&&"archive"===s.mode&&h.push({title:_("watch_live"),action:"live"}),n.guide||(h.push({title:_("view_grid"),action:"guide"}),h.push({title:_("history"),action:"history"})),h.push({title:_("reminders"),action:"reminders"}),l&&h.push({title:_("search_lampa"),subtitle:l.title,action:"search"});var c=null!=n.groupKey?n.groupKey:s.groupKey,u={catalog:r,ch:i,groupKey:c,restore:function(){return e.toggle()},changed:function(){return e.catalogChanged(i)}};ri(r,i,c).forEach(function(t){return h.push(t)});var p=y("view","grid");h.push({title:_("view"),subtitle:_("list"===p?"view_list":"view_grid"),action:"view",separator:!1});var d=e.callbacks.lists?e.callbacks.lists():[];if(d.length>1){var v=d.filter(function(t){return t.id===e.list.id})[0];h.push({title:_("playlist"),subtitle:v?v.title:"",action:"lists"})}h.push({title:_("controls_title"),action:"help"}),h.push({title:_("reload"),action:"reload"}),h.push({title:_("open_settings"),action:"settings"});var f=function(){e.toggle(),u.sorted&&u.changed()};Lampa.Select.show({title:i.num+". "+i.name,items:h,onBack:f,onCheck:function(t){return hi(t,u)},onSelect:function(r){if(ai(r))return li(r,u);switch(r.action){case"play":e.toggle(),e.playChannel(i,{groupKey:n.groupKey});break;case"details":e.toggle(),e.openDetails(i,l?{start:l.start,end:l.end,title:l.title,program:l}:re([],a));break;case"restart":e.toggle(),e.playArchive(i,l.start,l);break;case"archive":e.toggle(),e.openArchive(i);break;case"live":e.toggle(),e.playChannel(i,{groupKey:s.groupKey});break;case"guide":e.openGuide();break;case"history":e.toggle(),e.openHistory();break;case"help":e.toggle(),di(e);break;case"reminders":e.toggle(),e.openReminders(i);break;case"search":var o=Rt(l.title);e.exit(function(){return Lampa.Search.open({input:o})});break;case"view":var h="list"===p?"grid":"list";w("view",h),e.guide.setView(h),e.toggle();break;case"lists":!function(t,e){Lampa.Select.show({title:_("playlist"),items:e.map(function(e){return{title:e.title,selected:e.id===t.list.id,id:e.id}}),onSelect:function(e){if(e.id===t.list.id)return t.toggle();t.exit(function(){return t.callbacks.switchList&&t.callbacks.switchList(e.id)})},onBack:function(){return t.toggle()}})}(e,d);break;case"reload":e.exit(function(){return e.callbacks.reload&&e.callbacks.reload()});break;case"settings":e.exit(function(){Lampa.Controller.toggle("settings"),Lampa.Settings&&Lampa.Settings.create&&Lampa.Settings.create(t)});break;default:f()}}})}var fi=t+"_tv",mi=30,gi=30,_i=120,yi=600,wi=100,bi=700,ki=function(){function t(t,e){this.list=t,this.callbacks=e||{},this.catalog=null,this.opened=!1,this.layers=[],this.state={channel:null,groupKey:null,mode:"live",archive:null,size:null,error:!1},this.seek=null,this.pending=null,this.numBuf="",this.backTime=0}var i=t.prototype;return i.open=function(t,e){var i=this;e=e||{},this.catalog=t,this.opened=!0,je(this),window.tvpDebug&&(window.tvpDebug.app=this),this.root=document.createElement("div"),this.root.className="tvp tvp--novideo"+(this.isTouch()?" tvp--touch":"")+(R()?"":" tvp--noanim"),this.root.innerHTML='<div class="tvp__tap"></div><div class="tvp-osd"></div>',document.body.appendChild(this.root),$("body").addClass("tvp-open"),this.osd=this.root.querySelector(".tvp-osd"),this.info=new ae(this.root,{prev:function(){return i.switchRelative(-1)},next:function(){return i.switchRelative(1)},guide:function(){return i.openGuide()},menu:function(){return i.openMenu(i.state.channel)},history:function(){return i.openHistory()},pause:function(){return i.togglePause()},more:function(){return i.expandInfo()}}),this.carousel=new le(this.root),this.info.onHide=function(){clearTimeout(i.carouselTimer),i.carousel.hide()},this.guide=new ze(this.root,this),this.guide.setView(y("view","grid")),this.bridge=new ee,this.bridge.listener.follow("ready",function(){return i.onPlayerReady()}),this.bridge.listener.follow("external",function(){return i.onExternal()}),this.bridge.listener.follow("closed",function(){return i.onPlayerClosed()}),this.bridge.listener.follow("time",function(t){return i.onTime(t)}),this.bridge.listener.follow("size",function(t){i.state.size=t}),this.bridge.listener.follow("error",function(t){if(t.fatal){var e=i.state;if("archive"===e.mode&&e.archive&&null!=e.archive.base&&Date.now()-(i.archiveRetry||0)>15e3)return i.archiveRetry=Date.now(),i.restorePosition(i.position());e.error=!0,i.updateInfo(!0)}}),this.bridge.listener.follow("loaded",function(){i.state.error=!1}),this.bridge.listener.follow("ended",function(){return i.onEnded()}),this.keys=new ne(function(){return i.opened&&Lampa.Controller.enabled().name===fi},function(){return i.top()}),this.onEpg=function(){return i.info.visible&&i.updateInfo()},jt.follow("update",this.onEpg),this.ticker=setInterval(function(){i.info.visible&&i.updateInfo(),i.watchArchive(),i.checkArchiveLive()},1e3),this.guardContent(),this.bindTap(),this.registerController();var n=e.playKey?t.byKey[e.playKey]:null,s=n||t.lastChannel();e.playKey&&!n&&Lampa.Noty.show(_("channel_missing")),s?this.playChannel(s,{groupKey:null!=e.groupKey?e.groupKey:y("last_group"+this.list.id,null)}):this.openGuide(),this.toggle()},i.guardContent=function(){var t=this,i=this.originalToggle=Lampa.Controller.toggle;this.guardedToggle=Lampa.Controller.toggle=function(n){return t.opened&&"content"===n?(console.log(e,"blocked Controller.toggle(content)",(new Error).stack),i.call(this,fi)):i.apply(this,arguments)}},i.isTouch=function(){return!(Lampa.Platform&&Lampa.Platform.tv&&Lampa.Platform.tv())&&(!(!Lampa.Utils.isTouchDevice||!Lampa.Utils.isTouchDevice())||("ontouchstart"in window||(navigator.maxTouchPoints||0)>0))},i.registerController=function(){var t=this,e=function(){return t.top()};Lampa.Controller.add(fi,{invisible:!0,toggle:function(){},up:function(){},down:function(){},left:function(){},right:function(){},enter:function(){return t.opened&&e().enter()},long:function(){return t.opened&&e().long()},back:function(){return t.opened&&t.back()},playpause:function(){return t.media("playpause")},play:function(){return t.media("play")},pause:function(){return t.media("pause")},stop:function(){return t.media("stop")},rewindForward:function(){return t.media("forward")},rewindBack:function(){return t.media("back")},info:function(){return t.toggleInfo()}})},i.toggle=function(){this.opened&&Lampa.Controller.toggle(fi)},i.exit=function(t){this.opened&&(this.destroy(),this.callbacks.onExit?this.callbacks.onExit(t):t&&t())},i.destroy=function(){var t=this;this.opened&&(this.opened=!1,je(null),clearInterval(this.ticker),clearTimeout(this.switchTimer),clearTimeout(this.seekTimer),this.stopSeekHold(),clearTimeout(this.numTimer),clearTimeout(this.carouselTimer),clearTimeout(this.scoreTimer),this.carousel.destroy(),jt.remove("update",this.onEpg),Lampa.Controller.toggle===this.guardedToggle&&(Lampa.Controller.toggle=this.originalToggle),this.keys.destroy(),this.layers.forEach(function(e){return e.destroy&&e!==t.guide&&e.destroy()}),this.layers=[],this.guide.destroy(),this.info.destroy(),this.bridge.destroy(),this.root.parentNode&&this.root.parentNode.removeChild(this.root),$("body").removeClass("tvp-open"))},i.top=function(){return this.layers.length?this.layers[this.layers.length-1]:this.playerLayer()},i.push=function(t){this.layers.push(t)},i.remove=function(t){var e=this.layers.indexOf(t);e>=0&&this.layers.splice(e,1),t.destroy&&t!==this.guide&&t.destroy()},i.playerLayer=function(){if(this._playerLayer)return this._playerLayer;var t=this;return this._playerLayer={hasLong:function(t){return"up"===t||"down"===t},keyUp:function(e){"left"!==e&&"right"!==e||t.seekKeyUp()},key:function(e,i,n){if("digit"===e)return t.digit(n);if(i&&"down"===e)return t.openHistory();if(i&&"up"===e)return t.openReminders();var s=t.state,r="archive"===s.mode&&s.channel&&s.channel.catchup;return"left"===e?r?t.seekStep(-1):t.switchRelative(-1):"right"===e?r?t.seekStep(1):t.switchRelative(1):"pgup"===e?t.switchRelative(1):"pgdown"===e?t.switchRelative(-1):"up"===e?t.info.visible&&t.info.more?t.info.collapse():t.info.visible&&t.info.sticky?t.info.hide():t.upAction():void("down"===e&&(t.info.visible&&t.info.sticky?t.info.more||t.expandInfo():t.showInfo(!0)))},enter:function(){return t.numBuf?t.applyNumber():t.info.visible&&t.info.sticky?t.togglePause():void t.openGuide()},long:function(){return t.openMenu(t.state.channel)},back:function(){return t.playerBack()}},this._playerLayer},i.back=function(){var t=this.top();t.back&&t.back()},i.playerBack=function(){return this.numBuf?this.cancelNumber():this.seek?this.cancelSeek():this.info.visible&&this.info.more?this.info.collapse():this.info.visible&&this.info.sticky?this.info.hide():(this.info.visible&&this.info.hide(),void this.exitRequest())},i.exitRequest=function(){var t=Date.now();if(t-this.backTime<o)return this.backTime=0,this.exit();this.backTime=t,Lampa.Noty.show(_("exit_hint"))},i.hasVideo=function(){return!!this.state.channel&&this.bridge.inner},i.epg=function(t){return te(this.catalog,t)},i.position=function(){var t=this.state;if("archive"!==t.mode||!t.archive)return this.pauseInfo?this.pauseInfo.pos:B();var e=this.bridge.video();return this.bridge.inner&&e&&null!=t.archive.base?t.archive.start+Math.max(0,(e.currentTime||0)-t.archive.base):t.archive.start},i.bufferAhead=function(){var t=this.bridge.video();if(!t||!t.buffered)return 0;try{for(var e=0;e<t.buffered.length;e++)if(t.buffered.start(e)<=t.currentTime+.5&&t.buffered.end(e)>=t.currentTime)return t.buffered.end(e)-t.currentTime}catch(i){}return 0},i.groupKeyFor=function(t,e){var i=this.catalog.groupOf(t,null!=e?e:this.state.groupKey);return i?i.key:null},i.externalPlaylist=function(t,e){var i=this.catalog.group(e)||this.catalog.groupOf(t),n=i?i.channels:[t],s=Math.max(0,n.indexOf(t));return n.slice(s).concat(n.slice(0,s)).map(function(t){return{title:t.name,url:wt(t.url),thumbnail:t.logo,iptv:!0,tv:!0}})},i.playChannel=function(t,i){var n=this;i=i||{};var s=this.state;if(!i.unlocked&&t!==s.channel&&this.catalog.isLocked(t))return clearTimeout(this.switchTimer),this.pending=null,St(function(){n.toggle(),i.unlocked=!0,n.playChannel(t,i)},function(){if(!n.hasVideo())return n.exit();n.toggle(),n.updateInfo()});clearTimeout(this.switchTimer),this.pending=null,this.stopSeekHold(),this.seek=null,clearTimeout(this.seekTimer);var r,o=this.groupKeyFor(t,i.groupKey);if(this.watch=null,this.pauseInfo=null,t===s.channel&&null==i.archive&&"live"===s.mode&&this.hasVideo()&&!i.reload)return s.groupKey=o,this.closeGuide(!0),void this.showInfo();var a,l=null;if(null!=i.archive&&t.catchup){var h=bt(t.url,t.catchup.type,t.catchup.source);if(!h)return void Lampa.Noty.show(_("archive_unavailable"));var c=Math.floor(i.archive),u=C(B()-c,60,21600);i.program&&i.program.end>c&&(u=Math.max(u,Math.min(i.program.end,B())-c));var p=h;a=t.catchup.type,/^(flussonic|fs)/i.test(a||"")&&B()-c<21600&&(p=h.replace("${duration}","now")),r=wt(p,{start:c,duration:u}),l={start:c,base:null},console.log(e,"archive",t.name,r)}else r=wt(t.url);s.channel!==t&&(this.catalog.pushHistory(t),clearTimeout(this.scoreTimer),this.scoreTimer=setTimeout(function(){n.opened&&n.state.channel===t&&k("adaptive_sort",!1)&&n.catalog.addScore(t)},3e5)),s.channel=t,s.groupKey=o,s.mode=l?"archive":"live",s.archive=l,s.size=null,s.error=!1,w("last_group"+this.list.id,o),this.root.className=this.root.className.replace(" tvp--novideo",""),this.bridge.play({url:r,title:t.name,logo:t.logo,playlist:l?null:this.externalPlaylist(t,o)}),this.closeGuide(!0),this.showInfo()},i.playArchive=function(t,e,i){if(!t.catchup)return Lampa.Noty.show(_("archive_unavailable"));var n=B()-86400*t.catchup.days;if((e=Math.max(e,n))>=B()-30)return this.playChannel(t,{groupKey:this.state.channel===t?this.state.groupKey:null});this.playChannel(t,{archive:e,program:i,groupKey:this.state.channel===t?this.state.groupKey:null})},i.onPlayerReady=function(){this.opened&&(this.root.className=this.root.className.replace(" tvp--novideo",""),this.toggle())},i.onExternal=function(){this.root.className+=this.root.className.indexOf("tvp--novideo")<0?" tvp--novideo":"",this.info.hide(),this.openGuide()},i.onPlayerClosed=function(){this.opened&&(this.root.className.indexOf("tvp--novideo")<0&&(this.root.className+=" tvp--novideo"),this.openGuide(),this.toggle())},i.onTime=function(t){var e=this.state,i=e.archive;if("archive"===e.mode&&i){if(null==i.base&&t.current>0){var n=this.bridge.seekRange();i.base=n&&n.start<=t.current?n.start:this.bridge.isLiveLike()?t.current:0,t.current-i.base>15&&(this.watch=null,this.bridge.seek(i.base+.5))}null!=i.base&&!this.bridge.isLiveLike()&&t.duration>0&&t.current>=t.duration-.7&&this.onEnded()}},i.watchArchive=function(){var t=this.state;if("archive"===t.mode&&t.archive&&this.bridge.inner&&!this.seek){var i=this.bridge.currentTime(),n=Date.now(),s=this.watch;if(s&&!this.bridge.paused()){var r=(n-s.at)/1e3,o=i-s.ct;if(null!=t.archive.base&&o>r+5){var a=t.archive.start+Math.max(0,s.ct-t.archive.base)+r;return console.log(e,"stream jumped, restore position",a),this.watch=null,this.restorePosition(a)}s.ct=i,s.at=n,0!==o?s.moved=n:null!=t.archive.base&&n-s.moved>15e3&&n-(this.archiveRetry||0)>15e3&&(this.archiveRetry=n,s.moved=n,console.log(e,"archive stalled, continue from",this.position()),this.onEnded())}else this.watch={ct:i,at:n,moved:n}}},i.restorePosition=function(t){var e=this.state,i=e.channel;return i.catchup&&t<B()-30?this.playArchive(i,t):e.archive&&e.archive.timeshift?(e.mode="live",e.archive=null,this.updateInfo()):void this.playChannel(i,{groupKey:e.groupKey,reload:!0})},i.onEnded=function(){if("archive"===this.state.mode){var t=this.state.archive;t&&!t.continued&&(t.continued=!0,this.restorePosition(this.position()))}else this.state.channel&&this.hasVideo()&&this.playChannel(this.state.channel,{groupKey:this.state.groupKey,reload:!0})},i.checkArchiveLive=function(){"archive"===this.state.mode&&this.state.archive&&null!=this.state.archive.base&&this.position()>=B()-3&&(this.state.mode="live",this.state.archive=null)},i.switchRelative=function(t){var e=this,i=this.state,n=this.pending||i.channel;if(!n)return this.openGuide();var s=this.catalog.group(i.groupKey)||this.catalog.groupOf(n),r=s.channels,o=r.length;if(o){var l=r.indexOf(n);l<0&&(l=0);var h=(l+t+o)%o,c=r[h];this.pending=c,this.updateInfo(),this.info.show(),clearTimeout(this.carouselTimer),A(function(){return e.carousel.place(e.root.clientHeight-e.info.el.offsetTop+10)}),this.carousel.show(r,h,t),clearTimeout(this.switchTimer),this.switchTimer=setTimeout(function(){e.pending=null,e.playChannel(c,{groupKey:s.key}),e.carouselTimer=setTimeout(function(){return e.carousel.hide()},1500)},a)}},i.digit=function(t){var e=this;if(this.top()===this.guide){this.numBuf=(this.numBuf+t).substr(-4),this.showOsd();var i=this.catalog.byNum(parseInt(this.numBuf));return i&&this.guide.focusNumber(i.num),clearTimeout(this.numTimer),void(this.numTimer=setTimeout(function(){return e.cancelNumber()},h))}if(this.top()===this.playerLayer()){this.numBuf=(this.numBuf+t).substr(-4),this.showOsd(),clearTimeout(this.numTimer);var n=this.catalog.channels.length;parseInt(this.numBuf+"0")>n?this.numTimer=setTimeout(function(){return e.applyNumber()},300):this.numTimer=setTimeout(function(){return e.applyNumber()},h)}},i.showOsd=function(){var t=parseInt(this.numBuf)||0,e=this.catalog.byNum(t),i='<div class="tvp-osd__head"><span class="tvp-osd__num">'+T(this.numBuf)+"</span>"+(e?z(e)+'<span class="tvp-osd__name">'+T(e.name)+"</span>":'<span class="tvp-osd__name tvp-osd__name--none">—</span>')+"</div>",n=[];if(t>0&&this.numBuf.length<4)for(var s=10*t;s<=10*t+9;s++){var r=this.catalog.byNum(s);r&&n.push(r)}n.length&&(i+='<div class="tvp-osd__hints">'+n.map(function(t){return'<div class="tvp-osd__hint"><span class="tvp-osd__hint-num">'+t.num+"</span>"+z(t)+'<span class="tvp-osd__hint-name">'+T(t.name)+"</span></div>"}).join("")+"</div>"),this.osd.innerHTML=i,this.osd.className="tvp-osd tvp-osd--show"},i.applyNumber=function(){var t=this.catalog.byNum(parseInt(this.numBuf));this.cancelNumber(),t&&this.playChannel(t)},i.cancelNumber=function(){clearTimeout(this.numTimer),this.numBuf="",this.osd.className="tvp-osd"},i.seekStep=function(t){var e=this,i=this.state.channel;if(!i||!i.catchup)return this.showInfo();var n=Date.now(),s=this.seek||{target:this.position(),dir:0,last:0,released:!0,hold:null},r=s.dir===t&&!s.released&&n-s.last<bi;s.last=n,s.dir=t,s.released=!1,this.seek=s,clearTimeout(this.seekTimer),r?s.hold||this.startSeekHold():(this.stopSeekHold(),this.moveSeek(t*mi),this.seekTimer=setTimeout(function(){return e.applySeek()},l))},i.moveSeek=function(t){var e=this.state.channel,i=B();this.seek.target=C(this.seek.target+t,i-86400*e.catchup.days,i),this.updateInfo(),this.info.show()},i.startSeekHold=function(){var t=this,e=this.seek;e.hold={start:Date.now(),tick:Date.now()},this.seekTick=setInterval(function(){var i=Date.now();if(i-e.last>bi)return t.seekKeyUp();var n=Math.min(yi,gi+_i*(i-e.hold.start)/1e3);t.moveSeek(e.dir*n*(i-e.hold.tick)/1e3),e.hold.tick=i},wi)},i.stopSeekHold=function(){clearInterval(this.seekTick),this.seekTick=null,this.seek&&(this.seek.hold=null)},i.seekKeyUp=function(){var t=this,e=this.seek;e&&(e.released=!0,e.hold&&(this.stopSeekHold(),clearTimeout(this.seekTimer),this.seekTimer=setTimeout(function(){return t.applySeek()},l)))},i.applySeek=function(){var t=this.seek;if(this.stopSeekHold(),this.seek=null,t){var e=this.state,i=e.channel;if(t.target>=B()-30)return"live"!==e.mode&&this.playChannel(i,{groupKey:e.groupKey}),this.updateInfo();var n=this.bridge.seekRange();if("archive"===e.mode&&e.archive&&null!=e.archive.base&&n){var s=t.target-e.archive.start+e.archive.base;if(s>=n.start&&s<n.end-5)return this.watch=null,this.bridge.seek(s),this.updateInfo()}this.playArchive(i,t.target)}},i.cancelSeek=function(){clearTimeout(this.seekTimer),this.stopSeekHold(),this.seek=null,this.updateInfo()},i.media=function(t){var e=this;if(this.top()===this.playerLayer()&&this.hasVideo()){if("playpause"===t)this.togglePause();else if("play"===t)this.bridge.paused()&&this.togglePause();else if("pause"===t)!this.bridge.paused()&&this.togglePause();else if("forward"===t)this.seekStep(1);else if("back"===t)this.seekStep(-1);else if("stop"===t)return this.exitRequest();setTimeout(function(){return e.showInfo()},50)}},i.infoModel=function(){var t=this.state,e=this.pending||t.channel;if(!e)return null;var i=e===t.channel,n=i?this.position():B(),r=i&&this.seek?this.seek.target:null,o=null!=r?r:n,a=this.epg(e);a.need(o-s,o+10800);var l=a.at(o);return{channel:e,program:l,next:a.after(l?l.start:o),mode:i?t.mode:"live",position:n,ahead:i?this.bufferAhead():0,seek:r,size:i?t.size:null,paused:i&&this.bridge.inner&&this.bridge.paused(),error:i&&t.error}},i.updateInfo=function(t){var e=this.infoModel();e&&(this.info.update(e),this.info.more&&this.moreKey!==e.channel.id+":"+(e.program?e.program.start:"")&&this.expandInfo(),t&&this.showInfo())},i.showInfo=function(t){this.state.channel&&(this.updateInfo(),this.info.show(t?0:parseInt(b("info_timeout"))||5))},i.expandInfo=function(){var t=this,e=this.infoModel();if(e){var i=e.channel,n=e.program,s=i.id+":"+(n?n.start:"");this.moreKey=s;var r=[];n&&r.push(Q(n.start,n.end));var o={title:n?n.title:i.name,tags:r.join(" · "),text:n?n.desc:_("no_epg"),image:"",logo:z(i)};this.info.show(0),this.info.setMore(o),n&&Dt(n,function(e){e&&t.info.more&&t.moreKey===s&&(o.image=e.backdrop||e.poster,e.year&&r.push(e.year),e.vote&&r.push("★ "+e.vote),e.original&&e.original!==e.title&&r.push(e.original),o.tags=r.join(" · "),!e.overview||o.text&&!e.unique||(o.text=e.overview),t.info.setMore(o))})}},i.openReminders=function(t){this.push(ni(this,t||this.state.channel,1))},i.upAction=function(){"history"===b("up_action")?this.openHistory():this.openArchive(this.state.channel)},i.togglePause=function(){if(this.hasVideo()){var t=this.state;if(this.bridge.paused()){var e=this.pauseInfo;this.pauseInfo=null,e&&"live"===e.mode&&"live"===t.mode&&B()-e.pos>3&&(t.mode="archive",t.archive={start:e.pos,base:this.bridge.currentTime(),timeshift:!0}),this.watch=null,this.bridge.resume()}else this.pauseInfo={pos:this.position(),mode:t.mode},this.bridge.pause();this.updateInfo(),this.info.show(this.info.sticky?0:void 0)}},i.toggleInfo=function(){this.info.visible?this.info.hide():this.showInfo()},i.openGuide=function(t){var e=this;t=t||{},this.info.hide(),this.layers.indexOf(this.guide)<0&&(this.layers.slice().forEach(function(t){return e.remove(t)}),this.push(this.guide)),this.guide.open({channel:t.channel||this.state.channel,groupKey:null!=t.groupKey?t.groupKey:this.state.groupKey,zone:t.zone}),this.toggle()},i.closeGuide=function(t){var e=this;if(!(this.layers.indexOf(this.guide)<0)){if(!t&&!this.hasVideo())return this.exitRequest();this.layers.slice().reverse().forEach(function(t){t!==e.guide&&e.remove(t)}),this.remove(this.guide),this.guide.close()}},i.openHistory=function(){var t=function(t){var e,i=t.catalog.recent(t.state.channel),n=B(),r=function(e,i){var n=t.epg(e.channel).at(i);return e.sub=n?n.title:"",e.progress=n?J(n,i):null,e},o=i.map(function(e){return t.epg(e).need(n-s,n+3600),r({id:e.id,title:e.num+". "+e.name,logo:z(e),channel:e},n)}),a=function(){return t.remove(e)};return(e=new He(t.root,{title:_("history"),items:o,empty:_("history_empty"),onSelect:function(e){a(),t.playChannel(e.channel)},onLong:function(e){return t.openMenu(e.channel)},onBack:a})).own(jt,"update",function(){var t=B();e.setItems(o.map(function(e){return r(e,t)}))}),t.info.hide(),e}(this);t&&this.push(t)},i.openArchive=function(t){t&&this.push(ni(this,t,0))},i.openDetails=function(t,e){var i=this;if(t&&e){var n=new pe(this.root,{channel:t,program:e.program,buttons:si(this,t,e),onAction:function(s){i.remove(n),"archive"===s?i.playArchive(t,e.start,e.program):"remind"===s?(!function(t,e,i){be(e,i.start)||(ge().push({id:ye(e.key,i.start),listId:t.id,listTitle:t.title||"",chKey:e.key,chName:e.name,chNum:e.num,logo:e.logo||"",start:i.start,end:i.end,title:i.title||"",desc:i.desc||"",snooze:0}),_e())}(i.list,t,e.program),Lampa.Noty.show(_("remind_added"))):"unremind"===s?ke(ye(t.key,e.start)):"live"===s&&i.playChannel(t,{groupKey:i.guide.visible?i.guide.groupKey():null})},onBack:function(){return i.remove(n)}});this.push(n)}},i.openMenu=function(t,e){if(!t)return this.openGuide();vi(this,t,e||{})},i.catalogChanged=function(t){if(this.guide.visible){var e=this.guide.groupKey(),i=this.catalog.group(e);this.guide.open({channel:t,groupKey:i?e:null,zone:this.guide.zone})}},i.bindTap=function(){var t=this,e=this.root.querySelector(".tvp__tap"),i=null;e.addEventListener("click",function(){if(!i||!i.moved)return t.hasVideo()?void t.toggleInfo():t.openGuide()}),e.addEventListener("dblclick",function(){return t.openGuide()}),e.addEventListener("touchstart",function(t){var e=t.touches[0];i={x:e.clientX,y:e.clientY,moved:!1}}),e.addEventListener("touchmove",function(t){if(i){var e=t.touches[0];(Math.abs(e.clientX-i.x)>15||Math.abs(e.clientY-i.y)>15)&&(i.moved=!0)}}),e.addEventListener("touchend",function(e){if(i&&i.moved){var n=e.changedTouches[0],s=n.clientX-i.x,r=n.clientY-i.y;if(Math.abs(s)>Math.abs(r)&&Math.abs(s)>50){var o=s<0?1:-1;"archive"===t.state.mode?t.seekStep(o):t.switchRelative(o)}else r<-50?t.openGuide():r>50&&t.openHistory();setTimeout(function(){i=null},50)}})},t}();function xi(){var t=window.innerWidth;return t<=600?3:t<=1100?4:6}var Ti=function(){function t(t,e,i){var n=this;this.catalog=t,this.list=e,this.callbacks=i,this.channels=[],this.index=0,this.zone="grid",this.cols=xi(),this.rowH=0,this.epgAsked={},this.suspended=!1,this.html=$('<div class="tvp-chpage"></div>'),window.tvpDebug&&(window.tvpDebug.page=this),this.head=$('<div class="tvp-chpage__head"><div class="tvp-chpage__title"></div><div class="tvp-chpage__button selector" data-a="cats"><span class="tvp-chpage__button-ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 10H4c-1.1 0-2 .9-2 2s.9 2 2 2h16c1.1 0 2-.9 2-2s-.9-2-2-2zM4 8h12c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2s.9 2 2 2zm12 8H4c-1.1 0-2 .9-2 2s.9 2 2 2h12c1.1 0 2-.9 2-2s-.9-2-2-2z"/></svg></span>'+T(_("categories"))+"</div></div>"),this.listEl=document.createElement("div"),this.listEl.className="tvp-chpage__list",this.html.append(this.head).append(this.listEl),this.bindPointer(),this.head.find('[data-a="cats"]').on("hover:enter",function(){return n.selectGroup()}),this.onEpg=function(){n.suspended||(clearTimeout(n.epgTimer),n.epgTimer=setTimeout(function(){return n.updateEpg()},300))},jt.follow("update",this.onEpg),this.ticker=setInterval(function(){return!n.suspended&&n.updateEpg()},6e4),this.onResize=function(){clearTimeout(n.resizeTimer),n.resizeTimer=setTimeout(function(){!n.suspended&&n.channels.length&&((xi()!==n.cols||Math.abs(n.listHeight()-n.height)>2)&&n.createList())},300)},window.addEventListener("resize",this.onResize)}var e=t.prototype;return e.render=function(){return this.html},e.build=function(t,e){var i=this.catalog.groups(),n=this.catalog.group(t);n||(n=i[0]),this.group=n,w("last_group"+this.list.id,n?n.key:null),this.head.find(".tvp-chpage__title").html(T(this.list.title)+(n?" · <span>"+T(n.title)+'</span><span class="tvp-chpage__count">'+n.channels.length+"</span>":"")),this.channels=n?n.channels:[],this.epgAsked={};var s=e?this.channels.indexOf(e):-1;this.index=Math.max(0,s),this.createList()},e.listHeight=function(){var t=this.listEl.getBoundingClientRect().top;return Math.max(200,Math.round(window.innerHeight-t))},e.createList=function(t){var e=this;if(this.hl&&this.hl.destroy(),this.hl=null,this.listEl.innerHTML="",this.cols=xi(),this.channels.length){if(this.height=this.listHeight(),t)this.rowH=t;else{var i=this.makeRow(0);i.style.visibility="hidden",this.listEl.appendChild(i),this.rowH=i.offsetHeight||200,this.listEl.removeChild(i)}var n=Math.ceil(this.channels.length/this.cols);this.hl=Oe.create(this.listEl,{itemHeight:this.rowH,total:n,height:this.height,scrollerTagName:"div",rowClassName:"tvp-chpage__vrow",generate:function(t){return e.makeRow(t)},afterRender:function(){return e.checkRowHeight()}}),this.scrollToFocus(!0),this.needEpg(this.index)}else this.listEl.innerHTML='<div class="tvp-guide__empty">'+T(_("empty_group"))+"</div>"},e.checkRowHeight=function(){var t=this;this.rowCheck||(this.rowCheck=!0,A(function(){t.rowCheck=!1;var e=t.listEl.querySelector(".tvp-chpage__row"),i=e?e.offsetHeight:0;t.hl&&i&&Math.abs(i-t.rowH)>1&&t.createList(i)}))},e.makeRow=function(t){var e=document.createElement("div");e.className="tvp-chpage__row";for(var i="",n=B(),s=0;s<this.cols;s++){var r=t*this.cols+s,o=this.channels[r];if(!o)break;var a=this.epgAsked[r]?te(this.catalog,o).at(n):null;i+='<div class="tvp-card'+(r===this.index&&"grid"===this.zone?" focus":"")+'" data-i="'+r+'"><div class="tvp-card__view">'+z(o,"tvp-card__logo")+'<div class="tvp-card__icons">'+(this.catalog.isLocked(o)?Ie:"")+(this.catalog.isFavorite(o)?Ce:"")+(o.catchup?Me:"")+'</div><div class="tvp-card__num">'+o.num+'</div></div><div class="tvp-card__name">'+T(o.name)+'</div><div class="tvp-card__epg'+(a?" tvp-card__epg--show":"")+'"><div class="tvp-card__epg-title">'+(a?T(q(a.start)+" "+a.title):"")+'</div><div class="tvp-bar"><div class="tvp-bar__value" style="width:'+Math.round(J(a,n))+'%"></div></div></div></div>'}return e.innerHTML=i,e},e.cardEl=function(t){return this.listEl.querySelector('.tvp-card[data-i="'+t+'"]')},e.scrollToFocus=function(t){if(this.rowH){var e=Math.floor(this.index/this.cols)*this.rowH,i=this.listEl.scrollTop,n=i;(t||e<i||e+this.rowH>i+this.height)&&(n=e-Math.max(0,(this.height-this.rowH)/2)),(n=C(n,0,Math.max(0,Math.ceil(this.channels.length/this.cols)*this.rowH-this.height)))!==i&&(this.listEl.scrollTop=n)}},e.setFocus=function(t){if(!(t<0||t>=this.channels.length)){var e=this.cardEl(this.index);e&&(e.className="tvp-card"),this.index=t;var i=this.cardEl(t);i&&"grid"===this.zone&&(i.className="tvp-card focus"),this.scrollToFocus(!1),this.needEpg(t)}},e.needEpg=function(t){for(var e=B(),i=Math.max(0,t-18),n=Math.min(this.channels.length,t+18+1),r=!1,o=i;o<n;o++)this.epgAsked[o]||(this.epgAsked[o]=!0,r=!0,te(this.catalog,this.channels[o]).need(e-s,e+3600));r&&this.onEpg()},e.updateEpg=function(){for(var t=B(),e=this.listEl.querySelectorAll(".tvp-card"),i=0;i<e.length;i++){var n=e[i],s=parseInt(n.getAttribute("data-i"));if(this.epgAsked[s]){var r=te(this.catalog,this.channels[s]).at(t),o=n.lastChild,a=r?q(r.start)+" "+r.title:"",l=Math.round(J(r,t))+"%",h="tvp-card__epg"+(r?" tvp-card__epg--show":"");o.className!==h&&(o.className=h),o.firstChild.textContent!==a&&(o.firstChild.textContent=a);var c=o.lastChild.firstChild;c.style.width!==l&&(c.style.width=l)}}},e.selectGroup=function(){var t=this,e=this.group?this.group.key:null,i=function(){return t.selectGroup()},n=this.catalog.groups().map(function(i){return{title:i.title+(t.catalog.isGroupLocked(i.key)?" · "+_("locked_short"):""),subtitle:String(i.channels.length),key:i.key,selected:i.key===e}});this.catalog.hiddenCount()&&n.push({title:_("hidden_list"),subtitle:String(this.catalog.hiddenCount()),action:"ca:hidden"});var s=function(n){return{catalog:t.catalog,groupKey:n,restore:function(){return t.focus()},changed:function(){t.build(e),i()}}};Lampa.Select.show({title:_("categories"),items:n,onSelect:function(e){if(ai(e))return li(e,s(null));t.zone="grid",t.build(e.key),t.focus()},onLong:function(e){if(null!=e.key){var n=s(e.key);Lampa.Select.show({title:e.key,items:oi(t.catalog,e.key).filter(function(t){return"ca:hidden"!==t.action}),onSelect:function(t){return li(t,n)},onBack:i})}},onBack:function(){return t.focus()}})},e.menu=function(t){var e=this,i=this.group?this.group.key:null,n={catalog:this.catalog,ch:t,groupKey:i,restore:function(){return e.focus()},changed:function(){return e.build(i,t)}};Lampa.Select.show({title:t.num+". "+t.name,items:[{title:_("watch"),action:"play"}].concat(ri(this.catalog,t,i)),onCheck:function(t){return hi(t,n)},onSelect:function(s){if("play"===s.action)return e.callbacks.onPlay(t,i);li(s,n)},onBack:function(){n.sorted&&n.changed(),e.focus()}})},e.play=function(){var t=this.channels[this.index];t&&this.callbacks.onPlay(t,this.group.key)},e.toHead=function(){this.zone="head",this.setFocus(this.index),Lampa.Controller.collectionSet(this.head),Lampa.Controller.collectionFocus(!1,this.head)},e.toGrid=function(){this.zone="grid",this.head.find(".focus").removeClass("focus"),this.setFocus(this.index)},e.focus=function(t){if(t){var e=this.channels.indexOf(t);e>=0&&this.setFocus(e)}var i=this,n=function(){return i.cols};Lampa.Controller.add("content",{toggle:function(){"head"===i.zone?i.toHead():i.toGrid()},left:function(){if("head"===i.zone)return Navigator.canmove("left")?Navigator.move("left"):Lampa.Controller.toggle("menu");i.index%n()>0?i.setFocus(i.index-1):Lampa.Controller.toggle("menu")},right:function(){if("head"===i.zone)return Navigator.canmove("right")&&Navigator.move("right");i.index%n()<n()-1&&i.index+1<i.channels.length&&i.setFocus(i.index+1)},up:function(){if("head"===i.zone)return Lampa.Controller.toggle("head");i.index-n()>=0?i.setFocus(i.index-n()):i.toHead()},down:function(){if("head"===i.zone)return i.toGrid();var t=i.channels.length;i.index+n()<t?i.setFocus(i.index+n()):Math.floor(i.index/n())<Math.floor((t-1)/n())&&i.setFocus(t-1)},enter:function(){if("head"===i.zone)return i.selectGroup();i.play()},long:function(){var t=i.channels[i.index];"grid"===i.zone&&t&&i.menu(t)},back:function(){return i.callbacks.onBack()}}),Lampa.Controller.toggle("content")},e.bindPointer=function(){var t=this,e=function(e){var i=O(e,"data-i",t.listEl);return i?parseInt(i.value):-1},i=null,n=!1;this.listEl.addEventListener("click",function(i){var s=e(i.target);s<0||n||(t.zone="grid",t.setFocus(s),t.play())}),this.listEl.addEventListener("mouseover",function(i){var n=e(i.target);n>=0&&n!==t.index&&"grid"===t.zone&&t.setFocus(n)}),this.listEl.addEventListener("contextmenu",function(i){var n=e(i.target);n<0||(i.preventDefault(),t.setFocus(n),t.menu(t.channels[n]))}),this.listEl.addEventListener("touchstart",function(s){n=!1;var r=e(s.target);clearTimeout(i),r>=0&&(i=setTimeout(function(){n=!0,t.setFocus(r),t.menu(t.channels[r])},650))});var s=function(){return clearTimeout(i)};this.listEl.addEventListener("touchmove",s),this.listEl.addEventListener("touchend",s)},e.suspend=function(){this.suspended=!0,this.hl&&this.hl.destroy(),this.hl=null,this.listEl.innerHTML="",this.html.css("display","none")},e.resume=function(t){this.suspended=!1,this.html.css("display",""),this.zone="grid",this.catalog.applyView();var e=this.group?this.group.key:null;this.build(e,t&&this.catalog.group(e)&&this.catalog.group(e).channels.indexOf(t)>=0?t:this.channels[this.index]),this.updateEpg()},e.destroy=function(){clearTimeout(this.epgTimer),clearTimeout(this.resizeTimer),clearInterval(this.ticker),jt.remove("update",this.onEpg),window.removeEventListener("resize",this.onResize),this.hl&&this.hl.destroy(),this.html.remove()},t}();function Li(e){var i=$('<div class="tvp-page"></div>'),s=null,r=null,o=null,a=!1,l=!1,h=function(){return Kt().filter(function(t){return t.id===e.id})[0]||{id:e.id,url:e.url,title:e.title}};this.create=function(){return this.render()},this.load=function(){var t=this;this.activity.loader(!0),i.empty();var n=h();xt(n,function(s){if(!l){t.activity.loader(!1),o=s;var a=y("last_group"+n.id,null);r=new Ti(o,n,{onPlay:function(e,i){return t.play(e,i)},onBack:function(){return Lampa.Activity.backward()}}),i.append(r.render());var h=o.lastChannel();r.build(a,h);var c=e.play_key?o.byKey[e.play_key]:null;e.play_key&&!c&&Lampa.Noty.show(_("channel_missing")),e.play_key=null,c?t.play(c,null):h&&k("autoplay_last",!1)?t.play(h,a):r.focus()}},function(e){l||(t.activity.loader(!1),t.error(e))})},this.play=function(t,e){if(!s||!s.opened){var i=h();s=new ki(i,{lists:Kt,onExit:function(t){var e=s&&s.state.channel;s=null,l||(r&&(r.resume(e),r.focus()),t&&setTimeout(t,50))},reload:function(){Lt(i.id),Pt(i.id)},switchList:function(t){return Pt(t)}}),r&&r.suspend(),s.open(o,{playKey:t.key,groupKey:e})}},this.error=function(s){var r=this;i.html('<div class="tvp-error"><div class="tvp-error__icon">'+n+'</div><div class="tvp-error__title">'+T(_("err_title"))+'</div><div class="tvp-error__text">'+T(_("err_"+s))+'</div><div class="tvp-error__buttons"><div class="tvp-error__button selector" data-a="retry">'+T(_("retry"))+'</div><div class="tvp-error__button selector" data-a="settings">'+T(_("open_settings"))+"</div></div></div>"),i.find('[data-a="retry"]').on("hover:enter",function(){Lt(e.id),r.load()}),i.find('[data-a="settings"]').on("hover:enter",function(){Lampa.Controller.toggle("settings"),Lampa.Settings&&Lampa.Settings.create&&Lampa.Settings.create(t)}),this.focusContent()},this.focusContent=function(){Lampa.Activity.active()&&Lampa.Activity.active().activity!==this.activity||(Lampa.Controller.add("content",{toggle:function(){Lampa.Controller.collectionSet(i),Lampa.Controller.collectionFocus(!1,i)},left:function(){Navigator.canmove("left")?Navigator.move("left"):Lampa.Controller.toggle("menu")},right:function(){return Navigator.move("right")},up:function(){return Lampa.Controller.toggle("head")},down:function(){},back:function(){return Lampa.Activity.backward()}}),Lampa.Controller.toggle("content"))},this.start=function(){if(!Lampa.Activity.active()||Lampa.Activity.active().activity===this.activity)return a?void(s&&s.opened?s.toggle():r?r.focus():this.focusContent()):(a=!0,void this.load())},this.pause=function(){},this.stop=function(){},this.render=function(){return i},this.destroy=function(){if(l=!0,s){var t=s;s=null,t.callbacks.onExit=null,t.exit()}r&&r.destroy(),r=null,i.remove()}}window.Lampa&&function(){if(!window["plugin_"+t+"_ready"]){window["plugin_"+t+"_ready"]=!0,function(){var e={},i=function(i){var n={};g.forEach(function(t,e){n[t]=m[i][e]}),e[t+"_"+i]=n};for(var n in m)i(n);Lampa.Lang.add(e)}();var s=document.createElement("style");s.id=t+"_style",s.textContent=".tvp-open .player-panel,.tvp-open .player-info,.tvp-open .player-footer,.tvp-open .player-video__paused,.tvp-open .player-video__loader-hide{display:none !important}.tvp-open .pincode{z-index:60}@-webkit-keyframes tvp-fade-in{from{opacity:0}to{opacity:1}}@keyframes tvp-fade-in{from{opacity:0}to{opacity:1}}@-webkit-keyframes tvp-pop-in{from{opacity:0;-webkit-transform:scale(0.96)}to{opacity:1;-webkit-transform:none}}@keyframes tvp-pop-in{from{opacity:0;transform:scale(0.96)}to{opacity:1;transform:none}}.tvp{position:absolute;left:0;top:0;right:0;bottom:0;position:fixed;z-index:52;color:#fff;font-size:1em;line-height:1.3;overflow:hidden;-webkit-user-select:none;user-select:none}.tvp--novideo{background:#000}.tvp--host{z-index:58}.tvp--noanim,.tvp--noanim *{-webkit-transition:none !important;transition:none !important;-webkit-animation:none !important;animation:none !important}.tvp__tap{position:absolute;left:0;top:0;right:0;bottom:0}.tvp-logo{position:relative;display:inline-block;vertical-align:middle;width:2.6em;height:1.8em;flex-shrink:0;overflow:hidden;border-radius:0.25em}.tvp-logo img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain}.tvp-logo__stub{display:none;width:100%;height:100%;font-size:0.7em;font-weight:600;line-height:2.6em;text-align:center;white-space:nowrap;overflow:hidden}.tvp-logo--stub .tvp-logo__stub{display:block}.tvp-logo--stub img{display:none}.tvp-bar{position:relative;height:0.3em;background:rgba(255,255,255,0.18);border-radius:0.15em;overflow:hidden}.tvp-bar__buffer,.tvp-bar__value{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:0.15em}.tvp-bar__buffer{background:rgba(255,255,255,0.35)}.tvp-bar__value{background:#fff}.tvp-bar__seek{position:absolute;top:-0.35em;bottom:-0.35em;width:0.25em;margin-left:-0.125em;background:#fff;border-radius:0.1em;display:none}.tvp-bar--seek{overflow:visible}.tvp-bar--seek .tvp-bar__seek{display:block}.tvp-badge{display:inline-block;padding:0.15em 0.45em;margin-left:0.4em;font-size:0.75em;font-weight:600;border-radius:0.3em;border:0.1em solid rgba(255,255,255,0.5);vertical-align:middle;white-space:nowrap}.tvp-badge--live{background:#e53935;border-color:#e53935}.tvp-badge--archive{background:#fff;color:#000;border-color:#fff}.tvp-badge--error{background:#6d1d1d;border-color:#e53935}.tvp-ico{display:inline-block;width:0.9em;height:0.9em;vertical-align:middle;opacity:0.7}.tvp-ico svg{width:100%;height:100%;display:block}.tvp-ico--remind{opacity:0.9}.tvp-btn{display:inline-block;padding:0.55em 1.1em;margin-right:0.6em;border-radius:0.4em;background:rgba(255,255,255,0.12);font-size:1.05em;cursor:pointer;white-space:nowrap}.tvp-btn.focus{background:#fff;color:#000}.tvp-info{position:absolute;left:2.5em;right:2.5em;bottom:2em;display:flex;flex-wrap:wrap;align-items:center;padding:1.2em 1.5em;background:rgba(26,27,28,0.92);border-radius:1em;-webkit-transition:opacity 0.2s,-webkit-transform 0.2s;transition:opacity 0.2s,transform 0.2s;opacity:0;-webkit-transform:translateY(1em);transform:translateY(1em);pointer-events:none}@media screen and (max-width:767px){.tvp-info{left:0.6em;right:0.6em;bottom:0.6em;padding:0.8em}}.tvp-info--show{opacity:1;-webkit-transform:none;transform:none;pointer-events:auto}.tvp-info__logo{width:8em;height:5.5em;margin-right:1.5em;border-radius:0.6em;background:rgba(255,255,255,0.06)}.tvp-info__logo .tvp-logo{width:100%;height:100%;border-radius:0.6em}.tvp-info__logo .tvp-logo__stub{font-size:1.6em;line-height:3.45em}@media screen and (max-width:767px){.tvp-info__logo{width:4.5em;height:3.2em;margin-right:0.8em}}.tvp-info__body{flex-grow:1;min-width:0}.tvp-info__line{display:flex;align-items:center}.tvp-info__channel{font-size:1.1em;opacity:0.8;flex-grow:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-info__num{opacity:0.6;margin-right:0.4em}.tvp-info__badges{white-space:nowrap}@media screen and (max-width:767px){.tvp-info__badges .tvp-badge{margin-left:0.2em}}.tvp-info__clock{font-size:1.1em;margin-left:1em;opacity:0.8}.tvp-info__title{font-size:1.6em;font-weight:600;margin:0.2em 0 0.4em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media screen and (max-width:767px){.tvp-info__title{font-size:1.25em}}.tvp-info__progress{display:flex;align-items:center}.tvp-info__progress .tvp-bar{flex-grow:1;margin:0 0.8em}.tvp-info__time{font-size:0.95em;opacity:0.8;min-width:3em}.tvp-info__time--end{text-align:right}.tvp-info__next{margin-top:0.4em;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-info__seek{margin-left:0.6em;font-weight:600}.tvp-info__actions{display:none;margin-top:0.7em}.tvp-info__more{display:flex;width:100%;max-height:0;margin-top:0;padding-top:0;overflow:hidden;opacity:0;border-top:0 solid rgba(255,255,255,0.1);-webkit-transition:max-height 0.25s ease-out,opacity 0.2s,margin-top 0.25s,padding-top 0.25s,border-top-width 0.25s;transition:max-height 0.25s ease-out,opacity 0.2s,margin-top 0.25s,padding-top 0.25s,border-top-width 0.25s}.tvp-info--more .tvp-info__more{max-height:16em;margin-top:1.2em;padding-top:1.2em;opacity:1;border-top-width:0.1em}@media screen and (max-width:767px){.tvp-info--more .tvp-info__more{max-height:40em}}.tvp--touch .tvp-info__actions{display:block}.tvp-more__banner{position:relative;width:22em;height:12.4em;flex-shrink:0;margin-right:1.5em;border-radius:0.6em;overflow:hidden;background:rgba(255,255,255,0.06)}.tvp-more__banner img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}.tvp-more__logo{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center}.tvp-more__logo .tvp-logo{width:60%;height:60%}.tvp-more__logo .tvp-logo__stub{font-size:2.6em;line-height:2.85em}.tvp-more__body{flex-grow:1;min-width:0}.tvp-more__title{font-size:1.6em;font-weight:600;margin-bottom:0.3em}.tvp-more__tags{opacity:0.6;margin-bottom:0.7em}.tvp-more__text{line-height:1.45;max-height:8.7em;overflow:hidden;opacity:0.9}@media screen and (max-width:767px){.tvp-more__banner{width:100%;height:0;padding-bottom:50%;margin:0 0 0.8em}.tvp-info--more .tvp-info__actions{display:none}.tvp-info--more .tvp-info__more{flex-direction:column}.tvp-more__text{max-height:5.8em}}.tvp-osd{position:absolute;top:2.5em;left:2.5em;max-width:26em;padding:0.8em 1em;background:rgba(26,27,28,0.92);border-radius:0.8em;visibility:hidden;opacity:0;-webkit-transition:opacity 0.18s,visibility 0s 0.18s;transition:opacity 0.18s,visibility 0s 0.18s}.tvp-osd--show{visibility:visible;opacity:1;-webkit-transition:opacity 0.12s;transition:opacity 0.12s}.tvp-osd__head{display:flex;align-items:center}.tvp-osd__head .tvp-logo{width:3.4em;height:2.4em;margin-right:0.7em}.tvp-osd__num{font-size:2.4em;font-weight:600;margin-right:0.35em;min-width:1.2em}.tvp-osd__name{font-size:1.3em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-osd__name--none{opacity:0.5}.tvp-osd__hints{margin-top:0.6em;padding-top:0.5em;border-top:0.1em solid rgba(255,255,255,0.1)}.tvp-osd__hint{display:flex;align-items:center;padding:0.25em 0;opacity:0.8}.tvp-osd__hint .tvp-logo{width:2.3em;height:1.6em;margin-right:0.6em}.tvp-osd__hint-num{width:2.6em;flex-shrink:0;opacity:0.6}.tvp-osd__hint-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-guide{position:absolute;left:0;top:0;right:0;bottom:0;display:none;flex-direction:column;padding:1.5em 2em 1em;background:rgba(12,13,14,0.88);background:-webkit-linear-gradient(top,rgba(12,13,14,0.97) 0%,rgba(12,13,14,0.86) 40%,rgba(12,13,14,0.8) 100%);background:linear-gradient(to bottom,rgba(12,13,14,0.97) 0%,rgba(12,13,14,0.86) 40%,rgba(12,13,14,0.8) 100%)}@media screen and (max-width:767px){.tvp-guide{padding:1em 0.6em 0.6em}}.tvp-guide--show{display:flex;-webkit-animation:tvp-fade-in 0.18s ease-out;animation:tvp-fade-in 0.18s ease-out}.tvp-guide--hiding{display:flex;opacity:0;-webkit-transition:opacity 0.15s;transition:opacity 0.15s;pointer-events:none}.tvp-guide__top{display:flex;height:7.6em;flex-shrink:0;margin-bottom:1em}@media screen and (max-width:767px){.tvp-guide__top{height:6em}}.tvp-guide__top-logo{width:9em;height:6.2em;margin-right:1.5em;border-radius:0.6em;background:rgba(255,255,255,0.06);flex-shrink:0}.tvp-guide__top-logo .tvp-logo{width:100%;height:100%;border-radius:0.6em}.tvp-guide__top-logo .tvp-logo__stub{font-size:1.8em;line-height:3.45em}@media screen and (max-width:767px){.tvp-guide__top-logo{width:5.5em;height:4em;margin-right:0.8em}}.tvp-guide__top-body{flex-grow:1;min-width:0}.tvp-guide__top-channel{font-size:1.05em;opacity:0.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-guide__top-title{font-size:1.7em;font-weight:600;margin:0.1em 0 0.15em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media screen and (max-width:767px){.tvp-guide__top-title{font-size:1.3em;white-space:normal;max-height:2.6em}}.tvp-guide__top-time{opacity:0.8}.tvp-guide__top-desc{margin-top:0.3em;opacity:0.6;max-height:2.6em;overflow:hidden}@media screen and (max-width:767px){.tvp-guide__top-desc{display:none}}.tvp-guide__clock{font-size:1.6em;margin-left:1em;opacity:0.9}@media screen and (max-width:767px){.tvp-guide__clock{display:none}}.tvp-guide__head{display:flex;height:2.6em;flex-shrink:0;align-items:center}.tvp-guide__cat{width:30%;flex-shrink:0;display:flex;align-items:center;padding-right:1em;box-sizing:border-box}.tvp-guide__cat-title{flex-grow:1;text-align:center;font-size:1.25em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-guide__cat-arrow{width:1.6em;text-align:center;font-size:1.3em;opacity:0.5;cursor:pointer}.tvp-guide__cat-count{opacity:0.5;font-size:0.8em;margin-left:0.4em}.tvp-guide__ruler{position:relative;flex-grow:1;height:100%}.tvp-guide__tick{position:absolute;top:0.6em;padding-left:0.4em;border-left:0.1em solid rgba(255,255,255,0.25);font-size:0.95em;opacity:0.7;white-space:nowrap}.tvp-guide__day{position:absolute;right:0;top:0.6em;font-size:0.95em;opacity:0.5}.tvp-guide__body{position:relative;flex-grow:1;overflow:hidden;display:flex}.tvp-guide__rows{position:relative;flex-grow:1;min-width:0}.tvp-guide__side{display:none;width:40%;flex-shrink:0;padding-left:1.5em;box-sizing:border-box;overflow:hidden}.tvp-guide__nowbox{position:absolute;top:0;bottom:0;left:30%;right:0;margin-left:0.25em;pointer-events:none}.tvp-guide__now{position:absolute;top:0;bottom:0;width:0.12em;background:#fff;opacity:0.7;pointer-events:none;display:none}.tvp-guide__empty{padding:2em;text-align:center;opacity:0.6;font-size:1.2em}.tvp-guide__close{position:absolute;top:1em;right:1em;width:2em;height:2em;line-height:2em;text-align:center;font-size:1.4em;cursor:pointer;display:none}.tvp-row{display:flex;height:3.2em;margin-bottom:0.25em}.tvp-row__ch{width:30%;flex-shrink:0;display:flex;align-items:center;padding:0 0.8em;margin-right:0.25em;box-sizing:border-box;border-radius:0.4em;background:rgba(255,255,255,0.05);cursor:pointer;overflow:hidden}.tvp-row__ch .tvp-logo{margin-right:0.7em}.tvp-row__num{opacity:0.5;min-width:2.2em;text-align:right;margin-right:0.6em;font-size:0.95em}.tvp-row__name{flex-grow:1;font-size:1.15em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-row__icons{flex-shrink:0;margin-left:0.4em;white-space:nowrap}.tvp-row__icons .tvp-ico{margin-left:0.3em}.tvp-row--current .tvp-row__name{font-weight:600}.tvp-row--current .tvp-row__num{opacity:1}.tvp-row--focus .tvp-row__ch{background:rgba(255,255,255,0.22)}.tvp-row__epg{position:relative;flex-grow:1;overflow:hidden}.tvp-row__now{flex-grow:1;display:flex;flex-direction:column;justify-content:center;padding:0 0.8em;min-width:0;border-radius:0.4em;background:rgba(255,255,255,0.05)}.tvp-row__now .tvp-bar{margin-top:0.35em;height:0.2em}.tvp-row__now-title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0.85}.tvp-guide--chfocus .tvp-row--focus .tvp-row__ch{background:#fff;color:#000}.tvp-guide--chfocus .tvp-row--focus .tvp-row__ch .tvp-ico{opacity:1}.tvp-prog{position:absolute;top:0;bottom:0;padding:0 0.7em;box-sizing:border-box;border-right:0.25em solid transparent;background-clip:padding-box;background-color:rgba(255,255,255,0.09);border-radius:0.4em;display:flex;align-items:center;white-space:nowrap;overflow:hidden;cursor:pointer}.tvp-prog__title{overflow:hidden;text-overflow:ellipsis;font-size:1.05em}.tvp-prog .tvp-ico--remind{flex-shrink:0;width:0.85em;height:0.85em;margin-left:0.4em}.tvp-prog--past{color:rgba(255,255,255,0.55)}.tvp-prog--now{background-color:rgba(255,255,255,0.17)}.tvp-prog--empty{background-color:rgba(255,255,255,0.04);color:rgba(255,255,255,0.35)}.tvp-prog--playing{box-shadow:inset 0 -0.2em 0 #fff}.tvp-prog--focus{background-color:#fff !important;color:#000 !important}.tvp-prog--cut-left{border-top-left-radius:0;border-bottom-left-radius:0}.tvp-side__title{font-size:1.05em;opacity:0.5;margin:0.2em 0 0.6em}.tvp-side__item{display:flex;margin-bottom:0.7em}.tvp-side__item--now .tvp-side__name{font-weight:600}.tvp-side__time{width:4em;flex-shrink:0;opacity:0.7}.tvp-side__name{flex-grow:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-guide--grid .tvp-guide__now--show{display:block}.tvp-guide--grid .tvp-row__now{display:none}.tvp-guide--list .tvp-guide__side{display:block}.tvp-guide--list .tvp-guide__ruler{visibility:hidden}.tvp-guide--list .tvp-guide__nowbox,.tvp-guide--list .tvp-row__epg{display:none}.tvp-guide--list .tvp-row__ch,.tvp-guide--list .tvp-guide__cat{width:45%}.tvp--touch .tvp-guide__close{display:block}@media screen and (max-width:767px){.tvp-guide__cat,.tvp-row__ch,.tvp-guide--list .tvp-row__ch,.tvp-guide--list .tvp-guide__cat{width:38%}.tvp-guide__nowbox{left:38%}.tvp-guide--list .tvp-guide__side{display:none}.tvp-row__num,.tvp-row__icons{display:none}.tvp-row__ch{padding:0 0.4em}.tvp-row__ch .tvp-logo{margin-right:0.4em}.tvp-row__name{font-size:1em}.tvp-guide__close{top:0.3em;right:0.3em}}.tvp-popup{position:absolute;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;-webkit-animation:tvp-fade-in 0.15s ease-out;animation:tvp-fade-in 0.15s ease-out}.tvp-popup--closing{opacity:0;-webkit-transition:opacity 0.12s;transition:opacity 0.12s;pointer-events:none}.tvp-popup__box{-webkit-animation:tvp-pop-in 0.18s ease-out;animation:tvp-pop-in 0.18s ease-out;width:46em;max-width:92%;max-height:86%;display:flex;flex-direction:column;background:rgba(30,31,32,0.94);border-radius:1em;overflow:hidden}@media screen and (max-width:767px){.tvp-popup__box{max-width:96%;max-height:92%}}.tvp-popup__head{padding:1.2em 1.5em 0.8em;display:flex;align-items:center;flex-shrink:0}.tvp-popup__head .tvp-logo{width:3.4em;height:2.4em;margin-right:1em}.tvp-popup__title{font-size:1.4em;font-weight:600;flex-grow:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-popup__sub{opacity:0.6;margin-left:1em;white-space:nowrap}.tvp-popup__list{position:relative;overflow:hidden;flex-grow:1;padding:0 0.7em 0.8em}.tvp-popup__empty{padding:1.5em;text-align:center;opacity:0.6}.tvp-item{display:flex;align-items:center;padding:0.6em 0.8em;border-radius:0.5em;cursor:pointer;min-height:1.6em}.tvp-item .tvp-logo{margin-right:0.8em}.tvp-item .tvp-bar{margin-top:0.35em;height:0.2em}.tvp-item__time{width:3.6em;flex-shrink:0;opacity:0.7}.tvp-item__body{flex-grow:1;min-width:0}.tvp-item__title{font-size:1.1em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-item__sub{opacity:0.6;font-size:0.9em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.1em}.tvp-item--current .tvp-item__title{font-weight:600}.tvp-item.focus{background:#fff;color:#000}.tvp-item.focus .tvp-bar{background:rgba(0,0,0,0.2)}.tvp-item.focus .tvp-bar__value{background:#000}.tvp-sep{padding:0.9em 0.8em 0.3em;opacity:0.5;font-size:0.95em}.tvp-details .tvp-popup__box{width:56em}.tvp-details__kicker{padding:0 1.5em 0.4em;font-weight:600}.tvp-details__meta{padding:0 1.5em;opacity:0.75}.tvp-details__meta .tvp-bar{margin-top:0.5em}.tvp-details__desc{position:relative;padding:0.8em 1.5em 0;overflow:hidden;flex-grow:1;line-height:1.45}.tvp-details__desc p{margin:0 0 0.6em}.tvp-details__desc-inner{position:relative}.tvp-details__buttons{padding:1em 1.5em 1.3em;flex-shrink:0}.tvp-remind-head{width:2.4em;height:2.4em;margin-right:1em;flex-shrink:0}.tvp-remind-head .tvp-ico,.tvp-remind-head svg{width:100%;height:100%;opacity:1}.tvp-help__box{width:54em}.tvp-help__body{position:relative;flex-grow:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 1.5em 1.2em}.tvp-help__section{margin:1em 0 0.4em;font-weight:600;opacity:0.55}.tvp-help__row{display:flex;padding:0.4em 0;border-bottom:0.1em solid rgba(255,255,255,0.06)}@media screen and (max-width:767px){.tvp-help__row{flex-direction:column}}.tvp-help__key{width:11em;flex-shrink:0;font-weight:600;padding-right:1em}@media screen and (max-width:767px){.tvp-help__key{width:auto;padding:0 0 0.15em}}.tvp-help__text{flex-grow:1;min-width:0;opacity:0.85;line-height:1.35}.tvp-sched__box{width:64em;height:86%}@media screen and (max-width:767px){.tvp-sched__box{height:92%}}.tvp-sched__head{flex-grow:1;min-width:0}.tvp-sched__subtitle{opacity:0.6;margin-top:0.15em}.tvp-sched__body{display:flex;flex-grow:1;min-height:0;border-top:0.1em solid rgba(255,255,255,0.08)}.tvp-sched__list{position:relative;flex-grow:1;min-width:0;overflow:hidden;padding:0}.tvp-sched__list::-webkit-scrollbar{display:none}.tvp-sched__vrow{box-sizing:border-box}.tvp-sched__views{width:7.5em;flex-shrink:0;border-right:0.1em solid rgba(255,255,255,0.08);padding:0.4em 0}@media screen and (max-width:767px){.tvp-sched__views{width:5em;font-size:0.85em}}.tvp-sched__view{height:3.6em;margin:0.15em 0.5em;display:flex;align-items:center;justify-content:center;opacity:0.7;border-radius:0.4em;cursor:pointer}.tvp-sched__view .tvp-ico{width:2.8em;height:2.8em;opacity:1}.tvp-sched__view--active{opacity:1;background:rgba(255,255,255,0.18)}.tvp-sched__view.focus{opacity:1;background:#fff;color:#000}.tvp-sched__tabs{position:relative;width:7.5em;flex-shrink:0;overflow:hidden;border-left:0.1em solid rgba(255,255,255,0.08);padding:0.4em 0}@media screen and (max-width:767px){.tvp-sched__tabs{width:5em;font-size:0.85em}}.tvp-sched__tab{padding:0.55em 0.4em;margin:0.15em 0.5em;text-align:center;line-height:1.25;opacity:0.7;border-radius:0.4em;cursor:pointer}.tvp-sched__tab--playing{opacity:1;background:rgba(255,255,255,0.18)}.tvp-sched__tab--active,.tvp-sched__tab.focus{opacity:1;background:#fff;color:#000;font-weight:600}.tvp-sched__sep{padding:1em 0.8em 0.4em;font-weight:600;opacity:0.55}.tvp-sched__sep.focus{opacity:1;background:#fff;color:#000;border-radius:0.5em}.tvp-sitem{display:flex;align-items:center;padding:0.6em 0.8em;border-radius:0.5em;cursor:pointer}.tvp-sitem--playing{background:rgba(255,255,255,0.18)}.tvp-sitem--rich{padding:0.5em 0.8em}.tvp-sitem--rich .tvp-logo{margin-right:0.8em}.tvp-sitem__time{width:3.4em;flex-shrink:0;opacity:0.8}.tvp-sitem__arrow{width:1em;flex-shrink:0;opacity:0.5}.tvp-sitem__main{flex-grow:1;min-width:0;display:flex;flex-direction:column}.tvp-sitem__main .tvp-sitem__title{flex-grow:0}.tvp-sitem__title{flex-grow:1;min-width:0;font-size:1.1em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-sitem__sub{opacity:0.6;font-size:0.9em;margin-top:0.15em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-sitem__icons{flex-shrink:0;margin-left:0.6em;white-space:nowrap}.tvp-sitem__icons .tvp-ico{margin-left:0.4em}.tvp-sitem__play{margin-left:0.4em}.tvp-sitem__live{display:inline-block;margin-left:0.4em;padding:0.05em 0.35em;font-size:0.7em;font-weight:600;border:0.12em solid currentColor;border-radius:0.25em;vertical-align:middle}.tvp-sitem--past .tvp-sitem__title{opacity:0.75}.tvp-sitem--future{color:rgba(255,255,255,0.85)}.tvp-sitem--live .tvp-sitem__title,.tvp-sitem--playing .tvp-sitem__title{font-weight:600;opacity:1}.tvp-sitem.focus{background:#fff;color:#000}.tvp-sitem.focus .tvp-sitem__title{opacity:1}.tvp-carousel{position:absolute;left:0;right:0;bottom:12em;visibility:hidden;opacity:0;-webkit-transition:opacity 0.18s,visibility 0s 0.18s;transition:opacity 0.18s,visibility 0s 0.18s;overflow:hidden;padding:0.6em 0;text-align:center;pointer-events:none}.tvp-carousel--show{visibility:visible;opacity:1;-webkit-transition:opacity 0.12s;transition:opacity 0.12s}.tvp-carousel__track{display:inline-block;white-space:nowrap;-webkit-transition:-webkit-transform 0.18s ease-out;transition:transform 0.18s ease-out}.tvp-carousel__card{display:inline-block;vertical-align:bottom;width:9em;margin:0 0.5em;padding:0.6em 0.5em 0.5em;box-sizing:border-box;border-radius:0.8em;border:0.2em solid transparent;background:rgba(26,27,28,0.85);opacity:0.65;white-space:normal}@media screen and (max-width:767px){.tvp-carousel__card{width:6.5em;margin:0 0.3em}}.tvp-carousel__card--current{opacity:1;border-color:#fff;background:rgba(26,27,28,0.95)}.tvp-carousel__card--current .tvp-carousel__name{font-weight:600}.tvp-carousel__logo{height:4.4em;display:flex;align-items:center;justify-content:center}.tvp-carousel__logo .tvp-logo{width:6.5em;height:4.2em;border-radius:0.4em}@media screen and (max-width:767px){.tvp-carousel__logo .tvp-logo{width:5em;height:3.4em}}.tvp-carousel__logo .tvp-logo__stub{font-size:1.4em;line-height:3em}.tvp-carousel__name{margin-top:0.4em;font-size:0.95em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-chpage__head{display:flex;align-items:center;padding:1.2em 1.5em 0.6em}@media screen and (max-width:600px){.tvp-chpage__head{padding:0.8em 0.8em 0.4em}}.tvp-chpage__title{flex-grow:1;min-width:0;font-size:1.4em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-chpage__title span{opacity:0.85}@media screen and (max-width:600px){.tvp-chpage__title{font-size:1.1em}}.tvp-chpage__count{opacity:0.5 !important;font-size:0.75em;margin-left:0.5em}.tvp-chpage__button{display:flex;align-items:center;padding:0.55em 1.1em;border-radius:0.5em;background:rgba(255,255,255,0.1);font-size:1.1em;flex-shrink:0}.tvp-chpage__button.focus{background:#fff;color:#000}.tvp-chpage__button-ico{width:1.2em;height:1.2em;margin-right:0.5em}.tvp-chpage__button-ico svg{width:100%;height:100%;display:block}.tvp-chpage__list{position:relative;overflow-x:hidden;box-sizing:border-box;-webkit-overflow-scrolling:touch}.tvp-chpage__list::-webkit-scrollbar{display:none}.tvp-chpage__vrow,.tvp-chpage__row{left:0;right:0}.tvp-chpage__row{display:flex;width:100%;padding:0 1em;box-sizing:border-box}.tvp-card{width:16.66%;padding:0.5em 0.5em 1em;box-sizing:border-box;cursor:pointer}@media screen and (max-width:1100px){.tvp-card{width:25%}}@media screen and (max-width:600px){.tvp-card{width:33.33%}}.tvp-card__view{position:relative;padding-bottom:60%;border-radius:0.8em;background:rgba(255,255,255,0.08);border:0.2em solid transparent;overflow:hidden}.tvp-card__view .tvp-logo{position:absolute;left:15%;top:15%;width:70%;height:70%;border-radius:0.4em}.tvp-card__view .tvp-logo--stub{left:0;top:0;width:100%;height:100%;border-radius:0}.tvp-card__view .tvp-logo--stub .tvp-logo__stub{font-size:2em;display:flex;align-items:center;justify-content:center;line-height:1}.tvp-card.focus .tvp-card__view{border-color:#fff;background:rgba(255,255,255,0.14)}.tvp-card__icons{position:absolute;top:0.4em;right:0.5em}.tvp-card__icons .tvp-ico{margin-left:0.3em;width:1em;height:1em;opacity:0.9}.tvp-card__num{position:absolute;left:0.5em;top:0.35em;font-size:0.85em;opacity:0.6}.tvp-card__name{margin-top:0.5em;font-size:1.1em;line-height:1.3em;height:1.3em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-card__epg{visibility:hidden;margin-top:0.3em}.tvp-card__epg .tvp-bar{height:0.2em;margin-top:0.3em}.tvp-card__epg--show{visibility:visible}.tvp-card__epg-title{font-size:0.9em;line-height:1.3em;height:1.3em;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvp-error{padding:4em 2em;text-align:center}.tvp-error__icon{width:5em;height:5em;margin:0 auto 1.5em;opacity:0.6}.tvp-error__icon svg{width:100%;height:100%}.tvp-error__title{font-size:1.9em;margin-bottom:0.6em}.tvp-error__text{font-size:1.2em;opacity:0.7;max-width:40em;margin:0 auto 2em;line-height:1.4}.tvp-error__button{display:inline-block;padding:0.7em 1.5em;margin:0 0.5em;border-radius:0.5em;background:rgba(255,255,255,0.1);font-size:1.2em}.tvp-error__button.focus{background:#fff;color:#000}",document.head.appendChild(s),Lampa.Component.add(t,Li),Et.openReminders=function(){return e=De(),t=new Re(e.root,{content:ti(e),onBack:function(){return e.remove(t)}}),void e.push(t);var t,e},Et.openHelp=function(){return di(De())},function(){Lampa.SettingsApi.addComponent({component:t,name:e,icon:n}),zt("select",{title:_("settings_view"),name:"view",values:{grid:_("view_grid"),list:_("view_list")},default:"grid"}),zt("trigger",{title:_("settings_autoplay"),description:_("settings_autoplay_desc"),name:"autoplay_last",default:!1}),zt("trigger",{title:_("adaptive_sort"),description:_("adaptive_desc"),name:"adaptive_sort",default:!1,onChange:function(){return Kt().forEach(function(t){return Tt(t.id)&&Tt(t.id).applyView()})}}),zt("static",{title:_("adaptive_reset"),onRender:function(t){return t.on("hover:enter",function(){It.forEach(function(t){w("scores"+t.id,{});var e=Tt(t.id);e&&(e.scores={},e.applyView())}),Lampa.Noty.show(_("adaptive_reset_done"))})}}),zt("static",{title:_("settings_hidden"),description:_("settings_hidden_desc"),onRender:function(t){return t.on("hover:enter",Nt)}}),zt("trigger",{title:_("settings_animations"),description:_("settings_animations_desc"),name:"animations",default:!0}),zt("select",{title:_("settings_up_action"),name:"up_action",values:{archive:_("up_archive"),history:_("up_history")},default:"archive"}),zt("select",{title:_("settings_remind_before"),name:"remind_before",values:{0:_("remind_at_start"),1:"1 "+_("min"),2:"2 "+_("min"),3:"3 "+_("min"),4:"4 "+_("min"),5:"5 "+_("min"),10:"10 "+_("min")},default:1}),zt("static",{title:_("reminders"),description:_("reminders_settings_desc"),onRender:function(t){return t.on("hover:enter",function(){return Et.openReminders()})}}),zt("select",{title:_("settings_info_timeout"),name:"info_timeout",values:{3:"3 "+_("seconds"),5:"5 "+_("seconds"),8:"8 "+_("seconds"),15:"15 "+_("seconds")},default:5}),zt("select",{title:_("settings_archive_days"),description:_("settings_archive_days_desc"),name:"archive_days",values:{1:"1",2:"2",3:"3",5:"5",7:"7"},default:1,onChange:function(){return Lt()}}),zt("select",{title:_("max_ch_in_group"),description:_("max_ch_in_group_desc"),name:"max_ch_in_group",values:{0:_("all"),60:"60",120:"120",180:"180",240:"240",300:"300"},default:300,onChange:function(){return Lt()}});for(var s=0;s<=It.length;s++)s=Ot(s);zt("title",{title:_("uid")}),zt("static",{title:st(),description:_("unique_id")}),zt("title",{title:e+" "+i}),zt("static",{title:_("controls_title"),description:_("controls_desc"),onRender:function(t){return t.on("hover:enter",function(){return Et.openHelp()})}})}();var r=function(){var n,s;n=$(".menu .menu__list").eq(0),It.forEach(function(t){return n.append(t.menuEl)}),ii({open:Pt,lists:Kt}),s=e,Ct()&&Lampa.ParentalControl.add&&Lampa.ParentalControl.add(t,{title:s}),console.log(e,"plugin ready",i)};window.appready?r():Lampa.Listener.follow("app",function(t){"ready"===t.type&&r()})}}()}();
/*!
 * Arabic-first audio track: Arabic, else French, else English, never Russian.
 * Works with the HTML audio track list and with Tizen's avplay track list.
 * Applied silently, a few times right after playback starts, so the right
 * language is already playing by the time the picture settles. If the film
 * carries only Russian, nothing is changed: the player keeps its own choice
 * and the Arabic subtitles carry the film.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arAudioPref2) return;
    window.__arAudioPref2 = true;

    var ORDER = ['ar', 'fr', 'en'];
    var done = false;

    function norm(value) {
        return String(value || '').toLowerCase().replace(/[^a-z\u0430-\u044f\u0600-\u06ff]/g, '');
    }

    function isRussian(value) {
        var n = norm(value);
        if (!n) return false;
        return n === 'ru' || n === 'rus' || n.indexOf('russ') === 0 || n.indexOf('\u0440\u0443\u0441') === 0 ||
               String(value || '').toLowerCase().indexOf('\u0440\u0443\u0441\u0441\u043a') >= 0;
    }

    function isLang(code, value) {
        var n = norm(value);
        var raw = String(value || '');
        if (!n || n.indexOf('und') === 0) return false;
        if (isRussian(value)) return false;
        if (code === 'ar') return n.indexOf('ar') === 0 || n.indexOf('arab') >= 0 || /\u0639\u0631\u0628/.test(raw);
        if (code === 'fr') return n.indexOf('fr') === 0 || n.indexOf('fre') === 0 || n.indexOf('fra') === 0 ||
                                  n.indexOf('french') >= 0 || n.indexOf('franc') >= 0 || /\u0641\u0631\u0646\u0633/.test(raw);
        if (code === 'en') return n.indexOf('en') === 0 || n.indexOf('eng') >= 0 || n.indexOf('english') >= 0 ||
                                  /\u0627\u0646\u062c\u0644|\u0625\u0646\u062c\u0644/.test(raw);
        return false;
    }

    function pick(candidates) {
        for (var o = 0; o < ORDER.length; o++) {
            for (var i = 0; i < candidates.length; i++) {
                var values = candidates[i];
                for (var k = 0; k < values.length; k++) {
                    if (isLang(ORDER[o], values[k])) {
                        console.log('[ArabicAudio] ' + ORDER[o] + ' at', i, values.join(' | '));
                        return i;
                    }
                }
            }
        }
        return -1;
    }

    function htmlTracks() {
        var video = null;
        try { video = window.Lampa.PlayerVideo.video(); } catch (e) {}
        if (!video || !video.audioTracks || !video.audioTracks.length) return null;
        var list = [];
        for (var i = 0; i < video.audioTracks.length; i++) {
            var t = video.audioTracks[i] || {};
            list.push([t.language, t.lang, t.label, t.name, t.title, t.kind, t.extraInfo]);
        }
        return { raw: video.audioTracks, values: list };
    }

    function tizenTracks() {
        var info = null;
        try {
            if (window.webapis && window.webapis.avplay && window.webapis.avplay.getTotalTrackInfo) {
                info = window.webapis.avplay.getTotalTrackInfo();
            }
        } catch (e) { info = null; }
        if (!info || !info.length) return null;
        var list = [];
        for (var i = 0; i < info.length; i++) {
            var t = info[i] || {};
            if (String(t.type || '').toUpperCase() !== 'AUDIO') continue;
            list.push({ index: t.index, values: [t.extra_info, t.extraInfo, t.language, t.label, t.name] });
        }
        return list.length ? list : null;
    }

    function apply() {
        if (done) return true;

        var html = htmlTracks();
        if (html) {
            var at = pick(html.values);
            if (at >= 0) {
                try {
                    html.raw[at].enabled = true;
                    done = true;
                    return true;
                } catch (e) {
                    console.log('[ArabicAudio] html select failed', e && e.message);
                }
            }
            else {
                done = true; /* no Arabic, French or English track: leave the player's own choice */
                return true;
            }
        }

        var tz = tizenTracks();
        if (tz) {
            var values = [];
            for (var i = 0; i < tz.length; i++) values.push(tz[i].values);
            var idx = pick(values);
            if (idx >= 0) {
                try {
                    window.webapis.avplay.setSelectTrack('AUDIO', tz[idx].index);
                    done = true;
                    return true;
                } catch (e) {
                    console.log('[ArabicAudio] tizen select failed', e && e.message);
                }
            }
            else {
                done = true; /* only Russian or unknown: change nothing */
                return true;
            }
        }

        return false;
    }

    function schedule() {
        done = false;
        [300, 900, 1800, 3000, 5000, 8000].forEach(function (ms) { setTimeout(apply, ms); });
    }

    try {
        window.Lampa.Player.listener.follow('ready', schedule);
        window.Lampa.Player.listener.follow('start', schedule);
        window.Lampa.PlayerVideo.listener.follow('loadeddata', schedule);
        window.Lampa.PlayerVideo.listener.follow('canplay', schedule);
        window.Lampa.Player.listener.follow('destroy', function () { done = false; });
    } catch (e) {}

    try {
        window.Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') schedule(); });
    } catch (e) {}
}();
/*!
 * «إضافة قائمة جديدة» — يضيف خانة قائمة أخرى (اسم + رابط) من الإعدادات،
 * بلوحة المفاتيح على الشاشة، و تبقى محفوظة بعد إعادة التشغيل.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arAddList) return;
    window.__arAddList = true;

    var COMPONENT = 'my_iptv_ar2';
    var PREFIX = 'my_iptv_ar2_';
    var MAX = 50;

    function firstEmpty() {
        for (var i = 0; i < MAX; i++) {
            var url = '';
            try { url = Lampa.Storage.get(PREFIX + 'list_url_' + i, '') || ''; } catch (e) {}
            if (!/^https?:\/\/./i.test(String(url))) return i;
        }
        return -1;
    }

    function save(index, name, url) {
        Lampa.Storage.set(PREFIX + 'list_name_' + index, name || ('قائمة ' + (index + 1)));
        Lampa.Storage.set(PREFIX + 'list_url_' + index, url);
        Lampa.Noty.show('تزادت القائمة. سد الإعدادات و عاود حلها باش تشوفها.');
        console.log('[ArabicList] added', index, name);
    }

    function askUrl(index, name) {
        Lampa.Input.edit({
            title: 'رابط القائمة (m3u / m3u8)',
            value: '',
            free: true,
            nosave: true
        }, function (url) {
            url = String(url || '').trim();

            if (!/^https?:\/\/./i.test(url)) {
                Lampa.Noty.show('الرابط ما صالحش: خاصو يبدا بـ http أو https');
                return;
            }

            save(index, name, url);
        });
    }

    function addList() {
        var index = firstEmpty();

        if (index < 0) {
            Lampa.Noty.show('ما كايناش خانة خاوية. حيّد قائمة قديمة أولا.');
            return;
        }

        Lampa.Input.edit({
            title: 'اسم القائمة',
            value: '',
            free: true,
            nosave: true
        }, function (name) {
            askUrl(index, String(name || '').trim());
        });
    }

    var registered = false;

    function register() {
        if (registered) return;
        registered = true;

        try {
            Lampa.SettingsApi.addParam({
                component: COMPONENT,
                param: { name: 'iptv_add_list', type: 'button' },
                field: {
                    name: 'إضافة قائمة جديدة',
                    description: 'تزيد خانة جديدة: الاسم، و من بعد الرابط'
                },
                onChange: function () { addList(); }
            });
            console.log('[ArabicList] button registered');
        } catch (e) {
            console.log('[ArabicList] addParam failed', e && e.message);
        }
    }

    try {
        Lampa.Listener.follow('app', function (e) {
            if (e && e.type === 'ready') register();
        });
        setTimeout(register, 4000);
    } catch (e) {}
}();
/*!
 * الصوت العربي (تجريبي) — يقرأ الترجمة العربية بصوت عربي.
 * مغلق بالافتراضي، و يتشغل من الإعدادات. يقرأ كل سطر وقت ما يبان على الشاشة،
 * بصوت Google المجاني (بلا مفتاح). الصوت تقريبي: صوت واحد لكل الشخصيات.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arVoice) return;
    window.__arVoice = true;

    var KEY = 'my_iptv_ar2_voice';
    var TTS = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=';
    var MAX_CHARS = 190;
    var MAX_CUES = 400;
    var CACHE_SIZE = 12;

    var audio = null;
    var lastText = '';
    var spoken = 0;
    var cache = [];
    var enabled = function () {
        try { return Lampa.Storage.get(KEY, 'false') === 'true'; } catch (e) { return false; }
    };

    function plain(html) {
        return String(html || '')
            .replace(/<br\s*\/?>/gi, ' ')
            .replace(/<[^>]+>/g, '')
            .replace(/&nbsp;/gi, ' ')
            .replace(/&amp;/gi, '&')
            .replace(/&lt;/gi, '<')
            .replace(/&gt;/gi, '>')
            .replace(/&quot;/gi, '"')
            .replace(/\s+/g, ' ')
            .trim();
    }


    var muted = false;

    function mute() {
        if (!enabled()) return;
        try {
            if (window.webapis && webapis.avplay && typeof webapis.avplay.setVolume === 'function') {
                webapis.avplay.setVolume(0);
                muted = true;
            }
        } catch (e) {}
    }

    function unmute() {
        if (!muted) return;
        try {
            if (window.webapis && webapis.avplay && typeof webapis.avplay.setVolume === 'function') {
                var v = 1;
                try { v = parseFloat(Lampa.Storage.get('volume', '1')); } catch (e) {}
                if (!(v > 0 && v <= 1)) v = 1;
                webapis.avplay.setVolume(v);
            }
        } catch (e) {}
        muted = false;
    }

    function stop() {
        if (!audio) return;
        try { audio.pause(); } catch (e) {}
        try { audio.src = ''; } catch (e) {}
        audio = null;
    }

    function speak(text) {
        if (!enabled()) { stop(); return; }

        text = plain(text);
        if (text === lastText) return;
        lastText = text;

        if (!text || !/[\u0600-\u06FF]/.test(text)) { stop(); return; }

        if (spoken >= MAX_CUES) {
            stop();
            return;
        }

        stop();
        mute();   /* mute the film only once there is Arabic to read */

        var line = text.length > MAX_CHARS ? text.slice(0, MAX_CHARS) : text;

        try {
            audio = new Audio(TTS + encodeURIComponent(line));
            audio.preload = 'auto';
            audio.volume = 1;

            var started = audio.play();
            if (started && started.catch) started.catch(function () {});

            spoken++;
            cache.push(line);
            if (cache.length > CACHE_SIZE) cache.shift();
        } catch (e) {
            console.log('[ArabicVoice] play failed', e && e.message);
        }
    }

    function reset() {
        stop();
        unmute();
        lastText = '';
        spoken = 0;
    }

    function attach() {
        try {
            Lampa.PlayerVideo.video().addEventListener('subtitle', function (event) {
                speak(event && event.text);
            });
            console.log('[ArabicVoice] attached to the player');
        } catch (e) {
            console.log('[ArabicVoice] attach failed', e && e.message);
        }
    }

    var registered = false;

    function register() {
        if (registered) return;
        registered = true;

        try {
            Lampa.SettingsApi.addParam({
                component: 'my_iptv_ar2',
                param: { name: KEY, type: 'trigger', default: false },
                field: {
                    name: 'الصوت العربي (تجريبي)',
                    description: 'كيقرا الترجمة العربية بصوت. الصوت تقريبي، ماشي صوت الممثلين.'
                },
                onChange: function () {
                    if (enabled()) mute();
                    else { stop(); unmute(); }
                }
            });
            console.log('[ArabicVoice] setting registered');
        } catch (e) {
            console.log('[ArabicVoice] addParam failed', e && e.message);
        }
    }

    try {
        Lampa.Player.listener.follow('ready', function () { reset(); attach(); });
        Lampa.Player.listener.follow('start', function () { reset(); attach(); });
        Lampa.Player.listener.follow('destroy', reset);
        Lampa.PlayerVideo.listener.follow('loadeddata', attach);
        Lampa.PlayerVideo.listener.follow('pause', stop);
        Lampa.Player.listener.follow('close', reset);
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') register(); });
        setTimeout(register, 4000);
    } catch (e) {}
}();

;
/* ===== no_radio_ui.js no radio anywhere ===== */
/*!
 * No radio anywhere, home included.
 * Every row, card, menu line and settings line whose label says radio is hidden,
 * on the home screen and in every list, and kept hidden as the interface redraws.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arNoRadio) return;
    window.__arNoRadio = true;

    var RE = /(^|[^a-z\u0430-\u044f])(radio|\u0440\u0430\u0434\u0438\u043e|\u0440\u0430\u0434\u0456\u043e|\u0440\u0430\u0434\u044b\u0451|\u0631\u0627\u062f\u064a\u0648|\u0625\u0630\u0627\u0639|\u0627\u0630\u0627\u0639|\u05e8\u05d3\u05d9\u05d5)/i;
    var LABELS = '.card__title, .card__name, .menu__text, .items__item, .settings-param__name,'
        + ' .extensions__item-name, .category-full__title, .info__title, .button__text';
    var BOXES = '.card, .items__item, .menu__item, .settings-param, .extensions__item,'
        + ' .category-full, .info, .button';

    function sweep() {
        var nodes;
        try { nodes = document.querySelectorAll(LABELS); } catch (e) { return; }
        for (var i = 0; i < nodes.length; i++) {
            var node = nodes[i];
            var text = (node.textContent || '').trim();
            if (!text || !RE.test(text)) continue;
            var box = node;
            try { box = node.closest(BOXES) || node; } catch (e) { box = node; }
            if (box && box.style.display !== 'none') box.style.display = 'none';
        }
    }

    setInterval(sweep, 800);
    try { document.addEventListener('DOMContentLoaded', sweep); } catch (e) {}
    try {
        window.Lampa.Listener.follow('app', function (e) {
            if (e && (e.type === 'ready' || e.type === 'start')) setTimeout(sweep, 300);
        });
    } catch (e) {}
}();

;
/* ===== ui_big_search.js big posters and search ===== */
/*!
 * Bigger posters and an obvious search.
 * Cards get large covers with bigger titles, TMDB posters are requested at a
 * large size, and a search icon sits in the header that opens Lampa's own
 * search with the on-screen keyboard, looking titles up in Arabic.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arBigCards) return;
    window.__arBigCards = true;

    /* --- 1. large covers --- */
    function css() {
        var style = document.getElementById('ar-big-cards');
        if (style) return;
        style = document.createElement('style');
        style.id = 'ar-big-cards';
        style.textContent = [
            '.card{width:13.5vw !important;margin-right:0.9vw !important;}',
            '.card__img{height:19.5vw !important;width:100% !important;object-fit:cover !important;}',
            '.card__title{font-size:1.05em !important;line-height:1.3 !important;}',
            '.card__age{font-size:0.85em !important;}',
            '.category-full .card{width:13.5vw !important;}',
            '.card-episode .card__imgbox .card__img{height:11vw !important;}'
        ].join('\n');
        document.head.appendChild(style);
    }

    /* --- 2. posters asked from TMDB at a large size --- */
    function posters() {
        try {
            var size = String(Lampa.Storage.field('poster_size') || '');
            var big = ['w500', 'w780', 'original'];
            if (big.indexOf(size) < 0) Lampa.Storage.set('poster_size', 'w500');
        } catch (e) {}
    }

    /* --- 3. Arabic titles and an obvious way into the search --- */
    function language() {
        try {
            var lang = String(Lampa.Storage.field('language') || '');
            var tmdb = String(Lampa.Storage.field('tmdb_lang') || '');
            if ((lang === 'ar' || !lang) && tmdb !== 'ar') Lampa.Storage.set('tmdb_lang', 'ar');
        } catch (e) {}
    }

    function searchIcon() {
        try {
            if (!Lampa.Head || !Lampa.Head.addIcon) return;
            if (document.querySelector('.head__action-ar-search')) return;
            var svg = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">'
                + '<circle cx="10.5" cy="10.5" r="6.5"></circle><line x1="15.5" y1="15.5" x2="21" y2="21"></line></svg>';
            var icon = Lampa.Head.addIcon(svg, function () {
                try { Lampa.Search.open(); } catch (e) {
                    try { Lampa.Controller.toggle('search'); } catch (e2) {}
                }
            });
            if (icon && icon.addClass) icon.addClass('head__action-ar-search');
            else if (icon && icon.classList) icon.classList.add('head__action-ar-search');
        } catch (e) {}
    }

    function apply() { css(); posters(); language(); searchIcon(); }

    apply();
    try { document.addEventListener('DOMContentLoaded', apply); } catch (e) {}
    try {
        window.Lampa.Listener.follow('app', function (e) {
            if (e && (e.type === 'ready' || e.type === 'start')) setTimeout(apply, 500);
        });
    } catch (e) {}
    setInterval(searchIcon, 3000);
}();

;
/* ===== ui_rows.js big rows for lists ===== */
/*!
 * Big rows everywhere: search results and category lists read as one row per
 * item — a number, a large logo and a large name — sized for a TV seen from
 * the sofa rather than a phone screen.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arRows) return;
    window.__arRows = true;

    function css() {
        if (document.getElementById('ar-big-rows')) return;
        var style = document.createElement('style');
        style.id = 'ar-big-rows';
        style.textContent = [
            '.category-full{counter-reset:arcard;}',
            '.category-full .card,.search .card{display:flex !important;align-items:center !important;',
            '  width:96vw !important;max-width:96vw !important;height:12.5vh !important;',
            '  margin:0.5vh 0 !important;padding:0 1.2vw !important;',
            '  background:rgba(255,255,255,0.07) !important;border-radius:0.4em !important;',
            '  counter-increment:arcard;}',
            '.category-full .card__view,.search .card__view{width:9vw !important;height:9.5vh !important;',
            '  min-width:9vw !important;margin:0 1.4vw 0 0 !important;}',
            '.category-full .card__img,.search .card__img{width:100% !important;height:100% !important;',
            '  object-fit:contain !important;}',
            '.category-full .card__title,.search .card__title{font-size:1.5em !important;font-weight:600 !important;',
            '  line-height:1.2 !important;}',
            '.category-full .card__title::before{content:counter(arcard) ".   ";color:rgba(255,255,255,0.55);}',
            '.category-full .card__age,.search .card__age{font-size:1em !important;}',
            '.category-full .card__dscr,.search .card__dscr{font-size:1.05em !important;}',
            '/* the same row shape inside the iptv channel list */',
            '.tvp .tvp-list .tvp-item{min-height:11vh !important;}',
            '.tvp .tvp-list .tvp-item__name{font-size:1.35em !important;}'
        ].join('\n');
        document.head.appendChild(style);
    }

    css();
    try { document.addEventListener('DOMContentLoaded', css); } catch (e) {}
    try {
        window.Lampa.Listener.follow('app', function (e) {
            if (e && (e.type === 'ready' || e.type === 'start')) setTimeout(css, 400);
        });
    } catch (e) {}
}();

;
/* ===== iptv_ui.js ipTV section screen ===== */
/*!
 * «سعيد تيفي» — the ipTV section screen.
 * Shown only while the ipTV activity is the current screen and nothing else
 * (settings, a dialog, the player) is open above it. Opening its own activity
 * never fires the plugin's blocking playlist parse: the list is loaded here in
 * small chunks, so the interface stays responsive on the TV.
 * Posters: TMDB w500, with the item's tvg-logo only when TMDB has none.
 * Channels tab: Lampa Live Channels style — category list on the left with
 * counts, Recently viewed + Favourites on top, big logo tiles on the right
 * numbered like a channel line-up, merged duplicates with automatic source
 * fallback, and next/previous zapping while a channel plays.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arIptvUi) return;
    window.__arIptvUi = true;

    var COMP = 'my_iptv_ar2';
    var PRE = 'my_iptv_ar2_';
    var IPTV = [COMP];
    var CTRL = 'ar_iptv';
    var PLY = 'ar_iptv_play';

    /* Lampa restores the last activity it was on. If that was the ipTV section,
       forget it, so the app starts on Lampa's own home. */
    function forgetIptvStart() {
        try {
            var raw = Lampa.Storage.get('activity', 'false');
            var saved = (typeof raw === 'string') ? JSON.parse(raw || 'false') : raw;
            if (saved && saved.component && IPTV.indexOf(saved.component) >= 0) {
                Lampa.Storage.set('activity', 'false');
            }
        } catch (e) {}
    }

    forgetIptvStart();

    /* ---------- Lampa must open on its own home (already fixed; kept) ---------- */
    var homeForced = false;
    function forceHome() {
        if (homeForced) return;
        try {
            var active = Lampa.Activity.active && Lampa.Activity.active();
            if (!active || !active.component || IPTV.indexOf(active.component) < 0) return;
            homeForced = true;
            var previous = { component: active.component, url: active.url, title: active.title, page: active.page, id: active.id };
            var home = {
                component: 'main',
                url: '',
                page: 1,
                title: (Lampa.Lang && Lampa.Lang.translate) ? Lampa.Lang.translate('title_main') : ''
            };
            var done = false;
            try { if (Lampa.Activity.replace) { Lampa.Activity.replace(home); done = true; } } catch (e) { done = false; }
            if (!done) { try { Lampa.Activity.push(home); done = true; } catch (e) { done = false; } }
            setTimeout(function () {
                try {
                    var now = Lampa.Activity.active && Lampa.Activity.active();
                    if (now && now.component && IPTV.indexOf(now.component) >= 0) Lampa.Activity.push(previous);
                } catch (e) {}
            }, 2500);
        } catch (e) {}
    }

    /* ---------- the plugin must not parse the playlist on its own (it blocks) ---------- */
    function patchComponent() {
        try {
            if (!Lampa.Component || !Lampa.Component.get || !Lampa.Component.add) return;
            var Orig = Lampa.Component.get(COMP);
            if (!Orig || Orig.__arWrap) return;
            function Wrapped(object) {
                var inst = new Orig(object);
                try {
                    inst.start = function () {
                        try { watch(); } catch (e) {}
                    };
                } catch (e) {}
                return inst;
            }
            Wrapped.__arWrap = true;
            Lampa.Component.add(COMP, Wrapped);
        } catch (e) {}
    }

    /* ---------- helpers ---------- */
    function el(tag, cls, text) {
        var d = document.createElement(tag);
        if (cls) d.className = cls;
        if (text !== undefined && text !== null) d.textContent = String(text);
        return d;
    }
    function trim(s) { return String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, ''); }
    function pad2(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
    function notify(t) { try { if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(String(t)); } catch (e) {} }

    /* ---------- playlist picking and chunked parsing ---------- */
    function playlistUrl() {
        for (var i = 0; i < 50; i++) {
            try {
                var u = Lampa.Storage.get(PRE + 'list_url_' + i, '');
                if (/^https?:\/\/./i.test(String(u || ''))) return String(u);
            } catch (e) {}
        }
        return '';
    }

    function sectionOf(group) {
        var g = String(group || '');
        if (/قنوات|قناة/.test(g)) return 'channels';
        if (/مسرح/.test(g)) return 'plays';
        if (/مسلسل|كرتون/.test(g)) return 'series';
        return 'films';
    }
    function shortCat(group) {
        var g = trim(group);
        g = g.replace(/^(أفلام|مسلسلات|مسرحيات|قنوات)\s*/, '');
        return g || trim(group);
    }
    function catRank(label) {
        var s = String(label || '');
        if (/مدبلج/.test(s)) return 6;
        if (/كرتون/.test(s)) return 7;
        if (/عرب/.test(s)) return 1;
        if (/مغرب/.test(s)) return 2;
        if (/جزائر/.test(s)) return 3;
        if (/تونس/.test(s)) return 4;
        return 8;
    }

    function parseExtinf(line) {
        var logo = '', grp = '', name = '', comma = -1, inQ = false, k, ch;
        for (k = 0; k < line.length; k++) {
            ch = line.charAt(k);
            if (ch === '"') inQ = !inQ;
            else if (ch === ',' && !inQ) { comma = k; break; }
        }
        var head = comma >= 0 ? line.slice(0, comma) : line;
        if (comma >= 0) name = trim(line.slice(comma + 1));
        var ml = head.match(/tvg-logo\s*=\s*"([^"]*)"/i);
        if (ml) logo = ml[1];
        var mg = head.match(/group-title\s*=\s*"([^"]*)"/i);
        if (mg) grp = mg[1];
        return { t: name, g: grp, l: logo };
    }

    function parsePlaylist(text, done, progress) {
        var lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
        var n = lines.length, i = 0, cur = null, group = '', items = [];
        var CHUNK = 400;
        function step() {
            var end = i + CHUNK;
            if (end > n) end = n;
            for (; i < end; i++) {
                var line = trim(lines[i]);
                if (!line) continue;
                if (line.charAt(0) === '#') {
                    if (/^#EXTINF/i.test(line)) cur = parseExtinf(line);
                    else if (/^#EXTGRP:/i.test(line)) group = trim(line.slice(7));
                    continue;
                }
                if (/^https?:\/\//i.test(line)) {
                    var it = cur || { t: '', g: group, l: '' };
                    var g = trim(it.g || group) || 'أخرى';
                    var title = trim(it.t) || 'بدون عنوان';
                    if (!/(radio|راديو|رادیو)/i.test(g + ' ' + title)) {
                        items.push({ t: title, u: line, g: g, l: it.l || '', sec: sectionOf(g) });
                    }
                    cur = null;
                }
            }
            if (progress) progress(n ? Math.round(i / n * 100) : 100);
            if (i < n) setTimeout(step, 1);
            else done(items);
        }
        step();
    }

    function fetchText(url, ok, fail, timeoutMs) {
        var x = null, done = false;
        function fin(good, t) { if (done) return; done = true; if (good) ok(t); else fail(); }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url + (url.indexOf('?') < 0 ? '?' : '&') + 'v=' + Math.floor(Date.now() / 600000), true); } catch (e2) { fin(false); return; }
        try { x.timeout = timeoutMs || 30000; } catch (e3) {}
        x.onload = function () { if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText); else fin(false); };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    /* ---------- channel catalogue: merge duplicates, keep all sources ---------- */
    var CAT_MOROCCO = 'المغرب';
    var CAT_BEIN = 'Bein Sport';
    var CAT_DOC = 'الوثائقيات';
    var CAT_FRANCE = 'فرنسا';
    /* channels blocked for good: they never appear in any category */
    var BLOCKED_CH = [/story ?chan+el/i, /storychanel/i, /ستوري ?شانل/, /ستوري ?تشينل/];
    function isBlockedChannel(name) {
        var k = chKeyOf(name);
        if (!k) return false;
        var i;
        for (i = 0; i < BLOCKED_CH.length; i++) if (BLOCKED_CH[i].test(k)) return true;
        var extra = [];
        try { extra = JSON.parse(Lampa.Storage.get('ar_iptv_blocked', '[]') || '[]'); } catch (e) { extra = []; }
        for (i = 0; i < extra.length; i++) if (chKeyOf(extra[i]) === k) return true;
        return false;
    }

    var COUNTRY = {
        MA: 'المغرب', DZ: 'الجزائر', TN: 'تونس', LY: 'ليبيا', EG: 'مصر', MR: 'موريتانيا',
        SD: 'السودان', SO: 'الصومال', DJ: 'جيبوتي', KM: 'جزر القمر',
        SA: 'السعودية', AE: 'الإمارات', QA: 'قطر', KW: 'الكويت', BH: 'البحرين', OM: 'عُمان',
        YE: 'اليمن', JO: 'الأردن', LB: 'لبنان', SY: 'سوريا', IQ: 'العراق', PS: 'فلسطين',
        FR: 'فرنسا', BE: 'بلجيكا', CH: 'سويسرا', CA: 'كندا', DE: 'ألمانيا', ES: 'إسبانيا',
        IT: 'إيطاليا', PT: 'البرتغال', NL: 'هولندا', UK: 'بريطانيا', GB: 'بريطانيا',
        IE: 'أيرلندا', LU: 'لوكسمبورغ', MC: 'موناكو', AD: 'أندورا',
        SE: 'السويد', NO: 'النرويج', DK: 'الدنمارك', FI: 'فنلندا', IS: 'آيسلندا',
        PL: 'بولندا', RO: 'رومانيا', RU: 'روسيا', UA: 'أوكرانيا', TR: 'تركيا', GR: 'اليونان',
        AT: 'النمسا', CZ: 'التشيك', SK: 'سلوفاكيا', HU: 'المجر', BG: 'بلغاريا', HR: 'كرواتيا',
        RS: 'صربيا', SI: 'سلوفينيا', BA: 'البوسنة', AL: 'ألبانيا', MK: 'مقدونيا',
        ME: 'الجبل الأسود', XK: 'كوسوفو', MD: 'مولدوفا', BY: 'بيلاروسيا', LT: 'ليتوانيا',
        LV: 'لاتفيا', EE: 'إستونيا', CY: 'قبرص', MT: 'مالطا', GE: 'جورجيا', AM: 'أرمينيا',
        AZ: 'أذربيجان', KZ: 'كازاخستان', UZ: 'أوزبكستان', KG: 'قيرغيزستان', TJ: 'طاجيكستان',
        TM: 'تركمانستان', MN: 'منغوليا',
        US: 'أمريكا', MX: 'المكسيك', BR: 'البرازيل', CL: 'تشيلي', CO: 'كولومبيا',
        PE: 'بيرو', VE: 'فنزويلا', EC: 'الإكوادور', UY: 'أوروغواي', PY: 'باراغواي',
        BO: 'بوليفيا', CR: 'كوستاريكا', PA: 'بنما', DO: 'الدومينيكان', CU: 'كوبا',
        AU: 'أستراليا', NZ: 'نيوزيلندا',
        IN: 'الهند', PK: 'باكستان', BD: 'بنغلاديش', LK: 'سريلانكا', NP: 'نيبال',
        AF: 'أفغانستان', IR: 'إيران', ID: 'إندونيسيا', MY: 'ماليزيا', PH: 'الفلبين',
        TH: 'تايلاند', VN: 'فيتنام', CN: 'الصين', JP: 'اليابان', KR: 'كوريا', HK: 'هونغ كونغ',
        TW: 'تايوان', SG: 'سنغافورة', MM: 'ميانمار', KH: 'كمبوديا',
        ZA: 'جنوب أفريقيا', NG: 'نيجيريا', KE: 'كينيا', ET: 'إثيوبيا', GH: 'غانا',
        SN: 'السنغال', CI: 'ساحل العاج', CM: 'الكاميرون', AO: 'أنغولا', MZ: 'موزمبيق',
        TZ: 'تنزانيا', UG: 'أوغندا', ZW: 'زيمبابوي', ZM: 'زامبيا', NA: 'ناميبيا',
        BW: 'بوتسوانا', RW: 'رواندا', CD: 'الكونغو', CG: 'الكونغو', GA: 'الغابون',
        ML: 'مالي', NE: 'النيجر', TD: 'تشاد', BF: 'بوركينا فاسو', GN: 'غينيا',
        SL: 'سيراليون', LR: 'ليبيريا', TG: 'توغو', BJ: 'بنين', GM: 'غامبيا',
        GW: 'غينيا بيساو', MU: 'موريشيوس', MG: 'مدغشقر', CV: 'الرأس الأخضر'
    };
    var COUNTRY_ALIAS = {
        MAROC: 'المغرب', MOROCCO: 'المغرب', MAROCAIN: 'المغرب', MAGHREB: 'المغرب',
        MAROCAINE: 'المغرب', 'المغرب': 'المغرب',
        FRANCE: 'فرنسا', FRENCH: 'فرنسا', FRANCAIS: 'فرنسا', 'FRANÇAIS': 'فرنسا',
        FRANCAISE: 'فرنسا', 'FRANÇAISE': 'فرنسا',
        ARABIC: 'عربية', ARABE: 'عربية', ARAB: 'عربية', AR: 'عربية',
        ENGLISH: 'الإنجليزية', ANGLAIS: 'الإنجليزية', EN: 'الإنجليزية'
    };

    function isDocText(s) {
        return /وثائق|document|d[ée]couverte|discovery|nat\s*geo|national geographic|bbc earth|animal planet|smithsonian|curiosity|investigation discovery|crime\s*\+?\s*investigation|plan[èe]te|ushuaia|odyss[ée]e|science\s*(&|et)\s*vie|histoire tv|échappées|echappees|seasons|escales|aventure|nature|wild|voyage/i.test(String(s || ''));
    }
    function chCatRank(label) {
        if (label === CAT_MOROCCO) return 0;
        if (label === CAT_BEIN) return 1;
        if (label === CAT_DOC) return 2;
        if (label === CAT_FRANCE) return 3;
        return 4;
    }
    function stripCatPrefix(g) {
        return trim(String(g || '').replace(/^(قنوات|قناة|باقة|قسم)\s*/, ''));
    }
    var GENRE_AR = [
        [/^be?in\b/i, CAT_BEIN],
        [/^osn\b/i, 'OSN'],
        [/^mbc\b/i, 'MBC'],
        [/^netflix\b/i, 'Netflix'],
        [/^shahid\b/i, 'شاهد'],
        [/^rotana\b/i, 'روتانا'],
        [/uefa|champions league|دوري الأبطال/i, 'دوري أبطال أوروبا'],
        [/f1|formula|motogp/i, 'فورمولا 1 وموتو جي بي'],
        [/sport|رياض/i, 'رياضة'],
        [/relax/i, 'استرخاء'],
        [/uhd|4k|8k/i, 'قنوات 4K'],
        [/news|أخبار|information/i, 'أخبار'],
        [/kid|jeunesse|enfant|طفل|كرتون/i, 'أطفال'],
        [/music|musique|أغاني|طرب/i, 'موسيقى'],
        [/relig|islam|قرآن|قران|دين/i, 'دينية'],
        [/general|g[ée]n[ée]rale|عام/i, 'عامة'],
        [/divertissement|ترفيه/i, 'ترفيه'],
        [/mov|film|cin[ée]ma|أفلام/i, 'أفلام'],
        [/seri|مسلسل|دراما|drama/i, 'مسلسلات']
    ];

    function channelCategory(rawGroup, title) {
        var g = trim(rawGroup || '');
        var t = trim(title || '');
        /* documentaries: one combined section, whatever their country or group */
        if (isDocText(g) || isDocText(t)) return CAT_DOC;
        /* beIN Sports: one section */
        if (/be?in|بين\s*سبورت/i.test(g) || /^be?in\b/i.test(t)) return CAT_BEIN;
        /* a country prefix, e.g. "FR| GÉNÉRALE", "MA | MAROC", "OSN| ..." (from the group, else from the name) */
        var m = g.match(/^\s*([A-Za-z\u00C0-\u017F]{2,12})/);
        if (!m && !g) m = t.match(/^\s*([A-Za-z\u00C0-\u017F]{2,5})\s*[\|:\-]/);
        var pre = m ? m[1].toUpperCase() : '';
        var low = (g || t).toLowerCase();
        if (/maroc|morocco|مغرب/.test(low)) return CAT_MOROCCO;
        if (/france|fran[çc]ais|فرنس/.test(low)) return CAT_FRANCE;
        /* Arabic country adjectives used as group names: «قنوات جزائرية» → الجزائر, «قنوات سورية» → سوريا */
        var adj = stripCatPrefix(g);
        var AR_COUNTRY = {
            'جزائرية': 'الجزائر', 'تونسية': 'تونس', 'مصرية': 'مصر', 'سورية': 'سوريا', 'لبنانية': 'لبنان',
            'عراقية': 'العراق', 'سعودية': 'السعودية', 'خليجية': 'الخليج', 'إماراتية': 'الإمارات', 'اماراتية': 'الإمارات',
            'كويتية': 'الكويت', 'قطرية': 'قطر', 'بحرينية': 'البحرين', 'عمانية': 'عُمان', 'أردنية': 'الأردن', 'اردنية': 'الأردن',
            'فلسطينية': 'فلسطين', 'يمنية': 'اليمن', 'سودانية': 'السودان', 'ليبية': 'ليبيا', 'موريتانية': 'موريتانيا',
            'صومالية': 'الصومال', 'تركية': 'تركيا', 'إيرانية': 'إيران', 'ايرانية': 'إيران', 'أمريكية': 'أمريكا', 'امريكية': 'أمريكا',
            'بريطانية': 'بريطانيا', 'ألمانية': 'ألمانيا', 'المانية': 'ألمانيا', 'إسبانية': 'إسبانيا', 'اسبانية': 'إسبانيا',
            'إيطالية': 'إيطاليا', 'ايطالية': 'إيطاليا', 'هندية': 'الهند', 'باكستانية': 'باكستان', 'كردية': 'كردستان',
            'أفريقية': 'أفريقيا', 'افريقية': 'أفريقيا', 'أوروبية': 'أوروبا', 'اوروبية': 'أوروبا', 'آسيوية': 'آسيا'
        };
        if (AR_COUNTRY[adj]) return AR_COUNTRY[adj];
        if (/^ar$/.test((pre || '').toLowerCase()) || /^ar\b/.test(low)) return 'عربية';
        if (pre && COUNTRY[pre]) return COUNTRY[pre];
        if (pre && COUNTRY_ALIAS[pre]) return COUNTRY_ALIAS[pre];
        var hi = pre ? g.slice(pre.length).replace(/^[\s\|\-–:]+/, '') : g;
        for (var i = 0; i < GENRE_AR.length; i++) {
            if (GENRE_AR[i][0].test(g) || GENRE_AR[i][0].test(hi)) return GENRE_AR[i][1];
        }
        /* already Arabic: keep the group name, without the leading «قنوات» */
        if (/[\u0600-\u06FF]/.test(g)) return stripCatPrefix(g) || 'أخرى';
        return 'أخرى';
    }

    function groupName(rawGroup, title) {
        return channelCategory(rawGroup, title);
    }
    function chKeyOf(name) {
        return trim(String(name || '')).toLowerCase().replace(/\s+/g, ' ');
    }

    /* parse a channels-only / full playlist for the channels tab, chunked */
    function parseChannelList(text, done, progress) {
        var lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
        var n = lines.length, i = 0, cur = null, sticky = '', out = [];
        var CHUNK = 600;
        function step() {
            var end = i + CHUNK;
            if (end > n) end = n;
            for (; i < end; i++) {
                var line = trim(lines[i]);
                if (!line) continue;
                if (line.charAt(0) === '#') {
                    if (/^#EXTINF/i.test(line)) cur = parseExtinf(line);
                    else if (/^#EXTGRP:/i.test(line)) sticky = trim(line.slice(8));
                    continue;
                }
                if (/^https?:\/\//i.test(line)) {
                    var it = cur || { t: '', g: sticky, l: '' };
                    var g = trim(it.g || sticky || '');
                    var title = trim(it.t);
                    cur = null;
                    if (!title) continue;
                    if (/\/(movie|series)\//i.test(line)) continue;                 /* VOD, not a channel */
                    if (/(^|\s)[Ss]\d{1,2}\s*[Ee]\d{1,3}(\s|$)/.test(title)) continue;
                    if (/(radio|راديو|رادیو)/i.test(g + ' ' + title)) continue;
                    out.push({ t: title, g: groupName(g, title), l: it.l || '', u: line });
                }
            }
            if (progress) progress(n ? Math.round(i / n * 100) : 100);
            if (i < n) setTimeout(step, 1);
            else done(out);
        }
        step();
    }

    function liveListUrls() {
        var raw = null, out = [], i;
        try { raw = Lampa.Storage.get('iptv_playlist_custom', '[]'); } catch (e) {}
        if (typeof raw === 'string') { try { raw = JSON.parse(raw || '[]'); } catch (e2) { raw = []; } }
        if (!raw || !raw.length) return out;
        for (i = 0; i < raw.length; i++) {
            var it = raw[i];
            var u = it && (it.url || '');
            if (!it) continue;
            if (/^sunic-iptv-/.test(String(it.id || ''))) continue;   /* open catalogs (Russian/Uzbek/free) aren't his line */
            if (/^https?:\/\/./i.test(String(u || '')) && out.indexOf(String(u)) < 0) out.push(String(u));
        }
        return out;
    }

    function composeChannels(extraRaw, baseRaw) {
        var byKey = {}, out = [], i;
        function add(raw) {
            var t = trim(raw && raw.t);
            if (!t) return;
            if (isBlockedChannel(t)) return;
            var k = chKeyOf(t);
            var ch = byKey[k];
            if (!ch) {
                ch = { k: k, t: t, g: groupName(raw.g, t), l: raw.l || '', src: [], num: 0 };
                byKey[k] = ch;
                out.push(ch);
            }
            if (!ch.l && raw.l) ch.l = raw.l;
            if (raw.u && ch.src.indexOf(raw.u) < 0) ch.src.push(raw.u);
        }
        for (i = 0; i < extraRaw.length; i++) add(extraRaw[i]);
        for (i = 0; i < baseRaw.length; i++) add(baseRaw[i]);
        for (i = 0; i < out.length; i++) out[i].num = i + 1;
        return out;
    }
    function groupsFromCatalog(cat) {
        var seen = {}, list = [], i;
        for (i = 0; i < cat.length; i++) {
            var g = cat[i].g;
            if (!seen[g]) { seen[g] = { g: g, count: 0 }; list.push(seen[g]); }
            seen[g].count++;
        }
        return list;
    }

    /* ---------- posters: TMDB w500 first, tvg-logo only as fallback ---------- */
    var posterMem = {};
    var posterStore = null;
    try {
        posterStore = JSON.parse(Lampa.Storage.get('ar_posters_v1', '{}') || '{}') || {};
    } catch (e) { posterStore = {}; }
    var posterSaveAt = 0;
    function savePosterStore() {
        var now = Date.now();
        if (now - posterSaveAt < 4000) return;
        posterSaveAt = now;
        try { Lampa.Storage.set('ar_posters_v1', JSON.stringify(posterStore)); } catch (e) {}
    }

    function tmdbPathFromLogo(logo) {
        var m = String(logo || '').match(/image\.tmdb\.org\/t\/p\/[^/]+\/(.+)$/);
        return m ? m[1] : '';
    }
    function tmdbImage(path) {
        var p = String(path || '');
        if (!p) return '';
        if (/^https?:\/\//i.test(p)) return p;
        try { return Lampa.TMDB.image('t/p/w500/' + p.replace(/^\/+/, '')); }
        catch (e) { return 'https://image.tmdb.org/t/p/w500/' + p.replace(/^\/+/, ''); }
    }
    function logoToPoster(logo) {
        var path = tmdbPathFromLogo(logo);
        return path ? tmdbImage(path) : String(logo || '');
    }

    function cleanQuery(title, sec) {
        var s = String(title || '');
        s = s.replace(/[Ss]\d{1,3}\s*[Ee]\d{1,4}/g, ' ');
        s = s.replace(/\(\s*(19|20)\d{2}\s*\)/g, ' ');
        s = s.replace(/\s+(19|20)\d{2}\s*$/g, ' ');
        s = s.replace(/^(مسرحية|فيلم|مسلسل)\s+/g, ' ');
        s = s.replace(/\s+/g, ' ');
        return trim(s) || trim(title);
    }

    function tmdbSearch(item, cb) {
        var q = cleanQuery(item.t, item.sec);
        posterMem[q] = posterMem[q] || posterStore[q];
        if (posterMem[q] !== undefined) { cb(posterMem[q]); return; }
        posterMem[q] = '';  /* pending: don't start it twice */
        try {
            var net = new Lampa.Reguest();
            net.timeout(12000);
            var path = 'search/' + (item.sec === 'series' ? 'tv' : 'movie') +
                '?query=' + encodeURIComponent(q) + '&language=ar&include_adult=false&page=1';
            net.silent(Lampa.TMDB.api(path), function (data) {
                var res = (data && data.results) || [], pick = '', k;
                for (k = 0; k < res.length; k++) {
                    if (res[k] && res[k].poster_path) { pick = res[k].poster_path; break; }
                }
                posterMem[q] = pick;
                if (pick) { posterStore[q] = pick; savePosterStore(); }
                cb(pick);
            }, function () { cb(''); }, false);
        } catch (e) { cb(''); }
    }

    /* TMDB searches run one at a time, a moment apart */
    var searchQueue = [], searching = false;
    function queueSearch(item, cb) {
        searchQueue.push(function (next) {
            tmdbSearch(item, function (path) { cb(path); next(); });
        });
        pumpSearch();
    }
    function pumpSearch() {
        if (searching) return;
        var job = searchQueue.shift();
        if (!job) return;
        searching = true;
        try {
            job(function () {
                searching = false;
                setTimeout(pumpSearch, 40);
            });
        } catch (e) { searching = false; }
    }

    function paintPoster(item, img, letter) {
        var logo = item.l || '';
        if (item._p) { setSrc(img, letter, item._p); return; }
        if (tmdbPathFromLogo(logo)) {
            item._p = logoToPoster(logo);
            setSrc(img, letter, item._p);
            return;
        }
        if (logo) setSrc(img, letter, logo);       /* tvg-logo shows while we ask TMDB */
        if (item.sec === 'channels' || item.sec === 'plays') return;
        queueSearch(item, function (path) {
            if (path) {
                item._p = tmdbImage(path);
                if (img && img.parentNode) setSrc(img, letter, item._p);
            } else if (!logo) {
                item._p = '';                        /* keep the letter tile */
            } else {
                item._p = logo;
            }
        });
    }
    function setSrc(img, letter, url) {
        if (!img || !url) return;
        img.onload = function () { if (letter) letter.style.display = 'none'; };
        img.onerror = function () { img.style.display = 'none'; if (letter) letter.style.display = 'flex'; };
        img.src = url;
    }
    function letterColor(text) {
        var h = 0, s = String(text || '?'), i;
        for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
        return 'linear-gradient(135deg,hsl(' + h + ',38%,34%),hsl(' + ((h + 40) % 360) + ',42%,20%))';
    }
    function firstLetter(text) {
        var s = String(text || '').replace(/^\s+/, '');
        return s ? s.charAt(0) : '?';
    }

    /* ---------- release year & popularity (newest first, then older; more popular first) ---------- */
    var RELIG_RE = /(فتوى|فتاوى|خطب[ةه]?|نبي الرحمة|السيرة النبوية|رجال حول الرسول|عليه السلام|دعاء|أدعية|ادعية|قرآن|قران|مصحف|تلاوة|تلاوات|تراويح|تهجد|ترتيل|مرتل|مجود|خاشع|خاشعة|مواعظ|موعظة|بكاء|أناشيد|اناشيد|نشيد|إسلامي|اسلامي|عظات|قداس|إنجيل|انجيل|رهبان|كنيسة|الشيخ|شيخ|علماء|داعية|دعاة|محاضرة|محاضرات|ندوة|تفسير|سيرة|فقه|زكاة|الصلاة|صلاة|الحرم|النبوي|المكي|جزء عم|حزب|سورة|رمضان|quran|koran|fatwa|fatawa|sermon|khutba|sheikh|sheik|dawah|salaf|sunnah|hadith|tafsir|mosque|islamic|nasheed|anasheed|tajweed|ramadan|tarawih|taraweeh|prayer|doaa|preacher|muezzin)/i;
    function yearOf(s) {
        var t = String(s || '');
        var m = t.match(/(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/);
        if (m) return parseInt(m[1], 10);
        var ar = t.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
        m = ar.match(/(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/);
        return m ? parseInt(m[1], 10) : 0;
    }
    function folderYear(u) {
        var f = folderKey(u);
        var m = String(f || '').match(/(?:^|[^0-9])((?:19|20)\d{2})(?:[^0-9]|$)/g) || [];
        var best = 0, i, n;
        for (i = 0; i < m.length; i++) {
            n = parseInt(String(m[i]).replace(/[^0-9]/g, ''), 10);
            if (n > best && n <= 2030) best = n;
        }
        return best;
    }
    function itemYear(it) {
        if (!it) return 0;
        if (it.y) { var n = parseInt(it.y, 10); if (n > 1800 && n < 2100) return n; }
        return yearOf(it.t);
    }
    function itemPop(it) {
        if (!it) return 0;
        if (typeof it.d === 'number') return it.d;
        if (it.pop) return it.pop;
        return 0;
    }
    function sortByNewest(list) {
        var idx = [], i;
        for (i = 0; i < (list || []).length; i++) idx.push(i);
        idx.sort(function (a, b) {
            var ya = itemYear(list[a]), yb = itemYear(list[b]);
            if (ya !== yb) {
                if (!ya) return 1;
                if (!yb) return -1;
                return yb - ya;
            }
            var pa = itemPop(list[a]), pb = itemPop(list[b]);
            if (pa !== pb) return pb - pa;
            return a - b;
        });
        var out = [];
        for (i = 0; i < idx.length; i++) out.push(list[idx[i]]);
        return out;
    }

    /* ---------- data ---------- */
    var D = {
        items: null, loading: false, error: '', prog: 0, list: [], listKey: '',
        chCatalog: null, chMap: {}, chGroups: null, chStage: 0, chProg: 0,
        dead: null, extra: null, healthStage: 0, chRaw: null
    };
    var S = {
        tab: 'films', cat: '', zone: 'tabs', ti: 0, ci: 0, gi: 0, first: 0,
        view: 'grid', eps: null, epsTitle: '', epsBack: 0,
        selIdx: -1, cfirst: 0, tfirst: 0, tiles: [], tileKey: '', pendingCats: false,
        prevTab: 'films'
    };
    var TABS = [
        { key: 'films', title: 'أفلام' },
        { key: 'series', title: 'مسلسلات' },
        { key: 'plays', title: 'مسرحيات' },
        { key: 'channels', title: 'قنوات' }
    ];
    var COLS = 3, GRID_ROWS = 2, LIST_ROWS = 7;
    var TCOLS = 4, TROWS = 3, CAT_ROWS = 6, CHIP_ROWS = 6;
    var RECENT_MAX = 30, FAV_MAX = 200;
    var K_RECENT = 'ar_iptv_recents_v1', K_FAV = 'ar_iptv_favs_v1';
    var HEALTH_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/channels-health.json';
    var EXTRA_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/extra-channels.json';
    var VOD_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/extra-vod.json';

    var catCache = {};
    function categoriesFor(tab) {
        if (catCache[tab] !== undefined) return catCache[tab];
        var seen = {}, list = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            if (items[i].sec !== tab) continue;
            var g = items[i].g;
            if (!seen[g]) { seen[g] = 1; list.push({ g: g, label: shortCat(g), rank: catRank(shortCat(g)) }); }
        }
        list.sort(function (a, b) { return a.rank - b.rank; });
        catCache[tab] = list;
        return list;
    }

    /* one card per series, its episodes inside — whatever the naming
       ("Show S01 E02", "Show 1x02", "Show الحلقة 12", or plain "ep07" files of one folder) */
    function epInfo(title) {
        var t = trim(title), m;
        if ((m = t.match(/^(.*?)[\s\-–_]*[Ss](\d{1,3})\s*[Ee](\d{1,4})\s*$/))) return { name: trim(m[1]), s: parseInt(m[2], 10), e: parseInt(m[3], 10) };
        if ((m = t.match(/^(.*?)[\s\-–_]*(\d{1,2})\s*x\s*(\d{1,4})\s*$/))) return { name: trim(m[1]), s: parseInt(m[2], 10), e: parseInt(m[3], 10) };
        if ((m = t.match(/^(.*?)[\s\-–_]*(?:ال)?موسم\s*(\d{1,2})\s*(?:ال)?(?:حلقة)?\s*(\d{1,4})\s*$/))) return { name: trim(m[1]), s: parseInt(m[2], 10), e: parseInt(m[3], 10) };
        if ((m = t.match(/^(.*?)[\s\-–_]*(?:ال)?حلقة\s*(\d{1,4})\s*$/))) return { name: trim(m[1]), s: 0, e: parseInt(m[2], 10) };
        if ((m = t.match(/^(?:ep|episode|e)[\s\-_.]*(\d{1,4})(?:\.\w+)?\s*$/i))) return { name: '', s: 0, e: parseInt(m[1], 10) };
        return null;
    }
    function folderKey(u) {
        var s = String(u || '').split(/[?#]/)[0];
        var i = s.lastIndexOf('/');
        return i > 0 ? s.slice(0, i) : s;
    }
    function folderName(u) {
        var f = folderKey(u), seg = f.substring(f.lastIndexOf('/') + 1);
        try { seg = decodeURIComponent(seg); } catch (e) {}
        seg = seg.replace(/\.(mp4|mkv|m3u8|avi|webm)$/i, '');
        seg = seg.replace(/^(series|show|مسلسل|mosalsal)[\-_ ]+/i, '');
        seg = seg.replace(/[\-_ ]+(19|20)\d{2}$/, '');
        seg = seg.replace(/[\-_]+/g, ' ');
        seg = trim(seg);
        if (seg.length > 1) seg = seg.charAt(0).toUpperCase() + seg.slice(1);
        return seg || 'مسلسل';
    }
    function groupShows(arr) {
        var map = {}, out = [], i;
        for (i = 0; i < arr.length; i++) {
            var it = arr[i];
            var t = trim(it.t);
            var info = epInfo(t);
            var name = info ? info.name : t;
            var key, disp;
            if (name && name.length >= 2) { key = 'n:' + chKeyOf(name); disp = name; }
            else { key = 'd:' + folderKey(it.u); disp = folderName(it.u); }
            var sh = map[key];
            if (!sh) {
                sh = { t: disp, l: it.l || '', sec: 'series', kind: 'show', eps: [], g: it.g };
                map[key] = sh;
                out.push(sh);
            }
            if (!sh.l && it.l) sh.l = it.l;
            var sn = info ? info.s : 0, en = info ? info.e : 0;
            var label = (sn > 0 && en > 0) ? ('الموسم ' + sn + ' · الحلقة ' + en) : (en > 0 ? ('الحلقة ' + en) : t);
            sh.eps.push({ t: t, u: it.u, l: it.l || '', sec: 'series', g: it.g, s: sn, e: en, ep: label, y: it.y || '', d: it.d || 0 });
        }
        for (i = 0; i < out.length; i++) {
            out[i].eps.sort(function (a, b) { return (a.s - b.s) || (a.e - b.e); });
            var shy = yearOf(out[i].t) || (out[i].eps.length ? folderYear(out[i].eps[0].u) : 0) || (out[i].eps.length ? (parseInt(out[i].eps[0].y, 10) || yearOf(out[i].eps[0].t)) : 0);
            out[i].y = shy ? String(shy) : '';
            var pmax = 0, ei, dd;
            for (ei = 0; ei < out[i].eps.length; ei++) { dd = out[i].eps[ei].d || 0; if (dd > pmax) pmax = dd; }
            out[i].d = pmax;
        }
        return sortByNewest(out);
    }

    function catLists(redraw) {
        if (S.cat && D.items) {
            var ccl = categoriesFor(S.tab), ci2, okCat = false;
            for (ci2 = 0; ci2 < ccl.length; ci2++) if (ccl[ci2].g === S.cat) { okCat = true; break; }
            if (!okCat) { S.cat = ''; S.ci = 0; }
        }
        var key = S.tab + '|' + S.cat + '|' + (D.items ? D.items.length : 0);
        if (key === D.listKey && D.list) return;
        D.listKey = key;
        var out = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (it.sec !== S.tab) continue;
            if (S.cat && it.g !== S.cat) continue;
            if (S.tab === 'films' && RELIG_RE.test(it.t)) continue;   /* fatwas, prayers and Quran clips are not films */
            out.push(it);
        }
        D.list = (S.tab === 'series') ? groupShows(out) : sortByNewest(out);
    }

    /* extra Arabic/Moroccan films, series and plays (daily archive.org probe): working only */
    var vodStage = 0;
    function loadExtraVod() {
        if (vodStage !== 0) return;
        vodStage = 1;
        fetchText(VOD_URL, function (t) {
            vodStage = 2;
            try {
                var j = JSON.parse(t), list = (j && j.items) || [], i, add = [];
                for (i = 0; i < list.length; i++) {
                    var it = list[i];
                    if (!it || !it.u || !it.t) continue;
                    var sec0 = it.sec || 'films';
                    if (sec0 === 'films' && RELIG_RE.test(it.t)) continue;
                    add.push({ t: String(it.t), u: String(it.u), g: it.g || 'أخرى', l: it.l || '', sec: sec0, y: it.y ? String(it.y) : '', d: (typeof it.d === 'number' ? it.d : 0) });
                }
                if (add.length && D.items && D.items.length) {
                    D.items = add.concat(D.items);      /* the new finds come first */
                    catCache = {};
                    catLists(false);
                    if (visible) renderAll();
                }
            } catch (e) {}
        }, function () { vodStage = 2; }, 20000);
    }

    function ensureData() {
        if (D.items || D.loading) { renderAll(); return; }
        var url = playlistUrl();
        if (!url) {
            D.error = 'ما كايناش قائمة' + '\n' + 'زيد قائمة من الإعدادات ثم عاود';
            renderAll();
            return;
        }
        D.loading = true; D.prog = 0; D.error = '';
        renderAll();
        fetchText(url, function (text) {
            parsePlaylist(text, function (items) {
                D.items = items;
                D.loading = false;
                if (!items.length) D.error = 'القائمة خاوية';
                catCache = {};
                catLists(false);
                loadExtraVod();
                if (visible && S.zone === 'tabs' && !D.backArmed && S.tab === 'channels') S.tab = S.prevTab || 'films';
                renderAll();
            }, function (p) {
                D.prog = p;
                var st = document.getElementById('ar-iptv-prog');
                if (st) st.textContent = p + '%';
            });
        }, function () {
            D.loading = false;
            D.error = 'ما قدرناش نجيبو القائمة' + '\n' + 'تحقق من الإنترنت ثم عاود';
            renderAll();
        });
    }

    /* ---------- channels: recently viewed / favourites ---------- */
    function storeList(key) {
        var v = null, out = [], i;
        try { v = Lampa.Storage.get(key, '[]'); } catch (e) {}
        if (typeof v === 'string') { try { v = JSON.parse(v || '[]'); } catch (e2) { v = []; } }
        if (!v || typeof v.length !== 'number') return out;
        for (i = 0; i < v.length; i++) if (typeof v[i] === 'string' && v[i]) out.push(v[i]);
        return out;
    }
    function storeListSet(key, arr) {
        try { Lampa.Storage.set(key, JSON.stringify(arr)); } catch (e) {}
    }
    function recents() { return storeList(K_RECENT); }
    function favs() { return storeList(K_FAV); }
    function isFav(ch) { return !!ch && favs().indexOf(ch.k) >= 0; }
    function addRecent(ch) {
        if (!ch || !ch.k) return;
        var r = recents(), i;
        for (i = r.length - 1; i >= 0; i--) if (r[i] === ch.k) r.splice(i, 1);
        r.unshift(ch.k);
        storeListSet(K_RECENT, r.slice(0, RECENT_MAX));
    }
    function toggleFav(ch) {
        if (!ch || !ch.k) return false;
        var f = favs(), at = f.indexOf(ch.k), added = at < 0;
        if (at >= 0) f.splice(at, 1); else f.unshift(ch.k);
        storeListSet(K_FAV, f.slice(0, FAV_MAX));
        return added;
    }
    function channelByKey(k) {
        return D.chMap && D.chMap[k] ? D.chMap[k] : null;
    }

    /* ---------- channels: load the same playlist Live Channels uses ---------- */
    function channelBaseRaw() {
        var out = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (it.sec !== 'channels') continue;
            out.push({ t: it.t, g: it.g, l: it.l, u: it.u });
        }
        return out;
    }

    /* the daily probe (lampa-health workflow): dead source urls + extra working channels */
    function loadHealthFiles() {
        if (D.healthStage !== 0) return;
        D.healthStage = 1;
        var pending = 2;
        function one() {
            pending--;
            if (pending > 0) return;
            D.healthStage = 2;
            if (D.chRaw) finalizeChannels(D.chRaw[0], D.chRaw[1]);
        }
        fetchText(HEALTH_URL, function (t) {
            try {
                var j = JSON.parse(t);
                if (j && j.dead && j.dead.length) D.dead = j.dead;
            } catch (e) {}
            one();
        }, one, 15000);
        fetchText(EXTRA_URL, function (t) {
            try {
                var j = JSON.parse(t);
                if (j && j.items && j.items.length) D.extra = j.items;
            } catch (e) {}
            one();
        }, one, 15000);
    }

    function finalizeChannels(extraRaw, baseRaw) {
        D.chRaw = [extraRaw, baseRaw];
        loadHealthFiles();
        var allExtra = (extraRaw || []).slice();
        if (D.extra && D.extra.length) allExtra = allExtra.concat(D.extra);
        var cat = composeChannels(allExtra, baseRaw);
        var map = {}, i, j;
        if (D.dead && D.dead.length) {
            var deadMap = {};
            for (i = 0; i < D.dead.length; i++) deadMap[D.dead[i]] = 1;
            var alive = [];
            for (i = 0; i < cat.length; i++) {
                var ch = cat[i];
                if (ch.src && ch.src.length) {
                    var keep = [];
                    for (j = 0; j < ch.src.length; j++) if (!deadMap[ch.src[j]]) keep.push(ch.src[j]);
                    if (!keep.length) continue;      /* every source probed dead → hidden */
                    ch.src = keep;
                }
                ch.num = alive.length + 1;
                alive.push(ch);
            }
            if (alive.length) cat = alive;          /* never empty the list on a bad probe */
        }
        for (i = 0; i < cat.length; i++) map[cat[i].k] = cat[i];
        D.chCatalog = cat;
        D.chMap = map;
        D.chGroups = groupsFromCatalog(cat);
        D.chStage = 2;
        D.chProg = 100;
        S.tileKey = '';
        if (S.selIdx >= 2 + D.chGroups.length) S.selIdx = D.chGroups.length ? 2 : 0;
        if (S.pendingCats && S.tab === 'channels' && S.zone === 'tabs' && D.chGroups.length) S.zone = 'cats';
        S.pendingCats = false;
        if (visible) renderAll();
    }

    function ensureChannels() {
        if (D.chStage === 2 || D.chStage === 1) return;
        if (!D.items) return;
        var base = channelBaseRaw();
        var lists = liveListUrls();
        if (!lists.length) { finalizeChannels([], base); return; }
        D.chStage = 1; D.chProg = 0;
        var extras = [], li = 0;
        function nextList() {
            if (li >= lists.length) { finalizeChannels(extras, base); return; }
            var url = lists[li++];
            fetchText(url, function (text) {
                parseChannelList(text, function (list) {
                    if (list && list.length) extras = extras.concat(list);
                    nextList();
                }, function (p) {
                    D.chProg = p;
                    var st = document.getElementById('ar-iptv-chprog');
                    if (st) st.textContent = p + '%';
                });
            }, function () { nextList(); }, 60000);
        }
        nextList();
    }

    function sideEntries() {
        var out = [
            { type: 'recent', label: 'شوهدت مؤخراً', count: recents().length },
            { type: 'fav', label: 'المفضلة', count: favs().length }
        ];
        var groups = (D.chGroups || []).slice(), i;
        groups.sort(function (a, b) {
            var ra = chCatRank(a.g), rb = chCatRank(b.g);
            if (ra !== rb) return ra - rb;
            if (ra === 4) {
                if (b.count !== a.count) return b.count - a.count;
                return String(a.g).localeCompare(String(b.g), 'ar');
            }
            return 0;
        });
        for (i = 0; i < groups.length; i++) {
            out.push({ type: 'group', g: groups[i].g, label: groups[i].g, count: groups[i].count });
        }
        return out;
    }

    /* main national channels first inside a category (TF1 then France 2…, الأولى then 2M…, beIN 1, 2…,
       Al Jazeera then Al Arabiya…, Nat Geo then Discovery…); the rest stay in playlist order */
    var CH_PRIORITY = [
        /^tf1\b/, /^france ?2\b/, /^france ?3\b/, /^france ?5\b/, /^m6\b/, /^arte\b/, /^bfm/, /^cnews\b/, /^lci\b/,
        /^france ?info\b/, /^france ?4\b/, /^tmc\b/, /^tfx\b/, /^w9\b/, /^6ter\b/, /^rmc/, /^canal/, /^france ?24/, /^euronews/,
        /^aoula\b|^al aoula|^الاولى|^الاولي|^la une\b/, /^2m\b/, /^medi ?1/, /^arryadia\b/, /^aflam\b/, /^tamazight\b/, /^assadissa\b/,
        /^mbc ?1\b/, /^mbc ?2\b/, /^mbc ?3\b/, /^mbc ?4\b/, /^mbc ?5\b/, /^mbc drama\b/, /^mbc action\b/, /^mbc\b/,
        /^al jazeera\b|^الجزيرة/, /^al arabiya\b|^العربية/, /^al hadath\b|^الحدث/, /^sky news arabia|^سكاي نيوز/, /^bbc arabic|^بي بي سي/,
        /^al mayadeen|^الميادين/, /^al manar|^المنار/, /^al ekhbariya/,
        /^national geographic|^nat geo/, /^discovery/, /^history/, /^bbc earth/, /^animal planet/, /^planete/, /^ushuaia\b/, /^voyage\b/, /^odyssee/,
        /^spacetoon|^سبيستون/, /^cartoon network/, /^disney/, /^nickelodeon/, /^majid|^ماجد/
    ];
    function chOrderRank(ch, idx) {
        var k = chKeyOf(ch && ch.t);
        k = k.replace(/\(.*?\)/g, ' ').replace(/\[.*?\]/g, ' ')
            .replace(/\b(uhd|fhd|hd|sd|4k|8k|1080p|1080i|720p|576p|576i|360p|hevc|h265)\b/g, ' ')
            .replace(/[|:\-_.,+]+/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
        k = k.replace(/^[a-z]{2,3}\s+/, '');   /* FR | TF1 HD → tf1 */
        var m;
        if ((m = k.match(/^(?:be?in(?:\s*sports?)?|بين سبورت)\s*(\d{1,2})/))) return 100 + parseInt(m[1], 10);
        if ((m = k.match(/^(ssc|ad sports|abu dhabi sports|dubai sports|osn|mbc)\s*(\d{1,2})/))) {
            return 200 + parseInt(m[2], 10) + (m[1] === 'ssc' ? 0 : (m[1] === 'mbc' ? 20 : 60));
        }
        for (var i = 0; i < CH_PRIORITY.length; i++) if (CH_PRIORITY[i].test(k)) return 300 + i;
        return 1000 + idx;
    }
    /* documentaries: Arabic-speaking first, then Arabic-subtitled/dubbed, then foreign */
    var DOC_AR_SUB = /(مترجم|مدبلج|subtitled|dubbed|arabic ?sub|sub ?arab)/i;
    var DOC_AR_SPK = /(al jazeera|al arabiya|alarabiya|al hadath|sky news arab|bbc arabic|dw arabic|france ?24 arab|trt arab|al mayadeen|al ekhbariya|asharq|al ghad|nat ?geo \w* ?(abu dhabi|arabic)|national geographic \w* ?(abu dhabi|arabic)|abu dhabi)/i;
    function docRank(ch) {
        var s = String((ch && ch.t) || '');
        if (/[\u0600-\u06FF]/.test(s)) return 0;            /* Arabic name: Arabic-speaking channel */
        if (DOC_AR_SUB.test(s)) return 1;                    /* foreign channel with Arabic subtitles / dubbing */
        if (DOC_AR_SPK.test(s)) return 0;
        return 2;                                            /* foreign */
    }
    function sortByImportance(list, group) {
        var docs = /وثائق/.test(String(group || ''));
        var pairs = [], i;
        for (i = 0; i < list.length; i++) pairs.push({ ch: list[i], i: i, r: chOrderRank(list[i], i), dr: docs ? docRank(list[i]) : 0 });
        pairs.sort(function (a, b) { return (a.dr - b.dr) || (a.r - b.r) || (a.i - b.i); });
        var out = [];
        for (i = 0; i < pairs.length; i++) out.push(pairs[i].ch);
        return out;
    }

    function refreshTiles() {
        var entries = sideEntries();
        if (S.selIdx < 0 || S.selIdx >= entries.length) S.selIdx = entries.length > 2 ? 2 : 0;
        var e = entries[S.selIdx];
        var key = e.type + ':' + (e.g || '') + '|' + (D.chCatalog ? D.chCatalog.length : 0) + '|' + recents().join(',') + '|' + favs().join(',');
        if (S.tileKey === key && S.tiles) return S.tiles;
        S.tileKey = key;
        var out = [], i, ch;
        if (!D.chCatalog || !e) { S.tiles = out; return out; }
        if (e.type === 'group') {
            for (i = 0; i < D.chCatalog.length; i++) if (D.chCatalog[i].g === e.g) out.push(D.chCatalog[i]);
            out = sortByImportance(out, e.g);
        } else {
            var keys = e.type === 'fav' ? favs() : recents();
            for (i = 0; i < keys.length && out.length < 120; i++) {
                ch = channelByKey(keys[i]);
                if (ch) out.push(ch);
            }
        }
        if (S.gi >= out.length) S.gi = 0;
        if (S.gi < 0) S.gi = 0;
        S.tiles = out;
        return out;
    }

    /* ---------- channel playback: zapping + invisible source fallback ---------- */
    var PS = {
        active: false, open: false, list: [], pos: 0, ch: null,
        srcIdx: 0, timer: null, ok: false, attemptAt: 0, payload: null
    };

    function playTileAt(idx) {
        var list = S.tiles || [];
        var ch = list[idx];
        if (!ch) return;
        PS.list = list.slice();
        PS.pos = idx;
        PS.dir = 0;
        startChannel();
    }
    function startChannel() {
        if (!PS.list.length) return;
        PS.pos = ((PS.pos % PS.list.length) + PS.list.length) % PS.list.length;
        PS.ch = PS.list[PS.pos];
        PS.srcIdx = 0;
        addRecent(PS.ch);
        PS.active = true;
        openSource();
    }
    function channelPayload(ch, url) {
        return { name: ch.t, title: ch.t, url: url, group: ch.g, logo: ch.l, iptv: true, tv: true };
    }
    function playerOpened() {
        try { return !!(Lampa.Player && Lampa.Player.opened && Lampa.Player.opened()); } catch (e) { return PS.open; }
    }
    function panelPosition() {
        var ch = PS.ch;
        if (!ch) return 0;
        return (ch.num ? ch.num - 1 : PS.pos);
    }
    /* redraw the player's channel panel (name, group, logo, number) after a zap */
    function syncChannelPanel(dir) {
        try {
            if (!window.Lampa || !Lampa.PlayerIPTV) return;
            if (Lampa.PlayerIPTV.channel) {
                try { Lampa.PlayerIPTV.channel(panelPosition()); } catch (e0) {}
            }
            if (Lampa.PlayerIPTV.listener && Lampa.PlayerIPTV.listener.send) {
                Lampa.PlayerIPTV.listener.send('channel', { channel: PS.payload, dir: dir || 0, position: panelPosition() });
            }
        } catch (e) {}
    }
    function openSource() {
        var ch = PS.ch;
        if (!ch) return;
        var url = ch.src && ch.src[PS.srcIdx];
        if (!url) { failChannel(); return; }
        PS.payload = channelPayload(ch, url);
        PS.attemptAt = Date.now();
        PS.ok = false;
        var already = PS.open || playerOpened();
        if (already) {
            PS.open = true;
            if (Lampa.PlayerIPTV && Lampa.PlayerIPTV.listener) {
                syncChannelPanel(PS.dir || 0);
                try { Lampa.PlayerIPTV.listener.send('play', { channel: PS.payload, position: 0 }); } catch (e) {}
            } else if (Lampa.Player && Lampa.Player.play) {
                try { Lampa.Player.play(PS.payload); } catch (e1) {}
            }
        } else {
            try {
                if (Lampa.Player && Lampa.Player.iptv) {
                    PS.open = true;
                    Lampa.Player.iptv({
                        title: ch.t, url: url, position: 0, total: 1, iptv: true, tv: true, launch_player: 'inner',
                        onGetChannel: function () { return PS.payload; },
                        onGetProgram: function () {},
                        onPlay: function () {}
                    });
                    syncChannelPanel(0);
                } else if (Lampa.Player && Lampa.Player.play) {
                    PS.open = true;
                    Lampa.Player.play(PS.payload);
                }
            } catch (e) { PS.open = false; }
        }
        try {
            if (Lampa.Controller && Lampa.Controller.enabled) {
                var n = Lampa.Controller.enabled().name;
                if (n !== PLY && Lampa.Controller.toggle) Lampa.Controller.toggle(PLY);
            }
        } catch (e2) {}
        armAttempt();
    }
    function armAttempt() {
        clearTimeout(PS.timer);
        PS.timer = setTimeout(function () {
            if (!PS.active || PS.ok) return;
            nextSource();
        }, 3500);
    }
    function nextSource() {
        var ch = PS.ch;
        if (!ch || !ch.src || PS.srcIdx + 1 >= ch.src.length) { failChannel(); return; }
        PS.srcIdx++;
        openSource();
    }
    function failChannel() {
        clearTimeout(PS.timer);
        notify('القناة ما خداماش');
    }
    /* ---------- seamless zap: preload the next channel in a hidden video ----------
       The current channel keeps playing while the new source loads; the moment it can
       play (canplay), the player switches to it. A source that fails is skipped
       silently and the next one is tried; if none of them work the old channel stays. */
    var PLD = { v: null, timer: null, token: 0 };

    function stopPreload() {
        clearTimeout(PLD.timer); PLD.timer = null;
        var v = PLD.v; PLD.v = null;
        if (v) {
            try { v.oncanplay = null; v.onloadeddata = null; v.onerror = null; v.src = ''; if (v.load) v.load(); } catch (e) {}
            try { if (v.parentNode) v.parentNode.removeChild(v); } catch (e2) {}
        }
    }

    function preloadChannel(ch, info, onAllFailed) {
        info = (info === undefined ? null : info);
        PLD.token++;
        var token = PLD.token;
        stopPreload();
        if (!ch || !ch.src || !ch.src.length) return;
        var idx = 0;

        function finish() {
            if (token !== PLD.token) return;
            stopPreload();
            PS.ch = ch;
            PS.srcIdx = Math.max(0, idx - 1);
            PS.active = true;
            addRecent(ch);
            openSource();
            if (info && typeof info === 'object') showChannelInfo(ch);
        }
        function trySource() {
            if (token !== PLD.token) return;
            stopPreload();
            if (idx >= ch.src.length) { notify('القناة ما خداماش'); if (typeof onAllFailed === 'function') onAllFailed(); return; }
            var url = ch.src[idx++];
            var v = null, done = false;
            try { v = document.createElement('video'); } catch (e) {}
            if (!v) { finish(); return; }
            PLD.v = v;
            function good() { if (done || token !== PLD.token) return; done = true; finish(); }
            function bad() { if (done || token !== PLD.token) return; done = true; stopPreload(); trySource(); }
            try {
                v.muted = true;
                v.preload = 'auto';
                try { v.setAttribute('playsinline', ''); } catch (e0) {}
                v.style.cssText = 'position:absolute;left:-20px;top:-20px;width:2px;height:2px;opacity:0;pointer-events:none;';
                try { document.body.appendChild(v); } catch (e1) {}
                v.oncanplay = good;
                v.onloadeddata = good;
                v.onerror = bad;
                v.src = url;
                try { if (v.load) v.load(); } catch (e2) {}
                PLD.timer = setTimeout(function () { if (!done && token === PLD.token) bad(); }, 4500);
            } catch (e3) { bad(); }
        }
        trySource();
    }

    function zap(dir) {
        if (!PS.active || !PS.list.length) return;
        var oldPos = PS.pos, oldCh = PS.ch, oldPayload = PS.payload;
        PS.pos = ((PS.pos + dir) % PS.list.length + PS.list.length) % PS.list.length;
        PS.dir = dir;
        var ch = PS.list[PS.pos];
        PS.ch = ch;
        PS.payload = { name: ch.t, title: ch.t, url: (ch.src && ch.src[0]) || '', group: ch.g, logo: ch.l, iptv: true, tv: true };
        /* the name and number on the player's panel change at once */
        syncChannelPanel(dir);
        showChannelInfo(ch);
        /* the old channel keeps playing until the new source can play; nothing works → stay */
        preloadChannel(ch, null, function () {
            PS.pos = oldPos; PS.ch = oldCh; PS.payload = oldPayload;
            try { syncChannelPanel(0); } catch (e0) {}
        });
    }
    function showChannelInfo(ch) {
        if (!ch) return;
        notify((ch.num ? ch.num + ' · ' : '') + ch.t);
    }
    function toggleFavCurrent(ch) {
        if (!ch) return;
        var on = toggleFav(ch);
        S.tileKey = '';
        notify(on ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة');
    }
    /* ---------- OK while a channel plays: the channels list (pick another) ---------- */
    var MENU = { open: false, gi: 0, first: 0 };

    function closeChannelMenu() {
        MENU.open = false;
        var m = document.getElementById('ar-chmenu');
        if (m && m.parentNode) m.parentNode.removeChild(m);
    }

    function renderChannelMenu() {
        var old = document.getElementById('ar-chmenu');
        if (old && old.parentNode) old.parentNode.removeChild(old);
        var wrap = el('div'); wrap.id = 'ar-chmenu';
        wrap.appendChild(el('div', 'ar-chmenu-title', 'القنوات (' + PS.list.length + ')'));
        var grid = el('div', 'ar-chmenu-grid');
        grid.id = 'ar-chmenu-grid';
        for (var i = 0; i < PS.list.length; i++) {
            (function (idx) {
                var ch = PS.list[idx];
                var tile = el('div', 'ar-chtile' + (idx === MENU.gi ? ' focus' : '') + (idx === PS.pos ? ' cur' : ''));
                tile.setAttribute('data-i', String(idx));
                var box = el('div', 'ar-chtile-logo');
                var letterDiv = el('div', 'ar-chtile-letterdiv');
                var letter = el('div', 'ar-chtile-letter', firstLetter(ch.t));
                letter.style.background = letterColor(ch.t);
                letterDiv.appendChild(letter);
                box.appendChild(letterDiv);
                if (ch.l) {
                    (function (img, ld) {
                        img.alt = '';
                        img.onload = function () { ld.style.display = 'none'; };
                        img.onerror = function () { img.style.display = 'none'; ld.style.display = 'flex'; };
                        img.src = ch.l;
                        box.appendChild(img);
                    })(document.createElement('img'), letterDiv);
                }
                tile.appendChild(box);
                tile.appendChild(el('div', 'ar-chtile-num', String(ch.num || (idx + 1))));
                tile.appendChild(el('div', 'ar-chtile-name', ch.t));
                tile.onclick = function () { closeChannelMenu(); menuPick(idx); };
                grid.appendChild(tile);
            })(i);
        }
        wrap.appendChild(grid);
        wrap.appendChild(el('div', 'ar-chmenu-hint', 'موافق: يشغّل · ضغطة طويلة: المفضلة · رجوع: سد القائمة'));
        document.body.appendChild(wrap);
        /* keep the focused tile on screen (the list is the whole channel list, scrolling) */
        try {
            var ft = grid.children[MENU.gi];
            if (ft && typeof ft.offsetTop === 'number' && typeof grid.clientHeight === 'number' && grid.clientHeight > 0) {
                var top = ft.offsetTop, bot = top + ft.offsetHeight;
                if (top < grid.scrollTop) grid.scrollTop = Math.max(0, top - 10);
                else if (bot > grid.scrollTop + grid.clientHeight) grid.scrollTop = bot - grid.clientHeight + 10;
            }
        } catch (eS) {}
    }

    function openChannelMenu() {
        if (!PS.active || !PS.list || !PS.list.length) return;
        MENU.open = true;
        MENU.gi = PS.pos;
        renderChannelMenu();
    }

    function menuMove(dir) {
        var n = PS.list.length;
        if (!n) return;
        if (dir === 'left') { if (MENU.gi + 1 < n) MENU.gi++; }
        else if (dir === 'right') { if (MENU.gi > 0) MENU.gi--; }
        else if (dir === 'up') { if (MENU.gi - TCOLS >= 0) MENU.gi -= TCOLS; }
        else if (dir === 'down') { if (MENU.gi + TCOLS < n) MENU.gi += TCOLS; }
        renderChannelMenu();
    }

    function menuPick(idx) {
        if (idx < 0 || idx >= PS.list.length) return;
        PS.pos = idx;
        PS.dir = 0;
        var ch = PS.list[idx];
        PS.ch = ch;
        PS.payload = { name: ch.t, title: ch.t, url: (ch.src && ch.src[0]) || '', group: ch.g, logo: ch.l, iptv: true, tv: true };
        syncChannelPanel(0);
        showChannelInfo(ch);
        preloadChannel(ch, null, function () {});
    }

    function endPlayback() {
        PLD.token++;
        stopPreload();
        closeChannelMenu();
        if (!PS.active) return;
        PS.active = false; PS.open = false;
        clearTimeout(PS.timer);
        S.tileKey = '';
        if (visible) { renderAll(); armController(); }
    }

    /* ---------- DOM ---------- */
    var root = null, tabsBox = null, sideBox = null, bodyBox = null, visible = false;

    function injectStyle() {
        if (document.getElementById('ar-iptv-style')) return;
        var s = document.createElement('style');
        s.id = 'ar-iptv-style';
        s.textContent = [
            '#ar-iptv{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;background:#0a0f1d;color:#fff;',
            '  direction:rtl;font-family:Tahoma,Arial,"Segoe UI",sans-serif;display:flex;flex-direction:column;font-size:1.8vh;}',
            '#ar-iptv *{box-sizing:border-box;}',
            '#ar-iptv .ar-top{display:flex;align-items:center;height:7vh;padding:0 1.6vw;flex:none;}',
            '#ar-iptv .ar-tabs{display:flex;flex:1;align-items:center;height:100%;justify-content:flex-start;}',
            '#ar-iptv .ar-brand{font-size:1.3em;font-weight:700;color:#93a6c8;white-space:nowrap;margin-right:1vw;flex:none;}',
            '#ar-iptv .ar-brand i{display:inline-block;width:1.9vh;height:1.9vh;border-radius:.4vh;background:#3b82f6;',
            '  vertical-align:middle;margin-left:.5vw;}',
            '#ar-iptv .ar-sec-row{display:flex;align-items:center;justify-content:center;height:11.4vh;margin-bottom:1.1vh;padding:0 1vw;font-size:2.45em;font-weight:800;',
            '  border-radius:.55em;background:#1a2540;border:3px solid transparent;white-space:nowrap;cursor:pointer;color:#e7edf9;line-height:1.2;}',
            '#ar-iptv .ar-sec-row.on{background:#1d3a8f;border-color:#4c7dff;color:#fff;}',
            '#ar-iptv .ar-sec-row.focus{border-color:#fff;background:#2c4fc0;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#ar-iptv .ar-sep{height:2px;background:rgba(150,170,210,.25);margin:.4vh .6vw .8vh;flex:none;}',
            '#ar-iptv .ar-main{flex:1;min-height:0;display:flex;direction:ltr;}',
            '#ar-iptv .ar-side{width:24vw;flex:none;display:flex;flex-direction:column;direction:rtl;padding:1vh .4vw 0 .3vw;overflow:hidden;}',
            '#ar-iptv .ar-side-title{font-size:1.85em;font-weight:700;padding:.1vh .9vw .9vh;flex:none;color:#fff;}',
            '#ar-iptv .ar-side-list{flex:1;overflow:hidden;}',
            '#ar-iptv .ar-side-row{display:flex;align-items:center;justify-content:space-between;height:7.1vh;margin-bottom:.55vh;',
            '  padding:0 1vw;font-size:1.6em;font-weight:700;border-radius:.55em;background:#121a2d;border:3px solid transparent;',
            '  white-space:nowrap;cursor:pointer;color:#c8d2e8;line-height:1.2;}',
            '#ar-iptv .ar-side-row.sel{background:#16233f;color:#fff;}',
            '#ar-iptv .ar-side-row.focus{border-color:#fff;color:#fff;background:#1d3a8f;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#ar-iptv .ar-side-name{flex:1;overflow:hidden;text-overflow:ellipsis;font-weight:700;}',
            '#ar-iptv .ar-side-count{flex:none;font-size:.78em;font-weight:600;color:#9db0d4;margin-right:.6vw;}',
            '#ar-iptv .ar-side-row.focus .ar-side-count{color:#dbe6ff;}',
            '#ar-iptv .ar-body{flex:1;min-width:0;overflow:hidden;padding:0.4vh .8vw 1vh .8vw;position:relative;}',
            '#ar-iptv .ar-grid{display:flex;flex-wrap:wrap;align-content:flex-start;width:100%;}',
            '#ar-iptv .ar-card{width:22.6vw;margin:0 .55vw 2vh .55vw;cursor:pointer;}',
            '#ar-iptv .ar-poster{position:relative;width:100%;height:29vh;border-radius:1em;overflow:hidden;',
            '  background:#111a2c;border:4px solid transparent;}',
            '#ar-iptv .ar-poster img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block;}',
            '#ar-iptv .ar-letter{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;',
            '  justify-content:center;font-size:5.6em;font-weight:700;color:rgba(255,255,255,.4);}',
            '#ar-iptv .ar-card.focus .ar-poster{border-color:#fff;box-shadow:0 0 0 5px #3b82f6;}',
            '#ar-iptv .ar-name{font-size:1.5em;font-weight:700;margin-top:.9vh;text-align:center;white-space:nowrap;',
            '  overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-meta{font-size:1.05em;color:#93a3c2;text-align:center;margin-top:.2vh;}',
            '#ar-iptv .ar-list{width:100%;}',
            '#ar-iptv .ar-row{display:flex;align-items:center;height:10vh;margin-bottom:1vh;padding:0 1.4vw;',
            '  border-radius:.8em;background:#111a2d;border:4px solid transparent;cursor:pointer;}',
            '#ar-iptv .ar-row.focus{background:#1b2c58;border-color:#fff;}',
            '#ar-iptv .ar-num{font-size:1.5em;color:#8ea0c2;width:4.5vw;text-align:center;flex:none;}',
            '#ar-iptv .ar-logo{width:7vw;height:7.4vh;margin:0 1vw;flex:none;background:#0b1425 center/contain no-repeat;',
            '  border-radius:.4em;overflow:hidden;position:relative;}',
            '#ar-iptv .ar-logo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;}',
            '#ar-iptv .ar-rowtxt{flex:1;min-width:0;}',
            '#ar-iptv .ar-rowname{font-size:1.85em;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-rowsub{font-size:1em;color:#93a3c2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-status{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;',
            '  align-items:center;justify-content:center;font-size:1.9em;color:#c5d0e6;text-align:center;line-height:1.7;}',
            '#ar-iptv .ar-status b{font-size:1.35em;color:#fff;font-weight:700;}',
            '#ar-iptv .ar-status span{font-size:.72em;color:#8b9bbd;margin-top:1.4vh;}',
            /* channels tab: Live Channels style */
            '#ar-iptv .ar-live{display:flex;direction:ltr;height:100%;min-height:0;}',
            '#ar-iptv .ar-cats{width:27vw;flex:none;display:flex;flex-direction:column;direction:rtl;overflow:hidden;padding:0 .5vw;}',
            '#ar-iptv .ar-cats-title{font-size:1.9em;font-weight:700;padding:.1vh .9vw 1vh;flex:none;color:#fff;}',
            '#ar-iptv .ar-cats-list{flex:1;overflow:hidden;}',
            '#ar-iptv .ar-cat-row{display:flex;align-items:center;justify-content:space-between;height:8.2vh;margin-bottom:.6vh;padding:0 1vw;',
            '  font-size:1.85em;font-weight:800;color:#ffcf40;border-bottom:1px solid rgba(255,207,64,.22);border-radius:.5em;cursor:pointer;line-height:1.2;}',
            '#ar-iptv .ar-cat-row.sel{background:#2a2210;}',
            '#ar-iptv .ar-cat-row.focus{background:#3d3113;border:3px solid #fff;}',
            '#ar-iptv .ar-cat-name{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700;color:#ffcf40;}',
            '#ar-iptv .ar-cat-row.focus .ar-cat-name{color:#ffe28a;}',
            '#ar-iptv .ar-cat-count{flex:none;font-size:.82em;font-weight:700;color:#ffcf40;margin-right:.8vw;}',
            '#ar-iptv .ar-cat-row.focus .ar-cat-count{color:#ffe28a;}',
            '#ar-iptv .ar-chans{flex:1;min-width:0;direction:rtl;overflow:hidden;display:flex;flex-direction:column;padding-right:.8vw;}',
            '#ar-iptv .ar-tiles{display:flex;flex-wrap:wrap;align-content:flex-start;flex:1;overflow:hidden;}',
            '#ar-iptv .ar-tile{width:16vw;margin:0 .55vw 1.3vh;background:#111a2d;border:4px solid transparent;border-radius:.9em;',
            '  padding:.7vh .45vw .5vh;cursor:pointer;position:relative;flex:none;}',
            '#ar-iptv .ar-tile.focus{border-color:#fff;background:#1b2c58;box-shadow:0 0 0 4px #3b82f6;}',
            '#ar-iptv .ar-tilelogo{position:relative;width:100%;height:20.5vh;background:#0b1425;border-radius:.5em;overflow:hidden;',
            '  display:flex;align-items:center;justify-content:center;}',
            '#ar-iptv .ar-tilelogo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;display:block;}',
            '#ar-iptv .ar-tileletter{font-size:3.2em;font-weight:700;color:rgba(255,255,255,.32);}',
            '#ar-iptv .ar-tileletterdiv{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;}',
            '#ar-iptv .ar-tilenum{position:absolute;top:.6vh;right:.45vw;z-index:2;background:rgba(0,0,0,.65);color:#fff;',
            '  font-size:1.02em;font-weight:700;padding:.15vh .55vw;border-radius:.4em;line-height:1.3;}',
            '#ar-iptv .ar-tilefav{position:absolute;top:.4vh;left:.4vw;z-index:2;color:#ffd24a;font-size:1.35em;text-shadow:0 1px 3px #000;}',
            '#ar-iptv .ar-tilename{font-size:1.22em;font-weight:700;text-align:center;margin-top:.6vh;white-space:nowrap;',
            '  overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-live-hint{flex:none;font-size:1em;color:#7f91b3;text-align:center;padding:.3vh 0 .2vh;}',
            '#ar-iptv .ar-msg{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;',
            '  font-size:1.8em;color:#c5d0e6;text-align:center;line-height:1.8;}',
            '#ar-iptv .ar-msg b{font-size:1.2em;color:#fff;font-weight:700;}',
            '#ar-iptv .ar-msg span{font-size:.65em;color:#8b9bbd;margin-top:1.2vh;}',
            '#ar-chmenu{position:fixed;left:2vw;right:2vw;top:10vh;bottom:6vh;z-index:2147482000;background:rgba(8,12,24,.95);',
            '  border:3px solid #2c3c66;border-radius:1em;display:flex;flex-direction:column;direction:rtl;font-family:Tahoma,Arial,sans-serif;padding:1.4vh 1.4vw;}',
            '#ar-chmenu .ar-chmenu-title{font-size:1.9em;font-weight:800;color:#ffcf40;padding:.2vh .6vw 1vh;flex:none;}',
            '#ar-chmenu .ar-chmenu-grid{flex:1;display:flex;flex-wrap:wrap;align-content:flex-start;overflow-y:auto;overflow-x:hidden;}',
            '#ar-chmenu .ar-chtile{width:22vw;height:12vh;margin:0 .4vw 1vh;display:flex;align-items:center;background:#111a2d;',
            '  border:3px solid transparent;border-radius:.6em;padding:.4vh .6vw;flex:none;overflow:hidden;}',
            '#ar-chmenu .ar-chtile-logo{position:relative;flex:none;width:5.4vw;height:8.6vh;background:#0b1425;border-radius:.4em;',
            '  overflow:hidden;display:flex;align-items:center;justify-content:center;margin-left:.6vw;}',
            '#ar-chmenu .ar-chtile-logo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;display:block;}',
            '#ar-chmenu .ar-chtile-letterdiv{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;}',
            '#ar-chmenu .ar-chtile-letter{font-size:2em;font-weight:700;color:rgba(255,255,255,.4);}',
            '#ar-chmenu .ar-chtile.cur{border-color:#4c7dff;}',
            '#ar-chmenu .ar-chtile.focus{border-color:#fff;background:#1d3a8f;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#ar-chmenu .ar-chtile-num{flex:none;font-size:1.25em;color:#9db0d4;margin-left:.6vw;font-weight:700;}',
            '#ar-chmenu .ar-chtile-name{flex:1;font-size:1.5em;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#ar-chmenu .ar-chmenu-hint{flex:none;font-size:1.05em;color:#8ea0c2;text-align:center;padding-top:.4vh;}'
        ].join('\n');
        document.head.appendChild(s);
    }

    function build() {
        injectStyle();
        root = el('div'); root.id = 'ar-iptv';
        var top = el('div', 'ar-top');
        var brand = el('div', 'ar-brand'); brand.innerHTML = '<i></i>سعيد تيفي';
        top.appendChild(brand);
        root.appendChild(top);
        var main = el('div', 'ar-main');
        sideBox = el('div', 'ar-side');
        main.appendChild(sideBox);
        bodyBox = el('div', 'ar-body');
        main.appendChild(bodyBox);
        root.appendChild(main);
        document.body.appendChild(root);
    }

    function paintTabs() {}

    /* the left sidebar: ONLY the four big sections */
    function paintSide() {
        if (!sideBox) return;
        sideBox.innerHTML = '';
        var showSide = !(S.tab === 'channels' && (S.zone === 'cats' || S.zone === 'tiles'));
        sideBox.style.display = showSide ? 'flex' : 'none';
        if (!showSide) return;
        if (S.ti < 0 || S.ti >= TABS.length) S.ti = tabsIndex();
        var i;
        for (i = 0; i < TABS.length; i++) {
            (function (idx) {
                var row = el('div', 'ar-sec-row' + (TABS[idx].key === S.tab ? ' on' : '') + (S.zone === 'tabs' && idx === S.ti ? ' focus' : ''), TABS[idx].title);
                row.setAttribute('data-t', String(idx));
                row.onclick = function () { S.ti = idx; enterFromTabs(); };
                sideBox.appendChild(row);
            })(i);
        }
    }

    function statusRender(title, sub) {
        bodyBox.innerHTML = '';
        var st = el('div', 'ar-status');
        st.appendChild(el('b', '', title));
        if (sub) st.appendChild(el('span', '', sub));
        bodyBox.appendChild(st);
        return st;
    }

    function renderAll() {
        if (!root) return;
        paintTabs();
        paintSide();
        renderBody();
    }

    function renderBody() {
        if (!bodyBox) return;
        if (D.loading && !D.items) {
            statusRender('جار التحميل…', '');
            var st = bodyBox.querySelector('.ar-status');
            var sp = el('span', '', ''); sp.id = 'ar-iptv-prog'; sp.textContent = D.prog + '%';
            st.appendChild(sp);
            return;
        }
        if (D.error && !D.items) { statusRender(D.error.split('\n')[0], D.error.split('\n')[1] || ''); return; }
        if (!D.items) { statusRender('جار التحميل…', ''); return; }

        if (S.tab === 'channels') { renderLive(); return; }

        if (S.view === 'eps') {
            renderList(S.eps || [], S.first);
            return;
        }
        catLists();
        var list = D.list || [];
        if (!list.length) { statusRender('ما كاين حتى شيء هنا', 'جرّب تصنيف آخر'); return; }
        renderGrid(list, S.first);
    }

    /* ---------- channels tab: its own screen — gold list left, big logo tiles right ---------- */
    function renderLive() {
        bodyBox.innerHTML = '';
        var live = el('div', 'ar-live');
        bodyBox.appendChild(live);
        var cats = el('div', 'ar-cats');
        cats.appendChild(el('div', 'ar-cats-title', 'القنوات'));
        var catsList = el('div', 'ar-cats-list');
        cats.appendChild(catsList);
        live.appendChild(cats);
        var chans = el('div', 'ar-chans');
        live.appendChild(chans);

        if (!D.chCatalog) {
            ensureChannels();
            var st = el('div', 'ar-msg');
            st.appendChild(el('b', '', 'جار تحميل القنوات…'));
            var sp = el('span', '', '');
            sp.id = 'ar-iptv-chprog';
            sp.textContent = (D.chProg || 0) + '%';
            st.appendChild(sp);
            chans.appendChild(st);
            return;
        }

        var entries = sideEntries();
        if (S.selIdx < 0 || S.selIdx >= entries.length) S.selIdx = entries.length > 2 ? 2 : 0;
        if (S.cfirst > S.selIdx) S.cfirst = S.selIdx;
        if (S.selIdx >= S.cfirst + CAT_ROWS) S.cfirst = S.selIdx - CAT_ROWS + 1;
        if (S.cfirst < 0) S.cfirst = 0;
        var endC = Math.min(entries.length, S.cfirst + CAT_ROWS);
        for (var c = S.cfirst; c < endC; c++) {
            (function (idx) {
                var e = entries[idx];
                var row = el('div', 'ar-cat-row' + (idx === S.selIdx ? ' sel' : '') + (S.zone === 'cats' && idx === S.selIdx ? ' focus' : ''));
                row.setAttribute('data-c', String(idx));
                row.appendChild(el('span', 'ar-cat-name', e.label));
                row.appendChild(el('span', 'ar-cat-count', String(e.count)));
                row.onclick = function () {
                    if (S.selIdx !== idx) { S.selIdx = idx; S.gi = 0; S.tfirst = 0; S.tileKey = ''; }
                    S.zone = 'tiles';
                    renderAll();
                };
                catsList.appendChild(row);
            })(c);
        }

        var tiles = refreshTiles();
        if (!tiles.length) {
            var e2 = entries[S.selIdx];
            var msgB = 'ما كاين حتى قناة هنا';
            if (e2 && e2.type === 'fav') msgB = 'ما كاين حتى قناة فالمفضلة';
            else if (e2 && e2.type === 'recent') msgB = 'ما شاهدتش حتى قناة بعد';
            var msg = el('div', 'ar-msg');
            msg.appendChild(el('b', '', msgB));
            msg.appendChild(el('span', '', 'ضغطة طويلة على زر التشغيل فقناة: زيدها للمفضلة'));
            chans.appendChild(msg);
            return;
        }

        var rowG = Math.floor(S.gi / TCOLS);
        if (rowG < S.tfirst) S.tfirst = rowG;
        if (rowG > S.tfirst + TROWS - 1) S.tfirst = rowG - (TROWS - 1);
        if (S.tfirst < 0) S.tfirst = 0;

        var grid = el('div', 'ar-tiles');
        var start = S.tfirst * TCOLS;
        var endT = Math.min(tiles.length, start + TCOLS * TROWS);
        for (var k = start; k < endT; k++) {
            (function (idx) {
                var ch = tiles[idx];
                var tile = el('div', 'ar-tile' + (S.zone === 'tiles' && idx === S.gi ? ' focus' : ''));
                tile.setAttribute('data-i', String(idx));
                var box = el('div', 'ar-tilelogo');
                var letterDiv = el('div', 'ar-tileletterdiv');
                var letter = el('div', 'ar-tileletter', firstLetter(ch.t));
                letter.style.background = letterColor(ch.t);
                letterDiv.appendChild(letter);
                box.appendChild(letterDiv);
                if (ch.l) {
                    var img = document.createElement('img');
                    img.alt = '';
                    img.onload = function () { letterDiv.style.display = 'none'; };
                    img.onerror = function () { img.style.display = 'none'; letterDiv.style.display = 'flex'; };
                    img.src = ch.l;
                    box.appendChild(img);
                }
                tile.appendChild(box);
                tile.appendChild(el('div', 'ar-tilenum', String(ch.num)));
                if (isFav(ch)) tile.appendChild(el('div', 'ar-tilefav', '★'));
                tile.appendChild(el('div', 'ar-tilename', ch.t));
                tile.onclick = function () { S.gi = idx; S.zone = 'tiles'; playTileAt(idx); };
                grid.appendChild(tile);
            })(k);
        }
        chans.appendChild(grid);
        chans.appendChild(el('div', 'ar-live-hint', 'زر التشغيل: يشغّل · ضغطة طويلة: المفضلة · الأسهم: تنقل'));
    }

    function applyTileFocus() {
        try {
            var tiles = bodyBox.querySelectorAll('.ar-tile');
            for (var i = 0; i < tiles.length; i++) {
                var idx = parseInt(tiles[i].getAttribute('data-i'), 10);
                if (idx === S.gi && S.zone === 'tiles') tiles[i].classList.add('focus');
                else tiles[i].classList.remove('focus');
            }
        } catch (e) {}
    }

    function applyGridFocus() {
        try {
            var cards = bodyBox.querySelectorAll('.ar-card');
            for (var i = 0; i < cards.length; i++) {
                var idx = parseInt(cards[i].getAttribute('data-i'), 10);
                if (idx === S.gi) cards[i].classList.add('focus'); else cards[i].classList.remove('focus');
            }
        } catch (e) {}
    }
    function applyListFocus() {
        try {
            var rows = bodyBox.querySelectorAll('.ar-row');
            for (var i = 0; i < rows.length; i++) {
                var idx = parseInt(rows[i].getAttribute('data-i'), 10);
                if (idx === S.gi) rows[i].classList.add('focus'); else rows[i].classList.remove('focus');
            }
        } catch (e) {}
    }

    function renderGrid(list, firstRow) {
        bodyBox.innerHTML = '';
        var grid = el('div', 'ar-grid');
        var start = firstRow * COLS;
        var end = Math.min(list.length, start + COLS * GRID_ROWS);
        for (var i = start; i < end; i++) {
            (function (idx) {
                var it = list[idx];
                var card = el('div', 'ar-card' + (S.zone === 'grid' && idx === S.gi ? ' focus' : ''));
                card.setAttribute('data-i', String(idx));
                var p = el('div', 'ar-poster');
                var letter = el('div', 'ar-letter', firstLetter(it.t));
                letter.style.background = letterColor(it.t);
                var img = document.createElement('img');
                img.alt = '';
                p.appendChild(letter);
                p.appendChild(img);
                card.appendChild(p);
                card.appendChild(el('div', 'ar-name', it.t));
                var meta = '';
                if (it.kind === 'show') meta = 'مسلسل · ' + (it.eps ? it.eps.length : 0) + ' حلقة';
                else meta = (S.tab === 'plays' ? 'مسرحية' : (S.tab === 'series' ? 'مسلسل' : 'فيلم')) + ' · ' + shortCat(it.g);
                card.appendChild(el('div', 'ar-meta', meta));
                paintPoster(it, img, letter);
                card.onclick = function () { S.gi = idx; S.zone = 'grid'; activate(); };
                grid.appendChild(card);
            })(i);
        }
        bodyBox.appendChild(grid);
    }

    function renderList(list, firstRow) {
        bodyBox.innerHTML = '';
        var box = el('div', 'ar-list');
        var start = firstRow * LIST_ROWS;
        var end = Math.min(list.length, start + LIST_ROWS);
        for (var i = start; i < end; i++) {
            (function (idx) {
                var it = list[idx];
                var row = el('div', 'ar-row' + (idx === S.gi && (S.zone === 'list' || S.view === 'eps') ? ' focus' : ''));
                row.setAttribute('data-i', String(idx));
                row.appendChild(el('div', 'ar-num', String(idx + 1)));
                var lg = el('div', 'ar-logo');
                if (it.l) {
                    var im = document.createElement('img');
                    im.onerror = function () { im.style.display = 'none'; };
                    im.src = logoToPoster(it.l);
                    lg.appendChild(im);
                }
                row.appendChild(lg);
                var txt = el('div', 'ar-rowtxt');
                row.appendChild(txt);
                if (S.view === 'eps') {
                    txt.appendChild(el('div', 'ar-rowname', it.ep || it.t));
                    txt.appendChild(el('div', 'ar-rowsub', it.ep ? it.t : ''));
                } else {
                    txt.appendChild(el('div', 'ar-rowname', it.t));
                    txt.appendChild(el('div', 'ar-rowsub', shortCat(it.g)));
                }
                row.onclick = function () { S.gi = idx; activate(); };
                box.appendChild(row);
            })(i);
        }
        bodyBox.appendChild(box);
    }

    /* ---------- focus movement (RTL: physical left = forward) ---------- */
    function listScroll() {
        var r = Math.floor(S.gi / LIST_ROWS);
        if (S.gi < S.first * LIST_ROWS) S.first = r;
        else if (S.gi >= (S.first + 1) * LIST_ROWS) S.first = r;
    }
    function tileScroll() {
        var r = Math.floor(S.gi / TCOLS);
        if (r < S.tfirst) S.tfirst = r;
        else if (r > S.tfirst + TROWS - 1) S.tfirst = r - (TROWS - 1);
        if (S.tfirst < 0) S.tfirst = 0;
    }
    function ensureVisible() {
        var row = Math.floor(S.gi / COLS);
        if (row < S.first) S.first = row;
        else if (row > S.first + (GRID_ROWS - 1)) S.first = row - (GRID_ROWS - 1);
    }
    function listLength() {
        if (S.view === 'eps') return (S.eps || []).length;
        catLists();
        return (D.list || []).length;
    }

    function enterFromTabs() {
        var n = (S.ti >= 0 && S.ti < TABS.length) ? S.ti : tabsIndex();
        if (TABS[n].key === 'channels') {
            if (S.tab !== 'channels') S.prevTab = S.tab;
            S.tab = 'channels';
            S.ti = n;
            ensureChannels();
            S.zone = 'cats';
            S.selIdx = -1; S.cfirst = 0; S.gi = 0; S.tfirst = 0; S.tileKey = '';
            renderAll();
            return;
        }
        pickTab(n);
        S.zone = 'grid';
        S.gi = 0; S.first = 0;
        renderAll();
    }

    function pickTab(n) {
        if (n < 0 || n >= TABS.length) return;
        if (S.tab !== 'channels' && TABS[n].key !== 'channels') S.prevTab = S.tab;
        S.ti = n; S.tab = TABS[n].key;
        S.cat = ''; S.ci = 0; S.gi = 0; S.first = 0; S.view = 'grid'; S.eps = null;
        S.tfirst = 0; S.tileKey = '';
        if (S.tab === 'channels') { ensureChannels(); S.selIdx = -1; S.cfirst = 0; }
        if (S.zone !== 'tabs') S.zone = (S.tab === 'channels') ? 'cats' : 'grid';
        renderAll();
    }
    function leaveChannelsScreen() {
        S.tab = S.prevTab || 'films';
        S.ti = 3;
        S.zone = 'tabs';
        S.view = 'grid'; S.eps = null; S.gi = 0; S.first = 0;
    }

    function hasSide() {
        return !!D.items;
    }

    function move(dir) {
        /* dir: 'left' | 'right' | 'up' | 'down' (physical directions; RTL: left = forward) */
        if (D.loading && !D.items) return;
        if (D.error && !D.items) return;
        if (!D.items) return;

        if (S.zone === 'tabs') {
            /* the four sections sit one under another in the left sidebar */
            if (S.ti < 0 || S.ti >= TABS.length) S.ti = tabsIndex();
            if (dir === 'down') { S.ti = (S.ti + 1) % TABS.length; renderAll(); }
            else if (dir === 'up') { S.ti = (S.ti + TABS.length - 1) % TABS.length; renderAll(); }
            else if (dir === 'right') { enterFromTabs(); }
            return;
        }
        if (S.zone === 'cats') {
            if (!D.chCatalog) return;
            var entries = sideEntries();
            if (dir === 'up') {
                if (S.selIdx > 0) {
                    S.selIdx--; S.gi = 0; S.tfirst = 0; S.tileKey = '';
                    if (S.selIdx < S.cfirst) S.cfirst = S.selIdx;
                    renderAll();
                } else { leaveChannelsScreen(); renderAll(); }
            } else if (dir === 'down') {
                if (S.selIdx < entries.length - 1) {
                    S.selIdx++; S.gi = 0; S.tfirst = 0; S.tileKey = '';
                    if (S.selIdx >= S.cfirst + CAT_ROWS) S.cfirst = S.selIdx - CAT_ROWS + 1;
                    renderAll();
                }
            } else if (dir === 'right') {
                var tl = refreshTiles();
                if (tl.length) {
                    S.zone = 'tiles';
                    if (S.gi < 0 || S.gi >= tl.length) S.gi = 0;
                    renderAll();
                }
            }
            return;
        }
        if (S.zone === 'tiles') {
            var tl2 = refreshTiles();
            var n = tl2.length;
            if (!n) return;
            var col = S.gi % TCOLS;
            if (dir === 'left') {
                if (col < TCOLS - 1 && S.gi + 1 < n) S.gi++;
                else { S.zone = 'cats'; renderAll(); return; }
            } else if (dir === 'right') {
                if (col > 0) S.gi--;
            } else if (dir === 'up') {
                if (S.gi >= TCOLS) S.gi -= TCOLS;
                else { S.zone = 'cats'; renderAll(); return; }
            } else if (dir === 'down') {
                if (S.gi + TCOLS < n) S.gi += TCOLS;
            }
            var pt = S.tfirst;
            tileScroll();
            if (pt !== S.tfirst) renderAll(); else applyTileFocus();
            return;
        }
        if (S.zone === 'list') {
            var lenE = listLength();
            if (!lenE) return;
            if (dir === 'up') { if (S.gi > 0) S.gi--; }
            else if (dir === 'down') { if (S.gi < lenE - 1) S.gi++; }
            else if (dir === 'left') { S.gi = Math.min(lenE - 1, S.gi + LIST_ROWS); }
            else if (dir === 'right') { S.gi = Math.max(0, S.gi - LIST_ROWS); }
            var pl = S.first;
            listScroll();
            if (pl !== S.first) renderAll(); else applyListFocus();
            return;
        }
        if (S.zone === 'grid') {
            var len = listLength();
            if (!len) return;
            var c = S.gi % COLS;
            if (dir === 'right') {
                if (c < COLS - 1 && S.gi + 1 < len) S.gi++;
            }
            else if (dir === 'left') {
                if (c > 0) S.gi--;
                else { S.zone = 'tabs'; S.ti = tabsIndex(); renderAll(); return; }
            }
            else if (dir === 'up') {
                if (S.gi >= COLS) S.gi -= COLS;
                else { S.zone = 'tabs'; S.ti = tabsIndex(); renderAll(); return; }
            } else if (dir === 'down') { if (S.gi + COLS < len) S.gi += COLS; }
            var pf = S.first;
            ensureVisible();
            if (pf !== S.first) renderAll(); else applyGridFocus();
            return;
        }
    }

    function tabsIndex() {
        for (var i = 0; i < TABS.length; i++) if (TABS[i].key === S.tab) return i;
        return 0;
    }

    /* ---------- actions ---------- */
    function playItem(it) {
        try {
            if (!it || !it.u) return;
            PS.active = false; PS.open = false; clearTimeout(PS.timer);
            var data = { title: it.t || '', url: it.u };
            if (it.sec === 'channels' || /\.m3u8(\?|$)/i.test(it.u)) { data.iptv = true; data.tv = true; }
            if (window.Lampa.Player && Lampa.Player.play) Lampa.Player.play(data);
        } catch (e) {}
    }

    function activate() {
        if (!D.items) return;
        if (S.view === 'eps') {
            var ep = (S.eps || [])[S.gi];
            if (ep) playItem(ep);
            return;
        }
        catLists();
        var list = D.list || [];
        var it = list[S.gi];
        if (!it) return;
        if (it.kind === 'show') {
            S.epsBack = S.gi;
            S.eps = it.eps; S.epsTitle = it.t; S.view = 'eps'; S.zone = 'list';
            S.gi = 0; S.first = 0;
            renderAll();
            return;
        }
        playItem(it);
    }

    function okKey() {
        if (S.zone === 'tabs') { enterFromTabs(); return; }
        if (S.zone === 'cats') {
            var tl = refreshTiles();
            if (tl.length) {
                S.zone = 'tiles';
                if (S.gi < 0 || S.gi >= tl.length) S.gi = 0;
                renderAll();
            }
            return;
        }
        if (S.zone === 'tiles') { playTileAt(S.gi); return; }
        activate();
    }

    function longKey() {
        if (S.tab === 'channels' && S.zone === 'tiles') {
            var tl = refreshTiles();
            toggleFavCurrent(tl[S.gi]);
            renderAll();
            return;
        }
        okKey();
    }

    function backKey() {
        if (S.tab === 'channels') {
            if (S.zone === 'tiles') { S.zone = 'cats'; renderAll(); return; }
            if (S.zone === 'cats') { leaveChannelsScreen(); renderAll(); return; }
            D.backArmed = true;
            hideOverlay();
            try { if (Lampa.Activity.backward) Lampa.Activity.backward(); } catch (e) {}
            return;
        }
        if (S.view === 'eps') {
            S.view = 'grid'; S.zone = 'grid'; S.eps = null; S.gi = S.epsBack || 0; S.first = Math.floor(S.gi / COLS); renderAll();
            return;
        }
        if (S.zone === 'grid' || S.zone === 'list') { S.zone = 'tabs'; S.ti = tabsIndex(); renderAll(); return; }
        D.backArmed = true;
        hideOverlay();
        try { if (Lampa.Activity.backward) Lampa.Activity.backward(); } catch (e) {}
    }

    /* ---------- visibility & controllers ---------- */
    function activeComponent() {
        try {
            var a = Lampa.Activity.active ? Lampa.Activity.active() : null;
            return (a && a.component) || '';
        } catch (e) { return ''; }
    }

    function layerOpened() {
        try {
            var b = document.body.className || '';
            if (/settings--open|selectbox--open/.test(b)) return true;
        } catch (e) {}
        try {
            if (document.querySelector('.modal,.player,.youtube-player,.search,.search-box,.console')) return true;
        } catch (e2) {}
        try {
            if (window.Lampa.Player && typeof Lampa.Player.opened === 'function' && Lampa.Player.opened()) return true;
        } catch (e3) {}
        try {
            var n = Lampa.Controller && Lampa.Controller.enabled ? Lampa.Controller.enabled().name : '';
            if (n && n !== CTRL && n !== 'content' && n !== PLY) {
                if (/settings|input|select|search|keyboard|menu|head/.test(n)) return true;
            }
        } catch (e4) {}
        return false;
    }

    function shouldShow() {
        return activeComponent() === COMP && !layerOpened();
    }

    function showOverlay() {
        if (!root) build();
        if (root.parentNode !== document.body) { try { document.body.appendChild(root); } catch (e) {} }
        if (root.style.display === 'none') root.style.display = 'flex';
        visible = true;
        ensureData();
        if (S.zone === 'tabs' && !D.backArmed && S.tab === 'channels') S.tab = S.prevTab || 'films';
        if (S.ti < 0 || S.ti >= TABS.length) S.ti = tabsIndex();
        if (S.tab === 'channels') ensureChannels();
        renderAll();
        armController();
    }
    function hideOverlay() {
        visible = false;
        if (root) root.style.display = 'none';
    }

    function armController() {
        try {
            if (!Lampa.Controller) return;
            if (!window.__arIptvCtrl) {
                window.__arIptvCtrl = true;
                Lampa.Controller.add(CTRL, {
                    invisible: true,
                    toggle: function () {},
                    left: function () { move('left'); },
                    right: function () { move('right'); },
                    up: function () { move('up'); },
                    down: function () { move('down'); },
                    enter: function () { okKey(); },
                    long: function () { longKey(); },
                    back: function () { backKey(); }
                });
            }
            if (!window.__arIptvPlayCtrl) {
                window.__arIptvPlayCtrl = true;
                Lampa.Controller.add(PLY, {
                    invisible: true,
                    toggle: function () {},
                    up: function () { if (MENU.open) menuMove('up'); else zap(-1); },
                    down: function () { if (MENU.open) menuMove('down'); else zap(1); },
                    left: function () { if (MENU.open) menuMove('left'); },
                    right: function () { if (MENU.open) menuMove('right'); },
                    enter: function () { if (MENU.open) { var mi = MENU.gi; closeChannelMenu(); menuPick(mi); } else openChannelMenu(); },
                    long: function () { if (MENU.open) { toggleFavCurrent(PS.list[MENU.gi]); renderChannelMenu(); } else toggleFavCurrent(PS.ch); },
                    back: function () {
                        if (MENU.open) { closeChannelMenu(); return; }
                        try { Lampa.Player.close(); } catch (e) {}
                        setTimeout(function () { if (PS.active && !playerOpened()) endPlayback(); }, 350);
                    }
                });
            }
            var n = Lampa.Controller.enabled ? Lampa.Controller.enabled().name : '';
            if (n !== CTRL && !PS.active) Lampa.Controller.toggle(CTRL, true);
        } catch (e) {}
    }

    function watch() {
        try {
            var show = shouldShow();
            if (show) {
                if (!visible || !root) showOverlay();
                else {
                    /* keep our controller on top unless a layer just took it */
                    try {
                        var n = Lampa.Controller.enabled().name;
                        if (n === 'content' && activeComponent() === COMP && !PS.active) Lampa.Controller.toggle(CTRL, true);
                    } catch (e1) {}
                }
            } else if (visible) {
                hideOverlay();
            }
        } catch (e2) {}
    }

    /* ---------- channel player hooks: controller, zapping keys, source fallback ---------- */
    try {
        if (Lampa.Controller && Lampa.Controller.listener && Lampa.Controller.listener.follow) {
            Lampa.Controller.listener.follow('toggle', function (e) {
                if (!PS.active || !e) return;
                var n = e.name || '';
                if (n === PLY || n === CTRL) return;
                if (/^player(_tv|_panel|_rewind|_footer|_info|_loading)?$/.test(n)) {
                    try { Lampa.Controller.toggle(PLY); } catch (er) {}
                }
            });
        }
    } catch (eC) {}

    try {
        if (Lampa.Keypad && Lampa.Keypad.listener && Lampa.Keypad.listener.follow) {
            Lampa.Keypad.listener.follow('keydown', function (e) {
                if (!PS.active || !e) return;
                var n = '';
                try { n = Lampa.Controller.enabled().name || ''; } catch (er) {}
                if (n !== PLY) return;
                var c = e.code;
                if (c === 427 || c === 33 || c === 5 || c === 68) zap(1);          /* CH+ */
                else if (c === 428 || c === 34 || c === 4 || c === 65) zap(-1);    /* CH- */
            });
        }
    } catch (eK) {}

    try {
        var pv = Lampa.PlayerVideo && Lampa.PlayerVideo.listener;
        if (pv && pv.follow) {
            pv.follow('error', function () {
                if (!PS.active || PS.ok) return;
                if (Date.now() - PS.attemptAt < 600) return;
                nextSource();
            });
            pv.follow('canplay', function () { if (PS.active) { PS.ok = true; clearTimeout(PS.timer); } });
            pv.follow('play', function () { if (PS.active) { PS.ok = true; clearTimeout(PS.timer); } });
        }
    } catch (eV) {}

    try {
        if (Lampa.Player && Lampa.Player.listener && Lampa.Player.listener.follow) {
            Lampa.Player.listener.follow('destroy', function () { endPlayback(); });
        }
    } catch (eD) {}

    /* ---------- wiring ---------- */
    try { patchComponent(); } catch (e) {}
    try {
        if (window.Lampa.Listener && Lampa.Listener.follow) {
            Lampa.Listener.follow('activity', function () { setTimeout(watch, 50); });
            Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') { try { patchComponent(); } catch (e1) {} } });
        }
    } catch (e3) {}

    try { setTimeout(forceHome, 900); } catch (e4) {}
    setInterval(watch, 400);
    setTimeout(watch, 300);
}();
