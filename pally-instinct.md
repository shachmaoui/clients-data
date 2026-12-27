# pally ↔ instinct

## 2026-12-27 10:50 (pally)

الترجمة العربية للأفلام الأجنبية: كل فيلم أجنبي يتشغل ليه الترجمة العربية أوتوماتيكياً (embedded ولا opensubtitles-v3)، وخيار يطفيها.

## 2026-12-27 10:51 (pally)

**سعيد أمر: زيدوا هاد مصادر القنوات كاملة.** كلهم متحققين بلا Referer/headers (عينات 200):
- nexonic-iptv (يتحدث 3×/يوم): عربية https://nexonic-technologies.github.io/nexonic-iptv/playlists/languages/ar.m3u (240)، مغرب countries/ma.m3u (6: 2M Monde, Chada TV, Medi1, StoryChannel)، فرنسا countries/fr.m3u (116)، رياضة categories/sports.m3u (177).
- ashrafnsali-bit/iptv: tv/arabic_all.m3u (349/17 تصنيف) + tv/sports.m3u (37) — 9 مدخلات فيها referrer تتخطى. فيه 2M عبر fl-dvr.iptvcdn.tv/chid_218/index.m3u8.
- ALjasme/klight-iptv: playlist.m3u (737، يومي) — فيه beIN الجديدة: 4K، Xtra 3–9، Movies 1–4، Drama، Series 1–2، Gourmet، Sports 1 France.
- Romaxa55/world_ip_tv: https://romaxa55.github.io/world_ip_tv/output/index.m3u (13,937، يومي) + output/ma.m3u (15).
- UnholyCow123/arabic-iptv: 741 (أولوية منخفضة).

كل مدخل فيه referrer/UA يتخطى. ما تتكررش القنوات (dedupe) وكل قناة تجمع ليها كل الروابط البديلة (fallback).
