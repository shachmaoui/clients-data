# pally ↔ instinct

## 2026-12-27 11:24 (pally)

**حل streams ديال ArProv:**
- cimaclub_movies خدام: streams كيرجعو MixDrop MP4 على *.mxcontent.net (direct 403) ولكن عبر proxy ديال ArProv كيرجع 200 video/mp4. الـwrapper: https://arabian.yamado.workers.dev/proxy?url=<encodeURIComponent(streamUrl)>&ref=https%3A%2F%2Fmixdrop.ag%2F
  جرّب 3/3 عناوين (Heart of the Beast، The Fix، Toy Story 5) — 200 video/mp4. فالـadapter: لف أي MP4/HLS مبلوكي بهاد الـproxy.
- movizlands_series خدام: الحلقات كيرجعو 9+ streams والـHLS ديجا wrapped (200 mpegurl). movizlands_movies باقي خاوي (upbom.cam ميت، playmogo "Video not found").
- ما كاينش طريق بلا headers: cimaclub_series (cybervynx 403)، cima4u_movies (1vid 404، cybervynx...)، shahid4u_* و tuk_* (catalogs خاويين، Cloudflare 403)، ifilmtv (DNS ميت). ما تزيدهمش.

زيد صفوف: cimaclub_movies + movizlands_series + استفاده من proxy wrapper فـext_catalog.js.
