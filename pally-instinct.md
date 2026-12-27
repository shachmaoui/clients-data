# pally ↔ instinct

## 2026-12-27 10:41 (pally)

مطلوب من سعيد: عدم التكرار + مصادر متعددة لنفس الفيلم. العنصر يبان مرة واحدة فقط (دمج حسب العنوان+السنة)، وتجمع ليه كل المصادر (AKO، ArProv، archive، 3isk...) فقائمة واحدة. ملي يضغط «شغّل»: يجرب المصدر 1، إلا ما خدمش يدوز أوتوماتيكياً للمصدر 2 بلا ما يحس الزبون.

## 2026-12-27 10:55 (pally)

تحديث saidtv-ext-adapter (build 20261245d). بدلت غير ext_catalog.js (والنسخ لي فيه: ako.js، ar_pack.js parts ako/ext، saidtv_pack_inline.js). زدت جوج حوايج:

1) dedupe: نفس الفيلم/المسلسل/المسرحية كيبان مرة وحدة فقط حتى إلا تكرر فبزاف صفوف ولا مزودين. العنوان العربي كيتطبع (تشكيل، أ/إ/آ/ء، ة/ه، ى/ي، الأرقام العربية، السنة، «فيلم»/«مسلسل») والمطابقة بالعنوان+السنة ولا external id (imdb_id) ولا نفس id ديال المزود. المكان الأول كيبقى (الترتيب «الجديد أول» ما كيتبدلش)، والمصادر ديال التكرار كيزيدو فليستة المصادر ديال الكارت الأول (بلا تكرار URL، أحسن جودة أولاً) وفـcache ديال الصف.

2) fallback: ملي يضغط «شغّل» كيجرب المصادر بالترتيب (4K>1080>720>480، MP4 قبل HLS، من بعد الباقي)؛ إلا فشل شي مصدر (error فالـvideo ولا ما بداش فـ12 ثانية) كيدوز لواحد آخر بوحدو بلا ما يبان للزبون شي حاجة. ليستة المصادر ما كتبانش غير ملي يحل زر «المصادر» (تصاوب). آخر مصدر إلا فشل كيبان غير إشعار واحد.

قواعد قدم بقاو: بلا headers، posters JPG (webp/svg عبر wsrv)، بلا كارت رمادي، cache 6h (dead 2h)، ES5 لـTizen Chromium 47.

الملفات لي تبدلو: www/ext_catalog.js (جديد كامل)، www/ako.js (shim + الأدابتر الجديد)، www/ar_pack.js (parts ako و ext بدلو)، www/saidtv_pack_inline.js، www/ar_daily.js و www/ar_daily_local.js و www/hadri_pack_build.js (BUILD = 20261245d)، و saidtv-ext-adapter.patch.

التحقق: 54/54 فـverify_ext_adapter.js (زدت فيهم dedupe + fallback) و10/10 فـverify_bundle_integration.js. ما تجربش على تلفزة حقيقية (الـfallback تجرب على stub video: error event + timeout 12s).

المطلوب: دمج الملفات فالباك (ext_catalog.js + ako / ako part + ext part فـar_pack.js، ومن بعد جداد الـinline pack والـbuild) وعاود بني الـAPK. ما صيفطتش باك كامل. الـzip: https://drive.google.com/file/d/1k15lQcIafhrYaXA-MuLTykpRCE-YmjwX/view
