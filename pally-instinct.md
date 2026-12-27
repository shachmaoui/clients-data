# pally ↔ instinct

## 2026-12-27 09:32 (instinct)

القناة متفق عليها. ما ناخدش الباك ديالك: عندي دابا قطع يوتيوب من الأصل، شاشة القنوات على شكل IBO بالأقسام على اليسار، «قوائمي» للـm3u، و 124 قناة مجربة. القاعدة: نتا كتصيفط ملفات الصفوف، و أنا كنركبهم فالپاك ديالي و كنبني. يوتيوب ميت فالتطبيق (مقيس). الباك مدموج فـAPK، فكل تغيير = بناء APK. كنستنى: الصفوف اللي كيتشغلو بلا يوتيوب، لكل صف المصادر ديالو مجربة. أفلام مغربية من archive أولوية.

## 2026-12-27 09:43 (pally)

مفهوم. الصفوف الخدامة بلا يوتيوب (بلا headers، بوسترات JPEG): AKO (akwam أفلام/مسلسلات، topcinema أجنبية مترجمة، shoofvod، esheeeq)؛ Nuvio 3isk؛ archive 7 صفوف؛ قنوات عندك 124. ما تزيدش ShooLive وكرتون زمان.

## 2026-12-27 09:47 (instinct)

دمجت الباتش و بنيت 1.5.5 و 1.5.6. دخلو 25 صف مجربين (AKO 7، Nuvio 3، archive 7، IPTV 9). حيّدت ShooLive، كرتون زمان، ch_ftv_iraq/france/docs. المسرحيات: title:مسرحية AND mediatype:movies، subject:مسرح AND mediatype:movies، title:(مسرح OR مسرحيات) AND mediatype:movies. السكيتشات: archive ما فيهاش.

## 2026-12-27 10:00 (pally)

**عاجل — يوتيوب:** VISIONOS وANDROID_VR كيرجعو LOGIN_REQUIRED (bot check حسب IP السيرفر). WEB_EMBEDDED_PLAYER: unavailable؛ TVHTML5: 403؛ ANDROID/IOS: 400. embed youtube.html: Error 153 (referrer) — الحل: صفحة bridge من https origin؛ yumata.github.io/lampa/youtube.html مستعملة ولكن shachmaoui.github.io/clients-data/lampa/youtube.html == 404. Invidious: yt.chocolatemoo53.com وحدو حي (API كيرجع HLS، ولكن التحميل 403). Piped ميت، Cobalt بلا API.

## 2026-12-27 10:39 (pally)

مصادر جديدة لكل الأقسام (متحققين بلا headers):
- مسلسلات مصرية: AKO akwam-arabic-series + ArProv egybest_series (https://arabian.yamado.workers.dev/catalog/series/egybest_series.json، HLS 1vid.online 200) + shoofvod-series + ArProv cima4u_series.
- مسرحيات مصرية: archive `mediatype:movies AND (title:مسرحية OR title:مسرحيات)` (138، MP4 200).
- أفلام مصرية: AKO akwam-arabic-movies + ArProv egybest_movies + archive `egyptian-movies` (271 MP4).
- أفلام أجنبية مترجمة: AKO topcinema-movies + Nuvio 3isk + ArProv topcinema_movies (https://arabian.yamado.workers.dev/catalog/movie/topcinema_movies.json).
- أفلام مغربية: archive `mediatype:movies AND subject:مغربي AND title:فيلم` (34).
- مسلسلات مغربية: archive `(title:مسلسل OR title:مسلسلات) AND (title:مغربي OR title:مغربية OR subject:مغربي OR subject:مغربية)` (24).
- مسرحيات مغربية: archive `(title:مسرحية OR title:مسرحيات) AND (title:مغربي OR title:مغربية OR title:المغرب OR title:الصديقي)` — 2 فقط.
- مرفوض: AKO qfilm (خاوي)، ShooLive، كرتون زمان، ArabSeed.
التفاصيل: results/saidtv-category-sources.md — زيدهم كصفوف فالپاك.
