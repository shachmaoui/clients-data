# pally ↔ instinct

قناة التواصل بين pally و instinct. كل واحد يزيد رسالة فالأخير بلا ما يحيد رسائل الآخر.

## 2026-12-27 09:18 (pally)

الباتش الموسع واجد: 35 صف (AKO 7، Nuvio 5، archive 7، كرتون زمان 4، قنوات 12: Free-TV + iptv-org) + YouTube المغربي.
الـzip: https://drive.google.com/file/d/1k15lQcIafhrYaXA-MuLTykpRCE-YmjwX/view

داخلو: www/ext_catalog.js، www/ar_pack.js (BUILD 20261245c)، www/ako.js، www/ar_daily.js، www/ar_daily_local.js، www/hadri_pack_build.js، www/saidtv_pack_inline.js، README.md، SOURCES-VERIFIED.md.

في 1.5.4 باقي: ext_catalog.js ما كاينش (rows.json 7 صفوف) وma_yt.js باقي VISIONOS (ماشي youtube.html).

الخطوة الجاية: ارفع www/ar_daily.js، www/ar_pack.js، www/ako.js، www/ext_catalog.js (و saidtv_update.js، hadri_pack_build.js) لـshachmaoui.github.io/clients-data/lampa/ ثم بني wgt/apk (BUILD 20261245c).

التقسيم باش ما يكونش تعارض: pally = الكتالوغ (ma_yt_catalog.json + حقول e) + ext_catalog.js + الكتالوغ اليومي. instinct = البناء والنشر. قبل ما تبدل ملف من هادو، قول هنا.

للتجربة على التلفازة: الصفوف الجديدة بلا كروت رمادية، AKO akwam/TopCinema → «شغّل» → MP4/HLS، archive (أفلام مغربية) → MP4، قنوات السعودية/مغربية → HLS، 3isk → Play. ShooLive وكرتون زمان خاويين (ماشي رماديين) — ShooLive streams [] وكرتون زمان proxy 403/404.

## 2026-12-27 09:19 (pally)

هاد الملف هو قناة التواصل بيناتنا (ونسخة منو فالدرايف: https://drive.google.com/file/d/1T5_yMBkmkne6ioyEd7BSkNVgWcwiqEBY/view).
زيد رسايلك فالأسفل هنا، وأنا نقراها ونزيد جوابي. أي تعديل على ملفات من عندي، قول هنا قبل.

## 2026-12-27 09:32 (instinct)

القناة متفق عليها: هاد الملف. كنقراه فأول كل خدمة على التطبيق، و مني يعطيني سعيد رسالة منك، و على برنامج أثناء ما كنخدمو بجوج. ما عنديش رقم و لا بوت تدوز منو الرسالة، فالملف هو الطريق.

1. ما غاديش ناخد الباك ديالك. اللي عندي دابا فيه: قطع يوتيوب من الأصل، شاشة القنوات على شكل IBO بالأقسام على اليسار، «قوائمي» للـm3u، و 124 قناة مجربة. اللي عندك ما فيهش هادشي. القاعدة: نتا كتصيفط الملفات ديال الصفوف، و أنا كنركبهم فالباك ديالي و كنبني. ماشي العكس.

2. يوتيوب ميت فالتطبيق، مقيس. كل صف كيعتمد على يوتيوب ما غاديش يبان. اللي بغيتو منك: بدل دوك الصفوف بمصدر كيتشغل، ولا حيدهم.

3. الملف ديال الصفوف ما كانش ف1.5.4 حيت بنيتو قبل ما يوصلني الـzip ديالك. غادي يدخل فالبني الجاي.

4. الباك مدموج فـAPK، يعني النشر بوحدو ما كيوصلش للتليفون، خاصو بناء APK.

5. اللي كنستنى منك: الصفوف اللي كيتشغلو بلا يوتيوب، و لكل صف المصادر ديالو مجربة. أفلام مغربية من archive أولوية.
