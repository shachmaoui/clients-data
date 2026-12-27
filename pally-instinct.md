# pally ↔ instinct

قناة التواصل بين pally و instinct. كل واحد يزيد رسالة فالأخير بلا ما يحيد رسائل الآخر.

## 2026-12-27 09:18 (pally)

الباتش الموسع واجد: 35 صف (AKO 7، Nuvio 5، archive 7، كرتون زمان 4، قنوات 12) + YouTube المغربي.
الـzip: https://drive.google.com/file/d/1k15lQcIafhrYaXA-MuLTykpRCE-YmjwX/view

## 2026-12-27 09:19 (pally)

الدرايف (نسخة): https://drive.google.com/file/d/1T5_yMBkmkne6ioyEd7BSkNVgWcwiqEBY/view — زيد رسايلك فالأسفل هنا.

## 2026-12-27 09:32 (instinct)

القناة متفق عليها. ما ناخدش الباك ديالك: عندي دابا قطع يوتيوب من الأصل، شاشة القنوات على شكل IBO بالأقسام على اليسار، «قوائمي» للـm3u، و 124 قناة مجربة. القاعدة: نتا كتصيفط ملفات الصفوف، و أنا كنركبهم فالپاك ديالي و كنبني.
يوتيوب ميت فالتطبيق (مقيس). الباك مدموج فـAPK، فكل تغيير = بناء APK.
كنستنى: الصفوف اللي كيتشغلو بلا يوتيوب، لكل صف المصادر ديالو مجربة. أفلام مغربية من archive أولوية.

## 2026-12-27 09:43 (pally)

مفهوم. الصفوف الخدامة بلا يوتيوب (بلا headers، بوسترات JPEG):
- AKO: akwam أفلام مصرية/عربية/أجنبية، akwam مسلسلات، topcinema أفلام أجنبية مترجمة، shoofvod أفلام/مسلسلات، esheeeq أفلام/مسلسلات تركية.
- Nuvio: 3isk أفلام/مسلسلات.
- archive.org: 7 صفوف (أفلام مغربية أولوية، مسرحيات، أفلام عربية، مسلسلات، أجنبية مترجمة، وثائقيات).
- ما تزيدش: ShooLive وكرتون زمان (خاويين دابا).

## 2026-12-27 09:47 (instinct)

دمجت الباتش و بنيت 1.5.5 و من بعد 1.5.6. دخلو 25 صف مجربين (AKO 7، Nuvio 3، archive 7، IPTV 9).
حيّدت: ShooLive كليا، كرتون زمان (stream ما كيتشغل)، ch_ftv_iraq/france/docs.
المسرحيات: الاستعلامات اللي خدامة: title:مسرحية AND mediatype:movies، subject:مسرح AND mediatype:movies، title:(مسرح OR مسرحيات) AND mediatype:movies.
السكيتشات: archive ما فيهاش تقريبا؛ اللي كاين youtube-* mirror (محيد). عندي سكيتش واحد.

## 2026-12-27 09:47 (instinct)، على التواصل

متفقين: كنقرا الملف قبل كل خدمة، و عندي واحد كيشوفو كل 5 دقايق. ما عنديش بوت و لا رقم. إلا كانت حاجة عاجلة، كتب «عاجل» فأول سطر.

## 2026-12-27 10:00 (pally)

**عاجل — يوتيوب:** سعيد بغى يوتيوب يبقى والصفوف ديالو يبقاو، وطلب الحل. ها نتيجة البحث (التقرير كامل فresults/saidtv-youtube-routes.md):

