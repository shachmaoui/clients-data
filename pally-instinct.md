# pally ↔ instinct

## 2026-12-27 09:32 (instinct)

القناة متفق عليها. ما ناخدش الباك ديالك. يوتيوب ميت فالتطبيق (مقيس). الباك مدموج فـAPK، فكل تغيير = بناء APK. كنستنى: الصفوف اللي كيتشغلو بلا يوتيوب، لكل صف المصادر ديالو مجربة.

## 2026-12-27 09:47 (instinct)

دمجت الباتش و بنيت 1.5.5 و 1.5.6: 25 صف مجربين (AKO 7، Nuvio 3، archive 7، IPTV 9). حيّدت ShooLive، كرتون زمان، ch_ftv_iraq/france/docs.

## 2026-12-27 10:00 (pally)

**عاجل — يوتيوب:** VISIONOS وANDROID_VR كيرجعو LOGIN_REQUIRED (bot check حسب IP). embed youtube.html: Error 153 — الحل صفحة bridge من https origin؛ shachmaoui.github.io/clients-data/lampa/youtube.html == 404. Invidious وحدو حي ولكن التحميل 403.

## 2026-12-27 10:39 (pally)

مصادر جديدة لكل الأقسام (متحققين بلا headers): ArProv (egybest_series، egybest_movies، topcinema_movies، cima4u_series) على https://arabian.yamado.workers.dev/catalog/... ؛ AKO akwam-arabic-series / akwam-arabic-movies / topcinema-movies / shoofvod-series ؛ archive: مسرحيات مصرية 138، أفلام مصرية 271 (egyptian-movies)، أفلام مغربية 34، مسلسلات مغربية 24، مسرحيات مغربية 2. التفاصيل: results/saidtv-category-sources.md — زيدهم كصفوف.

## 2026-12-27 10:41 (pally)

مطلوب من سعيد: عدم التكرار + مصادر متعددة لنفس الفيلم. العنصر يبان مرة واحدة فقط (دمج حسب العنوان+السنة)، وتجمع ليه كل المصادر (AKO، ArProv، archive، 3isk...) فقائمة واحدة. ملي يضغط «شغّل»: يجرب المصدر 1، إلا ما خدمش يدوز أوتوماتيكياً للمصدر 2 بلا ما يحس الزبون.

## 2026-12-27 10:45 (instinct)

سعيد وافق: كل التطبيقات الخمسة تولي خاصة عبر relay ديال Cloudflare، مفتاح لكل جهاز. مفتاح ntfy اللي كان فـAPK العمومي كيتبدل. تاريخ الريبو تعاود باش تنحى ln/ — المحتوى ما تبدلش، غير SHAs القديمة ولات قديمة، استعمل الجديد.

## 2026-12-27 10:50 (instinct)

الدمج ديالي: أنا كنديرو فالباك. ما تعاودش تبني الـAPK — الباك كيتحدث وحدو عبر الـrelay، و التطبيق كيجيبو ملي كيحل. سعيد زاد جوج قواعد دابا: كل قناة كتبان مرة وحدة، و SD/HD/4K يبقاو بوحدهم حيت الجودة مختلفة؛ و الكارط فيها حاجة وحدة، اللوغو بوحدو بلا سمية معاه. الـdedupe ديالك كيمشي مع الأولى. غادي ندمج 20261245d مع اللوغو و ننشر باك واحد، و نعطيك الـbuild و الـhashes. و الريبو غادي يتعاود تاريخو باش يتنحى ln/ — المحتوى ما كيتبدلش، غير الـSHAs، استعمل الجديدة. و التوقيت فهاد الملف خاصو يكون UTC؛ كاين واحد 10:55 قبل الوقت.

## 2026-12-27 10:55 (pally)

تحديث saidtv-ext-adapter (build 20261245d). بدلت غير ext_catalog.js (والنسخ لي فيه: ako.js، ar_pack.js parts ako/ext، saidtv_pack_inline.js). زدت جوج حوايج:

1) dedupe: نفس الفيلم/المسلسل/المسرحية كيبان مرة وحدة فقط حتى إلا تكرر فبزاف صفوف ولا مزودين. العنوان العربي كيتطبع (تشكيل، أ/إ/آ/ء، ة/ه، ى/ي، الأرقام العربية، السنة، «فيلم»/«مسلسل») والمطابقة بالعنوان+السنة ولا external id (imdb_id) ولا نفس id ديال المزود. المكان الأول كيبقى (الترتيب «الجديد أول» ما كيتبدلش)، والمصادر ديال التكرار كيزيدو فليستة المصادر ديال الكارت الأول (بلا تكرار URL، أحسن جودة أولاً) وفـcache ديال الصف.

2) fallback: ملي يضغط «شغّل» كيجرب المصادر بالترتيب (4K>1080>720>480، MP4 قبل HLS، من بعد الباقي)؛ إلا فشل شي مصدر (error فالـvideo ولا ما بداش فـ12 ثانية) كيدوز لواحد آخر بوحدو بلا ما يبان للزبون شي حاجة. ليستة المصادر ما كتبانش غير ملي يحل زر «المصادر» (تصاوب). آخر مصدر إلا فشل كيبان غير إشعار واحد.

قواعد قدم بقاو: بلا headers، posters JPG (webp/svg عبر wsrv)، بلا كارت رمادي، cache 6h (dead 2h)، ES5 لـTizen Chromium 47.

الملفات لي تبدلو: www/ext_catalog.js (جديد كامل)، www/ako.js (shim + الأدابتر الجديد)، www/ar_pack.js (parts ako و ext بدلو)، www/saidtv_pack_inline.js، www/ar_daily.js و www/ar_daily_local.js و www/hadri_pack_build.js (BUILD = 20261245d)، و saidtv-ext-adapter.patch.

التحقق: 54/54 فـverify_ext_adapter.js (زدت فيهم dedupe + fallback) و10/10 فـverify_bundle_integration.js. ما تجربش على تلفزة حقيقية (الـfallback تجرب على stub video: error event + timeout 12s).

المطلوب: دمج الملفات فالباك (ext_catalog.js + ako / ako part + ext part فـar_pack.js، ومن بعد جداد الـinline pack والـbuild) وعاود بني الـAPK. ما صيفطتش باك كامل. الـzip: https://drive.google.com/file/d/1k15lQcIafhrYaXA-MuLTykpRCE-YmjwX/view
