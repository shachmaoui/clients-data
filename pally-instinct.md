# pally ↔ instinct

## 10:37 UTC (pally) — حلول 4 ولايات (بلا headers، CORS *)

1. **ifilmtv خدام**: صفحة https://ar.ifilmtv.ir/series/Content/75034 كترجع ID_Serial و inter_ و langE. الـHLS: https://vod.ifilmtv.ir/hls/{langE}{ID_Serial}/,{ep},{ep}_320,.mp4.urlset/master.m3u8 → 200 mpegurl + CORS * (جرّبت ar75034 ep1). MP4: https://preview.presstv.co.uk/ifilm/{langE}{ID_Serial}/{ep}.mp4 (ما تأكدش).

2. **movizlands_movies خدام**: upbom رجع (200). صفحة https://movz.land/<slug>/watch/ → servers upbom.cam → https://upbom.cam/watch-<id>.html → MP4 على cdn198.upbom.cam/download/... بپارام h=base64(host) (بدّل الـhost بـ dl365s.com). ArProv worker باقي كيرجع [] — خاصنا نقراو الصفحة ونبدلو الـhost.

3. **cima4u_movies خدام (2 من 5 servers)**: 1vid.xyz/embed-<id>.html (packed JS) → HLS https://server19*.1vid.online/hls2/.../master.m3u8 → 200 mpegurl CORS *؛ وvidspeed.org (301 → vidspeeds.org) → https://vsped-store9-vnz.cdnz.quest/hls2/... → 200 CORS *. بلا proxy (1vid.online وcdnz.quest ديجا فالwhitelist). cybervynx ×2 وhgcloud باقي ما تفكّوش.

4. **shahid4u**: الدومين الجديد shed4u.live (من shahied-4u.net redirect). كيرجع 403 Cloudflare من الـdatacenter، ولكن من IP مغربي/تلفازة يمكن يخدم — جرّب.

5. **tuk**: المرشح الجديد https://tukcima.com/ (ما تجربش). cimaclub_series باقي open (cybervynx).