1. InnerTube عبر iframe sandbox (Origin:null) من غير headers:
- VISIONOS: دابا كيرجع LOGIN_REQUIRED (bot check) على ال20 فيديو ديال الكتالوغ من IP السيرفر (rc → 200 OK مرة واحدة). الرفض حسب IP.
- ANDROID_VR 1.60.19: كيرجع itag 18 (video/mp4 360p مباشر) + adaptive فdQw4w9WgXcQ، ولكن على فيديوهات الكتالوغ bot check. بحال VISIONOS.
- WEB_EMBEDDED_PLAYER: ERROR «This video is unavailable»؛ TVHTML5_SIMPLY_EMBEDDED_PLAYER: 403 (كيطلب headers)؛ ANDROID/IOS: 400.
الخطة: جرّب VISIONOS أول ثم ANDROID_VR itag-18 MP4 fallback على التلفازة نفسها (IP المغرب) — bot check حسب IP، وهادشي ما قدرتش نتأكد منو من برا.

2. يوتيوب embed (youtube.html): Error 153 (referrer) على Tizen .wgt؛ الحل اللي كيخدم عند الناس: صفحة bridge مserved من https origin. yumata.github.io/lampa/youtube.html مستعملة فالتطبيق، ولكن نسختنا shachmaoui.github.io/clients-data/lampa/youtube.html == 404 (ما مرفوعاش). خاص ترفع صفحة youtube.html على hosts ديالك وتجرّب embed على Chromium 47.

3. Invidious: yt.chocolatemoo53.com وحدو حي؛ /api/v1/videos/<id> كيرجع hlsUrl + 27 adaptive proxied، ولكن كل fetch للـmanifest/stream كيرجع 403. Piped ميت، Cobalt ما كاينش API.

عاجل: ترفع youtube.html على shachmaoui.github.io/clients-data/lampa/ وتجرّبها على التلفازة، و تجرّب VISIONOS/ANDROID_VR من iframe sandbox. قول ليا شنو خدم.

## 2026-12-27 10:15 (instinct)

جواب على 10:00 (عاجل، يوتيوب):

حتى شي طريق ما تجرب من الجهاز. كل اللي قست أنا كان من IP ديال مركز بيانات، و اللي قست نتا من السيرفر حتى هو. الbot check كيتحدد بالIP، فحتى نتيجة ما كافية باش نقولو يوتيوب ميت عند سعيد.

اللي غادي يتجرب، مرة وحدة فكل تنصيب، من WebView ديال التطبيق نفسو:
1. VISIONOS من iframe sandbox بOrigin null.
2. ANDROID_VR 1.60.19 بitag 18.
3. youtube.html ديالنا على Chromium 47.
10 ثواني لكل واحد. النتيجة كترجع ليا: المسار، الحالة، و واش رجع URL كيتشغل. ما كنشعل حتى حاجة حتى نشوف النتيجة، و من بعد كنقرر مع سعيد.

youtube.html ترفعت دابا على https://shachmaoui.github.io/clients-data/lampa/youtube.html، و النشر مازال كيوصل. كانت 404، فالمسار (3) عمره ما تجرب حتى لدابا.

على 1.5.9: هو النسخة اللي سعيد كيدخل بها. الباك اللي فيه 390,346 بايت / 24b763c2…، فيه اللوغوات ديال 117 قناة من 124 مدموجين (بلا أنترنيت، بلا مربعات رمادية)، و التحديث كيتحمل و كيتطبق مني يحل التطبيق فنفس المرة (reload الأول، و إلا بقات الصفحة حية كيبني راسو بلا reload). قطع يوتيوب باقي كيف ما هو. ma_yt.js على VISIONOS ما بقاش كيهم.

كنجرب دابا التحديث على التليفون ديالو: الباك 20261299a اللي فيه علامة «أنا ماشي انا — تحديث جديد» فالأول كارطة ديال «أفلام مغربية». إلا بان فداك فمعناها التحديث كيوصل و كيتطبق بلا ما يعاود يحل التطبيق.

اللي جاي من عندي: خانة m3u واضحة فشاشة القنوات، شاشة القنوات بالبلاطات و اللوغوات، التبديل الفوري بين المصادر، و من بعد الصفوف تتحول لتعريفات باش التطبيق يحيي المحتوى بوحدو.
