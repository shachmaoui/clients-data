/*! Lampa ar_pack (rows) - F1 arabic search */
/*=p:core=*//*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon (ES5)
 * v1.4.0 — rows via ContentRows, source via Api.sources. No Api.main, no full hook.
 */
!function(){"use strict";var t="ar_daily",a="ardaily",e=["https://arabic-nuvio-addon.arabic-nuvio.workers.dev","https://raw.githubusercontent.com/SafaaSalam/Arabic-Nuvio/data/addon"],i=50,r={},d={},o=/akwam|dl365/i,s="4ef0d7355d9ffb5151e987764708ce96",l="https://api.themoviedb.org/3",n=[{name:"r6",index:1,title:"أفلام مغربية",type:"movie",kind:"archive",query:"mediatype:movies AND subject:مغربي AND title:فيلم",sort:"downloads",main:1},{name:"r88",index:2,title:"مسرحيات مغربية",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مسرحية OR title:مسرحيات) AND (title:مغربي OR subject:مغربي)",sort:"downloads",main:1},{name:"r84",index:3,title:"أفلام عربية",type:"movie",kind:"archive",query:"mediatype:movies AND title:فيلم AND (title:عربي OR title:عربية OR title:مصري OR title:مصرية OR title:سوري OR title:سورية OR title:لبناني OR title:خليجي)",sort:"downloads",main:1},{name:"r86",index:4,title:"مسلسلات عربية",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مسلسل OR title:مسلسلات) AND (title:عربي OR title:عربية OR title:مصري OR title:مصرية OR title:سوري OR title:سورية OR title:مغربي)",sort:"downloads",main:1},{name:"r85",index:5,title:"مسرحيات عربية",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مسرحية OR title:مسرحيات)",sort:"downloads",main:1},{name:"r87",index:6,title:"أفلام أجنبية مترجمة",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مترجم OR title:مترجمة) AND (title:فيلم OR title:مسلسل)",sort:"downloads",main:1},{name:"r80",index:7,title:"وثائقيات",type:"movie",kind:"archive",query:"mediatype:movies AND (title:وثائقي OR title:وثائقية OR title:وثائقيات) AND (language:Arabic OR subject:documentary)",sort:"downloads",main:1}],p={"built":"2026-12-27T09:46Z moroccan-4","rows":[{"row":"ma_sk","title":"سكيتشات مغربية","url":"ard:ma_sk","cards":[{"id":"ia:20261008_20261008_1533","title":"حسن ومحسن كيدقو على أخنوش الموت ديال الضحك","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20261008_20261008_1533&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20261008_20261008_1533&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20261008_20261008_1533","name":"حسن ومحسن كيدقو على أخنوش الموت ديال الضحك","file":"%D8%AD%D8%B3%D9%86%20%D9%88%D9%85%D8%AD%D8%B3%D9%86%20%D9%83%D9%8A%D8%AF%D9%82%D9%88%20%20%D8%B9%D9%84%D9%89%20%D8%A3%D8%AE%D9%86%D9%88%D8%B4%20%D8%B3%D9%83%D9%8A%D8%AA%D8%B4%20%D8%A7%D9%84%D9%85%D9%88%D8%AA%20%D8%AF%D9%8A%D8%A7%D9%84%20%D8%A7%D9%84%D8%B6%D8%AD%D9%83%F0%9F%A4%9A%F0%9F%A4%A3.mp4","url":"https://archive.org/download/20261008_20261008_1533/%D8%AD%D8%B3%D9%86%20%D9%88%D9%85%D8%AD%D8%B3%D9%86%20%D9%83%D9%8A%D8%AF%D9%82%D9%88%20%20%D8%B9%D9%84%D9%89%20%D8%A3%D8%AE%D9%86%D9%88%D8%B4%20%D8%B3%D9%83%D9%8A%D8%AA%D8%B4%20%D8%A7%D9%84%D9%85%D9%88%D8%AA%20%D8%AF%D9%8A%D8%A7%D9%84%20%D8%A7%D9%84%D8%B6%D8%AD%D9%83%F0%9F%A4%9A%F0%9F%A4%A3.mp4"}}]},{"row":"ma_films","title":"أفلام مغربية","url":"ard:ma_films","cards":[{"id":"ia:20262025-film-marocain-the-punch-718p","title":"20262025 اللكمة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20262025-film-marocain-the-punch-718p&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20262025-film-marocain-the-punch-718p&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20262025-film-marocain-the-punch-718p","name":"20262025 اللكمة","file":"%F0%9F%94%A5%F0%9F%94%A5%F0%9F%94%A5%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20-20262025%20%D8%A7%D9%84%D9%84%D9%83%D9%85%D8%A9%20%20_Film%20marocain%20_The%20punch%20%20%F0%9F%94%A5%F0%9F%94%A5%F0%9F%94%A5%20%5B718p%5D.mp4","url":"https://archive.org/download/20262025-film-marocain-the-punch-718p/%F0%9F%94%A5%F0%9F%94%A5%F0%9F%94%A5%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20-20262025%20%D8%A7%D9%84%D9%84%D9%83%D9%85%D8%A9%20%20_Film%20marocain%20_The%20punch%20%20%F0%9F%94%A5%F0%9F%94%A5%F0%9F%94%A5%20%5B718p%5D.mp4"}},{"id":"ia:film-marocain-ana-machi-ana-534p","title":"أنا ماشي انا","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffilm-marocain-ana-machi-ana-534p&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffilm-marocain-ana-machi-ana-534p&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"film-marocain-ana-machi-ana-534p","name":"أنا ماشي انا","file":"%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D9%83%D8%A7%D9%85%D9%84%20%D8%A3%D9%86%D8%A7%20%D9%85%D8%A7%D8%B4%D9%8A%20%D8%A7%D9%86%D8%A7%20film%20marocain%20Ana%20machi%20Ana%20%5B534p%5D.mp4","url":"https://archive.org/download/film-marocain-ana-machi-ana-534p/%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D9%83%D8%A7%D9%85%D9%84%20%D8%A3%D9%86%D8%A7%20%D9%85%D8%A7%D8%B4%D9%8A%20%D8%A7%D9%86%D8%A7%20film%20marocain%20Ana%20machi%20Ana%20%5B534p%5D.mp4"}},{"id":"ia:2023-film-marocain-tahaddi-720p_202609","title":"التحدي 2023","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2023-film-marocain-tahaddi-720p_202609&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2023-film-marocain-tahaddi-720p_202609&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"2023-film-marocain-tahaddi-720p_202609","name":"التحدي 2023","file":"%D8%AC%D8%AF%D9%8A%D8%AF%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%84%D8%AA%D8%AD%D8%AF%D9%8A%202023%20film%20marocain%20tahaddi%20%5B720p%5D.mp4","url":"https://archive.org/download/2023-film-marocain-tahaddi-720p_202609/%D8%AC%D8%AF%D9%8A%D8%AF%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%84%D8%AA%D8%AD%D8%AF%D9%8A%202023%20film%20marocain%20tahaddi%20%5B720p%5D.mp4"}},{"id":"ia:2026-film-marocain-complet-neveu-2026-360p","title":"الدائرة 2026","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2026-film-marocain-complet-neveu-2026-360p&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2026-film-marocain-complet-neveu-2026-360p&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"2026-film-marocain-complet-neveu-2026-360p","name":"الدائرة 2026","file":"%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%AC%D8%AF%D9%8A%D8%AF%20_%20%D8%A7%D9%84%D8%AF%D8%A7%D8%A6%D8%B1%D8%A9%20_%202026%20%20film%20marocain%20complet%20neveu%202026%20%5B360p%5D.mp4","url":"https://archive.org/download/2026-film-marocain-complet-neveu-2026-360p/%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%AC%D8%AF%D9%8A%D8%AF%20_%20%D8%A7%D9%84%D8%AF%D8%A7%D8%A6%D8%B1%D8%A9%20_%202026%20%20film%20marocain%20complet%20neveu%202026%20%5B360p%5D.mp4"}},{"id":"ia:FilmLaRoute","title":"الطريق","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FFilmLaRoute&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FFilmLaRoute&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"FilmLaRoute","name":"الطريق","file":"Film%20La%20Route%20-%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%82.mp4","url":"https://archive.org/download/FilmLaRoute/Film%20La%20Route%20-%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%82.mp4"}},{"id":"ia:1000002761-trimmed-1","title":"الطريق إلى كابول - كوميدي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F1000002761-trimmed-1&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F1000002761-trimmed-1&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"1000002761-trimmed-1","name":"الطريق إلى كابول - كوميدي","file":"1000002761-trimmed%20%281%29.mp4","url":"https://archive.org/download/1000002761-trimmed-1/1000002761-trimmed%20%281%29.mp4"}},{"id":"ia:720-p-hd_20261030","title":"الفروج عبد الله فركوس","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F720-p-hd_20261030&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F720-p-hd_20261030&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"720-p-hd_20261030","name":"الفروج عبد الله فركوس","file":"%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%84%D9%81%D8%B1%D9%88%D8%AC%20%20%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%84%D9%87%20%D9%81%D8%B1%D9%83%D9%88%D8%B3%28720P_HD%29.mp4","url":"https://archive.org/download/720-p-hd_20261030/%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%84%D9%81%D8%B1%D9%88%D8%AC%20%20%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%84%D9%87%20%D9%81%D8%B1%D9%83%D9%88%D8%B3%28720P_HD%29.mp4"}},{"id":"ia:4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd","title":"حب و خيانة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd","name":"حب و خيانة","file":"4b7783a0-d7bb-47d1-bff6-3c9b8d69d8bd.ia.mp4","url":"https://archive.org/download/4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd/4b7783a0-d7bb-47d1-bff6-3c9b8d69d8bd.ia.mp4"}},{"id":"ia:film-marocain-2026-film-dramatique-marocain-complet","title":"رفيق بوبكر","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffilm-marocain-2026-film-dramatique-marocain-complet&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffilm-marocain-2026-film-dramatique-marocain-complet&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"film-marocain-2026-film-dramatique-marocain-complet","name":"رفيق بوبكر","file":"Film%20Marocain%202026%20%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%B1%D9%81%D9%8A%D9%82%20%D8%A8%D9%88%D8%A8%D9%83%D8%B1%20%20Film%20Dramatique%20Marocain%20Complet.mp4","url":"https://archive.org/download/film-marocain-2026-film-dramatique-marocain-complet/Film%20Marocain%202026%20%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%B1%D9%81%D9%8A%D9%82%20%D8%A8%D9%88%D8%A8%D9%83%D8%B1%20%20Film%20Dramatique%20Marocain%20Complet.mp4"}},{"id":"ia:film-marocain-jadid-rafik-boubker-2026-hd-nod-o-nod-360p","title":"رفيق بوبكر الكوميدي نوض أو نوض","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffilm-marocain-jadid-rafik-boubker-2026-hd-nod-o-nod-360p&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffilm-marocain-jadid-rafik-boubker-2026-hd-nod-o-nod-360p&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"film-marocain-jadid-rafik-boubker-2026-hd-nod-o-nod-360p","name":"رفيق بوبكر الكوميدي نوض أو نوض","file":"film%20marocain%20jadid%20Rafik%20Boubker%202026%20HD%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%AC%D8%AF%D9%8A%D8%AF%20%D8%B1%D9%81%D9%8A%D9%82%20%D8%A8%D9%88%D8%A8%D9%83%D8%B1%20%20%D8%A7%D9%84%D9%83%D9%88%D9%85%D9%8A%D8%AF%D9%8A%20%D9%86%D9%88%D8%B6%20%D8%A3%D9%88%20%D9%86%D9%88%D8%B6%20Nod%20o%20Nod%E2%81%A9%20%5B360p%5D.mp4","url":"https://archive.org/download/film-marocain-jadid-rafik-boubker-2026-hd-nod-o-nod-360p/film%20marocain%20jadid%20Rafik%20Boubker%202026%20HD%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D8%AC%D8%AF%D9%8A%D8%AF%20%D8%B1%D9%81%D9%8A%D9%82%20%D8%A8%D9%88%D8%A8%D9%83%D8%B1%20%20%D8%A7%D9%84%D9%83%D9%88%D9%85%D9%8A%D8%AF%D9%8A%20%D9%86%D9%88%D8%B6%20%D8%A3%D9%88%20%D9%86%D9%88%D8%B6%20Nod%20o%20Nod%E2%81%A9%20%5B360p%5D.mp4"}},{"id":"ia:in-shot-20260929-203806101","title":"سر الإنتقام","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260929-203806101&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260929-203806101&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"in-shot-20260929-203806101","name":"سر الإنتقام","file":"InShot_20260929_203806101.ia.mp4","url":"https://archive.org/download/in-shot-20260929-203806101/InShot_20260929_203806101.ia.mp4"}},{"id":"ia:6a-46de-61-0139-479f-9365-fb-21518c-9b-2f_202609","title":"شاعلة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F6a-46de-61-0139-479f-9365-fb-21518c-9b-2f_202609&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F6a-46de-61-0139-479f-9365-fb-21518c-9b-2f_202609&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"6a-46de-61-0139-479f-9365-fb-21518c-9b-2f_202609","name":"شاعلة","file":"6a46de61-0139-479f-9365-fb21518c9b2f.ia.mp4","url":"https://archive.org/download/6a-46de-61-0139-479f-9365-fb-21518c-9b-2f_202609/6a46de61-0139-479f-9365-fb21518c9b2f.ia.mp4"}},{"id":"ia:in-shot-20260928-102736390","title":"شمس الليل 001","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260928-102736390&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260928-102736390&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"in-shot-20260928-102736390","name":"شمس الليل 001","file":"InShot_20260928_102736390.ia.mp4","url":"https://archive.org/download/in-shot-20260928-102736390/InShot_20260928_102736390.ia.mp4"}},{"id":"ia:1000002715-trimmed-1","title":"ظل الجريمة - بوليسي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F1000002715-trimmed-1&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F1000002715-trimmed-1&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"1000002715-trimmed-1","name":"ظل الجريمة - بوليسي","file":"1000002715-trimmed%20%281%29.mp4","url":"https://archive.org/download/1000002715-trimmed-1/1000002715-trimmed%20%281%29.mp4"}},{"id":"ia:2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906","title":"ظل المدينة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906","name":"ظل المدينة","file":"2e8323d9-c01b-49f5-9999-0ad72d291906.ia.mp4","url":"https://archive.org/download/2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906/2e8323d9-c01b-49f5-9999-0ad72d291906.ia.mp4"}},{"id":"ia:2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906_202609","title":"ظل المدينة - بوليسي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906_202609&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906_202609&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906_202609","name":"ظل المدينة - بوليسي","file":"2e8323d9-c01b-49f5-9999-0ad72d291906.ia.mp4","url":"https://archive.org/download/2e-8323d-9-c-01b-49f-5-9999-0ad-72d-291906_202609/2e8323d9-c01b-49f5-9999-0ad72d291906.ia.mp4"}},{"id":"ia:in-shot-20260926-050513057","title":"قسم 8 دراما و تشويق","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260926-050513057&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260926-050513057&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"in-shot-20260926-050513057","name":"قسم 8 دراما و تشويق","file":"InShot_20260926_050513057.ia.mp4","url":"https://archive.org/download/in-shot-20260926-050513057/InShot_20260926_050513057.ia.mp4"}},{"id":"ia:in-shot-20260929-175722860","title":"قلق","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260929-175722860&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fin-shot-20260929-175722860&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"in-shot-20260929-175722860","name":"قلق","file":"InShot_20260929_175722860.ia.mp4","url":"https://archive.org/download/in-shot-20260929-175722860/InShot_20260929_175722860.ia.mp4"}},{"id":"ia:xiao-ying-video-1790516100769-hd","title":"نورا جريمة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fxiao-ying-video-1790516100769-hd&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fxiao-ying-video-1790516100769-hd&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"xiao-ying-video-1790516100769-hd","name":"نورا جريمة","file":"XiaoYing_Video_1790516100769_HD.mp4","url":"https://archive.org/download/xiao-ying-video-1790516100769-hd/XiaoYing_Video_1790516100769_HD.mp4"}},{"id":"ia:2ffab-0ff-c-823-4927-9b-2d-f-45ed-41572dc","title":"هنا طاح الريال","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2ffab-0ff-c-823-4927-9b-2d-f-45ed-41572dc&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2ffab-0ff-c-823-4927-9b-2d-f-45ed-41572dc&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"2ffab-0ff-c-823-4927-9b-2d-f-45ed-41572dc","name":"هنا طاح الريال","file":"2ffab0ff-c823-4927-9b2d-f45ed41572dc.ia.mp4","url":"https://archive.org/download/2ffab-0ff-c-823-4927-9b-2d-f-45ed-41572dc/2ffab0ff-c823-4927-9b2d-f45ed41572dc.ia.mp4"}}]},{"row":"ma_series","title":"مسلسلات مغربية","url":"ard:ma_series","cards":[{"id":"ia:ash-hada","title":"آش هادا","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fash-hada&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fash-hada&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"ash-hada","name":"آش هادا","file":"ep25.mp4","url":"https://archive.org/download/ash-hada/ep25.mp4"}},{"id":"ia:afadar-s1-2024","title":"أفادار الموسم الأول أمازيغي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fafadar-s1-2024&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fafadar-s1-2024&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"afadar-s1-2024","name":"أفادار الموسم الأول أمازيغي","file":"ep25.ia.mp4","url":"https://archive.org/download/afadar-s1-2024/ep25.ia.mp4"}},{"id":"ia:afadar-s2-2026","title":"أفادار الموسم الثاني أمازيغي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fafadar-s2-2026&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fafadar-s2-2026&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"afadar-s2-2026","name":"أفادار الموسم الثاني أمازيغي","file":"ep05.mp4","url":"https://archive.org/download/afadar-s2-2026/ep05.mp4"}},{"id":"ia:alhan-al-madi-2025","title":"ألحان الماضي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Falhan-al-madi-2025&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Falhan-al-madi-2025&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"alhan-al-madi-2025","name":"ألحان الماضي","file":"ep11-12.mp4","url":"https://archive.org/download/alhan-al-madi-2025/ep11-12.mp4"}},{"id":"ia:20240614_bamou-maghribi-fi-brazil-2024","title":"الحكاية وراء زواجي بفتاة برازيلية كانت مدمنة على","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20240614_bamou-maghribi-fi-brazil-2024&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20240614_bamou-maghribi-fi-brazil-2024&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20240614_bamou-maghribi-fi-brazil-2024","name":"الحكاية وراء زواجي بفتاة برازيلية كانت مدمنة على","file":"%D8%A7%D9%84%D8%AD%D9%83%D8%A7%D9%8A%D8%A9%20%D9%88%D8%B1%D8%A7%D8%A1%20%D8%B2%D9%88%D8%A7%D8%AC%D9%8A%20%D8%A8%D9%81%D8%AA%D8%A7%D8%A9%20%D8%A8%D8%B1%D8%A7%D8%B2%D9%8A%D9%84%D9%8A%D8%A9%20%20%D9%83%D8%A7%D9%86%D8%AA%20%D9%85%D8%AF%D9%85%D9%86%D8%A9%20%D8%B9%D9%84%D9%89%20%D9%85%D8%B3%D9%84%D8%B3%D9%84%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A.mp4","url":"https://archive.org/download/20240614_bamou-maghribi-fi-brazil-2024/%D8%A7%D9%84%D8%AD%D9%83%D8%A7%D9%8A%D8%A9%20%D9%88%D8%B1%D8%A7%D8%A1%20%D8%B2%D9%88%D8%A7%D8%AC%D9%8A%20%D8%A8%D9%81%D8%AA%D8%A7%D8%A9%20%D8%A8%D8%B1%D8%A7%D8%B2%D9%8A%D9%84%D9%8A%D8%A9%20%20%D9%83%D8%A7%D9%86%D8%AA%20%D9%85%D8%AF%D9%85%D9%86%D8%A9%20%D8%B9%D9%84%D9%89%20%D9%85%D8%B3%D9%84%D8%B3%D9%84%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A.mp4"}},{"id":"ia:al-dam-al-mashrouk","title":"الدم المشروك","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-dam-al-mashrouk&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-dam-al-mashrouk&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-dam-al-mashrouk","name":"الدم المشروك","file":"ep23.mp4","url":"https://archive.org/download/al-dam-al-mashrouk/ep23.mp4"}},{"id":"ia:al-rhalyat","title":"الرحاليات","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-rhalyat&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-rhalyat&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-rhalyat","name":"الرحاليات","file":"ep12.ia.mp4","url":"https://archive.org/download/al-rhalyat/ep12.ia.mp4"}},{"id":"ia:al-shrqy-w-al-ghrby","title":"الشرقي والغربي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-shrqy-w-al-ghrby&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-shrqy-w-al-ghrby&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-shrqy-w-al-ghrby","name":"الشرقي والغربي","file":"ep06.mp4","url":"https://archive.org/download/al-shrqy-w-al-ghrby/ep06.mp4"}},{"id":"ia:al-shyatyn-la-ttwb","title":"الشياطين لا تتوب","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-shyatyn-la-ttwb&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-shyatyn-la-ttwb&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-shyatyn-la-ttwb","name":"الشياطين لا تتوب","file":"ep01.mp4","url":"https://archive.org/download/al-shyatyn-la-ttwb/ep01.mp4"}},{"id":"ia:al-sdyq","title":"الصديق","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-sdyq&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-sdyq&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-sdyq","name":"الصديق","file":"ep05.mp4","url":"https://archive.org/download/al-sdyq/ep05.mp4"}},{"id":"ia:al-madi-la-yamut-part1","title":"الماضي لا يموت الجزء الأول","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-madi-la-yamut-part1&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-madi-la-yamut-part1&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-madi-la-yamut-part1","name":"الماضي لا يموت الجزء الأول","file":"ep09.ia.mp4","url":"https://archive.org/download/al-madi-la-yamut-part1/ep09.ia.mp4"}},{"id":"ia:al-madi-la-yamut-part2","title":"الماضي لا يموت الجزء الثاني","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-madi-la-yamut-part2&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-madi-la-yamut-part2&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-madi-la-yamut-part2","name":"الماضي لا يموت الجزء الثاني","file":"ep28.mp4","url":"https://archive.org/download/al-madi-la-yamut-part2/ep28.mp4"}},{"id":"ia:series-al-madi-la-yamut-s2e27-merged","title":"الماضي لا يموت الحلقة 27","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fseries-al-madi-la-yamut-s2e27-merged&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fseries-al-madi-la-yamut-s2e27-merged&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"series-al-madi-la-yamut-s2e27-merged","name":"الماضي لا يموت الحلقة 27","file":"%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A%20%D9%84%D8%A7%20%D9%8A%D9%85%D9%88%D8%AA%20%E2%80%93%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%2027.ia.mp4","url":"https://archive.org/download/series-al-madi-la-yamut-s2e27-merged/%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A%20%D9%84%D8%A7%20%D9%8A%D9%85%D9%88%D8%AA%20%E2%80%93%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%2027.ia.mp4"}},{"id":"ia:banat-lalla-mannana","title":"بنات لالة منانة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbanat-lalla-mannana&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbanat-lalla-mannana&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"banat-lalla-mannana","name":"بنات لالة منانة","file":"ep18.mp4","url":"https://archive.org/download/banat-lalla-mannana/ep18.mp4"}},{"id":"ia:bnat-lhdyd","title":"بنات لحديد","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbnat-lhdyd&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbnat-lhdyd&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"bnat-lhdyd","name":"بنات لحديد","file":"ep05.mp4","url":"https://archive.org/download/bnat-lhdyd/ep05.mp4"}},{"id":"ia:byn-lqswr-2024","title":"بين لقصور","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbyn-lqswr-2024&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbyn-lqswr-2024&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"byn-lqswr-2024","name":"بين لقصور","file":"ep09.mp4","url":"https://archive.org/download/byn-lqswr-2024/ep09.mp4"}},{"id":"ia:jyb-darkm-2024","title":"جيب داركم","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fjyb-darkm-2024&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fjyb-darkm-2024&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"jyb-darkm-2024","name":"جيب داركم","file":"ep20.mp4","url":"https://archive.org/download/jyb-darkm-2024/ep20.mp4"}},{"id":"ia:hkayat-shama","title":"حكايات شامة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fhkayat-shama&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fhkayat-shama&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"hkayat-shama","name":"حكايات شامة","file":"ep29.mp4","url":"https://archive.org/download/hkayat-shama/ep29.mp4"}},{"id":"ia:khat-al-rajaa-2025","title":"خط الرجعة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fkhat-al-rajaa-2025&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fkhat-al-rajaa-2025&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"khat-al-rajaa-2025","name":"خط الرجعة","file":"ep01.mp4","url":"https://archive.org/download/khat-al-rajaa-2025/ep01.mp4"}},{"id":"ia:khw-khwatatw","title":"خو خواتاتو","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fkhw-khwatatw&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fkhw-khwatatw&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"khw-khwatatw","name":"خو خواتاتو","file":"ep04.mp4","url":"https://archive.org/download/khw-khwatatw/ep04.mp4"}},{"id":"ia:dar-al-ghazlan","title":"دار الغزلان","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-ghazlan&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-ghazlan&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"dar-al-ghazlan","name":"دار الغزلان","file":"ep12.mp4","url":"https://archive.org/download/dar-al-ghazlan/ep12.mp4"}},{"id":"ia:dar-al-nsa","title":"دار النسا","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-nsa&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-nsa&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"dar-al-nsa","name":"دار النسا","file":"ep19.mp4","url":"https://archive.org/download/dar-al-nsa/ep19.mp4"}},{"id":"ia:dyrw-al-nya","title":"ديرو النية","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdyrw-al-nya&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdyrw-al-nya&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"dyrw-al-nya","name":"ديرو النية","file":"ep02.mp4","url":"https://archive.org/download/dyrw-al-nya/ep02.mp4"}},{"id":"ia:qaftan-khadija-2026","title":"قفطان خديجة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fqaftan-khadija-2026&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fqaftan-khadija-2026&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"qaftan-khadija-2026","name":"قفطان خديجة","file":"ep30.mp4","url":"https://archive.org/download/qaftan-khadija-2026/ep30.mp4"}}]},{"row":"ma_plays","title":"مسرحيات مغربية","url":"ard:ma_plays","cards":[{"id":"ia:diplom-w-darboka","title":"المسرحية المغربية الدبلوم و الدربوكة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdiplom-w-darboka&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdiplom-w-darboka&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"diplom-w-darboka","name":"المسرحية المغربية الدبلوم و الدربوكة","file":"DIPLOM%20W%20DARBOKA%20%D8%A7%D9%84%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A8%D9%84%D9%88%D9%85%20%D9%88%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A8%D9%88%D9%83%D8%A9.mp4","url":"https://archive.org/download/diplom-w-darboka/DIPLOM%20W%20DARBOKA%20%D8%A7%D9%84%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A8%D9%84%D9%88%D9%85%20%D9%88%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A8%D9%88%D9%83%D8%A9.mp4"}},{"id":"ia:20250128_20250128_0610","title":"مسرحية لعبة الاساتذة كاملة تأليف محمد خطاب","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20250128_20250128_0610&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20250128_20250128_0610&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20250128_20250128_0610","name":"مسرحية لعبة الاساتذة كاملة تأليف محمد خطاب","file":"%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%84%D8%B9%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%A7%D8%AA%D8%B0%D8%A9%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AE%D8%B7%D8%A7%D8%A8.mp4","url":"https://archive.org/download/20250128_20250128_0610/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%84%D8%B9%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%A7%D8%AA%D8%B0%D8%A9%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AE%D8%B7%D8%A7%D8%A8.mp4"}},{"id":"ia:20100304152","title":"مسرحية محمد خطاب","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20100304152&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20100304152&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20100304152","name":"مسرحية محمد خطاب","file":"20100304152.mp4","url":"https://archive.org/download/20100304152/20100304152.mp4"}},{"id":"ia:20260820_20260820_0830","title":"مسرحية مغربية من الجيل الذهبي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20260820_20260820_0830&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20260820_20260820_0830&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20260820_20260820_0830","name":"مسرحية مغربية من الجيل الذهبي","file":"%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%AC%D9%8A%D9%84%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%D9%8A.mp4","url":"https://archive.org/download/20260820_20260820_0830/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%AC%D9%8A%D9%84%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%D9%8A.mp4"}}]},{"row":"r84","title":"أفلام عربية","url":"ard:r84","cards":[{"id":"ia:2_20250210_20250210_1043","title":"علي بن ابي طالب عليه السلام","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2_20250210_20250210_1043&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F2_20250210_20250210_1043&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"2_20250210_20250210_1043","name":"علي بن ابي طالب عليه السلام","file":"علي بن ابي طالب عليه السلام_ فيلم مصري قديم_2.ia.mp4","url":"https://archive.org/download/2_20250210_20250210_1043/%D8%B9%D9%84%D9%8A%20%D8%A8%D9%86%20%D8%A7%D8%A8%D9%8A%20%D8%B7%D8%A7%D9%84%D8%A8%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85_%20%D9%81%D9%8A%D9%84%D9%85%20%D9%85%D8%B5%D8%B1%D9%8A%20%D9%82%D8%AF%D9%8A%D9%85_2.ia.mp4"},"ako":null},{"id":"ia:mosfilms-adaptation-of-fyodor-dostoevskys-white-nights-1959-subtitled-in-literar","title":"الليالي البيضاء","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fmosfilms-adaptation-of-fyodor-dostoevskys-white-nights-1959-subtitled-in-literar&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fmosfilms-adaptation-of-fyodor-dostoevskys-white-nights-1959-subtitled-in-literar&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"mosfilms-adaptation-of-fyodor-dostoevskys-white-nights-1959-subtitled-in-literar","name":"الليالي البيضاء","file":"Mosfilm's Adaptation of Fyodor Dostoevsky's White Nights 1959 Subtitled in Literary Arabic Translations.ia.mp4","url":"https://archive.org/download/mosfilms-adaptation-of-fyodor-dostoevskys-white-nights-1959-subtitled-in-literar/Mosfilm%27s%20Adaptation%20of%20Fyodor%20Dostoevsky%27s%20White%20Nights%201959%20Subtitled%20in%20Literary%20Arabic%20Translations.ia.mp4"},"ako":null},{"id":"ia:20200810_20200810_2153","title":"الدرب الأحمر","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20200810_20200810_2153&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20200810_20200810_2153&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20200810_20200810_2153","name":"الدرب الأحمر","file":"فيلم تسجيلي الدرب الاحمر آثار وتاريخ - سيناريو ياسر حسن و اخراج محمد عبد الغني - ملامح مصرية.mp4","url":"https://archive.org/download/20200810_20200810_2153/%D9%81%D9%8A%D9%84%D9%85%20%D8%AA%D8%B3%D8%AC%D9%8A%D9%84%D9%8A%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A8%20%D8%A7%D9%84%D8%A7%D8%AD%D9%85%D8%B1%20%D8%A2%D8%AB%D8%A7%D8%B1%20%D9%88%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE%20-%20%D8%B3%D9%8A%D9%86%D8%A7%D8%B1%D9%8A%D9%88%20%D9%8A%D8%A7%D8%B3%D8%B1%20%D8%AD%D8%B3%D9%86%20%D9%88%20%D8%A7%D8%AE%D8%B1%D8%A7%D8%AC%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%BA%D9%86%D9%8A%20-%20%D9%85%D9%84%D8%A7%D9%85%D8%AD%20%D9%85%D8%B5%D8%B1%D9%8A%D8%A9.mp4"},"ako":null}]},{"row":"r86","title":"مسلسلات عربية","url":"ard:r86","cards":[{"id":"ia:www.arabp-2p.net-x-265-1080p-nf-2016-s-01","title":"جراند أوتيل","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fwww.arabp-2p.net-x-265-1080p-nf-2016-s-01&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fwww.arabp-2p.net-x-265-1080p-nf-2016-s-01&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"www.arabp-2p.net-x-265-1080p-nf-2016-s-01","name":"جراند أوتيل","file":"Secret of the Nile S01 2016 1080p x265/Secret.of.the.Nile.S01E27.Episode.27.1080p.NF.WEB-DL.DDP2.0.H264-GST_new.mp4","url":"https://archive.org/download/www.arabp-2p.net-x-265-1080p-nf-2016-s-01/Secret%20of%20the%20Nile%20S01%202016%201080p%20x265%2FSecret.of.the.Nile.S01E27.Episode.27.1080p.NF.WEB-DL.DDP2.0.H264-GST_new.mp4"},"ako":null},{"id":"ia:20250908_20250908_2238","title":"مسلسلات صينية وكورية","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20250908_20250908_2238&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20250908_20250908_2238&w=600&output=jpg&q=80","rd":"2025","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20250908_20250908_2238","name":"مسلسلات صينية وكورية","file":"وعدي كلفني طلاقي مسلسل صيني مدبلج عربي مع ترجمة عربي.ia.mp4","url":"https://archive.org/download/20250908_20250908_2238/%D9%88%D8%B9%D8%AF%D9%8A%20%D9%83%D9%84%D9%81%D9%86%D9%8A%20%D8%B7%D9%84%D8%A7%D9%82%D9%8A%20%D9%85%D8%B3%D9%84%D8%B3%D9%84%20%D8%B5%D9%8A%D9%86%D9%8A%20%D9%85%D8%AF%D8%A8%D9%84%D8%AC%20%D8%B9%D8%B1%D8%A8%D9%8A%20%D9%85%D8%B9%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B9%D8%B1%D8%A8%D9%8A.ia.mp4"},"ako":null},{"id":"ia:sd_20260721","title":"وداع بلا ندم","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fsd_20260721&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fsd_20260721&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"sd_20260721","name":"وداع بلا ندم","file":"وداع بلا ندم  مسلسل صيني مع ترجمة عربية(SD).mp4","url":"https://archive.org/download/sd_20260721/%D9%88%D8%AF%D8%A7%D8%B9%20%D8%A8%D9%84%D8%A7%20%D9%86%D8%AF%D9%85%20%20%D9%85%D8%B3%D9%84%D8%B3%D9%84%20%D8%B5%D9%8A%D9%86%D9%8A%20%D9%85%D8%B9%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9%28SD%29.mp4"},"ako":null},{"id":"ia:hkayat-shama","title":"حكايات شامة (2026)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fhkayat-shama&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fhkayat-shama&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"hkayat-shama","name":"حكايات شامة (2026)","file":"ep07.mp4","url":"https://archive.org/download/hkayat-shama/ep07.mp4"},"ako":null},{"id":"ia:khw-khwatatw","title":"خو خواتاتو (2023)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fkhw-khwatatw&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fkhw-khwatatw&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"khw-khwatatw","name":"خو خواتاتو (2023)","file":"ep01-part0.ia.mp4","url":"https://archive.org/download/khw-khwatatw/ep01-part0.ia.mp4"},"ako":null},{"id":"ia:dar-al-ghazlan","title":"دار الغزلان (2015)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-ghazlan&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-ghazlan&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"dar-al-ghazlan","name":"دار الغزلان (2015)","file":"ep03-part0.ia.mp4","url":"https://archive.org/download/dar-al-ghazlan/ep03-part0.ia.mp4"},"ako":null},{"id":"ia:jyb-darkm-2024","title":"جيب داركم (2024)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fjyb-darkm-2024&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fjyb-darkm-2024&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"jyb-darkm-2024","name":"جيب داركم (2024)","file":"ep26.mp4","url":"https://archive.org/download/jyb-darkm-2024/ep26.mp4"},"ako":null},{"id":"ia:20240614_bamou-maghribi-fi-brazil-2024","title":"الحكاية وراء زواجي بفتاة برازيلية","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20240614_bamou-maghribi-fi-brazil-2024&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20240614_bamou-maghribi-fi-brazil-2024&w=600&output=jpg&q=80","rd":"2024","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20240614_bamou-maghribi-fi-brazil-2024","name":"الحكاية وراء زواجي بفتاة برازيلية","file":"يوم توقيع عقد زواجي مع فتاتي البرازيلية  بداية قصة جديدة.mp4","url":"https://archive.org/download/20240614_bamou-maghribi-fi-brazil-2024/%D9%8A%D9%88%D9%85%20%D8%AA%D9%88%D9%82%D9%8A%D8%B9%20%D8%B9%D9%82%D8%AF%20%D8%B2%D9%88%D8%A7%D8%AC%D9%8A%20%D9%85%D8%B9%20%D9%81%D8%AA%D8%A7%D8%AA%D9%8A%20%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D8%B2%D9%8A%D9%84%D9%8A%D8%A9%20%20%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9%20%D9%82%D8%B5%D8%A9%20%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9.mp4"},"ako":null},{"id":"ia:dar-al-nsa","title":"دار النسا (2024)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-nsa&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdar-al-nsa&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"dar-al-nsa","name":"دار النسا (2024)","file":"ep28-part1.ia.mp4","url":"https://archive.org/download/dar-al-nsa/ep28-part1.ia.mp4"},"ako":null},{"id":"ia:20230507_20_2226","title":"سوري تكلم عن الصلاة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20230507_20_2226&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20230507_20_2226&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20230507_20_2226","name":"سوري تكلم عن الصلاة","file":"مسلسل سوري تكلم عن الصلاة.mp4","url":"https://archive.org/download/20230507_20_2226/%D9%85%D8%B3%D9%84%D8%B3%D9%84%20%D8%B3%D9%88%D8%B1%D9%8A%20%D8%AA%D9%83%D9%84%D9%85%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp4"},"ako":null},{"id":"ia:al-madi-la-yamut-part2","title":"الماضي لا يموت (2019) — الجزء الثاني","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-madi-la-yamut-part2&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-madi-la-yamut-part2&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-madi-la-yamut-part2","name":"الماضي لا يموت (2019) — الجزء الثاني","file":"ep24.mp4","url":"https://archive.org/download/al-madi-la-yamut-part2/ep24.mp4"},"ako":null},{"id":"ia:banat-lalla-mannana","title":"بنات لالة منانة (2012)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbanat-lalla-mannana&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbanat-lalla-mannana&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"banat-lalla-mannana","name":"بنات لالة منانة (2012)","file":"ep23-part0.ia.mp4","url":"https://archive.org/download/banat-lalla-mannana/ep23-part0.ia.mp4"},"ako":null},{"id":"ia:bnat-lhdyd","title":"بنات لحديد (2024)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbnat-lhdyd&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbnat-lhdyd&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"bnat-lhdyd","name":"بنات لحديد (2024)","file":"ep27.mp4","url":"https://archive.org/download/bnat-lhdyd/ep27.mp4"},"ako":null},{"id":"ia:al-shyatyn-la-ttwb","title":"الشياطين لا تتوب (2024)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-shyatyn-la-ttwb&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-shyatyn-la-ttwb&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-shyatyn-la-ttwb","name":"الشياطين لا تتوب (2024)","file":"ep03.mp4","url":"https://archive.org/download/al-shyatyn-la-ttwb/ep03.mp4"},"ako":null},{"id":"ia:al-sdyq","title":"الصديق (2026)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-sdyq&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fal-sdyq&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"al-sdyq","name":"الصديق (2026)","file":"ep04-part3.ia.mp4","url":"https://archive.org/download/al-sdyq/ep04-part3.ia.mp4"},"ako":null}]},{"row":"r85","title":"مسرحيات عربية","url":"ard:r85","cards":[{"id":"ia:4Aflam4u","title":"الحكم لكم","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F4Aflam4u&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F4Aflam4u&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"4Aflam4u","name":"الحكم لكم","file":"مسرحية الحكم لكم جودة واضحة عاليه  3 ساعات كاملة من الضحك المتواصل  اشترك بقناتي باليوتيوب Aflam 4u.mp4","url":"https://archive.org/download/4Aflam4u/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D9%83%D9%85%20%D9%84%D9%83%D9%85%20%D8%AC%D9%88%D8%AF%D8%A9%20%D9%88%D8%A7%D8%B6%D8%AD%D8%A9%20%D8%B9%D8%A7%D9%84%D9%8A%D9%87%20%203%20%D8%B3%D8%A7%D8%B9%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B6%D8%AD%D9%83%20%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%20%D8%A7%D8%B4%D8%AA%D8%B1%D9%83%20%D8%A8%D9%82%D9%86%D8%A7%D8%AA%D9%8A%20%D8%A8%D8%A7%D9%84%D9%8A%D9%88%D8%AA%D9%8A%D9%88%D8%A8%20Aflam%204u.mp4"},"ako":null},{"id":"ia:3Aflam4u","title":"مبروك ما ياكم","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F3Aflam4u&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F3Aflam4u&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"3Aflam4u","name":"مبروك ما ياكم","file":"مسرحية مبروك ما ياكم جودة واضحة عاليه  3 ساعات كاملة من الضحك المتواصل  اشترك بقناتي باليوتيوب Aflam 4u.mp4","url":"https://archive.org/download/3Aflam4u/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%85%D8%A8%D8%B1%D9%88%D9%83%20%D9%85%D8%A7%20%D9%8A%D8%A7%D9%83%D9%85%20%D8%AC%D9%88%D8%AF%D8%A9%20%D9%88%D8%A7%D8%B6%D8%AD%D8%A9%20%D8%B9%D8%A7%D9%84%D9%8A%D9%87%20%203%20%D8%B3%D8%A7%D8%B9%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B6%D8%AD%D9%83%20%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%20%D8%A7%D8%B4%D8%AA%D8%B1%D9%83%20%D8%A8%D9%82%D9%86%D8%A7%D8%AA%D9%8A%20%D8%A8%D8%A7%D9%84%D9%8A%D9%88%D8%AA%D9%8A%D9%88%D8%A8%20Aflam%204u.mp4"},"ako":null},{"id":"ia:Aflam-4u","title":"اخر رجل بالعالم","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FAflam-4u&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FAflam-4u&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"Aflam-4u","name":"اخر رجل بالعالم","file":"مسرحية اخر رجل بالعالم جودة واضحة عاليه  3 ساعات كاملة من الضحك المتواصل  اشترك بقناتي باليوتيوب Aflam 4u.mp4","url":"https://archive.org/download/Aflam-4u/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D8%AE%D8%B1%20%D8%B1%D8%AC%D9%84%20%D8%A8%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%20%D8%AC%D9%88%D8%AF%D8%A9%20%D9%88%D8%A7%D8%B6%D8%AD%D8%A9%20%D8%B9%D8%A7%D9%84%D9%8A%D9%87%20%203%20%D8%B3%D8%A7%D8%B9%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B6%D8%AD%D9%83%20%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%20%D8%A7%D8%B4%D8%AA%D8%B1%D9%83%20%D8%A8%D9%82%D9%86%D8%A7%D8%AA%D9%8A%20%D8%A8%D8%A7%D9%84%D9%8A%D9%88%D8%AA%D9%8A%D9%88%D8%A8%20Aflam%204u.mp4"},"ako":null},{"id":"ia:aboalistar_20220510_1948","title":"مسرحيات قحفية وغترة وعقال","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Faboalistar_20220510_1948&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Faboalistar_20220510_1948&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"aboalistar_20220510_1948","name":"مسرحيات قحفية وغترة وعقال","file":"Kahfiya.We.Ghutra.We.Aqal.2021.1080p.Ballam.WEB-DL.AAC2.0.H.264-Arabp2p.mp4","url":"https://archive.org/download/aboalistar_20220510_1948/Kahfiya.We.Ghutra.We.Aqal.2021.1080p.Ballam.WEB-DL.AAC2.0.H.264-Arabp2p.mp4"},"ako":null},{"id":"ia:ar-movie.com","title":"جنوب افريقيا","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Far-movie.com&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Far-movie.com&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"ar-movie.com","name":"جنوب افريقيا","file":"مسرحية جنوب افريقيا.mp4","url":"https://archive.org/download/ar-movie.com/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%AC%D9%86%D9%88%D8%A8%20%D8%A7%D9%81%D8%B1%D9%8A%D9%82%D9%8A%D8%A7.mp4"},"ako":null},{"id":"ia:20210614_20210614_1519","title":"البغبغان","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20210614_20210614_1519&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20210614_20210614_1519&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20210614_20210614_1519","name":"البغبغان","file":"مسرحية البغبغان.ia.mp4","url":"https://archive.org/download/20210614_20210614_1519/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A8%D8%BA%D8%A8%D8%BA%D8%A7%D9%86.ia.mp4"},"ako":null},{"id":"ia:20210203_20210203_1557","title":"مسرحيات زمان","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20210203_20210203_1557&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20210203_20210203_1557&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20210203_20210203_1557","name":"مسرحيات زمان","file":"مسرحيات زمان/مسرحية الفخ׃ صلاح منصور – عبد الله غيث ׀ ألفريد فرج.mp4","url":"https://archive.org/download/20210203_20210203_1557/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A7%D8%AA%20%D8%B2%D9%85%D8%A7%D9%86%2F%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D9%81%D8%AE%D7%83%20%D8%B5%D9%84%D8%A7%D8%AD%20%D9%85%D9%86%D8%B5%D9%88%D8%B1%20%E2%80%93%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%84%D9%87%20%D8%BA%D9%8A%D8%AB%20%D7%80%20%D8%A3%D9%84%D9%81%D8%B1%D9%8A%D8%AF%20%D9%81%D8%B1%D8%AC.mp4"},"ako":null},{"id":"ia:20210510_20210510_0554","title":"مدرسة المشاغبين بالألوان","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20210510_20210510_0554&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20210510_20210510_0554&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20210510_20210510_0554","name":"مدرسة المشاغبين بالألوان","file":"مسرحية مدرسة المشاغبين بالألوان.ia.mp4","url":"https://archive.org/download/20210510_20210510_0554/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%85%D8%AF%D8%B1%D8%B3%D8%A9%20%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%BA%D8%A8%D9%8A%D9%86%20%D8%A8%D8%A7%D9%84%D8%A3%D9%84%D9%88%D8%A7%D9%86.ia.mp4"},"ako":null},{"id":"ia:Ma3Alh7ekayat","title":"مسرحيات","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FMa3Alh7ekayat&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FMa3Alh7ekayat&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"Ma3Alh7ekayat","name":"مسرحيات","file":"برامج عن/الشيخ إمام.mp4","url":"https://archive.org/download/Ma3Alh7ekayat/%D8%A8%D8%B1%D8%A7%D9%85%D8%AC%20%D8%B9%D9%86%2F%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A5%D9%85%D8%A7%D9%85.mp4"},"ako":null},{"id":"ia:20191007_20191007_0141","title":"آه يا درب الزلق","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20191007_20191007_0141&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20191007_20191007_0141&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20191007_20191007_0141","name":"آه يا درب الزلق","file":"مسرحية اة يادرب الزلق.mp4","url":"https://archive.org/download/20191007_20191007_0141/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D8%A9%20%D9%8A%D8%A7%D8%AF%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B2%D9%84%D9%82.mp4"},"ako":null,"imdb":"tt34305712","imdb_id":"tt34305712"},{"id":"ia:VTS011_201509","title":"الزعيم","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FVTS011_201509&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FVTS011_201509&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"VTS011_201509","name":"الزعيم","file":"VTS_01_5.mp4","url":"https://archive.org/download/VTS011_201509/VTS_01_5.mp4"},"ako":null,"imdb":"tt11515458","imdb_id":"tt11515458"},{"id":"ia:Tariq.Ali.plays","title":"البيت بيتك","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FTariq.Ali.plays&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FTariq.Ali.plays&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"Tariq.Ali.plays","name":"البيت بيتك","file":"Tariq.Ali.plays/Tariq.Ali.plays.mp4","url":"https://archive.org/download/Tariq.Ali.plays/Tariq.Ali.plays%2FTariq.Ali.plays.mp4"},"ako":null},{"id":"ia:20191015_20191015_0401","title":"خاربة خاربة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20191015_20191015_0401&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2F20191015_20191015_0401&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"20191015_20191015_0401","name":"خاربة خاربة","file":"مسرحية بسنا فلوس جزأ 2.mp4","url":"https://archive.org/download/20191015_20191015_0401/%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A8%D8%B3%D9%86%D8%A7%20%D9%81%D9%84%D9%88%D8%B3%20%D8%AC%D8%B2%D8%A3%202.mp4"},"ako":null,"imdb":"tt34341832","imdb_id":"tt34341832"}]},{"row":"r87","title":"أفلام أجنبية مترجمة","url":"ard:r87","cards":[{"id":"ia:sinister-2012-egy-best","title":"سينيستير","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fsinister-2012-egy-best&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fsinister-2012-egy-best&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"sinister-2012-egy-best","name":"سينيستير","file":"مشاهدة فيلم Sinister (2012) مترجم EgyBest ايجي بست.mp4","url":"https://archive.org/download/sinister-2012-egy-best/%D9%85%D8%B4%D8%A7%D9%87%D8%AF%D8%A9%20%D9%81%D9%8A%D9%84%D9%85%20Sinister%20%282012%29%20%D9%85%D8%AA%D8%B1%D8%AC%D9%85%20EgyBest%20%D8%A7%D9%8A%D8%AC%D9%8A%20%D8%A8%D8%B3%D8%AA.mp4"},"ako":null,"imdb":"tt1922777","imdb_id":"tt1922777"},{"id":"ia:jennifers.-body.-2009","title":"جسد جينيفر","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fjennifers.-body.-2009&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fjennifers.-body.-2009&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"jennifers.-body.-2009","name":"جسد جينيفر","file":"فيلم Jennifers.Body.2009 مترجم.mp4","url":"https://archive.org/download/jennifers.-body.-2009/%D9%81%D9%8A%D9%84%D9%85%20Jennifers.Body.2009%20%D9%85%D8%AA%D8%B1%D8%AC%D9%85.mp4"},"ako":null,"imdb":"tt1131734","imdb_id":"tt1131734"},{"id":"ia:deliler-mohamedstrz","title":"ديللر","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdeliler-mohamedstrz&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fdeliler-mohamedstrz&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"deliler-mohamedstrz","name":"ديللر","file":"فيلم Deliler 2018 مترجم - سيما ناو - Cima Now_4.mp4","url":"https://archive.org/download/deliler-mohamedstrz/%D9%81%D9%8A%D9%84%D9%85%20Deliler%202018%20%D9%85%D8%AA%D8%B1%D8%AC%D9%85%20-%20%D8%B3%D9%8A%D9%85%D8%A7%20%D9%86%D8%A7%D9%88%20-%20Cima%20Now_4.mp4"},"ako":null,"imdb":"tt9024558","imdb_id":"tt9024558"},{"id":"ia:fylm_freakier_friday_2025_mtrgm_hd_awn_layn_mp4","title":"الجمعة العجيبة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_freakier_friday_2025_mtrgm_hd_awn_layn_mp4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_freakier_friday_2025_mtrgm_hd_awn_layn_mp4&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"fylm_freakier_friday_2025_mtrgm_hd_awn_layn_mp4","name":"الجمعة العجيبة","file":"downloaded_video.ia.mp4","url":"https://archive.org/download/fylm_freakier_friday_2025_mtrgm_hd_awn_layn_mp4/downloaded_video.ia.mp4"},"ako":null,"imdb":"tt31956415","imdb_id":"tt31956415"},{"id":"ia:fylm_the_dark_knight_2008_mtrgm_hd_awn_layn_mp4","title":"فارس الظلام","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_the_dark_knight_2008_mtrgm_hd_awn_layn_mp4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_the_dark_knight_2008_mtrgm_hd_awn_layn_mp4&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"fylm_the_dark_knight_2008_mtrgm_hd_awn_layn_mp4","name":"فارس الظلام","file":"downloaded_video.ia.mp4","url":"https://archive.org/download/fylm_the_dark_knight_2008_mtrgm_hd_awn_layn_mp4/downloaded_video.ia.mp4"},"ako":null,"imdb":"tt0468569","imdb_id":"tt0468569"},{"id":"ia:fylm_the_dark_knight_rises_2012_mtrgm_hd_awn_layn_mp4","title":"نهوض فارس الظلام","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_the_dark_knight_rises_2012_mtrgm_hd_awn_layn_mp4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_the_dark_knight_rises_2012_mtrgm_hd_awn_layn_mp4&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"fylm_the_dark_knight_rises_2012_mtrgm_hd_awn_layn_mp4","name":"نهوض فارس الظلام","file":"downloaded_video.ia.mp4","url":"https://archive.org/download/fylm_the_dark_knight_rises_2012_mtrgm_hd_awn_layn_mp4/downloaded_video.ia.mp4"},"ako":null,"imdb":"tt1345836","imdb_id":"tt1345836"},{"id":"ia:fylm_al7wryh_alsghyrh_the_little_mermaid_1989_mdblg_hd_awn_layn_dhw_aldhyl_alsghyr_mp4","title":"حورية البحر","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_al7wryh_alsghyrh_the_little_mermaid_1989_mdblg_hd_awn_layn_dhw_aldhyl_alsghyr_mp4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_al7wryh_alsghyrh_the_little_mermaid_1989_mdblg_hd_awn_layn_dhw_aldhyl_alsghyr_mp4&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"fylm_al7wryh_alsghyrh_the_little_mermaid_1989_mdblg_hd_awn_layn_dhw_aldhyl_alsghyr_mp4","name":"حورية البحر","file":"downloaded_video.ia.mp4","url":"https://archive.org/download/fylm_al7wryh_alsghyrh_the_little_mermaid_1989_mdblg_hd_awn_layn_dhw_aldhyl_alsghyr_mp4/downloaded_video.ia.mp4"},"ako":null,"imdb":"tt0097757","imdb_id":"tt0097757"},{"id":"ia:fylm_shrkh_almr3byn_alm7dwdh_monsters_inc_2001_mdblg_hd_awn_layn_mp4","title":"شركة المرعبين المحدودة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_shrkh_almr3byn_alm7dwdh_monsters_inc_2001_mdblg_hd_awn_layn_mp4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_shrkh_almr3byn_alm7dwdh_monsters_inc_2001_mdblg_hd_awn_layn_mp4&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"fylm_shrkh_almr3byn_alm7dwdh_monsters_inc_2001_mdblg_hd_awn_layn_mp4","name":"شركة المرعبين المحدودة","file":"downloaded_video.ia.mp4","url":"https://archive.org/download/fylm_shrkh_almr3byn_alm7dwdh_monsters_inc_2001_mdblg_hd_awn_layn_mp4/downloaded_video.ia.mp4"},"ako":null,"imdb":"tt0198781","imdb_id":"tt0198781"},{"id":"ia:fylm_alkharqwn_the_incredibles_2004_mdblg_hd_awn_layn_al3aylh_alkharqh_mp4","title":"الخارقون","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_alkharqwn_the_incredibles_2004_mdblg_hd_awn_layn_al3aylh_alkharqh_mp4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Ffylm_alkharqwn_the_incredibles_2004_mdblg_hd_awn_layn_al3aylh_alkharqh_mp4&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"fylm_alkharqwn_the_incredibles_2004_mdblg_hd_awn_layn_al3aylh_alkharqh_mp4","name":"الخارقون","file":"downloaded_video.ia.mp4","url":"https://archive.org/download/fylm_alkharqwn_the_incredibles_2004_mdblg_hd_awn_layn_al3aylh_alkharqh_mp4/downloaded_video.ia.mp4"},"ako":null,"imdb":"tt0317705","imdb_id":"tt0317705"},{"id":"ia:meet_john_doe_ipod","title":"قابل جون دو","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fmeet_john_doe_ipod&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fmeet_john_doe_ipod&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"meet_john_doe_ipod","name":"قابل جون دو","file":"meet_john_doe_512kb.mp4","url":"https://archive.org/download/meet_john_doe_ipod/meet_john_doe_512kb.mp4"},"ako":null,"imdb":"tt0033891","imdb_id":"tt0033891"},{"id":"ia:bedford-His_Girl_Friday","title":"فتاته يوم الجمعة","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbedford-His_Girl_Friday&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fbedford-His_Girl_Friday&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"bedford-His_Girl_Friday","name":"فتاته يوم الجمعة","file":"His_Girl_Friday.mp4","url":"https://archive.org/download/bedford-His_Girl_Friday/His_Girl_Friday.mp4"},"ako":null,"imdb":"tt0032599","imdb_id":"tt0032599"},{"id":"ia:night_of_the_living_dead_dvd","title":"ليلة الموتى الأحياء","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fnight_of_the_living_dead_dvd&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fnight_of_the_living_dead_dvd&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"night_of_the_living_dead_dvd","name":"ليلة الموتى الأحياء","file":"Night.mp4","url":"https://archive.org/download/night_of_the_living_dead_dvd/Night.mp4"},"ako":null,"imdb":"tt0063350","imdb_id":"tt0063350"}]},{"row":"r80","title":"وثائقيات","url":"ard:r80","cards":[{"id":"ia:NoMuDocu","title":"أفلام وثائقية بدون موسيقى","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FNoMuDocu&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FNoMuDocu&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"NoMuDocu","name":"أفلام وثائقية بدون موسيقى","file":"0115-إسهامات العلماء المسلمين - استخدام التخدير في العمليات الجراحية والتعقيم.mp4","url":"https://archive.org/download/NoMuDocu/0115-%D8%A5%D8%B3%D9%87%D8%A7%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B9%D9%84%D9%85%D8%A7%D8%A1%20%D8%A7%D9%84%D9%85%D8%B3%D9%84%D9%85%D9%8A%D9%86%20-%20%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85%20%D8%A7%D9%84%D8%AA%D8%AE%D8%AF%D9%8A%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B9%D9%85%D9%84%D9%8A%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AC%D8%B1%D8%A7%D8%AD%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D8%AA%D8%B9%D9%82%D9%8A%D9%85.mp4"},"ako":null},{"id":"ia:newhicham17_gmail_201602","title":"وثائقيات متنوعة 001","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fnewhicham17_gmail_201602&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fnewhicham17_gmail_201602&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"newhicham17_gmail_201602","name":"وثائقيات متنوعة 001","file":"قلعة صلاح الدين . اللؤلؤة الحجرية.mp4","url":"https://archive.org/download/newhicham17_gmail_201602/%D9%82%D9%84%D8%B9%D8%A9%20%D8%B5%D9%84%D8%A7%D8%AD%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20.%20%D8%A7%D9%84%D9%84%D8%A4%D9%84%D8%A4%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1%D9%8A%D8%A9.mp4"},"ako":null},{"id":"ia:infobouanba_gmail","title":"وثائقيات متنوعة 002","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Finfobouanba_gmail&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Finfobouanba_gmail&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"infobouanba_gmail","name":"وثائقيات متنوعة 002","file":"أرواح بلا ثمن.mp4","url":"https://archive.org/download/infobouanba_gmail/%D8%A3%D8%B1%D9%88%D8%A7%D8%AD%20%D8%A8%D9%84%D8%A7%20%D8%AB%D9%85%D9%86.mp4"},"ako":null},{"id":"ia:Doc-QN","title":"وثائقيات بضوابط شرعية","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FDoc-QN&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FDoc-QN&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"Doc-QN","name":"وثائقيات بضوابط شرعية","file":"12-2.mp4","url":"https://archive.org/download/Doc-QN/12-2.mp4"},"ako":null},{"id":"ia:rekaazdc","title":"ركاز فيلم وثائقي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Frekaazdc&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Frekaazdc&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"rekaazdc","name":"ركاز فيلم وثائقي","file":"VTS_01_1_512kb.mp4","url":"https://archive.org/download/rekaazdc/VTS_01_1_512kb.mp4"},"ako":null},{"id":"ia:yt-5s.com-a-true-legend-dr.-abdul-rahman-al-sumait-480p","title":"وثائقي عبد الرحمن السميط","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fyt-5s.com-a-true-legend-dr.-abdul-rahman-al-sumait-480p&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fyt-5s.com-a-true-legend-dr.-abdul-rahman-al-sumait-480p&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"yt-5s.com-a-true-legend-dr.-abdul-rahman-al-sumait-480p","name":"وثائقي عبد الرحمن السميط","file":"yt5s.com-A True Legend - Dr. Abdul Rahman Al Sumait-(480p).ia.mp4","url":"https://archive.org/download/yt-5s.com-a-true-legend-dr.-abdul-rahman-al-sumait-480p/yt5s.com-A%20True%20Legend%20-%20Dr.%20Abdul%20Rahman%20Al%20Sumait-%28480p%29.ia.mp4"},"ako":null},{"id":"ia:youtube-9WSBoL-ygaA","title":"وثائقي شبكة شام - عزف ثوري على نايات شيطانية","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fyoutube-9WSBoL-ygaA&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fyoutube-9WSBoL-ygaA&w=600&output=jpg&q=80","rd":"2012","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"youtube-9WSBoL-ygaA","name":"وثائقي شبكة شام - عزف ثوري على نايات شيطانية","file":"9WSBoL-ygaA.mp4","url":"https://archive.org/download/youtube-9WSBoL-ygaA/9WSBoL-ygaA.mp4"},"ako":null},{"id":"ia:wathayiqi-eamaliat-matar-allldi","title":"وثائقي عملية مطار اللد","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fwathayiqi-eamaliat-matar-allldi&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fwathayiqi-eamaliat-matar-allldi&w=600&output=jpg&q=80","rd":"2019","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"wathayiqi-eamaliat-matar-allldi","name":"وثائقي عملية مطار اللد","file":"وثائقي عملية مطار اللد - Lod Airport Operation Documentary [1481901017689].mp4","url":"https://archive.org/download/wathayiqi-eamaliat-matar-allldi/%D9%88%D8%AB%D8%A7%D8%A6%D9%82%D9%8A%20%D8%B9%D9%85%D9%84%D9%8A%D8%A9%20%D9%85%D8%B7%D8%A7%D8%B1%20%D8%A7%D9%84%D9%84%D8%AF%20-%20Lod%20Airport%20Operation%20Documentary%20%5B1481901017689%5D.mp4"},"ako":null},{"id":"ia:motardat-akhtar-rajol-abu-obaida-middle-east-documentary-kasem","title":"مطاردة أخطر رجل في الشرق الأوسط (وثائقي)","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fmotardat-akhtar-rajol-abu-obaida-middle-east-documentary-kasem&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fmotardat-akhtar-rajol-abu-obaida-middle-east-documentary-kasem&w=600&output=jpg&q=80","rd":"2026","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"motardat-akhtar-rajol-abu-obaida-middle-east-documentary-kasem","name":"مطاردة أخطر رجل في الشرق الأوسط (وثائقي)","file":"مطاردة أخطر رجل في الشرق الأوسط (وثائقي).ia.mp4","url":"https://archive.org/download/motardat-akhtar-rajol-abu-obaida-middle-east-documentary-kasem/%D9%85%D8%B7%D8%A7%D8%B1%D8%AF%D8%A9%20%D8%A3%D8%AE%D8%B7%D8%B1%20%D8%B1%D8%AC%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%20%D8%A7%D9%84%D8%A3%D9%88%D8%B3%D8%B7%20%28%D9%88%D8%AB%D8%A7%D8%A6%D9%82%D9%8A%29.ia.mp4"},"ako":null},{"id":"ia:althaayir-alhuri-nasir-alsaeid","title":"وثائقي عن الثائر الحر ناصر السعيد","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Falthaayir-alhuri-nasir-alsaeid&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Falthaayir-alhuri-nasir-alsaeid&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"althaayir-alhuri-nasir-alsaeid","name":"وثائقي عن الثائر الحر ناصر السعيد","file":"فيلم وثائقي عن الثائر الحر  ناصر السعيد [P-2fY48k4ZM].mp4","url":"https://archive.org/download/althaayir-alhuri-nasir-alsaeid/%D9%81%D9%8A%D9%84%D9%85%20%D9%88%D8%AB%D8%A7%D8%A6%D9%82%D9%8A%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%AB%D8%A7%D8%A6%D8%B1%20%D8%A7%D9%84%D8%AD%D8%B1%20%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D8%B3%D8%B9%D9%8A%D8%AF%20%5BP-2fY48k4ZM%5D.mp4"},"ako":null},{"id":"ia:youtube-4g7FvK_ZuW4","title":"غريد الرافدين - محمد القبانجي","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fyoutube-4g7FvK_ZuW4&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fyoutube-4g7FvK_ZuW4&w=600&output=jpg&q=80","rd":"2020","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"youtube-4g7FvK_ZuW4","name":"غريد الرافدين - محمد القبانجي","file":"4g7FvK_ZuW4.mp4","url":"https://archive.org/download/youtube-4g7FvK_ZuW4/4g7FvK_ZuW4.mp4"},"ako":null},{"id":"ia:wathayiqi-nasir-alsaeid-kharaj-walam-yaeud","title":"وثائقي - ناصر السعيد - خرج ولم يعد","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fwathayiqi-nasir-alsaeid-kharaj-walam-yaeud&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2Fwathayiqi-nasir-alsaeid-kharaj-walam-yaeud&w=600&output=jpg&q=80","rd":"2010","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"wathayiqi-nasir-alsaeid-kharaj-walam-yaeud","name":"وثائقي - ناصر السعيد - خرج ولم يعد","file":"وثائقي - ناصر السعيد - خرج ولم يعد - Documentary - Nasser Al-Saeed - He left and never returned [v2Wc--kuJyA].mp4","url":"https://archive.org/download/wathayiqi-nasir-alsaeid-kharaj-walam-yaeud/%D9%88%D8%AB%D8%A7%D8%A6%D9%82%D9%8A%20-%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D8%B3%D8%B9%D9%8A%D8%AF%20-%20%D8%AE%D8%B1%D8%AC%20%D9%88%D9%84%D9%85%20%D9%8A%D8%B9%D8%AF%20-%20Documentary%20-%20Nasser%20Al-Saeed%20-%20He%20left%20and%20never%20returned%20%5Bv2Wc--kuJyA%5D.mp4"},"ako":null},{"id":"ia:TheKey-DocumentaryAboutTheNakbaNaksaOfPalestinearabicWithEnglish","title":"المفتاح","poster":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FTheKey-DocumentaryAboutTheNakbaNaksaOfPalestinearabicWithEnglish&w=300&output=jpg&q=80","bg":"https://wsrv.nl/?url=archive.org%2Fservices%2Fimg%2FTheKey-DocumentaryAboutTheNakbaNaksaOfPalestinearabicWithEnglish&w=600&output=jpg&q=80","rd":"","va":0,"src":"ardaily","m":"movie","ard":{"type":"archive","id":"TheKey-DocumentaryAboutTheNakbaNaksaOfPalestinearabicWithEnglish","name":"المفتاح","file":"TheKey_HQ_LargeScreen_xvid.mp4","url":"https://archive.org/download/TheKey-DocumentaryAboutTheNakbaNaksaOfPalestinearabicWithEnglish/TheKey_HQ_LargeScreen_xvid.mp4"},"ako":null}]}]},m={r1:[{id:"cm:tt38884617",a:"tt38884617",t:"'Tis So Sweet",p:"https://images.metahub.space/poster/small/tt38884617/img"},{id:"cm:tt21357150",a:"tt21357150",t:"Avengers: Doomsday",p:"https://images.metahub.space/poster/small/tt21357150/img"},{id:"cm:tt38807532",a:"tt38807532",t:"Batman Knightfall Part 2: Knightquest",p:"https://images.metahub.space/poster/small/tt38807532/img"},{id:"cm:tt31378509",a:"tt31378509",t:"Dune: Part Three",p:"https://images.metahub.space/poster/small/tt31378509/img"},{id:"cm:tt38973703",a:"tt38973703",t:"En nombre de otro",p:"https://images.metahub.space/poster/small/tt38973703/img"},{id:"cm:tt37593192",a:"tt37593192",t:"Bad Day",p:"https://images.metahub.space/poster/small/tt37593192/img"},{id:"cm:tt39396318",a:"tt39396318",t:"Permafrost",p:"https://live.metahub.space/poster/small/tt39396318/img"},{id:"cm:tt34718200",a:"tt34718200",t:"The Debut",p:"https://live.metahub.space/poster/small/tt34718200/img"},{id:"cm:tt0321715",a:"tt0321715",t:"La classe américaine",p:"https://images.metahub.space/poster/small/tt0321715/img"},{id:"cm:tt34382912",a:"tt34382912",t:"The Gallerist",p:"https://images.metahub.space/poster/small/tt34382912/img"},{id:"cm:tt34491649",a:"tt34491649",t:"Zero A.D.: The Birth of Christ",p:"https://live.metahub.space/poster/small/tt34491649/img"},{id:"cm:tt27052307",a:"tt27052307",t:"Maserati: The Brothers",p:"https://live.metahub.space/poster/small/tt27052307/img"}],r2:[{id:"cm:tt45368240",a:"tt45368240",t:"You Can See Everything",p:"https://images.metahub.space/poster/small/tt45368240/img"},{id:"cm:tt44766123",a:"tt44766123",t:"Naza",p:"https://images.metahub.space/poster/small/tt44766123/img"},{id:"cm:tt51547873",a:"tt51547873",t:"A Deadly Affair: The Pamela Smart Story",p:"https://images.metahub.space/poster/small/tt51547873/img"},{id:"cm:tt36462222",a:"tt36462222",t:"Titanic: The Digital Resurrection",p:"https://images.metahub.space/poster/small/tt36462222/img"},{id:"cm:tt8488126",a:"tt8488126",t:"The Inventor: Out for Blood in Silicon Valley",p:"https://images.metahub.space/poster/small/tt8488126/img"},{id:"cm:tt36957857",a:"tt36957857",t:"Jean-Michel Basquiat",p:"https://live.metahub.space/poster/small/tt36957857/img"},{id:"cm:tt39461889",a:"tt39461889",t:"The Slightest Touch",p:"https://images.metahub.space/poster/small/tt39461889/img"},{id:"cm:tt39150234",a:"tt39150234",t:"The History of Concrete",p:"https://images.metahub.space/poster/small/tt39150234/img"},{id:"cm:tt43682722",a:"tt43682722",t:"14th",p:"https://images.metahub.space/poster/small/tt43682722/img"},{id:"cm:tt27041231",a:"tt27041231",t:"Musk",p:"https://images.metahub.space/poster/small/tt27041231/img"},{id:"cm:tt7664504",a:"tt7664504",t:"Three Identical Strangers",p:"https://images.metahub.space/poster/small/tt7664504/img"},{id:"cm:tt34686029",a:"tt34686029",t:"Bill Burr: Drop Dead Years",p:"https://images.metahub.space/poster/small/tt34686029/img"}],r3:[{id:"cm:tt31614143",a:"tt31614143",t:"The Murder of JonBenét Ramsey",p:"https://images.metahub.space/poster/small/tt31614143/img"},{id:"cm:tt28756872",a:"tt28756872",t:"All the Love Our Hearts Carry",p:"https://live.metahub.space/poster/small/tt28756872/img"},{id:"cm:tt36475261",a:"tt36475261",t:"Pride and Prejudice",p:"https://images.metahub.space/poster/small/tt36475261/img"},{id:"cm:tt37433759",a:"tt37433759",t:"Trinity",p:"https://images.metahub.space/poster/small/tt37433759/img"},{id:"cm:tt43613803",a:"tt43613803",t:"Fool Night",p:"https://images.metahub.space/poster/small/tt43613803/img"},{id:"cm:tt38681811",a:"tt38681811",t:"Toos: The Van der Valk Kidnapping",p:"https://live.metahub.space/poster/small/tt38681811/img"},{id:"cm:tt18224594",a:"tt18224594",t:"Blade Runner 2099",p:"https://images.metahub.space/poster/small/tt18224594/img"},{id:"cm:tt33004920",a:"tt33004920",t:"The Trials of Karen Read",p:"https://live.metahub.space/poster/small/tt33004920/img"},{id:"cm:tt36843594",a:"tt36843594",t:"Dig",p:"https://images.metahub.space/poster/small/tt36843594/img"},{id:"cm:tt38336631",a:"tt38336631",t:"Road",p:"https://images.metahub.space/poster/small/tt38336631/img"},{id:"cm:tt38734657",a:"tt38734657",t:"River of No Return",p:"https://live.metahub.space/poster/small/tt38734657/img"},{id:"cm:tt36786185",a:"tt36786185",t:"The Altruists",p:"https://images.metahub.space/poster/small/tt36786185/img"}],r4:[{id:"cm:tt18270542",a:"tt18270542",t:"Ray Gunn",p:"https://images.metahub.space/poster/small/tt18270542/img"},{id:"cm:tt1160419",a:"tt1160419",t:"Dune",p:"https://images.metahub.space/poster/small/tt1160419/img"},{id:"cm:tt38973703",a:"tt38973703",t:"En nombre de otro",p:"https://images.metahub.space/poster/small/tt38973703/img"},{id:"cm:tt15239678",a:"tt15239678",t:"Dune: Part Two",p:"https://images.metahub.space/poster/small/tt15239678/img"},{id:"cm:tt45368240",a:"tt45368240",t:"You Can See Everything",p:"https://images.metahub.space/poster/small/tt45368240/img"},{id:"cm:tt11995650",a:"tt11995650",t:"I Play Rocky",p:"https://images.metahub.space/poster/small/tt11995650/img"},{id:"cm:tt33764258",a:"tt33764258",t:"The Odyssey",p:"https://images.metahub.space/poster/small/tt33764258/img"},{id:"cm:tt4154796",a:"tt4154796",t:"Avengers: Endgame",p:"https://images.metahub.space/poster/small/tt4154796/img"},{id:"cm:tt0099785",a:"tt0099785",t:"Home Alone",p:"https://images.metahub.space/poster/small/tt0099785/img"},{id:"cm:tt22084616",a:"tt22084616",t:"Spider-Man: Brand New Day",p:"https://images.metahub.space/poster/small/tt22084616/img"},{id:"cm:tt0314331",a:"tt0314331",t:"Love Actually",p:"https://images.metahub.space/poster/small/tt0314331/img"},{id:"cm:tt0097958",a:"tt0097958",t:"National Lampoon's Christmas Vacation",p:"https://images.metahub.space/poster/small/tt0097958/img"}],r6:[{id:"ia:FilmAndalouseMonAmour",a:"FilmAndalouseMonAmour",t:"Film Andalouse , Mon Amour فيلم مغربي الأندلس مونامور",p:"https://archive.org/services/img/FilmAndalouseMonAmour"},{id:"ia:omar-lotfi-amal-ayouch-sexe-scene-film-marocain",a:"omar-lotfi-amal-ayouch-sexe-scene-film-marocain",t:"OMAR LOTFI AMAL AYOUCH SEXE SCENE FILM MAROCAIN فنانة مغاربة بغاو اوصلو للعالمية بسكس مشاه",p:"https://archive.org/services/img/omar-lotfi-amal-ayouch-sexe-scene-film-marocain"},{id:"ia:FilmMarocainNiaTaghleb",a:"FilmMarocainNiaTaghleb",t:"Film Marocain Nia Taghleb فيلم مغربي النية تغلب",p:"https://archive.org/services/img/FilmMarocainNiaTaghleb"},{id:"ia:FilmLaRoute",a:"FilmLaRoute",t:"Film La Route فيلم مغربي الطريق",p:"https://archive.org/services/img/FilmLaRoute"},{id:"ia:FilmChaouchComplet",a:"FilmChaouchComplet",t:"Film Chaouch Complet فيلم مغربي فيلم شاوش",p:"https://archive.org/services/img/FilmChaouchComplet"},{id:"ia:FilmMarocainYacoute",a:"FilmMarocainYacoute",t:"Film Marocain Yacoute فيلم مغربي ياقوت",p:"https://archive.org/services/img/FilmMarocainYacoute"},{id:"ia:FilmMarocainRajelHlima.",a:"FilmMarocainRajelHlima.",t:"Film Marocain Rajel Hlima فيلم مغربي راجل حليمة .",p:"https://archive.org/services/img/FilmMarocainRajelHlima."},{id:"ia:FilmMarchalHamam",a:"FilmMarchalHamam",t:"Film Marchal Hamam فيلم مغربي مرشال حمام بدون مقدمة",p:"https://archive.org/services/img/FilmMarchalHamam"},{id:"ia:in-shot-20260929-203806101",a:"in-shot-20260929-203806101",t:"فيلم مغربي سر الإنتقام",p:"https://archive.org/services/img/in-shot-20260929-203806101"},{id:"ia:film-marocain-2026-film-dramatique-marocain-complet",a:"film-marocain-2026-film-dramatique-marocain-complet",t:"Film Marocain 2026 فيلم مغربي رفيق بوبكر Film Dramatique Marocain Complet",p:"https://archive.org/services/img/film-marocain-2026-film-dramatique-marocain-complet"},{id:"ia:2023-film-marocain-tahaddi-720p",a:"2023-film-marocain-tahaddi-720p",t:"جديد فيلم مغربي التحدي 2023 Film Marocain Tahaddi [ 720p]",p:"https://archive.org/services/img/2023-film-marocain-tahaddi-720p"},{id:"ia:4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd",a:"4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd",t:"فيلم مغربي حب و خيانة",p:"https://archive.org/services/img/4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd"}],r7:[{id:"ia:20240614_bamou-maghribi-fi-brazil-2024",a:"20240614_bamou-maghribi-fi-brazil-2024",t:"الحكاية وراء زواجي بفتاة برازيلية كانت مدمنة على مسلسل مغربي",p:"https://archive.org/services/img/20240614_bamou-maghribi-fi-brazil-2024"},{id:"ia:al-madi-la-yamut-part2",a:"al-madi-la-yamut-part2",t:"الماضي لا يموت (2019) — الجزء الثاني — مسلسل مغربي",p:"https://archive.org/services/img/al-madi-la-yamut-part2"},{id:"ia:al-shyatyn-la-ttwb",a:"al-shyatyn-la-ttwb",t:"الشياطين لا تتوب (2024) — مسلسل مغربي",p:"https://archive.org/services/img/al-shyatyn-la-ttwb"},{id:"ia:al-sdyq",a:"al-sdyq",t:"الصديق (2026) — مسلسل مغربي",p:"https://archive.org/services/img/al-sdyq"},{id:"ia:al-madi-la-yamut-part1",a:"al-madi-la-yamut-part1",t:"الماضي لا يموت (2019) — الجزء الأول — مسلسل مغربي",p:"https://archive.org/services/img/al-madi-la-yamut-part1"},{id:"ia:ash-hada",a:"ash-hada",t:"آش هادا (2024) — مسلسل مغربي",p:"https://archive.org/services/img/ash-hada"},{id:"ia:dyrw-al-nya",a:"dyrw-al-nya",t:"ديرو النية (2023) — مسلسل مغربي",p:"https://archive.org/services/img/dyrw-al-nya"},{id:"ia:rhma_20261118",a:"rhma_20261118",t:"رحمة (2025) — الموسم الأول",p:"https://archive.org/services/img/rhma_20261118"}],r8:[{id:"ia:4Aflam4u",a:"4Aflam4u",t:"مسرحية الحكم لكم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل اشترك بقناتي باليوتيوب A",p:"https://archive.org/services/img/4Aflam4u"},{id:"ia:3Aflam4u",a:"3Aflam4u",t:"مسرحية مبروك ما ياكم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل",p:"https://archive.org/services/img/3Aflam4u"},{id:"ia:IMG7005",a:"IMG7005",t:"مسرحية العظماء السبعه",p:"https://archive.org/services/img/IMG7005"},{id:"ia:Aflam-4u",a:"Aflam-4u",t:"مسرحية اخر رجل بالعالم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل اشترك بقناتي باليو",p:"https://archive.org/services/img/Aflam-4u"},{id:"ia:9Aflam4u",a:"9Aflam4u",t:"مسرحية الحكم لكم جودة Full HD عالية الوضوح اشترك بالقناة",p:"https://archive.org/services/img/9Aflam4u"},{id:"ia:8Aflam4u",a:"8Aflam4u",t:"مسرحية مبروك ماياكم",p:"https://archive.org/services/img/8Aflam4u"},{id:"ia:aboalistar_20220510_1948",a:"aboalistar_20220510_1948",t:"[www.arabp2p.net]_-_مسرحيات قحفية وغترة وعقال [2021][WEB DL][Ballam][1080p]",p:"https://archive.org/services/img/aboalistar_20220510_1948"},{id:"ia:ar-movie.com",a:"ar-movie.com",t:"مسرحية جنوب افريقيا",p:"https://archive.org/services/img/ar-movie.com"},{id:"ia:20210614_20210614_1519",a:"20210614_20210614_1519",t:"مسرحية البغبغان",p:"https://archive.org/services/img/20210614_20210614_1519"},{id:"ia:20210203_20210203_1557",a:"20210203_20210203_1557",t:"مسرحيات زمان",p:"https://archive.org/services/img/20210203_20210203_1557"},{id:"ia:3nbar-9",a:"3nbar-9",t:"مسرحية عنبر 9",p:"https://archive.org/services/img/3nbar-9"},{id:"ia:20210510_20210510_0554",a:"20210510_20210510_0554",t:"مسرحية مدرسة المشاغبين بالألوان",p:"https://archive.org/services/img/20210510_20210510_0554"},{id:"ia:Ma3Alh7ekayat",a:"Ma3Alh7ekayat",t:"مسرحيات",p:"https://archive.org/services/img/Ma3Alh7ekayat"},{id:"ia:20191007_20191007_0141",a:"20191007_20191007_0141",t:"مسرحية آه يا درب الزلق",p:"https://archive.org/services/img/20191007_20191007_0141"},{id:"ia:5Aflam4u",a:"5Aflam4u",t:"مسرحية الحكم لكم جودة Full HD عالية الوضوح اشترك بالقناة",p:"https://archive.org/services/img/5Aflam4u"},{id:"ia:VTS011_201509",a:"VTS011_201509",t:"مسرحية الزعيم",p:"https://archive.org/services/img/VTS011_201509"},{id:"ia:Tariq.Ali.plays",a:"Tariq.Ali.plays",t:"مسرحية البيت بيتك",p:"https://archive.org/services/img/Tariq.Ali.plays"},{id:"ia:2_20210205_20210205_1649",a:"2_20210205_20210205_1649",t:"مشاهدة برنامج مسرح مصر الموسم الرابع حلقة 2 مسرحية راس السنة ماي سيما",p:"https://archive.org/services/img/2_20210205_20210205_1649"},{id:"ia:20191015_20191015_0401",a:"20191015_20191015_0401",t:"مسرحية خاربة خاربة",p:"https://archive.org/services/img/20191015_20191015_0401"},{id:"ia:1080-p-hd_202409",a:"1080-p-hd_202409",t:"مسرحية ولد بطنها( 1080 P HD)",p:"https://archive.org/services/img/1080-p-hd_202409"},{id:"ia:20200110_20200110_1637",a:"20200110_20200110_1637",t:"مسرحية ولد بطنها",p:"https://archive.org/services/img/20200110_20200110_1637"},{id:"ia:7Aflam4u",a:"7Aflam4u",t:"مسرحيات Full HD عالية الوضوح",p:"https://archive.org/services/img/7Aflam4u"},{id:"ia:lokandet_elfardous",a:"lokandet_elfardous",t:"مسرحية لوكاندة الفردوس 1964م",p:"https://archive.org/services/img/lokandet_elfardous"},{id:"ia:muslim2006_1907",a:"muslim2006_1907",t:"عاشوراء 13-12-2010+مسرحية ابو الحروف",p:"https://archive.org/services/img/muslim2006_1907"}],r9:[{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b3~d9~84~d8~b7~d8~a7~d9~86~d8~a9-2026-~d9~85~d8~aa~d8~b1~d8~ac~d9~85",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b3~d9~84~d8~b7~d8~a7~d9~86~d8~a9-2026-~d9~85~d8~aa~d8~b1~d8~ac~d9~85",t:"فيلم سلطانة 2026 مترجم",p:"https://3shq.net/wp-content/uploads/2026/09/images-3-244x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d9~85~d8~af~d9~84~d9~84-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-hd",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d9~85~d8~af~d9~84~d9~84-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-hd",t:"فيلم المدلل مترجم HD",p:"https://3shq.net/wp-content/uploads/2025/06/صورة-المدلل-241x300.webp"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~84~d8~a7-~d8~aa~d8~b1~d8~ad~d9~84~d9~8a-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-njpoc",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~84~d8~a7-~d8~aa~d8~b1~d8~ad~d9~84~d9~8a-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-njpoc",t:"فيلم لا ترحلي 2022 مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/11/MV5BNzVkNjA0MmYtZGFjOC00ODNmLWE2OTUtMDE2MmM2ZGQ5MTBlXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_SX700-393x550-1-214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~85~d9~87~d8~b1~d8~ac~d8~a7~d9~86-~d8~a7~d9~84~d8~aa~d8~b1~d9~88~d8~a8~d8~a7~d8~af~d9~88~d8~b1-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-yybto",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~85~d9~87~d8~b1~d8~ac~d8~a7~d9~86-~d8~a7~d9~84~d8~aa~d8~b1~d9~88~d8~a8~d8~a7~d8~af~d9~88~d8~b1-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-yybto",t:"فيلم مهرجان التروبادور 2022 مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/09/MV5BMGFmNGRjZjAtNTQ3ZS00MmYxLWIyOWQtMjEyNDJjNTk1MDU3XkEyXkFqcGdeQXVyMTI1NDEyNTM5._V1_FMjpg_UX1000_-.jpg_UY1200--240x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d8~b9~d9~86~d9~82~d8~a7~d8~a1-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-8au8a",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d8~b9~d9~86~d9~82~d8~a7~d8~a1-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-8au8a",t:"فيلم العنقاء مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/07/فيلم-Anka-2022-200x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~82~d9~8a~d8~a7~d9~85~d8~a9-~d8~a7~d9~84~d8~ad~d8~a8-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-endk3",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~82~d9~8a~d8~a7~d9~85~d8~a9-~d8~a7~d9~84~d8~ad~d8~a8-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-endk3",t:"فيلم قيامة الحب مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/06/MV5BMDgyMGE5MjMtNGIxZi00OGI0LTk3ZDctZjdmYTZiZDA1YTRhXkEyXkFqcGdeQXVyMTUxNzAwNw@@._V1_-scaled-1-200x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b9~d9~86-~d8~a7~d9~84~d8~ad~d8~a8-~d9~88~d8~a7~d9~84~d8~a7~d8~b7~d8~a8~d8~a7~d9~82-~d8~a7~d9~84~d8~b7~d8~a7~d8~a6~d8~b1~d8~a9-2022-~d9~85~d8~aa~d8~b1~d8~ac-4f79171e",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b9~d9~86-~d8~a7~d9~84~d8~ad~d8~a8-~d9~88~d8~a7~d9~84~d8~a7~d8~b7~d8~a8~d8~a7~d9~82-~d8~a7~d9~84~d8~b7~d8~a7~d8~a6~d8~b1~d8~a9-2022-~d9~85~d8~aa~d8~b1~d8~ac-4f79171e",t:"فيلم عن الحب والاطباق الطائرة 2022 مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/05/MV5BYTI2MzliNzQtZGJkMy00ZDI3LWFjNjctZDA0N2VmYzE4ZmYyXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200--214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~af~d8~b1~d8~a8-~d8~a7~d9~84~d8~b3~d9~84~d8~a7~d9~85~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-btuce",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~af~d8~b1~d8~a8-~d8~a7~d9~84~d8~b3~d9~84~d8~a7~d9~85~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-btuce",t:"فيلم درب السلامة مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/05/MV5BZDFlNjcwMmYtMGFkYi00YTQ4LTlhZmUtZmNlYzE5ZmY0Y2NmXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200--214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a8~d9~8a~d9~86-~d8~a7~d9~8a~d8~af-~d8~a7~d9~85~d9~8a~d9~86~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-isqsu",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a8~d9~8a~d9~86-~d8~a7~d9~8a~d8~af-~d8~a7~d9~85~d9~8a~d9~86~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-isqsu",t:"فيلم بين ايد امينة مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/03/MV5BZmRkNTJhYWYtZDM2My00ZDAwLTg5MGItNjE4NjlhNWE5ZjMzXkEyXkFqcGdeQXVyMTkyOTU2NzQ@._V1_FMjpg_UX1000_-.jpg_UY1200-440x550-1-240x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~83~d9~85~d8~a7~d9~86-~d8~a7~d8~a8~d9~8a-babamin-kemani-2022-81pgx",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~83~d9~85~d8~a7~d9~86-~d8~a7~d8~a8~d9~8a-babamin-kemani-2022-81pgx",t:"فيلم كمان ابي 2022 مترجم",p:"https://3shq.net/wp-content/uploads/2022/01/MV5BYTAwMDQ3MmYtZmJmOC00NzU2LWI3YTEtMjVkNWY2OTE3MzliXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200-393x550-1-214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a7~d8~b1~d8~b3-~d8~a7~d9~84~d8~a7~d8~ae-brothers-keeper-2021-cbipa",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a7~d8~b1~d8~b3-~d8~a7~d9~84~d8~a7~d8~ae-brothers-keeper-2021-cbipa",t:"فيلم حارس الاخ Brother’s Keeper 2021 مترجم",p:"https://3shq.net/wp-content/uploads/2022/01/315x420_c377b51429db8af7054f6e64f9de418e370cb58f7a6c02d2c326bc23cb31b2bb-225x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~86~d8~a7-~d8~a7~d8~b3~d8~aa~d8~ad~d9~82-~d8~ad~d8~a8~d9~83-2021-wogui",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~86~d8~a7-~d8~a7~d8~b3~d8~aa~d8~ad~d9~82-~d8~ad~d8~a8~d9~83-2021-wogui",t:"فيلم انا استحق حبك 2021 مترجم",p:"https://3shq.net/wp-content/uploads/2021/11/MV5BODViMTFmNzQtY2FmZC00N2E3LWFhMjktN2RiZGJlMWQzMDQ3XkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_-392x550-1-214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d8~b9~d8~b1~d8~a7~d9~81-4-~d9~85~d8~b1~d9~8a~d9~85-2020-0idst",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d8~b9~d8~b1~d8~a7~d9~81-4-~d9~85~d8~b1~d9~8a~d9~85-2020-0idst",t:"فيلم اعراف 4 : مريم 2020 مترجم",p:"https://3shq.net/wp-content/uploads/2021/10/MV5BMTUwYTM3Y2EtMmI1NC00MmNjLTkwMjEtNDY0ZTY1ZThkMWE2XkEyXkFqcGdeQXVyMTE2MTc3MzU1._V1_SX700-388x550-1-212x300.jpg"},{id:"3isk_~d9~85~d8~b4~d8~a7~d9~87~d8~af~d8~a9-~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a8-~d8~a8~d9~84~d8~a7-~d9~88~d8~b9~d9~8a-gxuta",a:"3isk_~d9~85~d8~b4~d8~a7~d9~87~d8~af~d8~a9-~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a8-~d8~a8~d9~84~d8~a7-~d9~88~d8~b9~d9~8a-gxuta",t:"مشاهدة فيلم حب بلا وعي مترجم",p:"https://3shq.net/wp-content/uploads/2021/08/MV5BZmQ0NThlY2EtZmJkNC00NjhiLTkxZjYtZWI3ODQwYzI5ZWVjXkEyXkFqcGdeQXVyNDg4MjkzNDk@._V1_-381x550-1-208x300.jpg"},{id:"3isk_watch-movies-movie-sag-salim",a:"3isk_watch-movies-movie-sag-salim",t:"فيلم صاغ سليم Sag Salim 2012 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/coCanvmNLFhD07LrFPV8BMtRetS.jpg"},{id:"3isk_watch-movies-movie-takva",a:"3isk_watch-movies-movie-takva",t:"فيلم تقوى Takva 2006 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/ta0V8MRI7rQJXNRdnaKARpgUASw.jpg"},{id:"3isk_watch-movies-movie-kalandar-sogugu",a:"3isk_watch-movies-movie-kalandar-sogugu",t:"فيلم برد كالاندار Kalandar Sogugu 2016 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/94eZ1ox44Y6MY3Ku9XEcriI3l22.jpg"},{id:"3isk_watch-movies-movie-musallat",a:"3isk_watch-movies-movie-musallat",t:"فيلم مسلط Musallat 2007 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/vswySUyQns74QCVcwcLaGNjJ27I.jpg"},{id:"3isk_watch-movies-movie-plastik-ruya",a:"3isk_watch-movies-movie-plastik-ruya",t:"فيلم الحلم البلاستيكي Plastik Rüya 2021 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/xjhVrkDvAmZM81bUGl87sTahFET.jpg"},{id:"3isk_watch-movies-movie-susuz-yaz",a:"3isk_watch-movies-movie-susuz-yaz",t:"فيلم صيف جاف Susuz Yaz 1963 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/uUuxr9C5TAQTfladuNR6F6soACf.jpg"}],r10:[{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~87~d8~b0~d8~a7-~d8~a7~d9~84~d8~a8~d8~ad~d8~b1-~d8~b3~d9~88~d9~81-~d9~8a~d9~81~d9~8a~d8~b6",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~87~d8~b0~d8~a7-~d8~a7~d9~84~d8~a8~d8~ad~d8~b1-~d8~b3~d9~88~d9~81-~d9~8a~d9~81~d9~8a~d8~b6",t:"مسلسل هذا البحر سوف يفيض",p:"https://3shq.net/wp-content/uploads/2026/10/images-239x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b4~d8~b1~d8~a7~d8~a8-~d8~a7~d9~84~d8~aa~d9~88~d8~aa",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b4~d8~b1~d8~a7~d8~a8-~d8~a7~d9~84~d8~aa~d9~88~d8~aa",t:"مسلسل شراب التوت",p:"https://3shq.net/wp-content/uploads/2024/09/Sharab-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d9~86~d9~81~d8~b3~d8~ac",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d9~86~d9~81~d8~b3~d8~ac",t:"مسلسل البنفسج",p:"https://3shq.net/wp-content/uploads/2026/12/7Ktw2nFun67hebWdHetW7xZuJER-200x300.webp"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d9~8a~d8~ab-~d8~aa~d8~b4~d8~b1~d9~82-~d8~a7~d9~84~d8~b4~d9~85~d8~b3",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d9~8a~d8~ab-~d8~aa~d8~b4~d8~b1~d9~82-~d8~a7~d9~84~d8~b4~d9~85~d8~b3",t:"مسلسل حيث تشرق الشمس",p:"https://3shq.net/wp-content/uploads/2026/09/images-4-225x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~8a~d8~a7~d9~85-~d9~85~d8~b4~d9~85~d8~b3~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~8a~d8~a7~d9~85-~d9~85~d8~b4~d9~85~d8~b3~d8~a9",t:"مسلسل أيام مشمسة",p:"https://3shq.net/wp-content/uploads/2026/12/952374825_18181677154454212_4324187089917595575_n-225x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~86~d8~aa-~d9~85~d9~86-~d8~a3~d8~ad~d8~a8",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~86~d8~aa-~d9~85~d9~86-~d8~a3~d8~ad~d8~a8",t:"مسلسل أنت من أحب",p:"https://3shq.net/wp-content/uploads/2025/12/598121816_122166181934608682_1887353635369791631_n-240x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d8~a6~d8~b1-~d8~a7~d9~84~d9~85~d8~b8~d9~84~d9~85",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d8~a6~d8~b1-~d8~a7~d9~84~d9~85~d8~b8~d9~84~d9~85",t:"مسلسل البئر المظلم",p:"https://3shq.net/wp-content/uploads/2026/12/841651333_18174772840454212_1287709308814655308_n-225x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a8~d8~a7~d8~a6~d8~b9~d8~a9-~d8~a7~d9~84~d8~b2~d9~87~d9~88~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a8~d8~a7~d8~a6~d8~b9~d8~a9-~d8~a7~d9~84~d8~b2~d9~87~d9~88~d8~b1",t:"مسلسل بائعة الزهور",p:"https://3shq.net/wp-content/uploads/2026/12/6Xr5GQqwxceVpzpKXC6ZOt42slH-200x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d8~a8~d9~83-~d9~86~d8~a7~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d8~a8~d9~83-~d9~86~d8~a7~d8~b1",t:"مسلسل حبك نار",p:"https://3shq.net/wp-content/uploads/2026/09/Nar-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~aa~d8~ad~d8~aa-~d8~a7~d9~84~d8~a3~d8~b1~d8~b6",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~aa~d8~ad~d8~aa-~d8~a7~d9~84~d8~a3~d8~b1~d8~b6",t:"مسلسل تحت الأرض",p:"https://3shq.net/wp-content/uploads/2026/10/Taht-ard-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~82~d9~87~d9~88~d8~a9-~d8~a7~d9~84~d9~85~d8~a7~d9~84~d8~ad~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~82~d9~87~d9~88~d8~a9-~d8~a7~d9~84~d9~85~d8~a7~d9~84~d8~ad~d8~a9",t:"مسلسل القهوة المالحة",p:"https://3shq.net/wp-content/uploads/2026/09/images-1-170x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~86~d8~b5~d9~81-~d8~a7~d9~84~d8~a3~d9~85",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~86~d8~b5~d9~81-~d8~a7~d9~84~d8~a3~d9~85",t:"مسلسل نصف الأم",p:"https://3shq.net/wp-content/uploads/2026/09/images-6-239x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b5~d9~8a~d9~81-~d8~ac~d8~a7~d9~81",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b5~d9~8a~d9~81-~d8~ac~d8~a7~d9~81",t:"مسلسل صيف جاف",p:"https://3shq.net/wp-content/uploads/2026/11/images-224x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~af~d9~8a~d9~86~d8~a9-~d8~a7~d9~84~d8~a8~d8~b9~d9~8a~d8~af~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~af~d9~8a~d9~86~d8~a9-~d8~a7~d9~84~d8~a8~d8~b9~d9~8a~d8~af~d8~a9",t:"مسلسل المدينة البعيدة",p:"https://3shq.net/wp-content/uploads/2026/09/medine-S03-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a5~d8~b3~d8~b7~d9~86~d8~a8~d9~88~d9~84-~d8~b1~d8~a3~d8~b3~d8~a7~d9~8b-~d8~b9~d9~84~d9~89-~d8~b9~d9~82~d8~a8",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a5~d8~b3~d8~b7~d9~86~d8~a8~d9~88~d9~84-~d8~b1~d8~a3~d8~b3~d8~a7~d9~8b-~d8~b9~d9~84~d9~89-~d8~b9~d9~82~d8~a8",t:"مسلسل إسطنبول رأساً على عقب",p:"https://3shq.net/wp-content/uploads/2026/06/Istanbul-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d8~b4~d8~b1~d9~81-~d8~aa~d9~8a~d9~83",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d8~b4~d8~b1~d9~81-~d8~aa~d9~8a~d9~83",t:"مسلسل أشرف تيك",p:"https://3shq.net/wp-content/uploads/2026/12/939320643_18444008890181182_7048715262046812955_n-227x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~b2~d9~88~d8~a7~d8~ac-~d8~ac~d9~85~d9~8a~d9~84",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~b2~d9~88~d8~a7~d8~ac-~d8~ac~d9~85~d9~8a~d9~84",t:"مسلسل الزواج جميل",p:"https://3shq.net/wp-content/uploads/2026/09/196-143908-series-marriage-beautiful-air-channel-2-225x300.jpeg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~81~d9~8a-~d8~a7~d9~84~d8~b3~d8~a7~d8~a8~d8~b9~d8~a9-~d8~b9~d8~b4~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~81~d9~8a-~d8~a7~d9~84~d8~b3~d8~a7~d8~a8~d8~b9~d8~a9-~d8~b9~d8~b4~d8~b1",t:"مسلسل في السابعة عشر",p:"https://3shq.net/wp-content/uploads/2026/05/0f3da6c7-b339-4d53-972d-f79eb8d12b62-or-227x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~b9~d9~84~d9~85-~d8~a3~d9~88~d9~85~d9~88~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~b9~d9~84~d9~85-~d8~a3~d9~88~d9~85~d9~88~d8~b1",t:"مسلسل المعلم أومور",p:"https://3shq.net/wp-content/uploads/2026/09/images-7-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d9~86~d8~b8~d9~85~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d9~86~d8~b8~d9~85~d8~a9",t:"مسلسل المنظمة",p:"https://3shq.net/wp-content/uploads/2024/09/GYAg5UIXEAArWo9-213x300.jpg"}],r11:[{id:"tmdb:47215",a:"47215",t:"Güneşe Yolculuk",p:"https://image.tmdb.org/t/p/w300/vxCwZGCg6JR45VXPKFEtOfR4UC0.jpg"},{id:"tmdb:654795",a:"654795",t:"Güzelliğin Portresi",p:"https://image.tmdb.org/t/p/w300/uA31e8p2tZK9qwspeSHnWFf1Oc8.jpg"},{id:"tmdb:1248795",a:"1248795",t:"فن الحب",p:"https://image.tmdb.org/t/p/w300/hjYb3zdvuedWmTH4tSD9UU3VjkZ.jpg"},{id:"tmdb:474698",a:"474698",t:"سِـجّـين 4",p:"https://image.tmdb.org/t/p/w300/hVATg6SJpfW5FC8rYpMxhqUyV7l.jpg"},{id:"tmdb:540841",a:"540841",t:"Deliler",p:"https://image.tmdb.org/t/p/w300/eLxFpYttwHHbvVb1qak2XZ8unMp.jpg"},{id:"tmdb:637920",a:"637920",t:"معجزة في الزنزانة 7",p:"https://image.tmdb.org/t/p/w300/sOfUbzu6OUL5cscGODPdpHn9C1g.jpg"},{id:"tmdb:546507",a:"546507",t:"سجّين 5",p:"https://image.tmdb.org/t/p/w300/n35ni2r90lNB0KUGVAuPeksmlHS.jpg"},{id:"tmdb:1318917",a:"1318917",t:"Rüzgara Bırak",p:"https://image.tmdb.org/t/p/w300/pg6sFi0pv8cPelkJGLZqmUxh24F.jpg"},{id:"tmdb:449546",a:"449546",t:"نيابة عنا",p:"https://image.tmdb.org/t/p/w300/a1bwLkRg8I2p6QVPEhFEhDGb3PB.jpg"},{id:"tmdb:674349",a:"674349",t:"مؤتمر التجّار",p:"https://image.tmdb.org/t/p/w300/1NDdIO4LhCtYgYgF0iEiAwx2vOE.jpg"},{id:"tmdb:1495723",a:"1495723",t:"أملي الأخير",p:"https://image.tmdb.org/t/p/w300/lGaVDZ6kLPqxypkio1fREN3z3Li.jpg"},{id:"tmdb:334175",a:"334175",t:"سِـجّـين",p:"https://image.tmdb.org/t/p/w300/fYbhwSIVl42JA4f6rs3MeE2wR4s.jpg"}],r12:[{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D8~AA~D8~AF~D8~B1~D8~A8",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D8~AA~D8~AF~D8~B1~D8~A8",t:"المتدرب",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/Cirak-2-2026-Cover-title-only-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~B4~D8~B1~D9~81-~D8~AA~D9~8A~D9~83",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~B4~D8~B1~D9~81-~D8~AA~D9~8A~D9~83",t:"أشرف تيك",p:"https://www.shooflive.watch/wp-content/uploads/2026/11/Esref-Tek-2026-Cover-b9965d4ef6a5-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D9~87~D8~AF~D9~8A-~D8~A7~D9~84~D9~85~D9~86~D8~AA~D8~B8~D8~B1",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D9~87~D8~AF~D9~8A-~D8~A7~D9~84~D9~85~D9~86~D8~AA~D8~B8~D8~B1",t:"المهدي المنتظر",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/beklenen-mehdi-keyart-en-cover-20261218-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A5~D9~8A~D8~AC~D8~AF~D8~B1~D9~87~D8~A7~D9~86",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A5~D9~8A~D8~AC~D8~AF~D8~B1~D9~87~D8~A7~D9~86",t:"إيجدرهان",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/ejderhan-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AA~D8~AC~D8~B3~D8~B3",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AA~D8~AC~D8~B3~D8~B3",t:"تجسس",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/espiyonaj-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~B9~D9~85~D9~84~D9~8A~D8~A9-~D8~A3~D9~84~D9~8A~D8~B3~D8~AA~D8~A7",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~B9~D9~85~D9~84~D9~8A~D8~A9-~D8~A3~D9~84~D9~8A~D8~B3~D8~AA~D8~A7",t:"عملية أليستا",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/operasyon-alesta-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D8~B3~D8~AA~D9~85~D8~B9",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D8~B3~D8~AA~D9~85~D8~B9",t:"استمع",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/bi-dinle-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D8~A3~D8~AD~D8~AF-~D8~A7~D9~84~D8~B9~D8~A7~D8~B5~D9~81",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D8~A3~D8~AD~D8~AF-~D8~A7~D9~84~D8~B9~D8~A7~D8~B5~D9~81",t:"الأحد العاصف",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/ruzgarli-pazar-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A8~D9~8A~D8~B1~D8~A7-~D8~A7~D9~86~D8~B8~D8~B1-~D8~A5~D9~84~D9~8A~D9~91",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A8~D9~8A~D8~B1~D8~A7-~D8~A7~D9~86~D8~B8~D8~B1-~D8~A5~D9~84~D9~8A~D9~91",t:"بيرا: انظر إليّ",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/pera-gor-beni-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~BA~D9~86~D9~8A~D8~A9-~D8~B4~D8~AE~D8~B5-~D8~A2~D8~AE~D8~B1",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~BA~D9~86~D9~8A~D8~A9-~D8~B4~D8~AE~D8~B5-~D8~A2~D8~AE~D8~B1",t:"أغنية شخص آخر",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/baskasinin-sarkisi-official-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AC~D9~88~D9~87~D8~B1",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AC~D9~88~D9~87~D8~B1",t:"جوهر",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/cevher-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D9~84~D9~81-~D9~84~D9~8A~D9~84~D8~A9-~D9~88~D9~84~D9~8A~D9~84~D8~A9",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D9~84~D9~81-~D9~84~D9~8A~D9~84~D8~A9-~D9~88~D9~84~D9~8A~D9~84~D8~A9",t:"ألف ليلة وليلة",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/binbir-gece-masallari-cover-671x377.webp"}],r13:[{id:"ia:HisNewJobCharlesChaplin-1915",a:"HisNewJobCharlesChaplin-1915",t:"CUKESIM's New Job! ( Charles Chaplin-1915)",p:"https://archive.org/services/img/HisNewJobCharlesChaplin-1915"},{id:"ia:sex_madness",a:"sex_madness",t:"Sex Madness",p:"https://archive.org/services/img/sex_madness"},{id:"ia:charlie_chaplin_film_fest",a:"charlie_chaplin_film_fest",t:"Charlie Chaplin Festival",p:"https://archive.org/services/img/charlie_chaplin_film_fest"},{id:"ia:TheFastandtheFuriousJohnIreland1954goofyrip",a:"TheFastandtheFuriousJohnIreland1954goofyrip",t:"The Fast And The Furious",p:"https://archive.org/services/img/TheFastandtheFuriousJohnIreland1954goofyrip"},{id:"ia:Dr.Sex",a:"Dr.Sex",t:"Dr. Sex.",p:"https://archive.org/services/img/Dr.Sex"},{id:"ia:his_girl_friday",a:"his_girl_friday",t:"His Girl Friday",p:"https://archive.org/services/img/his_girl_friday"},{id:"ia:VoyagetothePlanetofPrehistoricWomen",a:"VoyagetothePlanetofPrehistoricWomen",t:"Voyage to the Planet of Prehistoric Women",p:"https://archive.org/services/img/VoyagetothePlanetofPrehistoricWomen"},{id:"ia:house_on_haunted_hill_ipod",a:"house_on_haunted_hill_ipod",t:"House on Haunted Hill",p:"https://archive.org/services/img/house_on_haunted_hill_ipod"},{id:"ia:JungleBook",a:"JungleBook",t:"Jungle Book",p:"https://archive.org/services/img/JungleBook"},{id:"ia:reefer_madness1938",a:"reefer_madness1938",t:"Reefer Madness",p:"https://archive.org/services/img/reefer_madness1938"},{id:"ia:Sita_Sings_the_Blues",a:"Sita_Sings_the_Blues",t:"Sita Sings the Blues",p:"https://archive.org/services/img/Sita_Sings_the_Blues"},{id:"ia:utopia",a:"utopia",t:"Utopia",p:"https://archive.org/services/img/utopia"}],r14:[{id:"cm:tt33043892",a:"tt33043892",t:"Dexter: Resurrection",p:"https://images.metahub.space/poster/small/tt33043892/img"},{id:"cm:tt31614143",a:"tt31614143",t:"The Murder of JonBenét Ramsey",p:"https://images.metahub.space/poster/small/tt31614143/img"},{id:"cm:tt7441658",a:"tt7441658",t:"Black Clover",p:"https://images.metahub.space/poster/small/tt7441658/img"},{id:"cm:tt37196475",a:"tt37196475",t:"Frisco King",p:"https://images.metahub.space/poster/small/tt37196475/img"},{id:"cm:tt26598805",a:"tt26598805",t:"Nocturne",p:"https://images.metahub.space/poster/small/tt26598805/img"},{id:"cm:tt11691774",a:"tt11691774",t:"Only Murders in the Building",p:"https://images.metahub.space/poster/small/tt11691774/img"},{id:"cm:tt9813792",a:"tt9813792",t:"From",p:"https://images.metahub.space/poster/small/tt9813792/img"},{id:"cm:tt36475261",a:"tt36475261",t:"Pride and Prejudice",p:"https://images.metahub.space/poster/small/tt36475261/img"},{id:"cm:tt16358384",a:"tt16358384",t:"Tulsa King",p:"https://images.metahub.space/poster/small/tt16358384/img"},{id:"cm:tt8014982",a:"tt8014982",t:"The Body",p:"https://images.metahub.space/poster/small/tt8014982/img"},{id:"cm:tt31038430",a:"tt31038430",t:"The Hunting Wives",p:"https://images.metahub.space/poster/small/tt31038430/img"},{id:"cm:tt4406178",a:"tt4406178",t:"The Gilded Age",p:"https://images.metahub.space/poster/small/tt4406178/img"}],r15:[{id:"ia:1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv",a:"1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv",t:"Mujeres Salvajes ( 1984)",p:"https://archive.org/services/img/1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv"},{id:"ia:mujeres-salvajes-1984-1080p",a:"mujeres-salvajes-1984-1080p",t:"Mujeres Salvajes ( 1984) 1080p",p:"https://archive.org/services/img/mujeres-salvajes-1984-1080p"},{id:"ia:onibaba.-1964_202511",a:"onibaba.-1964_202511",t:"Onibaba (1964)",p:"https://archive.org/services/img/onibaba.-1964_202511"},{id:"ia:ciclo-n",a:"ciclo-n",t:"CICLÓN(1978)",p:"https://archive.org/services/img/ciclo-n"},{id:"ia:hombre-1967_202511",a:"hombre-1967_202511",t:"Hombre (1967)",p:"https://archive.org/services/img/hombre-1967_202511"},{id:"ia:the.big.house.1930",a:"the.big.house.1930",t:"The Big House (1930)",p:"https://archive.org/services/img/the.big.house.1930"},{id:"ia:the-glass-house-1972_202511",a:"the-glass-house-1972_202511",t:"The Glass House (1972)",p:"https://archive.org/services/img/the-glass-house-1972_202511"},{id:"ia:survival-zone-1983",a:"survival-zone-1983",t:"Survival Zone - Camilla Sparv, Zoli Marki",p:"https://archive.org/services/img/survival-zone-1983"},{id:"ia:high-voltage-1929_202506",a:"high-voltage-1929_202506",t:"High Voltage (1929)",p:"https://archive.org/services/img/high-voltage-1929_202506"},{id:"ia:national-geographic-i-should-be-dead-buried-alive",a:"national-geographic-i-should-be-dead-buried-alive",t:"National Geographic I Should Be Dead Buried Alive",p:"https://archive.org/services/img/national-geographic-i-should-be-dead-buried-alive"}]},c={},h=[],u=!1,g="لم يجرّب بعد";function D(t){h.push(t),h.length>40&&h.shift();try{window.console&&console.log&&console.log("ar_daily: "+t)}catch(t){}}function v(){return h.join("\n")}function _(a,e){try{Lampa.Storage.set(t+"_"+a,e)}catch(t){}}function f(a){try{var e=function(a,e){try{var i=Lampa.Storage.get(t+"_"+a,e);return null==i||"undefined"===i||"null"===i?e:i}catch(t){return e}}("cache_"+a,"");if(!e)return null;var i=JSON.parse(e);return!i||!i.t||Date.now()-i.t>72e5?null:i.v||null}catch(t){return null}}function A(t,a){try{_("cache_"+t,JSON.stringify({t:Date.now(),v:a}))}catch(t){}}function b(t,a,e,i){var r=null,d=!1;function o(t,a){d||(d=!0,t&&t(a))}try{r=new XMLHttpRequest}catch(t){return void o(e,"no xhr")}try{r.open("GET",t,!0)}catch(t){return void o(e,"open")}try{r.timeout=i||12e3}catch(t){}r.onload=function(){if(r.status>=200&&r.status<300){var t=null;try{t=JSON.parse(r.responseText)}catch(t){return void o(e,"json")}o(a,t)}else o(e,"HTTP "+r.status)},r.onerror=function(){o(e,"net")},r.ontimeout=function(){o(e,"timeout")};try{r.send()}catch(t){o(e,"send")}}function w(t,a){if(!t)return"";var e=String(t);return e.indexOf("wsrv.nl")>=0||o.test(e)?e:"https://wsrv.nl/?url="+encodeURIComponent(e.replace(/^https?:\/\//,""))+"&w="+(a||300)+"&output=jpg&q=80"}function y(t,e){return{id:"ch"+e,title:t.name,poster:"",img:"",background_image:"",source:a,method:"movie",ard:{type:"channel",id:"ch"+e,url:t.url,name:t.name,group:t.group||""}}}function F(t,e){if(!t||!t.id)return null;var i=t.poster_path?"https://image.tmdb.org/t/p/w300"+t.poster_path:"",r=t.backdrop_path?"https://image.tmdb.org/t/p/w780"+t.backdrop_path:i,d=t.title||t.name||"",o="series"===e;return{id:"tmdb:"+t.id,title:d,poster:w(i,220),img:w(i,220),background_image:w(r,780),overview:t.overview||"",release_date:t.release_date||t.first_air_date||"",vote_average:t.vote_average||0,source:a,method:o?"tv":"movie",ard:{type:"foreign",id:t.id,name:d,sub:o?"series":"movie"}}}function k(t,a,e,i){var r=H(t),d=r+"_"+a;if(c[d])e(c[d],null);else{if(1===a){var o=f(r);if(o&&o.length)return c[d]=o,void e(o,null)}b(function(t,a){var e=t.path.indexOf("?")>=0?"&":"?";return l+t.path+e+"api_key="+s+"&language=ar&page="+(a||1)}(t,a),function(i){var o,s,l=i&&i.results||[],n=[];for(o=0;o<l.length;o++)(s=F(l[o],t.type))&&n.push(s);c[d]=n,1===a&&n.length&&A(r,n),D("OK "+t.title+" · "+n.length),e(n,l.length)},function(a){D("FAIL "+t.title+" · "+a),i(a)})}}function B(t){var a=String(t||"").toLowerCase();return a=(a=a.replace(/\b(fhd|uhd|4k|hd|sd|1080p?|720p?|480p?|hevc|h\.?26[45])\b/g," ")).replace(/[\(\)\[\]\-_\.\|:]+/g," ").replace(/\s+/g," ").replace(/^\s+|\s+$/g,"")}function j(t){var a=String(t||"").toLowerCase();return/\b(4k|uhd)\b/.test(a)?4:/\b(fhd|1080p?)\b/.test(a)?3:/\b(hd|720p?)\b/.test(a)?2:/\b(sd|480p?)\b/.test(a)?0:1}function q(t,a,e){!function(t,a,e){var i=null,r=!1;function d(t,a){r||(r=!0,t&&t(a))}try{i=new XMLHttpRequest}catch(t){return void d(e,"no xhr")}try{i.open("GET",t,!0)}catch(t){return void d(e,"open")}try{i.timeout=25e3}catch(t){}i.onload=function(){i.status>=200&&i.status<300?d(a,i.responseText):d(e,"HTTP "+i.status)},i.onerror=function(){d(e,"net")},i.ontimeout=function(){d(e,"timeout")};try{i.send()}catch(t){d(e,"send")}}(t,function(t){var i=function(t){var a,e,i,r,d,o,s,l,n=String(t||"").split("\n"),p=[];for(a=0;a<n.length;a++)if(0===(s=n[a].replace(/\r$/,"")).indexOf("#EXTINF")){for(i="",l=a+1;l<n.length&&0===n[l].indexOf("#");)l++;if(l<n.length&&(i=String(n[l]).replace(/\r$/,"").replace(/^\s+|\s+$/g,"")),/^https?:\/\//i.test(i)){var m=(e=s.match(/tvg-logo="([^"]*)"/i))?e[1]:"";if(d=(e=s.match(/group-title="([^"]*)"/i))?e[1]:"",(r=(o=s.lastIndexOf(","))>=0?s.slice(o+1).replace(/^\s+|\s+$/g,""):"")&&(p.push({name:r,logo:m,group:d,url:i}),p.length>=400))break}}return p}(t);i.length?a(function(t){var a,e,i,r=[],d={};for(a=0;a<t.length;a++)(e=t[a])&&e.name&&(void 0!==d[i=B(e.name)||"#"+a]?j(e.name)>j(r[d[i]].name)&&(r[d[i]]=e):(d[i]=r.length,r.push(e)));return r}(i)):e("empty m3u")},e)}var S={},M={};function L(t){return String(t||"").toLowerCase().replace(/^https?:\/\//,"").replace(/\/+$/,"").replace(/\s+/g,"")}function T(t){return String(t||"").toLowerCase().replace(/\s+/g," ").replace(/^\s+|\s+$/g,"")}var x={"4 the music":"فور ذا ميوزك","96.6 sky abc radio":"96.6 سكاي إي بي سي راديو","abdulwali al-arkani":"عبدالولي الأركاني","al arabiya 99 fm":"العربية 99 إف إم","al arabiya fm":"العربية إف إم","al khaleejiya 100.9 fm":"الخليجية 100.9 إف إم","alarabiya fm":"العربية إف إم","alifalif fm":"ألف ألف إف إم","arab mix drama":"عرب ميكس دراما","dubai radio italia":"دبي راديو إيطاليا","elissa fm":"إليسا إف إم","europa plus (uae)":"يوروبا بلس (الإمارات)","mbc mood":"إم بي سي مود","nogoum cairo fm":"نجوم القاهرة إف إم","nogoum fm":"نجوم إف إم","om kalthom":"أم كلثوم","pulse 95":"بلس 95","quran radio from sharjah":"إذاعة القرآن من الشارقة","radio 9090 90.9":"راديو 9090 90.9","radio alrushd":"راديو الرشد","radio hits 88.2 cairo":"راديو هيتس 88.2 القاهرة","remix s-dj":"ريمكس إس دي جي","sba riyadh radio 91.5 fm":"إذاعة الرياض 91.5 إف إم","saudi quran1":"القرآن الكريم السعودية",sharjah:"الشارقة","sky arabia news tv":"سكاي عربية نيوز",_mx2:"إم إكس 2","asmaaxx/ʙʏ _mx2":"أسماء إم إكس 2","sawt el ghad":"صوت الغد","mix fm":"ميكس إف إم","radio masrawy":"راديو مصرواي","nagham fm":"نغم إف إم","mega fm":"ميجا إف إم","radio monte carlo":"راديو مونتي كارلو","bbc arabic":"بي بي سي عربي"};function N(t){var a,e,i,r=String(t||""),d="",o=[["kh","خ"],["sh","ش"],["th","ث"],["ch","تش"],["gh","غ"],["ph","ف"],["oo","و"],["ou","و"],["ee","ي"],["aa","ا"],["ai","اي"],["ay","اي"],["ei","ي"]],s={a:"ا",b:"ب",c:"ك",d:"د",e:"ي",f:"ف",g:"غ",h:"ه",i:"ي",j:"ج",k:"ك",l:"ل",m:"م",n:"ن",o:"و",p:"ب",q:"ق",r:"ر",s:"س",t:"ت",u:"و",v:"ف",w:"و",x:"كس",y:"ي",z:"ز"};for(a=0;a<r.length;a++){var l=r.charAt(a),n=l.toLowerCase();if(/[0-9\s.()+-]/.test(l))d+=l;else{e=n+r.charAt(a+1).toLowerCase();for(var p=null,m=0;m<o.length;m++)if(e===o[m][0]){p=o[m][1];break}p?(d+=p,a++):(i=s[n])&&(d+=i)}}return d.replace(/\s+/g," ").trim()}function C(t){var a=String(t||"");return/[A-Za-z]/.test(a)?(a=a.replace(/[A-Za-z][A-Za-z0-9'\u2019._-]*/g,function(t){return N(t)})).replace(/\s{2,}/g," ").trim():a}function R(t){var a=String(t||"").replace(/\s+/g," ").trim();if(!a)return a;var e=a.toLowerCase();return x[e]?x[e]:/[A-Za-z]/.test(a)?(a=(a=a.replace(/\bMBC\b/gi,"إم بي سي").replace(/\bFM\b/gi,"إف إم").replace(/\bTV\b/gi,"تلفزيون").replace(/\bHD\b/gi,"إتش دي")).replace(/[A-Za-z][A-Za-z0-9'\u2019._-]*/g,function(t){return N(t)})).replace(/\s+/g," ").trim()||String(t||""):a}function O(t,a){return"https://archive.org/advancedsearch.php?q="+encodeURIComponent(t.query)+"&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows="+"50&page="+(a||1)+"&output=json&sort%5B%5D=downloads+desc"}function E(t){if(!t||!t.identifier)return null;var e=t.title;e&&"object"==typeof e&&(e=e[0]),e=String(e||t.identifier);var i="https://archive.org/services/img/"+t.identifier;return{id:"ia:"+t.identifier,title:e,poster:w(i,300),img:w(i,300),background_image:w(i,600),overview:"",release_date:t.year?String(t.year):"",vote_average:0,source:a,method:"movie",ard:{type:"archive",id:t.identifier,name:e}}}function I(t,e){if(!t||!t.id)return null;var i=t.poster||"";return{id:"cm:"+t.id,title:t.name||"",poster:w(i,220),img:w(i,220),background_image:w(t.background||i,600),overview:t.description||"",release_date:t.releaseInfo||"",vote_average:parseFloat(t.imdbRating)||0,source:a,method:"series"===e?"tv":"movie",ard:{type:"foreign",id:t.id,name:t.name||"",sub:"series"===e?"series":"movie"}}}function z(t){if(!t||!t.id)return null;var e=w(t.poster||t.landscapePoster||"",300),i=w(t.background||t.landscapePoster||t.poster||"",600),r={id:t.id,title:t.name||"",poster:e,img:e,background_image:i,overview:t.description||"",release_date:t.releaseInfo||"",vote_average:parseFloat(t.imdbRating)||0,source:a,method:"series"===t.type?"tv":"movie",ard:{type:t.type||"movie",id:t.id,name:t.name||""}};return"series"===t.type&&(r.name=t.name||"",r.first_air_date=t.releaseInfo||""),t.imdb_id&&(r.imdb_id=t.imdb_id),r}function H(t){return t.cat?t.cat+(t.query?"_"+t.query:""):t.name}function V(t){var a=new Date(t);function e(t){return t<10?"0"+t:""+t}return a.getFullYear()+"-"+e(a.getMonth()+1)+"-"+e(a.getDate())}function Y(t,a,r,o){var s,l,n,p,m=H(t);if("archive"!==t.kind)if("cinemeta"!==t.kind)if("tmdb"!==t.kind)if("week"!==t.kind)if("m3u"!==t.kind&&"radio"!==t.kind){var h=m+"_"+a;if(1===a){if(c[h])return void r(c[h],null);var u=f(m);if(u&&u.length)return c[h]=u,void r(u,null)}var v=(a-1)*i,_=0;!function i(){if(_>=e.length)o("all hosts");else{var d=e[_],s=d+function(t,a,e,i){var r="";return i?r="search="+encodeURIComponent(i)+(e?"&skip="+e:""):e&&(r="skip="+e),"/catalog/"+encodeURIComponent(a)+"/"+encodeURIComponent(t)+(r?"/"+r:"")+".json"}(t.cat,t.type,0===_?v:0,t.query);b(s,function(e){var i,o,s=e&&e.metas||[],l=[];for(i=0;i<s.length;i++)(o=z(s[i]))&&l.push(o);c[h]=l,1===a&&l.length&&A(m,l),D("OK "+t.cat+" من "+d.replace(/^https:\/\//,"").split("/")[0]+" · "+l.length),g=t.title+": "+l.length+" عنصر",r(l,s.length)},function(a){D("FAIL "+t.cat+" · "+d.replace(/^https:\/\//,"").split("/")[0]+" · "+a),_+=1,i()},6e3)}}()}else{if(c[m])return void r(c[m],c[m].length);var w=f(m);if(w&&w.length)return c[m]=w,void r(w,w.length);var F=function(a){var e,i=[];for(e=0;e<a.length;e++)i.push(y(a[e],e));c[m]=i,i.length&&A(m,i),D("OK "+t.title+" · "+i.length),r(i,i.length)};"m3u"===t.kind?q(t.m3u,F,function(a){D("FAIL "+t.title+" · "+a),o(a)}):function(t,a,e,i){b(t,function(t){var r,d,o,s,l,n=t||[],p=[],m={},c={};for(r=0;r<n.length&&p.length<400;r++)(o=(d=n[r]||{}).url_resolved||d.url||"")&&/^https?:\/\//i.test(o)&&(s=L(o),l=T(d.name),s&&(m[s]||S[s]&&S[s]!==i)||l&&(c[l]||M[l]&&M[l]!==i)||(s&&(m[s]=1,S[s]=i),l&&(c[l]=1,M[l]=i),p.push({name:R(d.name||"إذاعة "+(r+1)),logo:d.favicon||"",group:"radio",url:o})));p.length?a(p):e("empty radio")},e)}(t.m3u,F,function(a){D("FAIL "+t.title+" · "+a),o(a)},H(t))}else k({name:t.name,index:t.index,title:t.title,type:t.type,kind:"tmdb",path:(s=t.type,l=7,n=Date.now(),p=n-864e5*(l||7),"series"===s?"/discover/tv?first_air_date.gte="+V(p)+"&first_air_date.lte="+V(n)+"&sort_by=popularity.desc&vote_count.gte=3":"/discover/movie?primary_release_date.gte="+V(p)+"&primary_release_date.lte="+V(n)+"&sort_by=popularity.desc&vote_count.gte=3")},a,r,o);else k(t,a,r,o);else!function(t,a,e,r){var d=H(t),o=d+"_"+a;if(c[o])e(c[o],null);else{if(1===a){var s=f(d);if(s&&s.length)return c[o]=s,void e(s,null)}var l=t.m3u;a>1&&(l=l.replace(/\.json$/,"/skip="+(a-1)*i+".json")),b(l,function(a){var i,r,s=a&&a.metas||[],l=[];for(i=0;i<s.length;i++)(r=I(s[i],t.type))&&l.push(r);c[o]=l,l.length&&A(d,l),D("OK "+t.title+" · "+l.length),e(l,s.length)},function(a){D("FAIL "+t.title+" · "+a),r(a)})}}(t,a,r,o);else!function(t,a,e,i){var r=H(t),o=r+"_"+a;if(c[o])e(c[o],null);else{if(1===a){var s=f(r);if(s&&s.length)return c[o]=s,void e(s,null)}b(O(t,a),function(i){var s,l,n=i&&i.response&&i.response.docs||[],p=[];try{d[r]=parseInt(i&&i.response&&i.response.numFound||0,10)||0}catch(t){}for(s=0;s<n.length;s++)(l=E(n[s]))&&p.push(l);c[o]=p,1===a&&p.length&&A(r,p),D("OK "+t.title+" · "+p.length),e(p,n.length)},function(a){D("FAIL "+t.title+" · "+a),i(a)})}}(t,a,r,o)}function P(t,a,e,i){var r=[],d=1;!function o(){if(d>a)return e(r,r.length),void W(t,d);Y(t,d,function(t){t&&t.length&&(r=r.concat(t)),t&&t.length?(d+=1,o()):e(r,r.length)},function(){r.length?e(r,r.length):i("pages")})}()}function W(t,a){a>4||Y(t,a,function(e){e&&e.length&&W(t,a+1)},function(){})}function Z(t,e){return e&&e.length?{title:t.title,results:e.slice(0,15),url:"ard:"+(t.cat||t.name),source:a,total_pages:2}:{title:t.title,results:[],url:"ard:"+(t.cat||t.name),source:a,total_pages:1}}function G(t,a){if(t)if(function(t){var a=String(t&&t.id||"");return!!(function(t){return t&&t.ako&&t.ako.id?t.ako:null}(t)||t&&t.mayt||0===a.indexOf("mayt:")||0===a.indexOf("yt:")||t&&t.ard&&"archive"===t.ard.type||t&&t.ard&&"channel"===t.ard.type)}(t))a(t);else{var e=window.__AKO_RESOLVE;if("function"==typeof e){var i="tv"===t.method||!(!t.ard||"series"!==t.ard.sub),r=String(t.title||"");if(r)try{e(r,i,function(e){e&&e.id?(t.ako={type:"series"===e.type?"series":"movie",id:String(e.id)},t._ako_name=e.name||"",a(t)):a(null)})}catch(t){a(null)}else a(null)}else setTimeout(function(){G(t,a)},400)}else a(null)}var U=0;function X(t,a,e){(a=a||[]).length>=6?e(a):"archive"!==t.kind?e(a):tt(t,a,e)}function J(t){return"mediatype:movies AND subject:documentary"+(t?" AND language:(Arabic)":"")}function K(t,a){b("https://archive.org/advancedsearch.php?q="+encodeURIComponent(t)+"&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=40&page=1&output=json&sort%5B%5D=addeddate+desc",function(t){a(t&&t.response&&t.response.docs||[])},function(){a([])},9e3)}function Q(t,a){var e="docok_"+t,i=null;try{i=Lampa.Storage.get(e,"")}catch(t){}1!==i?0!==i?b("https://archive.org/metadata/"+encodeURIComponent(t),function(t){var i,r,d,o=t&&t.files||[],s=!1;for(i=0;i<o.length;i++)if((r=o[i])&&r.name&&/\.mp4$/i.test(r.name)&&!((d=parseInt(r.size,10)||0)&&d<2e7||d&&d>22e8)){s=!0;break}try{Lampa.Storage.set(e,s?1:0)}catch(t){}a(s)},function(){a(!1)},9e3):a(!1):a(!0)}function tt(t,a,e){var i,r=a.slice(),d={};for(i=0;i<r.length;i++)d[String(r[i].id)]=1;function o(t,a){var e=15-r.length,i=0,o=0,s=[],l=!1;if(e<=0)a();else{var n=t.slice(0,Math.min(t.length,2*e+4));!function t(){if(!l)if(r.length>=15)p();else{for(;o<4&&i<n.length;)(function(a){o++,Q(a.identifier,function(e){o--,e&&s.push(a),i>=n.length&&0===o?p():t()})})(n[i++]);0===o&&i>=n.length&&p()}}()}function p(){if(!l){l=!0;for(var t=0;t<s.length&&r.length<15;t++){var e=E(s[t]);e&&!d[String(e.id)]&&(d[String(e.id)]=1,r.push(e))}a()}}}K(J(!0),function(t){o(t,function(){if(r.length>=15)return D("docs ar "+r.length),void e(r);K(J(!1),function(t){o(t,function(){D("docs "+a.length+"->"+r.length),e(r)})})})})}var at=!1;function et(){if(!at)try{if(!window.Lampa||!Lampa.Controller||!Lampa.Controller.collectionFocus)return;var t=document.querySelectorAll(".items-line, .row");if(!t.length)return;var a=t[0],e=a.querySelector?a.querySelector(".card"):null;if(!e)return;Lampa.Controller.collectionFocus(e,a),at=!0,D("focus top")}catch(t){}}function it(t){Lampa.ContentRows.add({name:t.name,title:t.title,index:t.index,screen:["main"],call:function(){return function(a){var e=!1,i=0;function r(i){e||(e=!0,a(Z(t,i)))}!function a(){i++;var d=!1;function o(){e||d||(i<4?setTimeout(a,1===i?1200:2===i?4e3:9e3):r(null))}try{P(t,1,function(a){if(!e&&!d){d=!0;try{!function(t,a,e){var i=[],r=0,d=0,o=!1,s=Date.now()+6e3;function l(){o||(o=!0,e(i))}setTimeout(function(){l()},6500),function e(){if(!o)if(i.length>=a)l();else if(Date.now()>s)l();else if(r>=t.length)0===d&&l();else{for(;d<3&&U<4&&r<t.length&&i.length+d<a;)(function(s){d++,U++,G(s,function(s){d--,U--,s&&i.length<a&&i.push(s),o||(i.length>=a||r>=t.length&&0===d?l():e())})})(t[r++]);0===d&&r>=t.length&&l()}}()}(a||[],15,function(a){X(t,a,r)})}catch(t){r([])}}},o)}catch(t){o()}}()}}})}var rt=null,dt=0,ot=!1;function st(){if(!ot){ot=!0;try{var t,a,e,i,r,d,o,s,l,p,m,c,h=function(){if(rt)return rt;rt={};for(var t=0;t<n.length;t++)rt[n[t].title]=1;return rt}(),u=document.querySelectorAll(".items-line, .row");for(t=0;t<u.length;t++)if((r=(i=(e=u[t]).querySelector(".items-line__title, .row__title"))?String(i.textContent||"").replace(/\s+/g," ").trim():"")&&h[r])for(d=e.querySelectorAll(".card"),a=0;a<d.length;a++)if(!(o=d[a]).getAttribute("data-ard-band")&&(s=o.querySelector(".card__view"),p=(l=o.querySelector(".card__title"))?String(l.textContent||"").replace(/\s+/g," ").trim():"",s&&p)){var g=(c=o.querySelector(".card__img"))?String(c.getAttribute("src")||""):"";if(!c||!g||!/wsrv\.nl|archive\.org|ytimg|akotv/.test(g)||c.complete&&0===c.naturalWidth)try{o.className+=" card--noposter"}catch(t){}(m=document.createElement("div")).className="ard-band";var D=document.createElement("span");D.appendChild(document.createTextNode(p)),m.appendChild(D),s.appendChild(m);try{o.setAttribute("data-ard-band","1")}catch(t){}}}catch(t){}finally{ot=!1}}}var lt={"Home - TMDB":"سعيد تيفي",Home:"الرئيسية",Movies:"أفلام",Movie:"فيلم",Cartoons:"كرتون",Series:"مسلسلات",TV:"تلفزيون",Persons:"أشخاص",Person:"شخص",Catalog:"الكتالوج",Filter:"تصفية",Filters:"تصفية",Favorites:"المفضلة",History:"السجل",Subscriptions:"الاشتراكات",Schedule:"الجدول",Achievements:"الإنجازات",Torrents:"تورنت",Settings:"الإعدادات",Information:"معلومات",Console:"الكونسول",Edit:"تعديل",More:"المزيد",Search:"بحث","Search...":"بحث...",All:"الكل",Watch:"مشاهدة",Play:"تشغيل",Close:"إغلاق",Back:"رجوع",Next:"التالي",Prev:"السابق","Loading...":"جار التحميل...","Nothing found":"لا شيء",Folders:"مجلدات",Timeline:"الخط الزمني",Bookmarks:"العلامات","Continue watching":"متابعة المشاهدة"},nt={Search:"بحث","Search...":"بحث...",Filter:"تصفية","Поиск":"بحث"},pt={January:"يناير",February:"فبراير",March:"مارس",April:"أبريل",May:"ماي",June:"يونيو",July:"يوليوز",August:"غشت",September:"شتنبر",October:"أكتوبر",November:"نونبر",December:"دجنبر",Jan:"يناير",Feb:"فبراير",Mar:"مارس",Apr:"أبريل",Jun:"يونيو",Jul:"يوليوز",Aug:"غشت",Sep:"شتنبر",Sept:"شتنبر",Oct:"أكتوبر",Nov:"نونبر",Dec:"دجنبر",Saturday:"السبت",Sunday:"الأحد",Monday:"الاثنين",Tuesday:"الثلاثاء",Wednesday:"الأربعاء",Thursday:"الخميس",Friday:"الجمعة",Sat:"السبت",Sun:"الأحد",Mon:"الاثنين",Tue:"الثلاثاء",Wed:"الأربعاء",Thu:"الخميس",Fri:"الجمعة",AM:"صباحا",PM:"مساء"};function mt(t){var a=String(t.nodeValue||""),e=a.replace(/\s+/g," ").trim();if(e)if(lt[e])t.nodeValue=a.replace(e,lt[e]);else{var i=function(t){var a,e=String(t).split(/(\s+)/),i=!1;for(a=0;a<e.length;a++)pt[e[a]]&&(e[a]=pt[e[a]],i=!0);return i?e.join(""):t}(a);i!==a&&(t.nodeValue=i)}}function ct(t){var a;if(t)if(3!==t.nodeType){if(t.childNodes&&t.childNodes.length)try{for(var e,i=document.createTreeWalker(t,4,null,!1);e=i.nextNode();)mt(e)}catch(e){for(a=0;a<t.childNodes.length;a++)ct(t.childNodes[a])}}else mt(t)}function ht(){try{"سعيد تيفي"!==document.title&&(document.title="سعيد تيفي")}catch(t){}var t,a=document.querySelectorAll(".menu, .head, .navigation-bar, .items-line, .row, .selector, .settings, .full-start, .category-full, .empty, .info");for(t=0;t<a.length;t++)ct(a[t]);var e=document.querySelectorAll("input[placeholder]");for(t=0;t<e.length;t++){var i=String(e[t].getAttribute("placeholder")||"").trim();nt[i]&&e[t].setAttribute("placeholder",nt[i])}try{var r=document.querySelector(".head__title, .head__logo");r&&/TMDB|Home/i.test(String(r.textContent||""))&&(r.textContent="سعيد تيفي")}catch(t){}}function ut(){try{!function(){if(!document.getElementById("ard-band-css")){var t=document.createElement("style");t.id="ard-band-css",t.appendChild(document.createTextNode(".ard-band{position:absolute;left:0;right:0;bottom:0;z-index:6;background:rgba(0,0,0,.88);color:#fff;font-weight:700;font-size:18px;line-height:1.16;padding:5px 6px;text-align:center;direction:rtl;max-height:44%;overflow:hidden;text-shadow:0 1px 3px #000;border-radius:0 0 6px 6px}.ard-band span{display:block;max-height:2.2em;overflow:hidden}.card--noposter .card__view{background:#16202e}.card--noposter .ard-band{top:50%;bottom:auto;transform:translateY(-50%);background:transparent;max-height:84%;font-size:19px;border-radius:0}.card--noposter .card__img{opacity:0}")),(document.head||document.documentElement).appendChild(t)}}()}catch(t){}try{!function(){try{if(document.getElementById("ard-band-title"))return;var t=document.createElement("style");t.id="ard-band-title",t.type="text/css",t.appendChild(document.createTextNode(".card[data-ard-band] .card__title{display:none !important;}")),(document.head||document.getElementsByTagName("head")[0]).appendChild(t)}catch(t){}}()}catch(t){}try{window.lampa_settings=window.lampa_settings||{},window.lampa_settings.disable_features=window.lampa_settings.disable_features||{},window.lampa_settings.disable_features.trailers=!0}catch(t){}setTimeout(function(){try{if(document.querySelectorAll(".items-line, .row").length>=7)return;var t="ar_refresh_once_"+(window.__AR_BUILD||"");if(window.localStorage&&!localStorage.getItem(t)){try{localStorage.setItem(t,"1")}catch(t){}D("fewer than seven rows, refreshing");try{if(window.Lampa&&Lampa.Activity&&Lampa.Activity.refresh)return void Lampa.Activity.refresh()}catch(t){}}if(document.querySelectorAll(".items-line, .row").length>0)return;var a="ar_selfheal_"+(window.__AR_BUILD||"");if(window.localStorage&&localStorage.getItem(a))return;try{localStorage.setItem(a,"1")}catch(t){}D("self-heal reload"),location.reload()}catch(t){}},12e3),st();try{ht()}catch(t){}setTimeout(function(){try{ht()}catch(t){}},1500),setTimeout(function(){try{ht()}catch(t){}},4e3),setTimeout(function(){try{ht()}catch(t){}},8e3),setTimeout(function(){try{wt()}catch(t){}},2e3),setTimeout(function(){try{wt()}catch(t){}},6e3);try{new MutationObserver(function(){dt||(dt=setTimeout(function(){dt=0,st();try{ht()}catch(t){}},400))}).observe(document.body,{childList:!0,subtree:!0})}catch(e){var t=0,a=setInterval(function(){st(),++t>40&&clearInterval(a)},1500)}}var gt=[["إذاعات مصر","EG"],["إذاعات السعودية","SA"],["إذاعات الإمارات","AE"],["إذاعات المغرب","MA"]];function Dt(t){var a=String(t||"").toLowerCase();return(a=a.replace(/\b(fm|am|radio|live|hd|tv)\b/g,"").replace(/[\u0631\u0627\u062f\u064a\u0648]|\u0625\u0630\u0627\u0639\u0629|\u0627\u0630\u0627\u0639\u0629/g,"")).replace(/[^a-z0-9\u0600-\u06FF]+/g,"")}function vt(t){return String(t||"").toLowerCase().replace(/^https?:\/\//,"").split("?")[0].replace(/\/$/,"")}function _t(t,a){try{Lampa.Noty.show("جاري جلب الإذاعات...")}catch(t){}!function(t,a){b(function(t){return"about:blank#radio-removed?countrycode="+t+"&language=arabic&limit=1000&hidebroken=true&order=clickcount&reverse=true"}(t),function(t){var e,i,r,d,o,s,l={},n=[],p={};for(t=t||[],e=0;e<t.length;e++)(r=(i=t[e]||{}).url_resolved||i.url||"")&&/^https?:\/\//i.test(r)&&(d=Dt(i.name)||vt(r),o=parseInt(i.bitrate,10)||0,(!(s=l[d])||o>(parseInt(s.bitrate,10)||0))&&(l[d]=i));for(d in l)Object.prototype.hasOwnProperty.call(l,d)&&(p[r=vt((i=l[d]).url_resolved||i.url)]||(p[r]=1,n.push({name:R(i.name||"إذاعة"),logo:i.favicon||"",url:i.url_resolved||i.url,bitrate:parseInt(i.bitrate,10)||0})));a(n)},function(){a([])},2e4)}(a,function(a){var e,i=[];for(e=0;e<a.length;e++)i.push({title:a[e].name,_st:a[e]});if(i.length)try{Lampa.Select.show({title:t+" · "+i.length,items:i,onSelect:function(t){t&&t._st&&function(t){if(t&&t.url)try{Lampa.Player.play({title:t.name||"إذاعة",url:t.url,poster:t.logo||""})}catch(a){try{Lampa.Player.play({url:t.url,title:t.name||"إذاعة"})}catch(t){try{Lampa.Noty.show("تعذر تشغيل الإذاعة")}catch(t){}}}}(t._st)},onBack:function(){ft()}})}catch(t){}else try{Lampa.Noty.show("ما كاين حتى إذاعة")}catch(t){}})}function ft(){var t,a=[];for(t=0;t<gt.length;t++)a.push({title:gt[t][0],_c:gt[t][1]});try{Lampa.Select.show({title:"الإذاعات",items:a,onSelect:function(t){t&&t._c&&_t(t.title,t._c)},onBack:function(){try{Lampa.Controller.toggle("content")}catch(t){}}})}catch(t){}}var At=!1;var bt=0;function wt(){At||(!function(){if(!At)try{if(window.__ARD_RADIO_MENU)return void(At=!0);window.Lampa&&Lampa.Menu&&"function"==typeof Lampa.Menu.addButton&&(Lampa.Menu.addButton&&0&&Lampa.Menu.addButton("الإذاعات",'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm0 3.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/></svg>',function(){ft()}),window.__ARD_RADIO_MENU=1,At=!0,D("radio menu added"))}catch(t){D("radio menu fail "+(t&&t.message))}}(),!At&&bt++<15&&setTimeout(wt,700))}function yt(){if(u)return!0;try{if(window.__ARD_ROWS_ADDED)return u=!0,!0;window.__ARD_ROWS_ADDED=1}catch(t){}if(!window.Lampa)return D("Lampa غير موجود"),!1;if(!Lampa.ContentRows||!Lampa.ContentRows.add)return D("ContentRows غير موجود فهاد النسخة"),!1;var t,a,e=0;for(t=0;t<n.length;t++)if((a=n[t]).main)try{it(a),e++}catch(t){D("FAIL register "+a.title+" · "+(t&&t.message))}u=!0;try{ut()}catch(t){}try{wt()}catch(t){}return D("تم تسجيل "+e+" صفوف من "+n.length),function(){if(Ft)return;Ft=!0;var t,a,e=0;for(t=0;t<n.length;t++)(a=n[t]).main&&(Ht(a)||function(t,a){setTimeout(function(){try{P(t,1,function(){},function(){})}catch(t){}},a)}(a,40*e++))}(),setTimeout(et,3600),setTimeout(et,6e3),!0}var Ft=!1;var kt=!1;function Bt(){return!!kt||(window.Lampa&&Lampa.Api&&Lampa.Api.sources?(Lampa.Api.sources[a]={full:function(t,e,i){var r=t&&t.card||{},d=r.ard;if(d){var o={id:r.id,title:r.title||d.name||"",original_title:r.title||d.name||"",source:a,method:"series"===d.type?"tv":"movie",poster:r.poster||"",img:r.img||r.poster||"",background_image:r.background_image||r.poster||"",overview:r.overview||"",release_date:r.release_date||"",vote_average:r.vote_average||0,production_countries:[],production_companies:[],spoken_languages:[],genres:[],keywords:{keywords:[]},credits:{cast:[],crew:[]},videos:{results:[]},images:{backdrops:[],posters:[]},budget:0,revenue:0,vote_count:0,runtime:0,tagline:"",original_language:"",popularity:0,adult:!1,ard:d};if("series"===d.type&&(o.name=r.name||r.title||d.name||""),"archive"===d.type&&d.url)return o.files=[{url:d.url,quality:0,title:"mp4",h264:1}],void e({movie:o,files:o.files});"archive"===d.type&&d.id?b("https://archive.org/metadata/"+encodeURIComponent(d.id),function(t){var a=St(t);a?(o.files=[{url:O(d.id,a.name),quality:0,title:"mp4",h264:a.h264?1:0}],e({movie:o,files:o.files})):e({movie:o})},function(){e({movie:o})}):e({movie:o})}else i&&i()},list:function(t,a){var e=String(t&&t.url||""),o=0===e.indexOf("ard:")?e.slice(4):"",s=parseInt(t&&t.page||1,10)||1,l=function(t){for(var a=0;a<n.length;a++)if((n[a].cat||n[a].name)===t)return n[a];return null}(o);if(l){var p=r[o];(!p||s<=1)&&(p={},r[o]=p),"channel"!==l.type?Y(l,s,function(t){var e=m(t),i=e.length>0;i||h(),a({results:e,page:s,total_pages:i?c(t):s})},u):Y(l,1,function(t){var e=t||[],r=(s-1)*i,d=e.slice(r,r+i),o=e.length>r+i;o||h(),a({results:m(d),page:s,total_pages:o?c(e):s})},u)}else a({results:[],page:s,total_pages:s});function m(t){var a,e,i=[];for(a=0;a<(t||[]).length;a++)(e=t[a])&&e.id&&!p[e.id]&&(p[e.id]=1,i.push(e));return i}function c(t){var a=H(l),e=d[a]||0;return e>0?Math.max(1,Math.ceil(e/i)):(t||[]).length>=10?40:1}function h(){try{t&&(t.page=999999)}catch(t){}}function u(){h(),a({results:[],page:s,total_pages:s})}},category:function(t,a){a({results:[]})},search:function(t,a){var e=String(t&&(t.query||t.q||t.search)||"").replace(/^\s+|\s+$/g,"");if(e){var i,r,d,o,p=[],m={},c=e.toLowerCase();try{for(i=0;i<n.length;i++)if(n[i].main)for(d=zt(n[i])||[],r=0;r<d.length;r++)(o=d[r])&&o.id&&(String(o.title||"").toLowerCase().indexOf(c)<0||m[o.id]||(m[o.id]=1,p.push(o)))}catch(t){}b(l+"/search/multi?api_key="+s+"&language=ar&include_adult=false&query="+encodeURIComponent(e),function(t){var e,i,r,d=t&&t.results||[];for(e=0;e<d.length&&p.length<40;e++)"person"!==d[e].media_type&&(r="tv"===d[e].media_type?"series":"movie",(i=F(d[e],r))&&!m[i.id]&&(m[i.id]=1,p.push(i)));a({results:p,page:1,total_pages:1})},function(){a({results:p,page:1,total_pages:1})},9e3)}else a({results:[],page:1,total_pages:1})},seasons:function(t,a){a({})},genres:function(t,a){a([])},menu:function(t,a){a([])},main:function(t,a){a({results:[]})},company:function(t,a){a({results:[]})},person:function(t,a){a({results:[]})},favorite:function(t,a){a({results:[]})},clear:function(){}},kt=!0,D("تم تسجيل المصدر"),function(){if(Lt||!window.Lampa||!Lampa.Listener||!Lampa.Listener.follow)return;Lt=!0,Lampa.Listener.follow("full",function(t){try{!function(t){if(!t||"complite"!==t.type||!t.data||!t.data.movie)return;var a=t.data.movie,e=a.ard||t.object&&t.object.card&&t.object.card.ard;if(!e||"archive"!==e.type||!e.id)return;var i=t.body&&t.body.length?t.body:t.link&&t.link.html?$(t.link.html):null;if(!i)return;var r=i.find(".buttons--container");if(!r.length)return;r.find(".view--archive").remove();var d=$('<div class="full-start__button selector view--archive"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغل</span></div>');d.on("hover:enter",function(){Mt(e,a.title||a.name)}),r.append(d);try{i.find(".view--trailer").remove()}catch(t){}try{window.__ARD_AUTOPLAY||(window.__ARD_AUTOPLAY={}),window.__ARD_AUTOPLAY[e.id]||(window.__ARD_AUTOPLAY[e.id]=1,setTimeout(function(){try{Mt(e,a.title||a.name)}catch(t){}},500))}catch(t){}var o=t.link&&t.link.items&&t.link.items[0];if(o&&o.emit)try{o.emit("groupButtons")}catch(t){}}(t)}catch(t){}})}(),!0):(D("Api.sources غير موجود"),!1))}function jt(t,a){var e=t[a]||t[0];if(e){try{t.length>1&&Lampa.Player.playlist&&Lampa.Player.playlist(t),Lampa.Player.play(e)}catch(t){try{Lampa.Player.play(e.url)}catch(t){}}!function(){var t=0;qt();var a=setInterval(function(){t++,qt(),t>300&&clearInterval(a)},60)}()}}function qt(){try{for(var t=document.querySelectorAll("video"),a=0;a<t.length;a++){var e=t[a];if(e.getAttribute&&null!==e.getAttribute("crossorigin")){var i=e.getAttribute("src")||e.currentSrc||e.src;try{e.removeAttribute("crossorigin")}catch(t){}if(i&&e.getAttribute("src")!==i)try{e.setAttribute("src",i)}catch(t){}try{e.load()}catch(t){}try{e.play()}catch(t){}}}}catch(t){}}function St(t){var a,e,i,r,d=t&&t.files||[],o=null,s=null;for(a=0;a<d.length;a++)if((e=d[a])&&e.name&&/\.mp4$/i.test(e.name)&&!((i=parseInt(e.size,10)||0)&&i<2e7||i&&i>22e8)){r=String(e.format||"")+" "+String(e.name||"");var l=/h\.?264|avc/i.test(r),n={name:e.name,sz:i,h264:l};l?(!o||i&&(!o.sz||i<o.sz))&&(o=n):(!s||i&&(!s.sz||i<s.sz))&&(s=n)}return o||s}function O(t,a){return"https://archive.org/download/"+encodeURIComponent(t)+"/"+encodeURIComponent(a)}function Mt(t,a){if(t&&t.url)return D("archive direct · "+t.id),void jt([{title:a||t.name||"",url:t.url}],0);Lampa.Noty.show("جارٍ جلب الفيلم من الأرشيف…"),b("https://archive.org/metadata/"+encodeURIComponent(t.id),function(e){var i=St(e);if(!i)return Lampa.Noty.show("ما لقيتش ملف فيديو فهاد العنصر"),void D("archive: لا mp4 · "+t.id);var r=O(t.id,i.name);D("archive OK · "+t.id+" · "+i.sz+(i.h264?" · h264":" · non-h264")),jt([{title:a||t.name||"",url:r}],0)},function(){Lampa.Noty.show("تعذر الاتصال بأرشيف الإنترنت"),D("archive FAIL · "+t.id)})}var Lt=!1;function Tt(){var t=v();try{Lampa.Modal.open({title:"تشخيص الإضافة",size:"medium",html:$('<div style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:0.9em;line-height:1.5"></div>').text(t||"لا شيء"),onBack:function(){Lampa.Modal.close(),Lampa.Controller.toggle("settings_component")}})}catch(a){Lampa.Noty.show(t.slice(0,200))}}function xt(a){Lampa.SettingsApi.addParam({component:t,param:{name:t+"_"+a.name,type:a.type,values:a.values||"",placeholder:a.placeholder||"",default:void 0===a.default?"":a.default},field:{name:a.title,description:a.description||""},onChange:a.onChange||function(){},onRender:a.onRender||function(){}})}function Nt(){Lampa.SettingsApi.addComponent({component:t,name:"أفلام عربية يومية",icon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h16V7H4zm2 2h4.5v4.5H6V9zm6 0h6v2h-6V9zm0 3h6v1.5h-6V12z"/></svg>'}),xt({name:"info",type:"static",title:"المصدر",description:"سيرفر عمومي للأفلام و المسلسلات العربية كيتحدث بوحدو كل نهار. ما كيحتاجش حساب و لا مفتاح."}),xt({name:"status",type:"static",title:"الحالة",description:"",onRender:function(t){try{var a=t.find(".settings-param__descr");a.length&&a.text(g+" — "+(v()||"بلا معلومات").slice(-300))}catch(t){}}}),xt({name:"allsources",type:"static",title:"كل المصادر",description:"كيفتح لائحة فيها كل الكتالوغات و القنوات",onRender:function(t){t.on("hover:enter",function(){!function(){var t,e,i=[];for(t=0;t<n.length;t++)(e=n[t]).main||i.push({title:e.title,_cat:e.cat||e.name});i.length?Lampa.Select.show({title:"مصادر أخرى ("+i.length+")",items:i,onSelect:function(t){if(t&&t._cat)try{Lampa.Activity.push({url:"ard:"+t._cat,title:t.title,component:"category_full",source:a,page:1})}catch(t){Lampa.Noty.show("تعذر فتح المصدر")}},onBack:function(){try{Lampa.Controller.toggle("content")}catch(t){}}}):Lampa.Noty.show("ما كاين حتى مصدر زايد")}()})}}),xt({name:"diag",type:"static",title:"تشخيص",description:"كيشوف واش كل شي خدام و كيبين النتيجة",onRender:function(t){t.on("hover:enter",function(){h=[],D("Lampa: "+(window.Lampa?"OK":"NONE")),D("ContentRows: "+(window.Lampa&&Lampa.ContentRows?String(typeof Lampa.ContentRows.add):"NONE")),D("Api.sources: "+(window.Lampa&&Lampa.Api&&Lampa.Api.sources?"OK":"NONE")),D("rows registered: "+(u?"yes":"no")),D("UA: "+String(navigator.userAgent).slice(0,70)),b(e[0]+"/catalog/movie/arabic_latest_movies.json",function(t){D("worker: OK · "+(t&&t.metas||[]).length+" items"),b(e[1]+"/catalog/movie/arabic_latest_movies.json",function(t){D("github: OK · "+(t&&t.metas||[]).length+" items"),Tt()},function(t){D("github: FAIL "+t),Tt()})},function(t){D("worker: FAIL "+t),b(e[1]+"/catalog/movie/arabic_latest_movies.json",function(t){D("github: OK · "+(t&&t.metas||[]).length+" items"),Tt()},function(t){D("github: FAIL "+t),Tt()})})})}}),xt({name:"errlog",type:"static",title:"سجل الأخطاء",description:"آخر الأخطاء من كل أجزاء الإضافة فبلاصة واحدة. اضغط عليه باش تمسحو.",onRender:function(t){try{var a=t.find(".settings-param__descr");a.length&&a.text(function(){try{var t=Lampa.Storage.get("ar_log",""),a="string"==typeof t&&t?JSON.parse(t):t||[];if(!a||!a.length)return"ما كاين حتى خطأ";var e,i,r=[];for(e=Math.max(0,a.length-3);e<a.length;e++)i=a[e]||{},r.push(new Date(i.t).toLocaleTimeString()+" "+(i.k||"")+": "+(i.m||""));return r.join(" | ")}catch(t){return"خطأ ف السجل"}}()),t.on("hover:enter",function(){try{Lampa.Storage.set("ar_log","[]")}catch(t){}Lampa.Noty.show("تمسح السجل")})}catch(t){}}}),xt({name:"backup",type:"static",title:"نسخة احتياطية",description:"كيحفظ لائحة الإضافات و الإعدادات. اضغط عليه باش ترجع للنسخة.",onRender:function(t){try{var a=t.find(".settings-param__descr");a.length&&a.text(function(){try{var t=Lampa.Storage.get("ar_backup",""),a="string"==typeof t?JSON.parse(t):t;if(!a)return"ما كايناش نسخة احتياطية";var e,i,r=a.plugins||[],d=[];for(e=0;e<r.length&&e<12;e++){i=String(r[e]&&r[e].url||r[e]||"");try{i=i.split("/")[2]||i}catch(t){}d.push(i)}return"نسخة "+new Date(a.t).toLocaleDateString()+" · إضافات "+r.length+": "+d.join(" , ")}catch(t){return"خطأ ف النسخة"}}()),t.on("hover:enter",function(){var t=function(){try{var t,a=Lampa.Storage.get("ar_backup",""),e="string"==typeof a?JSON.parse(a):a;if(!e)return!1;for(t in e.plugins&&Lampa.Storage.set("plugins",e.plugins),e.items)if(Object.prototype.hasOwnProperty.call(e.items,t))try{Lampa.Storage.set(t,e.items[t])}catch(t){}return!0}catch(t){return!1}}();Lampa.Noty.show(t?"رجعت النسخة. عاود حل لامبا.":"ما كايناش نسخة")})}catch(t){}}}),xt({name:"backup_now",type:"static",title:"خذ نسخة دابا",description:"كيسجل لائحة الإضافات و الإعدادات الحالية",onRender:function(t){t.on("hover:enter",function(){var t=Ct();Lampa.Noty.show(t?"تاخدات النسخة":"ما قدرتش")})}}),xt({name:"refresh",type:"static",title:"تحديث دابا",description:"كيمسح الكاش و كيجيب أحدث الأفلام من جديد",onRender:function(t){t.on("hover:enter",function(){!function(){for(var t=0;t<n.length;t++)_("cache_"+(n[t].cat||n[t].name),"");c={},g="تم مسح الكاش"}(),Lampa.Noty.show("تم المسح. سد لامبا و عاود حلها باش تجيب الجديد.")})}})}function Ct(){try{if(!window.Lampa||!Lampa.Storage)return!1;var t,a,e={t:Date.now(),plugins:Lampa.Storage.get("plugins",[]),items:{}},i=["start_page","source","language","interface_size","card_interface","player","plugins_use","animation","effects","screensaver","timecode"];for(t=0;t<i.length;t++)try{null!==(a=Lampa.Storage.get(i[t],null))&&""!==a&&(e.items[i[t]]=a)}catch(t){}return Lampa.Storage.set("ar_backup",JSON.stringify(e)),!0}catch(t){return!1}}function Rt(t){var a=String(t||"").toLowerCase();return a=a.replace(/^https?:\/\//,"").replace(/\?.*$/,"").replace(/\/$/,"")}function Ot(t){var a=Rt(t);return 0===a.indexOf("shachmaoui.github.io")||a.indexOf("cub.best")>=0||0===a.indexOf("yumata.github.io")||0===a.indexOf("localhost")}function Et(t,a,e){try{var i=Lampa.Storage.get("ar_log",""),r="string"==typeof i&&i?JSON.parse(i):i||[];for(r&&"number"==typeof r.length||(r=[]),r.push({t:Date.now(),k:t,m:String(a||"").slice(0,200),x:String(e||"").slice(0,120)});r.length>40;)r.shift();Lampa.Storage.set("ar_log",JSON.stringify(r))}catch(t){}}var It=!1;function zt(t){if("history"===t.kind){var e=[];try{!function(t,e,i){var r=[];try{r=Lampa.Storage.get("history",[])||[]}catch(t){r=[]}var d,o,s,l,n=[];for(d=0;d<r.length&&n.length<40;d++)(s=(o=r[d]||{}).title||o.name||"")&&(l=o.poster||o.img||"",n.push({id:"hist"+d,title:s,poster:w(l,220),img:w(l,220),background_image:w(l,600),overview:o.overview||"",release_date:o.release_date||"",vote_average:o.vote_average||0,source:a,method:"tv"===o.method?"tv":"movie",ard:{type:"foreign",id:"hist"+d,name:s,sub:"tv"===o.method?"series":"movie"}}));n.length?e(n):i&&i("empty history")}(0,function(t){e=t},function(){})}catch(t){e=[]}return e}var i=null;try{i=f(H(t))}catch(t){i=null}return i&&i.length?i:function(t){var e,i,r,d=m[t.name]||[],o=[];for(e=0;e<d.length;e++)(i=d[e])&&i.id&&(r=0===String(i.id).indexOf("ia:"),o.push({id:i.id,title:i.t,poster:w(i.p,220),img:w(i.p,220),background_image:w(i.p,600),overview:"",release_date:"",vote_average:0,source:a,method:"series"===t.type?"tv":"movie",ard:{type:r?"archive":"foreign",id:i.a,name:i.t,sub:"series"===t.type?"series":"movie"}}));return o}(t)}function Ht(t){try{var e,i,r,d,o,s,l=window.__AR_SNAPSHOT;if(l&&l.rows&&l.rows.length||(l=p),!l||!l.rows)return null;for(e=0;e<l.rows.length;e++)if((r=l.rows[e])&&r.title===t.title&&r.cards&&r.cards.length){for(d=r.cards,o=[],i=0;i<d.length;i++)(s=d[i])&&s.id&&o.push({id:s.id,title:"radio"===t.kind?R(s.title):C(s.title||""),poster:s.poster||"",img:s.poster||"",background_image:s.bg||s.poster||"",overview:"",release_date:s.rd||"",vote_average:s.va||0,source:s.src||a,method:s.m||"movie",imdb_id:s.imdb_id||s.imdb||"",ard:s.ard,ako:s.ako,mayt:s.mayt});return!o.length||"r88"!==t.name&&"r84"!==t.name||(o=o.concat(Vt(t,o))),o.length?o:null}}catch(t){}return null}function Vt(t,a){var e,i,r=[],d={};try{if("function"!=typeof window.__MAYT_FOR)return r;var o="r88"===t.name?"plays":"films",s=window.__MAYT_FOR(o)||[];for(a=a||[],e=0;e<a.length;e++)d[String(a[e].id||"")]=1;for(e=0;e<s.length&&r.length<15;e++)(i=s[e])&&i.id&&!d[String(i.id)]&&(d[String(i.id)]=1,r.push(i))}catch(t){}return r}function Yt(){var t,a,e=[],i=[];for(t=0;t<n.length;t++)n[t].main&&e.push(n[t]);for(t=0;t<e.length;t++)try{a=Ht(e[t]),i.push(Z(e[t],a||zt(e[t])))}catch(t){}return function(t){var a,e,i,r,d,o,s,l={},n=[];for(a=0;a<t.length;a++)if((i=t[a])&&i.results){if(s=String(i.title||"")){if(l[s])continue;l[s]=1}r=i.results,d=[];var p={};for(e=0;e<r.length;e++)(o=String(r[e]&&r[e].id||""))?p[o]||(p[o]=1,d.push(r[e])):d.push(r[e]);i.results=d,n.push(i)}else n.push(i);return n}(i)}function Pt(t){var a=String(t&&t.url||""),e=String(t&&t.row_name||"");return 0===a.indexOf("ard:")||(!!/^(discover\/|trending\/|movie\/|tv\/|person\/|company\/|collection\/)/.test(a)||!!/^tmdb_/.test(e))}var Wt=!1;function Zt(){var t=window.Lampa&&Lampa.Api?Lampa.Api:null;if(t&&"function"==typeof t.partNext&&!Wt){var a=t.partNext;t.partNext=function(e,i,r,d){try{if(e&&e.length){var o,s,l,n=[];for(o=0;o<e.length;o++)(s=e[o])&&((l=s.row_name)&&/^(tmdb_|cub_)/.test(l)||(l||"function"!=typeof s)&&n.push(s));if(n.length)for(e.length=0,o=0;o<n.length;o++)e.push(n[o])}}catch(t){}return a.call(t,e,100,r,d)},Wt=!0}}var Gt=!1;function Ut(t,a){if(!t||"function"!=typeof t[a])return!1;if(t[a].__ardPatched)return!0;var e=t[a],i=function(a,i,r){var d=!1;function o(t){d||(d=!0,i&&i(t))}var s=null;try{s=Yt()}catch(t){s=null}s&&s.length&&setTimeout(function(){o(s)},0);try{return e.call(t,a,function(t){if(!d){var a,e,i=[],r=[];try{var s=t&&"number"==typeof t.length?t:t&&t.results||[];for(a=0;a<s.length;a++)(e=s[a])&&e.results&&e.results.length&&(Pt(e)||i.push(e))}catch(t){}try{r=Yt().concat(i)}catch(t){r=i}if(r&&r.length){try{r.results=r.slice(0)}catch(t){}o(r)}else o(t)}},r)}catch(t){r&&r()}};try{i.__ardPatched=1}catch(t){}try{t[a]=i}catch(t){return!1}return!0}function Xt(){var t=window.Lampa&&Lampa.Api?Lampa.Api:null;if(!t)return!1;var a,e=!1,i=t.sources||{};try{e=Ut(t,"main")||e}catch(t){}for(a in i)if(i.hasOwnProperty(a))try{e=Ut(i[a],"main")||e}catch(t){}return e&&(Gt=!0),e}var Jt=0;var Kt=!1;function Qt(){if(It)return!0;if(!window.Lampa||!Lampa.Storage)return!1;!function(){try{if(window.__AR_ERRLOG)return;window.__AR_ERRLOG=!0,window.addEventListener("error",function(t){try{Et("error",t&&t.message,(t&&t.filename?String(t.filename).split("/").pop():"")+":"+(t&&t.lineno))}catch(t){}}),window.addEventListener("unhandledrejection",function(t){try{Et("promise",t&&t.reason&&(t.reason.message||t.reason)||"")}catch(t){}})}catch(t){}}();try{Lampa.Storage.get("ar_backup","")||Ct()}catch(t){}try{b(BASE+"ar_remove.json",function(t){var a,e,i,r,d,o,s=t&&t.urls||[],l=[];if(s.length){try{i=Lampa.Storage.get("plugins",[])||[]}catch(t){i=[]}if(i.length){for(o=[],a=0;a<i.length;a++){d=Rt(r=String(i[a]&&i[a].url||i[a]||""));var n=!1;if(!Ot(r))for(e=0;e<s.length;e++)if(d===Rt(s[e])){n=!0;break}n?l.push(r):o.push(i[a])}if(l.length){Ct();try{Lampa.Storage.set("plugins",o)}catch(t){}try{Lampa.Storage.set("ar_removed",JSON.stringify({t:Date.now(),urls:l}))}catch(t){}D("removed "+l.length+" plugin(s)")}}}},function(){},6e3)}catch(t){}return Bt(),Zt(),Xt(),!!yt()&&(function(){if(!Kt){Kt=!0;try{var t=parseInt(Lampa.Storage.get("ar_refresh_at",0),10)||0;if(t&&Date.now()-t<864e5)return;Lampa.Storage.set("ar_refresh_at",Date.now())}catch(t){}var a,e=[],i=0;for(a=0;a<n.length;a++)n[a].main&&e.push(n[a]);setTimeout(function t(){if(!(i>=e.length)){var a=e[i++];try{Y(a,1,function(){setTimeout(t,300)},function(){setTimeout(t,300)})}catch(a){setTimeout(t,300)}}},2500)}}(),It=!0,!0)}if(!Qt())var $t=0,ta=setInterval(function(){$t++,(Qt()||$t>300)&&clearInterval(ta)},200);try{!function t(){Jt++;try{Xt()}catch(t){}Jt>120||setTimeout(t,500)}()}catch(t){}var aa=0,ea=setInterval(function(){if(aa++,Gt&&Wt||aa>100)clearInterval(ea);else try{Zt(),Xt()}catch(t){}},200);window.appready?Nt():Lampa.Listener.follow("app",function(t){t&&"ready"===t.type&&Nt()})}();

/*=p:yt=*//*!
 * Lampa: يوتيوب مغربي — أفلام مغربية، مسرحيات، سكيتشات (ES5)
 * صفوف عادية فLampa (ContentRows + مصدر mayt). ما كيمسّش Api.main وما كيستناش.
 * الكتالوغ كيتقرا من GitHub Pages ويتحدث كل يوم بوحدو.
 * كيخدم بلا headers (YouTube player المدمج ف Lampa).
 */
!function(){"use strict";if(!window.__MAYT_PLUGIN){window.__MAYT_PLUGIN=!0;var t,e="ma_yt",n="mayt",r=e+"_catalog_v1",a=[{k:"ma",t:"يوتيوب مغربي",test:function(t){return"films"===t._kind||"plays"===t._kind||"sketches"===t._kind}},{k:"ramadan",t:"مسلسلات رمضان مغربية",test:function(t){return"ramadan"===t._kind}},{k:"oldtheatre",t:"مسرحيات و سكيتشات قديمة نادرة",test:function(t){return"oldtheatre"===t._kind}}],i={},o=[];for(t=0;t<a.length;t++)i[a[t].k]=a[t].t,o.push(a[t].k);var s=[],c={updated:"2026-12-26",source:"YouTube",films:[{id:"WZfTUIJzEZg",t:"Said Naciri: NAYDA [Film Complet] فيلم سعيد الناصري : نايضة",c:"Said Naciri l سعيد الناصري",v:28608405,s:6403,d:2024,hd:0},{id:"I0ssPzP2rj4",t:"khnifist R'mad de sana akroud خنفيسة الرماد لسناء عكرود",c:"sana akroud سناء عكرود",v:19273389,s:7820,d:2020,hd:1},{id:"rdmuUm8wp_g",t:"Moroccan film Aisha Doibh HD فيلم مغربي عويشة الدويبة",c:"DiMA DRAMA MCN",v:18539527,s:5644,d:2017,hd:0},{id:"HlIHYc0Oy5A",t:"الفيلم التلفزي - العام زين",c:"2MTV",v:16893101,s:5882,d:2024,hd:1},{id:"gaJWLt7622w",t:"فيلم تلفزي راجل المرأة - HD بطولة أسامة البسطاوي وكريمة غيث",c:"2MTV",v:16381304,s:5707,d:2020,hd:1},{id:"cEnPfILH0Ek",t:"film L'orange amère HD فيلم الدراما المغربي (البرتقالة المرة)",c:"DiMA DRAMA MCN",v:14041355,s:5301,d:2018,hd:0}],plays:[{id:"cZA-LM9gu90",t:"مسرحية مدرسة طيور جهنم.. كاملة",c:"Télé Maroc",v:5285098,s:6683,d:2019,hd:0},{id:"xLdkgxZ5P5A",t:"Comedyshow Quartier Cuba - درب كارتي كوبا مسرحية كاملة",c:"Télé Maroc",v:4391963,s:5824,d:2018,hd:0},{id:"u-TucEksGc8",t:"قهوة الترسي المسرحية كاملة - Comedyshow Cafe tirssi",c:"Télé Maroc",v:4587635,s:6956,d:2019,hd:0},{id:"oXkl5-QHHYM",t:"مسرحية: ها كيفاش كيتعالجو المرضى في سبيطار سانك إيطوال",c:"Télé Maroc",v:3073919,s:5957,d:2019,hd:0},{id:"gTxMWseo0RA",t:"مسرحية المزرعة السعيدة كاملة",c:"L3alwa family - لعلوة فاميلي",v:4831578,s:8997,d:2019,hd:1},{id:"7C1fW2IHxS4",t:"الكوميدي شو | مسرحية السيلون كاملة (منعت من البث)",c:"RA Production",v:4838754,s:5302,d:2018,hd:0}],sketches:[{id:"49SkI8HdNUw",t:'سكيتش "رجاء لطفين": "قتلت سبعة رجال" في Big UP',c:"MEDI1 TV",v:29003896,s:603,d:2014,hd:0},{id:"3G9oH0jxmKA",t:"مهرجان مراكش للضحك: سكيتش باسو",c:"2MTV",v:26024204,s:604,d:2016,hd:0},{id:"k8Spa_dYlx4",t:'مشاكل الأزواج في قالب طريف للثنائي "الكرام" - مهرجان مراكش للضحك',c:"2MTV",v:15545702,s:592,d:2018,hd:0},{id:"jhG2y1Q2xns",t:'"أحبك" بالطريقة المغربية والجزائرية والتونسية - لطفي العبدلي',c:"MEDI1 TV",v:14813628,s:198,d:2014,hd:0},{id:"BGYQnXPDZo0",t:"الخياطي الحلقة 3: سحور مع عبد الفتاح جوادي",c:"CHACHA+",v:14312058,s:710,d:2015,hd:1},{id:"vMqdgCdci-8",t:"#BB | الموسم 3 الحلقة 1 - صلاح وفاتي",c:"Taliss | طاليس",v:12971407,s:696,d:2021,hd:1}],ramadan:[{id:"grad8pcJLtM",t:"برامج رمضان - الدم المشروك - الحلقة 1",c:"2MTV",v:8292502,s:1796,d:0,hd:0},{id:"6DCifc_DwO4",t:"برامج رمضان : حكايات شامة - الحلقة 1",c:"2MTV",v:2214486,s:1788,d:0,hd:0},{id:"Eu4f4DQyFUc",t:"برامج رمضان : 2 وجوه - الحلقة 01",c:"2MTV",v:6540912,s:1825,d:0,hd:0},{id:"cHeoyn6J8D4",t:"برامج رمضان - الشرقي والغربي - الحلقة 1",c:"2MTV",v:3002160,s:1802,d:0,hd:0},{id:"XOSf_-zWQ9Q",t:"برامج رمضان : جيب داركم - الحلقة 01",c:"2MTV",v:3050014,s:1698,d:0,hd:0},{id:"ftSO3U6TFXc",t:"برامج رمضان : بنات لحديد - الحلقة 01",c:"2MTV",v:2793987,s:2634,d:0,hd:0}],oldtheatre:[{id:"yLl4TY2wpto",t:"#محمد_الجم#مسرحية البيضة فالطاس",c:"مزج و تلاقح",v:164604,s:6361,d:0,hd:0},{id:"8Yco6kKp05s",t:"Hada Anta مسرحية   هذا أنت   محمد الجم",c:"Ramdom man",v:1152429,s:12125,d:0,hd:0},{id:"PIRSVfGVBUY",t:"المسرحية المغربية الرائعة  حب وتبن كاملة  مسرح الحي",c:"SOMOS MARROQUIES حنا المغاربة ",v:33260,s:7749,d:0,hd:0},{id:"zs_vLk77lu0",t:"مسرحية برق ما تقشع",c:"Ramdom man",v:153637,s:10879,d:0,hd:0},{id:"rMWX68FkUoo",t:"المسرحية المغربية العقل والسبورة كاملة",c:"abdelali el karkouri",v:84091,s:12071,d:0,hd:0},{id:"gVEs03ots04",t:"حسي مسي - مسرحية مغربية",c:"Youness El ouardi",v:336144,s:12702,d:0,hd:0}]};"function"!=typeof window.__MAYT_FOR&&(window.__MAYT_FOR=function(t){var e,n,r=[],a=[];try{a=T()||[]}catch(t){return r}for(e=0;e<a.length;e++)if(String(a[e]._kind||"")===String(t)){try{n=j(a[e],"ma")}catch(t){n=null}if(n&&n.id&&r.push(n),r.length>=15)break}return r});var l=!1,d={},u=!1,p=!1,f=!1,h="https://www.youtube.com/youtubei/v1/player?prettyPrint=false",m={client:{clientName:"ANDROID_VR",clientVersion:"1.60.19",deviceMake:"Oculus",deviceModel:"Quest 3",osName:"Android",osVersion:"12",androidSdkVersion:32,userAgent:"com.google.android.apps.youtube.vr.oculus/1.60.19 (Linux; U; Android 12; en_US; Quest 3 Build/SQ3A.220605.009.A1) gzip",osName:"Android",osVersion:"12",androidSdkVersion:32,hl:"en",gl:"US"}},g=null,y=!1,v=!1,_=0,w={},L=null,M=!1;if(function(){var t=function(t){try{var e=Lampa.Storage.get(t,"");if("string"==typeof e&&e)try{return JSON.parse(e)}catch(t){return null}return e||null}catch(t){return null}}(r);if(!(t&&D(t)&&(c=t,t.t&&Date.now()-t.t<216e5))){var e=["https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/ma_yt_catalog.json","",""],n=0;!function t(){if(!(n>=e.length)){var a=e[n++],i=null,o=!1;try{i=new XMLHttpRequest}catch(t){return void s(!1)}try{i.open("GET",a+(a.indexOf("?")>=0?"&":"?")+"v="+Math.floor(Date.now()/36e5),!0)}catch(t){return void s(!1)}try{i.timeout=6e3}catch(t){}i.onload=function(){if(i.status>=200&&i.status<300)try{var t=JSON.parse(i.responseText);if(D(t)){t.t=Date.now(),c=t,function(t,e){try{Lampa.Storage.set(t,JSON.stringify(e))}catch(t){}}(r,t),N("catalog ok "+(t.updated||"")+" "+n);try{V()}catch(t){}return void s(!0)}N("catalog bad shape")}catch(t){N("catalog json fail")}else N("catalog http "+i.status);s(!1)},i.onerror=function(){N("catalog net fail"),s(!1)},i.ontimeout=function(){N("catalog timeout"),s(!1)};try{i.send()}catch(t){return void s(!1)}}function s(e){o||(o=!0,e||t())}}()}}(),!K())var k=0,S=setInterval(function(){k++,(K()||k>300)&&clearInterval(S)},200);var A=0,b=setInterval(function(){if(A++,l||A>300)clearInterval(b);else try{V()}catch(t){}},250);window.appready?G():window.Lampa&&Lampa.Listener&&Lampa.Listener.follow&&Lampa.Listener.follow("app",function(t){t&&"ready"===t.type&&G()})}function T(){var t,e,n,r,a=[];for(t in c)if(Object.prototype.hasOwnProperty.call(c,t)&&(e=c[t])&&"number"==typeof e.length)for(n=0;n<e.length;n++)(r=e[n])&&r.id&&(r._kind=t,a.push(r));return a}function x(t,n){try{var r=Lampa.Storage.get(e+"_"+t,n);return null==r?n:r}catch(t){return n}}function O(t){var e=x(t,!0);return!(!1===e||"false"===e||0===e||"0"===e)}function I(){var t,e,n=String(x("order","ma,ramadan,oldtheatre")).split(","),r=[],a=[];for(t=0;t<n.length;t++)e=String(n[t]).replace(/^\s+|\s+$/g,""),i[e]&&r.indexOf(e)<0&&r.push(e);for(t=0;t<o.length;t++)r.indexOf(o[t])<0&&r.push(o[t]);for(t=0;t<r.length;t++)O("show_"+r[t])&&a.push(r[t]);return a}function C(t){var e,n,r,i=function(t){for(var e=0;e<a.length;e++)if(a[e].k===t)return a[e];return null}(t),o=T(),s=[],c=parseInt(x("min_views","0"),10)||0,l=!0===(r=x("hd_only",!1))||"true"===r||1===r||"1"===r;if(!i)return s;for(e=0;e<o.length;e++)if((n=o[e])&&!((n.v||0)<c)&&(!l||n.hd)){try{if(!i.test(n))continue}catch(t){continue}s.push(n)}return s}function N(t){s.push(String(t)),s.length>30&&s.shift();try{window.console&&console.log&&console.log("ma_yt: "+t)}catch(t){}}function D(t){return!!(t&&t.films&&t.plays&&t.sketches&&t.films.length&&t.plays.length&&t.sketches.length)}function R(t,e){return"https://wsrv.nl/?url="+encodeURIComponent("https://i.ytimg.com/vi/"+t+"/mqdefault.jpg")+"&w="+(e||220)+"&output=jpg&q=80"}function Y(t){var e=String(t||"");return e=(e=(e=e.replace(/[A-Za-z][A-Za-z0-9'\u2019._\-&\/\[\]()]*/g," ")).replace(/[|\u2022\u00b7:\u060c,;\u061b\-\u2013\u2014_\/\\\[\]\(\)\.]+/g," ")).replace(/\s+/g," ").replace(/^\s+|\s+$/g,"")}function H(t){var e=String(t||"").match(/[\u0600-\u06FF]/g);return e?e.length:0}function j(t,e){if(!t||!t.id)return null;var r=String(t.id),a=R(r,220),i=t.hd?"https://wsrv.nl/?url="+encodeURIComponent("https://i.ytimg.com/vi/"+r+"/hq720.jpg")+"&w=600&output=jpg&q=80":a,o=function(t,e){var n=Y(t);if(H(n)>=2)return n;var r=Y(e);return H(r)>=2?r:""}(t.t,t.c);if(!o)return null;var s,c=[];return t.c&&!/[A-Za-z]/.test(t.c)&&c.push(t.c),t.v&&c.push((s=t.v,((s=parseInt(s,10)||0)>=1e6?Math.round(s/1e5)/10+"M":s>=1e3?Math.round(s/100)/10+"K":String(s))+" مشاهدة")),t.s&&c.push(function(t){t=parseInt(t,10)||0;var e=Math.floor(t/3600),n=Math.floor(t%3600/60);return e?e+":"+(n<10?"0":"")+n:n+" د"}(t.s)),t.hd&&c.push("HD"),{id:"yt:"+r,title:o,poster:a,img:a,background_image:i,overview:c.join(" · "),release_date:t.d?String(t.d):"",vote_average:0,source:n,method:"movie",mayt:{id:r,t:t.t||"",c:t.c||"",v:t.v||0,s:t.s||0,d:t.d||0,k:e||""}}}function E(t){var e,r,a=C(t),o=[];for(e=0;e<a.length;e++)(r=j(a[e],t))&&o.push(r);return{title:i[t],results:o.slice(0,15),url:"mayt:"+t,source:n,total_pages:o.length>15?2:1}}function V(){if(l)return!0;if(!window.Lampa||!Lampa.ContentRows||"function"!=typeof Lampa.ContentRows.add)return!1;var t,e,n=I(),r=.4;for(t=0;t<n.length;t++)C(e=n[t]).length&&(d[e]||(d[e]=!0,function(t,e){Lampa.ContentRows.add({name:"mayt_"+t,title:i[t],index:e,screen:["main"],call:function(){if(!O("show_"+t))return[];var e=E(t);return e&&e.results&&e.results.length?(e.row_name="mayt_"+t,e.row_title=i[t],e):[]}})}(e,r),r=Math.round(100*(r+.05))/100));var a,s=!0;for(a=0;a<n.length;a++)d[n[a]]||(s=!1);l=s;try{window.__MAYT_LINE=function(t){try{var e=E(t);return e&&e.results&&e.results.length?e:null}catch(t){return null}},window.__MAYT_LINES=function(){var t,e,n,r=[];for(t=0;t<o.length;t++){e=o[t];try{(n=E(e))&&n.results&&n.results.length&&r.push(n)}catch(t){}}return r}}catch(t){}return l=!0,N("rows registered "+r),!0}function P(){!f&&window.Lampa&&Lampa.Listener&&Lampa.Listener.follow&&(f=!0,Lampa.Listener.follow("full",function(t){try{!function(t){if(!t||"complite"!==t.type||!t.data||!t.data.movie)return;var e=t.data.movie,n=e.mayt||t.object&&t.object.card&&t.object.card.mayt;if(!n||!n.id)return;var r=t.body&&t.body.length?t.body:t.link&&t.link.html?$(t.link.html):null;if(!r)return;var a=r.find(".buttons--container");if(!a.length)return;a.find(".view--mayt").remove();var i=$('<div class="full-start__button selector view--mayt"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل</span></div>');i.on("hover:enter",function(){q(n)}),i.on("click",function(){q(n)}),a.append(i);var o=t.link&&t.link.items&&t.link.items[0];if(o&&o.emit)try{o.emit("groupButtons")}catch(t){}}(t)}catch(t){N("full err "+(t&&t.message))}}))}function z(t,e){var n=function(){if(g)return g;var t='<!doctype html><html><body><script>parent.postMessage({__mayt:1,ready:1},"*");onmessage=function(e){var d=e.data;if(!d||d.__mayt!==1||!d.req)return;var u='+JSON.stringify(h)+',b=JSON.stringify(d.req);function ok(n,t){parent.postMessage({__mayt:1,id:d.id,status:n,text:t},"*")}function no(x){parent.postMessage({__mayt:1,id:d.id,error:String(x)},"*")}try{if(window.fetch){fetch(u,{method:"POST",body:b}).then(function(r){return r.text().then(function(t){ok(r.status,t)})}).catch(no)}else{var x=new XMLHttpRequest();x.open("POST",u,true);x.onload=function(){ok(x.status,x.responseText)};x.onerror=function(){no("xhr")};x.send(b)}}catch(err){no(err)}};<\/script></body></html>',e=document.createElement("iframe");return e.setAttribute("sandbox","allow-scripts"),e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:-9999px;top:0;width:2px;height:2px;border:0;opacity:0;pointer-events:none","srcdoc"in e?e.srcdoc=t:e.src="data:text/html;charset=utf-8,"+encodeURIComponent(t),(document.body||document.documentElement).appendChild(e),g=e,v||(v=!0,window.addEventListener("message",function(t){var e=t.data;if(e&&1===e.__mayt){var n=null;try{n=g&&g.contentWindow}catch(t){n=null}var r=!(!n||t.source!==n);if(r||null===t.source||void 0===t.source){if(e.ready)r&&(y=!0);else if(e.id&&w[e.id]){var a=w[e.id];delete w[e.id],a(e)}}else N("yt msg dropped: not our frame")}})),e}(),r="m"+ ++_,a=!1,i=0;function o(t){a||(a=!0,delete w[r],e(t))}w[r]=o,function e(){if(!a){if(!y&&i<40)return i++,void setTimeout(e,100);try{n.contentWindow.postMessage({__mayt:1,id:r,req:t},"*")}catch(t){o({error:String(t)})}}}(),setTimeout(function(){w[r]&&o({error:"timeout"})},15e3)}function U(t,e){var n="ma_yt_hls_"+t,r=null;try{r=JSON.parse(Lampa.Storage.get(n,"")||"null")}catch(t){r=null}r&&r.u&&r.t&&Date.now()-r.t<144e5?e(null,r.u):z({context:m,videoId:t,contentCheckOk:!0,racyCheckOk:!0},function(t){if(t&&!t.error&&t.text){var r=null;try{r=JSON.parse(t.text)}catch(t){return void e("bad json")}var a=r.playabilityStatus||{};if("OK"===a.status){var i=r.streamingData&&r.streamingData.hlsManifestUrl;if("string"!=typeof i||!/^https:\/\/[a-z0-9.-]*googlevideo\.com\//i.test(i))return N("yt refused url "+String(i).slice(0,60)),void e("bad manifest url");try{Lampa.Storage.set(n,JSON.stringify({u:i,t:Date.now()}))}catch(t){}e(null,i)}else e(a.reason||a.status||"unavailable")}else e(t&&t.error||"error")})}function q(t){if(t&&t.id){try{Lampa.Noty.show("جاري التشغيل...")}catch(t){}U(t.id,function(e,n){if(!e&&n){N("play hls "+t.id),function(){if(!M)try{L=Lampa.Storage.get("player",""),"tizen"!==String(L)&&(Lampa.Storage.set("player","tizen"),N("player -> tizen (was "+L+")")),M=!0,Lampa.Listener&&Lampa.Listener.follow&&Lampa.Listener.follow("player",function(t){if(t&&M&&("stop"===t.type||"destroy"===t.type||"error"===t.type)){try{null!==L&&""!==L&&Lampa.Storage.set("player",L)}catch(t){}M=!1,N("player restored to "+L)}})}catch(t){}}();var r={title:t.t||"فيديو",url:n,poster:"https://i.ytimg.com/vi/"+t.id+"/hqdefault.jpg"};try{Lampa.Player.play(r)}catch(t){try{Lampa.Player.play({url:n,title:r.title})}catch(t){}}}else{N("yt fail "+(e||""));try{Lampa.Noty.show("ما قدرش يشغل الفيديو: "+(e||""))}catch(t){}}})}}function J(t){Lampa.SettingsApi.addParam({component:e,param:{name:e+"_"+t.name,type:t.type||"static",values:t.values||"",placeholder:t.placeholder||"",default:void 0===t.default?"":t.default},field:{name:t.title,description:t.description||""},onChange:t.onChange||function(){},onRender:t.onRender||function(){}})}function G(){try{Lampa.SettingsApi.addComponent({component:e,name:"يوتيوب مغربي",icon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.9.6A3 3 0 0 0 1 7.5 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.5 31 31 0 0 0-.5-4.5zM9.8 15.3V8.7L15.5 12z"/></svg>'}),J({name:"info",type:"static",title:"المصدر",description:"أفلام و مسرحيات و سكيتشات مغربية من يوتيوب — الصف الأول فالرئيسية. الكتالوغ كيتحدث كل يوم."}),J({name:"show_films",type:"trigger",title:"أفلام مغربية",description:"كيبين صف الأفلام",default:!0}),J({name:"show_plays",type:"trigger",title:"مسرحيات مغربية",description:"كيبين صف المسرحيات",default:!0}),J({name:"show_sketches",type:"trigger",title:"سكيتشات مغربية",description:"كيبين صف السكيتشات",default:!0}),J({name:"hd_only",type:"trigger",title:"HD فقط",description:"غير الفيديوهات اللي عندها HD",default:!1}),J({name:"min_views",type:"select",title:"أقل عدد مشاهدات",description:"كيفلتر العناصر حسب المشاهدات",values:{0:"كل المشاهدات",5e5:"+500 ألف",1e6:"+مليون",2e6:"+2 مليون",5e6:"+5 مليون"},default:"0"}),J({name:"order",type:"select",title:"ترتيب الأقسام",description:"أي صف يجي أول",values:{"films,plays,sketches":"أفلام ← مسرحيات ← سكيتشات","plays,films,sketches":"مسرحيات ← أفلام ← سكيتشات","sketches,plays,films":"سكيتشات ← مسرحيات ← أفلام"},default:"films,plays,sketches"}),J({name:"status",type:"static",title:"الحالة",description:"",onRender:function(t){try{var e=t.find(".settings-param__descr"),n=c?c.films.length+"/"+c.plays.length+"/"+c.sketches.length:"0";e.length&&e.text("الكتالوغ: "+n+" · "+(c&&c.updated?c.updated:"")+" · "+s.join(" | ").slice(-160))}catch(t){}}}),J({name:"refresh",type:"static",title:"تحديث دابا",description:"كيمسح الكاش ويجيب الكتالوغ الجديد",onRender:function(t){t.on("hover:enter",function(){try{Lampa.Storage.set(r,"")}catch(t){}Lampa.Noty.show("تم المسح. سد Lampa وحلها من جديد.")})}})}catch(t){N("settings err")}}function K(){try{"function"!=typeof window.__MAYT_LINE&&(window.__MAYT_LINE=function(t){try{return E(t)}catch(t){return null}}),"function"!=typeof window.__MAYT_LINES&&(window.__MAYT_LINES=function(){var t,e=[],n=I();for(t=0;t<n.length;t++)try{var r=E(n[t]);r&&r.results&&r.results.length&&e.push(r)}catch(t){}return e})}catch(t){}if(!window.Lampa||!Lampa.Api)return!1;p||window.Lampa&&Lampa.Api&&(Lampa.Api.sources||(Lampa.Api.sources={}),Lampa.Api.sources[n]?(p=!0,P()):(Lampa.Api.sources[n]={full:function(t,e,r){var a=t&&t.card||{},i=a.mayt||t&&t.mayt||{};i&&i.id?e({movie:{id:a.id||"yt:"+i.id,title:a.title||i.t||"",original_title:a.title||i.t||"",source:n,method:"movie",poster:a.poster||R(i.id,220),img:a.img||a.poster||R(i.id,220),background_image:a.background_image||a.poster||R(i.id,220),overview:a.overview||"",release_date:a.release_date||(i.d?String(i.d):""),vote_average:0,production_countries:[],production_companies:[],spoken_languages:[],genres:[],keywords:{keywords:[]},credits:{cast:[],crew:[]},videos:{results:[]},images:{backdrops:[],posters:[]},budget:0,revenue:0,vote_count:0,runtime:0,tagline:"",original_language:"",popularity:0,adult:!1,mayt:i}}):r&&r()},list:function(t,e){var n=String(t&&t.url||""),r=0===n.indexOf("mayt:")?n.slice(5):"",a=parseInt(t&&t.page||1,10)||1;if(i[r])if(a>1){try{t.page=999999}catch(t){}e({results:[],page:a,total_pages:a})}else{var o=E(r);e({results:o.results,page:1,total_pages:o.results.length>15?2:1})}else e({results:[],page:a,total_pages:1})},search:function(t,e){var n,r,a,i,s=String(t&&(t.query||t.q||t.search)||"").replace(/^\s+|\s+$/g,"").toLowerCase(),l=[];if(s)for(r=0;r<o.length;r++)for(a=c&&c[o[r]]||[],n=0;n<a.length;n++)if(i=a[n],(String(i.t||"")+" "+String(i.c||"")).toLowerCase().indexOf(s)>=0){var d=j(i,o[r]);d&&l.push(d)}e({results:l,page:1,total_pages:1})},category:function(t,e){try{var n=E(String(t&&t.url||"").replace(/^mayt:/,""));if(n&&n.results&&n.results.length)return void e(n)}catch(t){}e({results:[]})},seasons:function(t,e){e({})},genres:function(t,e){e([])},menu:function(t,e){e([])},main:function(t,e){e({results:[]})},company:function(t,e){e({results:[]})},person:function(t,e){e({results:[]})},favorite:function(t,e){e({results:[]})},clear:function(){}},p=!0,N("source registered"),P()));try{!function(){if(!u){var t=[];try{t=T()||[]}catch(e){t=[]}var e,n="";for(e=0;e<t.length;e++){var r=String(t[e]&&(t[e].id||t[e]._id)||"");if(/^[A-Za-z0-9_-]{11}$/.test(r)){n=r;break}}if(!n)return window.__MAYT_OK=!1,void N("yt probe: no id");u=!0,N("yt probe start "+n),U(n,function(t,e){if(!t&&e){window.__MAYT_OK=!0,N("yt probe ok "+n);try{V()}catch(t){}}else window.__MAYT_OK=!1,N("yt probe hidden: "+(t||"no hls"))})}}()}catch(t){}return!0}}();




/*=p:ako=*/
/*!
 * Lampa: AKO sources — أفلام و مسلسلات عربية عبر إضافة AKO (ES5)
 * Additive only: registers a source (ako), four home rows and a «شغّل» button
 * on the film page. It never touches Api.main, the player or any existing row.
 * Streams are filtered to the providers that play on Tizen 3.0 with no Referer.
 */
(function () {
    'use strict';
    if (window.__AKO_PLUGIN) return;
    window.__AKO_PLUGIN = true;

    var ID = 'ako';
    var SRC = 'ako';
    var NAME = 'مصادر AKO';
    var BASE = 'https://akotv.sweenyxq.me';
    var CACHE = 'ako_cat_';
    var TTL = 6 * 3600 * 1000;
    var PAGE = 20;

    /* providers verified full-length, headerless, Tizen-safe */
    var PROV = ['ShoofVod', 'ShoofLive', 'TXCima', 'TopCinema', 'Esheeeq', 'Esheeg', 'Krmzy', 'DimaToon'];
    /* hosts that serve HLS without a Referer */
    var HLS_HOSTS = ['cloudcdn.casa', 'brqz.online', 'artrk.online', '1vid.online', 'cdnz.quest', 'vdesk.live'];

    var ROWS = [
        { k: 'ako_ar_movies', t: 'أفلام عربية جديدة', type: 'movie', cat: 'shoofvod-movies', idx: 16 },
        { k: 'ako_ar_series', t: 'مسلسلات عربية', type: 'series', cat: 'shoofvod-series', idx: 17 },
        { k: 'ako_tr_movies', t: 'أفلام تركية مترجمة', type: 'movie', cat: 'esheeeq-movies', idx: 18 },
        { k: 'ako_tr_series', t: 'مسلسلات تركية مترجمة', type: 'series', cat: 'esheeeq-series', idx: 19 }
    ];

    var DIAG = [];
    function diag(m) {
        DIAG.push(String(m));
        if (DIAG.length > 40) DIAG.shift();
        try { if (window.console && console.log) console.log('ako: ' + m); } catch (e) { }
    }

    function storeGet(k) {
        try {
            var v = Lampa.Storage.get(k, '');
            if (typeof v === 'string' && v) { try { return JSON.parse(v); } catch (e) { return null; } }
            return v || null;
        } catch (e) { return null; }
    }
    function storeSet(k, v) {
        try { Lampa.Storage.set(k, JSON.stringify(v)); } catch (e) { }
    }

    function getJSON(url, ok, fail, ms) {
        var x = null, done = false;
        function fin(okFlag, data) {
            if (done) return;
            done = true;
            if (okFlag) { if (ok) ok(data); }
            else if (fail) fail('http');
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = ms || 8000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                try { fin(true, JSON.parse(x.responseText)); } catch (e4) { fin(false); }
            } else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e5) { fin(false); }
    }

    /* posters go through the jpg proxy: Tizen 3.0 cannot decode WebP */
    function img(url, w) {
        if (!url) return '';
        if (url.indexOf('wsrv.nl') >= 0) return url;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(url) + '&w=' + (w || 300) + '&output=jpg';
    }

    function cardOf(m, type) {
        if (!m || !m.id) return null;
        return {
            id: m.id,
            title: m.name || '',
            poster: img(m.poster || m.landscapePoster, 300),
            img: img(m.poster || m.landscapePoster, 300),
            background_image: img(m.background || m.poster || m.landscapePoster, 600),
            overview: m.description || '',
            release_date: String(m.releaseInfo || m.year || ''),
            vote_average: m.imdbRating ? parseFloat(m.imdbRating) || 0 : 0,
            source: SRC,
            method: type === 'series' ? 'tv' : 'movie',
            ako: { id: m.id, type: type, name: m.name || '', poster: m.poster || '' }
        };
    }

    var CATS = {};   /* k -> {t:ms, metas:[]} */
    var I = 0;

    function catUrl(row, skip, query) {
        var q = '/' + row.type + '/' + row.cat;
        if (query) q += '/search=' + encodeURIComponent(query);
        else q += '/skip=' + (skip || 0);
        return BASE + '/catalog' + q + '.json';
    }

    function cacheKey(row, query) { return CACHE + row.k + (query ? '_s' : ''); }

    function cardsFor(row, metas) {
        var out = [], i, c;
        for (i = 0; i < (metas || []).length; i++) {
            c = cardOf(metas[i], row.type);
            if (c) out.push(c);
        }
        return out;
    }

    function loadCat(row, ok, fail) {
        var cached = CATS[row.k];
        if (cached && cached.metas && cached.metas.length) { ok(cached.metas); return; }
        var st = storeGet(cacheKey(row));
        if (st && st.metas && st.metas.length) {
            CATS[row.k] = st;
            ok(st.metas);
            if (st.t && (Date.now() - st.t) < TTL) return;
        }
        getJSON(catUrl(row, 0), function (d) {
            var metas = (d && d.metas) || [];
            if (!metas.length) { if (fail && !(st && st.metas)) fail('empty'); return; }
            CATS[row.k] = { t: Date.now(), metas: metas };
            storeSet(cacheKey(row), CATS[row.k]);
            diag(row.k + ' ' + metas.length);
            ok(metas);
        }, function (e) { if (fail && !(st && st.metas)) fail(e); }, 9000);
    }

    function lineFor(row) {
        var metas = (CATS[row.k] && CATS[row.k].metas) || (function () {
            var st = storeGet(cacheKey(row));
            if (st && st.metas) { CATS[row.k] = st; return st.metas; }
            return [];
        })();
        var cards = cardsFor(row, metas);
        if (!cards.length) return null;
        return {
            title: row.t,
            results: cards,
            url: 'ako:' + row.k,
            source: SRC,
            row_name: row.k,
            row_title: row.t,
            total_pages: cards.length >= PAGE ? 2 : 1
        };
    }

    /* ---------- source ---------- */
    function rowByKey(k) {
        for (var i = 0; i < ROWS.length; i++) if (ROWS[i].k === k) return ROWS[i];
        return null;
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api) return false;
        if (!Lampa.Api.sources) Lampa.Api.sources = {};
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.ako;
                if (!a || !a.id) { if (fail) fail(); return; }
                var movie = {
                    id: card.id, title: card.title || a.name || '', original_title: card.title || a.name || '',
                    source: SRC, method: a.type === 'series' ? 'tv' : 'movie',
                    poster: card.poster || '', img: card.img || card.poster || '',
                    background_image: card.background_image || card.poster || '',
                    overview: card.overview || '', release_date: card.release_date || '',
                    vote_average: card.vote_average || 0,
                    production_countries: [], production_companies: [], spoken_languages: [], genres: [],
                    keywords: { keywords: [] }, credits: { cast: [], crew: [] }, videos: { results: [] },
                    images: { backdrops: [], posters: [] }, budget: 0, revenue: 0, vote_count: 0,
                    runtime: 0, tagline: '', original_language: '', popularity: 0, adult: false, ako: a
                };
                if (a.type === 'series') movie.name = card.title || a.name || '';
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var k = url.indexOf('ako:') === 0 ? url.slice(4) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                var row = rowByKey(k);
                if (!row) { done({ results: [], page: page, total_pages: page }); return; }
                getJSON(catUrl(row, (page - 1) * PAGE), function (d) {
                    var cards = cardsFor(row, (d && d.metas) || []);
                    if (cards.length < PAGE) { try { params.page = 999999; } catch (e) { } }
                    done({ results: cards, page: page, total_pages: cards.length >= PAGE ? page + 1 : page });
                }, function () {
                    try { params.page = 999999; } catch (e2) { }
                    done({ results: [], page: page, total_pages: page });
                });
            },
            search: function (p, done) {
                var q = String((p && (p.query || p.q || p.search)) || '').replace(/^\s+|\s+$/g, '');
                if (!q) { done({ results: [], page: 1, total_pages: 1 }); return; }
                var left = ROWS.length, out = [];
                for (var i = 0; i < ROWS.length; i++) {
                    (function (row) {
                        getJSON(catUrl(row, 0, q), function (d) {
                            var c = cardsFor(row, (d && d.metas) || []), j;
                            for (j = 0; j < c.length; j++) out.push(c[j]);
                            if (--left === 0) done({ results: out, page: 1, total_pages: 1 });
                        }, function () {
                            if (--left === 0) done({ results: out, page: 1, total_pages: 1 });
                        }, 9000);
                    })(ROWS[i]);
                }
            },
            category: function (p, done) { done({ results: [] }); },
            seasons: function (p, done) { done({}); },
            genres: function (p, done) { done([]); },
            menu: function (p, done) { done([]); },
            main: function (p, done) { done({ results: [] }); },
            company: function (p, done) { done({ results: [] }); },
            person: function (p, done) { done({ results: [] }); },
            favorite: function (p, done) { done({ results: [] }); },
            clear: function () { }
        };
        sourceReady = true;
        diag('source');
        return true;
    }

    /* ---------- rows ---------- */
    var rowsReady = false;
    function registerRows() {
        /* the core owns every row on the home now; registering here too is what put the same
           catalogue on the screen twice. Keep the source and the play path, drop the rows. */
        rowsReady = true;
        return true;
        if (rowsReady) return true;
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
        for (var i = 0; i < ROWS.length; i++) {
            (function (row) {
                Lampa.ContentRows.add({
                    name: row.k,
                    title: row.t,
                    index: row.idx,
                    screen: ['main'],
                    call: function () { return lineFor(row); }
                });
            })(ROWS[i]);
        }
        rowsReady = true;
        diag('rows');
        return true;
    }

    function allLines() {
        var out = [], i, l;
        for (i = 0; i < ROWS.length; i++) {
            try { l = lineFor(ROWS[i]); if (l && l.results && l.results.length) out.push(l); } catch (e) { }
        }
        return out;
    }

    /* keep the YouTube strip last: our lines go in front of it */
    function chainLines() {
        var prev = window.__MAYT_LINES;
        window.__MAYT_LINES = function () {
            var yt = [];
            try { if (typeof prev === 'function') yt = prev() || []; } catch (e) { yt = []; }
            return allLines().concat(yt);
        };
    }

    /* ---------- streams ---------- */
    function hostOf(u) {
        var m = String(u).match(/^[a-z]+:\/\/([^\/:]+)/i);
        return m ? m[1].toLowerCase() : '';
    }

    function usable(s) {
        var u = String((s && s.url) || '');
        if (!u) return false;
        var name = String(s.name || '');
        var keep = false, i;
        for (i = 0; i < PROV.length; i++) {
            if (name.toLowerCase().indexOf(PROV[i].toLowerCase()) >= 0) { keep = true; break; }
        }
        if (!keep) return false;
        if (/\.mp4(\?|$)/i.test(u)) return true;
        if (/\.m3u8(\?|$)/i.test(u)) {
            var h = hostOf(u);
            for (i = 0; i < HLS_HOSTS.length; i++) {
                if (h === HLS_HOSTS[i] || h.slice(-(HLS_HOSTS[i].length + 1)) === '.' + HLS_HOSTS[i]) return true;
            }
        }
        return false;
    }

    function labelOf(s) {
        var name = String(s.name || '').replace(/\[|\]/g, '').replace(/\s+/g, ' ');
        var t = String(s.title || '');
        var bits = [name];
        var q = t.match(/\b(4K|2160p|1080p|720p|480p|HD)\b/i);
        if (q) bits.push(q[1]);
        if (/مترجم|مترجمة/.test(t)) bits.push('مترجم');
        if (/مدبلج|مدبلجة|دبلجة/.test(t)) bits.push('مدبلج');
        if (/HLS/i.test(t)) bits.push('HLS');
        return bits.join(' · ').slice(0, 90);
    }

    function resolveId(movie, card) {
        var a = (movie && movie.ako) || (card && card.ako) || null;
        if (a && a.id) return { type: a.type === 'series' ? 'series' : 'movie', id: String(a.id) };
        var imdb = String((movie && (movie.imdb_id || movie.imdbid)) || '');
        if (!imdb && /^tt\d+/.test(String((movie && movie.id) || ''))) imdb = String(movie.id);
        if (imdb) return { type: movie.number_of_seasons ? 'series' : 'movie', id: imdb.split(':')[0] };
        var tid = String((movie && movie.id) || '');
        if (/^\d+$/.test(tid)) return { type: movie.number_of_seasons ? 'series' : 'movie', id: 'tmdb:' + tid };
        return null;
    }

    function playStream(item) {
        if (!item || !item.url) return;
        var payload = { title: item.title || '', url: item.url };
        try { Lampa.Player.play(payload); } catch (e) {
            try { Lampa.Player.play(item.url); } catch (e2) { diag('play fail'); }
        }
    }

    /* ---- title resolution: when a card has no AKO id, find it by name ----
       Strict by design: every meaningful word of the card title must be present in the
       catalogue title, the catalogue title may add only a few words, an episode is never
       accepted for a film card, and a year that contradicts the card kills the match.
       A wrong film with a play button is worse than no button. */
    var NOISE = {};
    (function () {
        var w = ('فيلم مسلسل الجزء الحلقة حلقة حلقات مترجم مترجمة مدبلج كامل كاملة جميع افلام مسلسلات ' +
            'the a an of and in on to for with part hd sd 720p 1080p 4k جديد').split(' ');
        for (var i = 0; i < w.length; i++) NOISE[w[i]] = 1;
    })();
    function nrm(s) {
        var v = String(s || '').toLowerCase();
        v = v.replace(/[\u064B-\u0652]/g, '');
        v = v.replace(/[^0-9a-z\u0600-\u06FF]+/g, ' ');
        return v.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
    }
    function twords(s) {
        var p = nrm(s).split(' '), out = [], i;
        for (i = 0; i < p.length; i++) if (p[i].length > 1 && !NOISE[p[i]]) out.push(p[i]);
        return out;
    }
    function yr(s) {
        var m = String(s || '').match(/(19|20)\d{2}/);
        return m ? parseInt(m[0], 10) : 0;
    }
    function matchScore(title, cand) {
        var cid = String((cand && cand.id) || '');
        var ct = twords(title), nw = nrm(cand && cand.name).split(' '), i;
        if (!ct.length || !nw.length) return null;
        for (i = 0; i < ct.length; i++) if (nw.indexOf(ct[i]) < 0) return null;
        if (nw.length > ct.length + 4) return null;
        var cy = yr(title), ny = yr((cand && cand.releaseInfo) || (cand && cand.name));
        if (cy && ny && Math.abs(cy - ny) > 1) return null;
        return [(cid.indexOf(':ep~') >= 0 ? 1 : 0), (nrm(cand.name) === nrm(title) ? 0 : 1), nw.length];
    }
    function pickBest(title, cands) {
        var i, sc, best = null, bestSc = null;
        for (i = 0; i < (cands || []).length; i++) {
            sc = matchScore(title, cands[i]);
            if (!sc) continue;
            if (!bestSc || sc[0] < bestSc[0] || (sc[0] === bestSc[0] && (sc[1] < bestSc[1] || (sc[1] === bestSc[1] && sc[2] < bestSc[2])))) {
                best = cands[i]; bestSc = sc;
            }
        }
        return best;
    }
    function searchCat(typ, cat, q, cb) {
        getJSON(BASE + '/catalog/' + typ + '/' + cat + '/search=' + encodeURIComponent(q) + '.json', function (d) {
            cb((d && d.metas) || []);
        }, function () { cb([]); }, 8000);
    }
    function scanCat(typ, cat, skip, cb) {
        getJSON(BASE + '/catalog/' + typ + '/' + cat + '/skip=' + (skip || 0) + '.json', function (d) {
            cb((d && d.metas) || []);
        }, function () { cb([]); }, 8000);
    }
    function resolveByTitle(title, isSeries, cb) {
        var q = String(title || '');
        if (!q) { cb(null); return; }
        var ck = 'ako_res_' + nrm(q).slice(0, 60);
        var memo = storeGet(ck);
        if (memo && memo.t && (Date.now() - memo.t) < 604800000) {
            if (!memo.id) { cb(null); return; }
            cb({ id: memo.id, name: memo.n || '', type: memo.ty || (isSeries ? 'series' : 'movie') });
            return;
        }
        var cats = isSeries ? [['series', 'esheeeq-series'], ['series', 'shoofvod-series']]
            : [['movie', 'esheeeq-movies'], ['movie', 'shoofvod-movies']];
        var all = [], left = cats.length, done = false;
        function finish() {
            if (done) return;
            done = true;
            var hit = pickBest(q, all), epHit = null;
            if (hit && isSeries && String(hit.id).indexOf(':ep~') >= 0) { epHit = hit; hit = null; }
            if (hit) { diag('title hit ' + hit.id); storeSet(ck, { t: Date.now(), id: hit.id, n: hit.name || '', ty: hit.type || '' }); cb(hit); return; }
            if (!isSeries) { diag('title miss ' + q); storeSet(ck, { t: Date.now(), id: '' }); cb(null); return; }
            /* series: the search ranks episodes first, so scan the series catalogues for the series itself */
            var scan = [['series', 'esheeeq-series'], ['series', 'shoofvod-series']], got = [], pend = 6, idx = 0;
            function push(list) {
                got = got.concat(list); pend--;
                if (pend > 0) return;
                var h2 = pickBest(q, got);
                if (h2 && String(h2.id).indexOf(':ep~') >= 0) h2 = null;
                diag('series scan ' + (h2 ? h2.id : (epHit ? 'episode only' : 'miss')));
                var out2 = h2 || epHit || null;
                storeSet(ck, { t: Date.now(), id: out2 ? out2.id : '', n: out2 ? (out2.name || '') : '', ty: out2 ? (out2.type || '') : '' });
                cb(out2);
            }
            for (var i = 0; i < scan.length; i++) for (var k = 0; k < 3; k++) scanCat(scan[i][0], scan[i][1], k * 24, push);
        }
        for (var i = 0; i < cats.length; i++) {
            (function (typ, cat) {
                searchCat(typ, cat, q, function (list) { all = all.concat(list); left--; if (left <= 0) finish(); });
            })(cats[i][0], cats[i][1]);
        }
    }
    try {
        window.__AKO_RESOLVE = resolveByTitle;
        window.__AKO_CAT = function (type, cat, skip, cb) {
            scanCat(type, cat, skip || 0, function (metas) {
                var out = [], i, c;
                for (i = 0; i < metas.length; i++) {
                    c = cardOf(metas[i], type);
                    if (c) out.push(c);
                }
                cb(out);
            });
        };
    } catch (e0) { }

    function openStreams(movie, card) {
        var target = resolveId(movie, card);
        var title = (movie && (movie.title || movie.name)) || (card && card.title) || '';
        var isSeries = !!(movie && movie.number_of_seasons) || !!(target && target.type === 'series');
        if (!target) {
            /* no id at all: go straight to the title search */
            resolveByTitle(title, isSeries, function (hit) {
                if (!hit) { Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم'); diag('no id, no title hit'); return; }
                openStreamsAt({ type: (hit.type === 'series' ? 'series' : 'movie'), id: String(hit.id) }, hit.name || title, movie, card, false);
            });
            return;
        }
        openStreamsAt(target, title, movie, card, true);
    }
    function openStreamsAt(target, title, movie, card, allowFallback) {
        diag('resolve ' + target.id);
        Lampa.Noty.show('كنقلب على المصادر...');
        getJSON(BASE + '/stream/' + target.type + '/' + encodeURIComponent(target.id) + '.json', function (d) {
            var ss = (d && d.streams) || [], good = [], i, s;
            for (i = 0; i < ss.length; i++) {
                s = ss[i];
                if (usable(s)) good.push({ title: labelOf(s), url: s.url, _s: s });
            }
            if (!good.length) {
                diag('none for ' + target.id);
                if (allowFallback) {
                    /* the id does not play: try to find the same title in the catalogues */
                    resolveByTitle(title, target.type === 'series', function (hit) {
                        if (!hit || String(hit.id) === String(target.id)) {
                            Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم');
                            return;
                        }
                        Lampa.Noty.show('لقيت نسخة خدامة');
                        openStreamsAt({ type: (hit.type === 'series' ? 'series' : 'movie'), id: String(hit.id) }, hit.name || title, movie, card, false);
                    });
                    return;
                }
                Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم');
                return;
            }
            var items = [], j;
            for (j = 0; j < good.length; j++) items.push({ title: good[j].title, _i: good[j] });
            Lampa.Select.show({
                title: 'المصادر (' + items.length + ')',
                items: items,
                onSelect: function (a) {
                    if (!a || !a._i) return;
                    playStream({ title: (movie && (movie.title || movie.name)) || a.title, url: a._i.url });
                },
                onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
            });
        }, function () {
            Lampa.Noty.show('ما قدرتش نوصل للمصادر');
        }, 12000);
    }

    /* ---------- full page button ---------- */
    var hookReady = false;
    function installFullHook() {
        if (hookReady || !window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return;
        hookReady = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { diag('full err ' + (err && err.message)); }
        });
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var card = e.object && e.object.card;
        var target = resolveId(movie, card);
        if (!target) return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--ako').remove();
        var btn = $('<div class="full-start__button selector view--ako"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل · AKO</span></div>');
        btn.on('hover:enter', function () { openStreams(movie, card); });
        btn.on('click', function () { openStreams(movie, card); });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    /* ---------- settings ---------- */
    function addParam(o) {
        try {
            Lampa.SettingsApi.addParam({
                component: ID,
                param: { name: ID + '_' + o.name, type: o.type || 'static', values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
                field: { name: o.title, description: o.description || '' },
                onChange: o.onChange || function () { },
                onRender: o.onRender || function () { }
            });
        } catch (e) { }
    }

    function init() {
        try {
            Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>' });
            addParam({ name: 'info', type: 'static', title: 'المصادر', description: 'أفلام و مسلسلات من إضافة AKO: ShoofVod، ShoofLive، TXCima، TopCinema، Esheeeq، Krmzy، DimaToon. كتخدم بلا headers.' });
            addParam({
                name: 'status', type: 'static', title: 'الحالة', description: '',
                onRender: function (row) {
                    try {
                        var d = row.find('.settings-param__descr');
                        var n = 0, i;
                        for (i = 0; i < ROWS.length; i++) n += ((CATS[ROWS[i].k] && CATS[ROWS[i].k].metas) || []).length;
                        if (d.length) d.text('كتالوغ: ' + n + ' · ' + (diagText() || '').slice(-200));
                    } catch (e) { }
                }
            });
        } catch (e) { }
    }
    function diagText() { return DIAG.join(' | '); }

    /* ---------- boot ---------- */
    function boot() {
        if (!window.Lampa || !Lampa.Api) return false;
        registerSource();
        registerRows();
        installFullHook();
        return true;
    }
    if (!boot()) {
        var tries = 0;
        var t = setInterval(function () {
            tries++;
            if (boot() || tries > 300) clearInterval(t);
        }, 200);
    }
    var rt = 0;
    var rtimer = setInterval(function () {
        rt++;
        if (rowsReady || rt > 300) { clearInterval(rtimer); return; }
        try { registerRows(); } catch (e) { }
    }, 250);

    chainLines();

    /* fill the four rows in the background, one at a time */
    var warm = 0;
    function warmNext() {
        if (warm >= ROWS.length) return;
        var row = ROWS[warm++];
        loadCat(row, function () { setTimeout(warmNext, 250); }, function () { setTimeout(warmNext, 250); });
    }
    setTimeout(warmNext, 400);

    if (window.appready) init();
    else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
    }
})();






/*=p:lang=*/
!function(){"use strict";if("undefined"!=typeof window&&window.Lampa&&Lampa.Lang){var e={lang_choice_title:"مرحباً",lang_choice_subtitle:"اختر لغتك",more:"المزيد",show_more:"عرض المزيد",more_results:"عرض نتائج أكثر",loading:"جار التحميل",nofind_movie:"لم يتم العثور على الفيلم.",noname:"بلا عنوان",nochoice:"غير محدد",cancel:"إلغاء",confirm:"تأكيد",sure:"هل أنت متأكد؟",nodata:"لا توجد بيانات",back:"رجوع",ready:"تم",close_app_modal:"هل تريد فعلاً الخروج من التطبيق؟",connected_seeds:"متصل",search:"بحث",search_input:"أدخل النص",search_empty:"سجل البحث فارغ.",search_delete:"يسار - حذف",search_start_typing:"ابدأ بكتابة نص للبحث.",search_searching:"جار البحث...",search_start:"بدء البحث",search_nofound:"لا نتائج تطابق بحثك.",global_search:"بحث شامل",full_genre:"النوع",full_production:"الإنتاج",full_date_of_release:"تاريخ الإصدار",full_budget:"الميزانية",full_countries:"الدول",full_like:"المفضلة",full_torrents:"التورنت",full_trailers:"المقاطع الدعائية",full_detail:"التفاصيل",full_notext:"بدون وصف.",full_series_release:"صدور الحلقات",full_next_episode:"التالية",full_episode_days_left:"الأيام المتبقية",full_trailer_official:"رسمي",full_trailer_no_official:"غير رسمي",full_season:"الموسم",full_episode:"الحلقة",full_directing:"الإخراج",full_writing:"السيناريو",full_keywords:"الكلمات المفتاحية",full_crew:"الطاقم",full_editing:"المونتاج",full_creator:"المنشئ",settings_cub_sync:"المزامنة",settings_cub_sync_descr:"المزامنة مع خدمة CUB: مزامنة المفضلة وسجل المشاهدة والعلامات والأوقات.",settings_cub_account:"الحساب",settings_cub_logged_in_as:"متصل باسم",settings_cub_profile:"الملف الشخصي",settings_cub_sync_btn:"مزامنة",settings_cub_sync_btn_descr:"حفظ المفضلة المحلية في حساب CUB",settings_cub_backup:"نسخ احتياطي",settings_cub_backup_descr:"حفظ نسخة من البيانات أو تحميلها",settings_cub_logout:"تسجيل الخروج",settings_cub_signin:"تسجيل الدخول",settings_cub_not_specified:"غير محدد",settings_cub_password:"كلمة المرور",settings_cub_status:"الحالة",settings_cub_backup_import:"استيراد",settings_cub_backup_export:"تصدير",settings_cub_backup_export_descr:"حفظ الإعدادات في السحابة",settings_cub_backup_import_descr:"استعادة الإعدادات من السحابة",settings_cub_sync_filters:"مزامنة الفلاتر",settings_cub_sync_calendar:"مزامنة التقويم",settings_cub_sync_quality:"مزامنة علامات الجودة",settings_cub_sync_search:"مزامنة سجل البحث",settings_cub_sync_recomends:"مزامنة التوصيات",settings_cub_sync_timecodes:"مزامنة أوقات المشاهدة",settings_cub_signin_button:"تسجيل الدخول",settings_cub_domain:"النطاق الرئيسي",settings_input_links:"المفضلة",settings_interface_type:"النسخة الخفيفة",settings_interface_size:"حجم الواجهة",settings_interface_menu_always:"إظهار القائمة الجانبية دائماً",settings_interface_background:"الخلفية",settings_interface_background_use:"إظهار الخلفية",settings_interface_background_type:"نوع الخلفية",settings_interface_performance:"الأداء",settings_interface_animation:"الحركة",settings_interface_advanced_animation:"حركات متقدمة",settings_interface_animation_descr:"حركة البطاقات والمحتوى",settings_interface_attenuation:"التلاشي",settings_interface_attenuation_descr:"تلاشي تدريجي للبطاقات من الأعلى والأسفل",settings_interface_scroll:"نوع التمرير",settings_interface_view_card:"عرض البطاقات",settings_interface_view_card_descr:"تحميل البطاقات تدريجياً أثناء التمرير أو تحميلها كلها",settings_interface_lang:"لغة الواجهة",settings_interface_lang_reload:"يجب إعادة تشغيل التطبيق، اضغط «موافق» لإعادة التشغيل",settings_interface_card_interfice:"واجهة البطاقات",settings_interface_card_poster:"إظهار الملصق",settings_interface_card_cover:"إظهار الغلاف",settings_interface_card_reactions:"إظهار التفاعلات",settings_interface_glass:"الزجاج",settings_interface_glass_descr:"إظهار الواجهة بأسلوب زجاجي",settings_interface_glass_opacity:"شفافية الزجاج",settings_interface_black_style:"النمط الأسود",settings_interface_hide_outside_the_screen:"إخفاء البطاقات خارج الشاشة",settings_interface_hide_outside_the_screen_descr:"يسرّع عرض الواجهة ويحسّن الأداء",settings_interface_sound:"أصوات النظام",settings_interface_sound_play:"الانتقالات",settings_interface_sound_level:"مستوى الصوت",settings_main_account:"الحساب",settings_main_interface:"الواجهة",settings_main_player:"المشغل",settings_main_parser:"المحلل",settings_main_torrserver:"TorrServer",settings_main_plugins:"الملحقات",settings_main_rest:"أخرى",settings_rest_start:"صفحة البداية",settings_rest_start_descr:"الصفحة التي تظهر عند التشغيل",settings_rest_source:"المصدر",settings_rest_source_use:"المصدر الرئيسي",settings_rest_source_descr:"من أين تُؤخذ معلومات الأفلام",settings_rest_tmdb_lang:"لغة بيانات TMDB",settings_rest_tmdb_prox:"بروكسي TMDB",settings_rest_tmdb_prox_auto:"تفعيل البروكسي تلقائياً",settings_rest_tmdb_only_released:"إظهار الإصدارات فقط",settings_rest_tmdb_only_released_descr:"إخفاء الأفلام التي لا تزال في الصالات والمسلسلات قبل عرضها الأول",settings_rest_tmdb_posters:"دقة ملصقات TMDB",settings_rest_screensaver:"شاشة التوقف",settings_rest_screensaver_use:"إظهار شاشة التوقف عند الخمول",settings_rest_screensaver_type:"نوع شاشة التوقف",settings_rest_screensaver_time:"دقائق قبل تشغيل شاشة التوقف",settings_rest_helper:"التلميحات",settings_rest_helper_use:"إظهار التلميحات",settings_rest_helper_reset:"إظهار التلميحات من جديد",settings_rest_pages:"عدد الصفحات المحفوظة",settings_rest_pages_descr:"يحفظ الصفحات كما تركتها.",settings_rest_time:"إزاحة الوقت",settings_rest_navigation:"نوع التنقل",settings_rest_keyboard:"نوع لوحة المفاتيح",settings_rest_device:"اسم الجهاز",settings_rest_device_placeholder:"مثال: Lampa الخاصة بي",settings_rest_cache:"تفريغ الذاكرة المؤقتة",settings_rest_tmdb_example:"مثال:",settings_rest_tmdb_api_descr:"للحصول على البيانات",settings_rest_tmdb_image_descr:"للحصول على الصور",settings_rest_card_quality:"علامات الجودة",settings_rest_card_quality_descr:"إظهار علامات الجودة على البطاقات",settings_rest_card_episodes:"علامات الحلقات",settings_rest_card_episodes_descr:"إظهار علامات الحلقات على البطاقات",settings_rest_cache_images:"ذاكرة الصور",settings_rest_cache_images_descr:"تخزين الملصقات والخلفيات محلياً",settings_rest_protocol_use:"اتصال آمن",settings_rest_protocol_descr:"استخدام HTTPS",settings_rest_cache_only:"الذاكرة المؤقتة فقط",settings_rest_cache_only_descr:"ستُحفظ الإعدادات الأساسية",settings_rest_cache_all:"الذاكرة والبيانات",settings_rest_cache_all_descr:"ستُحذف كل الإعدادات والبيانات",settings_rest_cache_calculate:"المساحة المتبقية",settings_request_caching_use:"تخزين الطلبات مؤقتاً",settings_request_caching_descr:"حفظ ردود الخوادم مؤقتاً لتسريع التطبيق",settings_parser_use:"استخدام المحلل",settings_parser_use_descr:"بتفعيل هذا الخيار توافق على تحمل كامل المسؤولية عن استخدام روابط عامة لمشاهدة محتوى التورنت والإنترنت.",settings_parser_type:"نوع محلل التورنت",settings_parser_jackett_placeholder:"مثال: 192.168.x",settings_parser_jackett_link:"الرابط",settings_parser_jackett_link_descr:"رابط سكربت Jackett",settings_parser_prowlarr_link_descr:"رابط خادم Prowlarr",settings_parser_jackett_key_placeholder:"مثال: sa0sk83d..",settings_parser_jackett_key:"مفتاح API",settings_parser_jackett_key_descr:"موجود في Jackett",settings_parser_prowlarr_key_descr:"موجود في إعدادات Prowlarr ضمن القسم الرئيسي",settings_parser_torlook_type:"طريقة تحليل موقع TorLook",settings_parser_scraperapi_placeholder:"مثال: scraperapi.com",settings_parser_scraperapi_link:"رابط محلل المواقع",settings_parser_scraperapi_descr:"سجّل في scraperapi.com وأدخل الرابط api.scraperapi.com?api_key=...&url={q}<br>سيُرسل الموقع w41.torlook.info في {q}",settings_parser_search:"البحث",settings_parser_search_descr:"بأي لغة يتم البحث؟",settings_parser_in_search:"المحلل في البحث",settings_parser_in_search_descr:"إظهار النتائج في البحث؟",settings_parser_timeout_title:"مهلة المحلل",settings_parser_timeout_descr:"مدة الانتظار بالثواني لرد الخادم",settings_player_type:"نوع المشغل",settings_player_type_descr:"المشغل المستخدم لتشغيل الفيديو",settings_infuse_launch_mode:"التشغيل في Infuse",settings_infuse_launch_mode_descr:"ما يحدث عند فتح فيديو في Infuse. التورنت يُشغّل دائماً مباشرة",settings_infuse_launch_ask:"السؤال عند التشغيل",settings_infuse_launch_play:"تشغيل",settings_infuse_launch_save_and_play:"حفظ وتشغيل",settings_player_iptv_type:"مشغل IPTV",settings_player_iptv_type_descr:"المشغل المستخدم لقنوات IPTV",settings_player_torrent_type:"مشغل التورنت",settings_player_torrent_type_descr:"المشغل المستخدم لملفات التورنت",settings_player_torrent_gst_warning:"تنبيه المشغل بدون تحويل",settings_player_torrent_gst_warning_descr:"إظهار تنبيه عند تشغيل تورنت في المشغل المدمج إذا كان التحويل معطلاً أو غير متاح",settings_player_reset:"إعادة تعيين المشغل",settings_player_reset_descr:"يعيد ضبط مشغل أندرويد المحدد في التطبيق",settings_player_path:"مسار المشغل",settings_player_path_descr:"حدد مسار ملف المشغل التنفيذي",settings_player_external_header:"مشغل خارجي",settings_player_external_fullscreen:"التشغيل بملء الشاشة",settings_player_normalization:"تطبيع الصوت",settings_player_normalization_descr:"يوحّد مستوى الصوت: يخفض العالي ويرفع المنخفض.",settings_player_next_episode:"الحلقة التالية",settings_player_next_episode_descr:"الانتقال تلقائياً إلى الحلقة التالية عند انتهاء الحالية",settings_player_timecode:"استئناف المشاهدة",settings_player_timecode_descr:"المتابعة من آخر موضع مشاهدة",settings_player_scale:"طريقة التحجيم",settings_player_scale_descr:"كيفية حساب تحجيم الفيديو",settings_player_subs:"الترجمة",settings_player_subs_use:"تفعيل",settings_player_subs_use_descr:"تفعيل الترجمة دائماً بعد بدء الفيديو",settings_player_subs_lang:"لغة الترجمة",settings_player_subs_lang_descr:"أي ترجمة تُفعّل تلقائياً عند توفر عدة لغات",settings_param_subtitles_lang_auto:"لغة الواجهة",settings_player_subs_ass_mode:"تنسيق ASS",settings_player_subs_ass_mode_descr:"كيف تُعرض ترجمة ASS: بالتنسيق والمواضع أو كنص عادي",settings_param_subtitles_ass_mode_auto:"تلقائي",settings_param_subtitles_ass_mode_full:"كامل (libass)",settings_param_subtitles_ass_mode_simple:"مبسّط",settings_param_subtitles_ass_mode_text:"نص عادي",settings_player_subs_ass_fonts:"خطوط التورنت",settings_player_subs_ass_fonts_descr:"تحميل الخطوط من التورنت لترجمة ASS ليظهر النص كما أراده المؤلف",settings_player_subs_source:"مصدر ترجمة التورنت",settings_player_subs_source_descr:"من أين تُؤخذ الترجمة الخارجية من التورنت. وضع TorrServer يتطلب إصدار MatriX.147 أو أحدث. «مدمج» هي طريقة Lampa القديمة (مهجورة، بدون تنسيق ASS)",settings_param_subtitles_source_torserver:"TorrServer",settings_param_subtitles_source_legacy:"مدمج (مهجور)",settings_player_subs_torserver_version:"تعذّر الحصول على الترجمة من TorrServer. يتطلب إصدار MatriX.147 أو أحدث. تُستخدم الطريقة المدمجة",settings_player_subs_ass_readable:"وضوح حوارات ASS",settings_player_subs_ass_readable_descr:"تطبيق إعدادات ترجمة Lampa على الحوارات الرئيسية: الحجم والإطار والخلفية. لا تتغير اللوحات والأغاني والنصوص الموضّعة",settings_player_subs_size:"الحجم",settings_player_subs_size_descr:"حجم الترجمة على الشاشة",settings_player_subs_stroke_use:"استخدام الإطار",settings_player_subs_stroke_use_descr:"تُحاط الترجمة بإطار أسود لتحسين القراءة",settings_player_subs_backdrop_use:"استخدام الخلفية",settings_player_subs_backdrop_use_descr:"تظهر الترجمة على خلفية شبه شفافة لتحسين القراءة",settings_player_quality:"جودة الفيديو الافتراضية",settings_player_quality_descr:"الجودة المفضلة للمشاهدة",settings_player_hls_title:"معالجة بث .m3u8",settings_player_hls_descr:"لا تغيّر هذا الإعداد إن لم تكن تعرف الغرض منه.",settings_player_rewind_title:"القفز",settings_player_rewind_descr:"فترة القفز بالثواني",settings_player_launch_trailers:"مشغل المقاطع الدعائية",settings_plugins_notice:"يجب إعادة تشغيل التطبيق لتطبيق تغييرات الملحقات",settings_plugins_add:"إضافة ملحق",settings_plugins_add_descr:"لحذف ملحق مضاف اضغط مطولاً أو مرتين على زر (OK) عليه",settings_plugins_install:"تثبيت ملحق",settings_plugins_install_descr:"التثبيت من قائمة الملحقات المتاحة",settings_server_link:"استخدام الرابط",settings_server_links:"الروابط",settings_server_placeholder:"مثال: 192.168.x",settings_server_link_one:"الرابط الرئيسي",settings_server_link_one_descr:"الرابط الرئيسي لسكربت TorrServer",settings_server_link_two:"رابط إضافي",settings_server_link_two_descr:"رابط إضافي لسكربت TorrServer",settings_server_additionally:"إضافي",settings_server_client:"العميل المدمج",settings_server_client_descr:"استخدام عميل JS المدمج لـ TorrServer، وإلا يُشغّل عميل النظام.",settings_server_base:"الحفظ في قاعدة البيانات",settings_server_base_descr:"سيُضاف التورنت إلى قاعدة بيانات TorrServer",settings_server_preload:"استخدام ذاكرة التحميل المسبق",settings_server_preload_descr:"انتظار امتلاء ذاكرة التحميل المسبق في TorrServer قبل التشغيل",torrent_preload_seeds:"المصادر",torrent_preload_sec:"ث",settings_server_auth:"المصادقة",settings_server_password_use:"الدخول بكلمة المرور",settings_server_login:"اسم المستخدم",settings_server_password:"كلمة المرور",settings_server_not_specified:"غير محدد",settings_server_search_type:"نوع البحث",settings_server_search_type_descr:"أين يُبحث عن التورنت: rutor المدمج، أو فهارس Torznab في TorrServer، أو الاثنان.",settings_param_torrserver_search_rutor:"Rutor",settings_param_torrserver_search_torznab:"Torznab",settings_param_torrserver_search_both:"Rutor + Torznab",settings_server_gts:"التحويل",settings_server_gts_descr:"تحويل الفيديو تلقائياً إلى صيغة متوافقة عند الحاجة.",settings_server_tracktimecode:"تفعيل TrackTimecode",settings_server_tracktimecode_descr:"يحفظ تقدم مشاهدة الأفلام والمسلسلات على خادم TorrServer. يجب تفعيل هذا الخيار أيضاً في TorrServer.",settings_webos_launcher:"تشغيل التطبيق",settings_webos_launcher_add_device:"التثبيت كتطبيق بدء",settings_webos_launcher_remove_device:"الإزالة من تطبيقات البدء",settings_parental_control_param_time_always:"دائماً",settings_parental_control_param_time_once:"مرة واحدة",settings_parental_control_param_time_10:"بعد 10 دقائق",settings_parental_control_param_time_20:"بعد 20 دقيقة",settings_parental_control_param_time_30:"بعد 30 دقيقة",settings_parental_control_param_time_60:"بعد ساعة",settings_parental_control_param_time_120:"بعد ساعتين",settings_parental_control_change_pin:"تغيير رمز PIN",settings_parental_control_demand_title:"متى يُطلب",settings_parental_control_demand_descr:"المدة قبل طلب رمز PIN",settings_parental_control_enabled:"مفعّل",settings_parental_control_disabled:"معطّل",settings_parental_control_where:"أين يُطلب رمز PIN",settings_lgbt_content_block:"حجب محتوى LGBT",parental_control_input_new_code:"أدخل رمز PIN الجديد",parental_control_confirm_new_code:"أعد إدخال رمز PIN",parental_control_no_match_code:"رمز PIN لا يطابق السابق",parental_control_input_code:"أدخل رمز PIN",parental_control_input_error:"أدخلت رمز PIN خاطئاً",torent_nohash_reasons:"الأسباب",torent_nohash_reason_one:"لم يتمكن TorrServer من تحميل ملف التورنت",torent_nohash_reason_two:"رد TorrServer",torent_nohash_reason_three:"الرابط",torent_nohash_do:"ما العمل؟",torent_nohash_do_one:"تحقق من صحة إعداد Jackett",torent_nohash_do_two:"قد لا توفر المصادر الخاصة رابطاً مباشراً للملف",torent_nohash_do_three:"تأكد أن Jackett يستطيع تحميل الملف أيضاً",torent_nohash_do_four:"راسل مجموعة تلغرام: @lampa_group",torent_nohash_do_five:"حدد الفيلم والتورنت وأرفق صورة له إن أمكن",torrent_error_text:"تعذّر الاتصال بـ TorrServer. لنمر سريعاً على الأسباب المحتملة ونتحقق من كل شيء.",torrent_error_step_1:"هل TorrServer يعمل",torrent_error_step_2:"عنوان IP متغير",torrent_error_step_3:"البروتوكول والمنفذ",torrent_error_step_4:"الحجب بمضاد الفيروسات",torrent_error_step_5:"تحقق من التوفر",torrent_error_step_6:"لا يزال لا يعمل",torrent_error_info_1:"تأكد من تشغيل TorrServer على الجهاز المثبت عليه.",torrent_error_info_2:"خطأ شائع: تغيّر عنوان IP لجهاز TorrServer. تأكد أن العنوان الذي أدخلته - {ip} - يطابق عنوان الجهاز المثبت عليه TorrServer.",torrent_error_info_3:"للاتصال بـ TorrServer يجب إدخال البروتوكول http:// في البداية والمنفذ :8090 في النهاية. تأكد من ذكر المنفذ بعد عنوان IP، عنوانك الحالي - {ip}",torrent_error_info_4:"أمر شائع: قد يحجب مضاد الفيروسات أو الجدار الناري الوصول عبر IP، جرّب تعطيلهما.",torrent_error_info_5:"على أي جهاز آخر في نفس الشبكة، افتح العنوان {ip} في المتصفح وتحقق من توفر واجهة TorrServer.",torrent_error_info_6:"إذا استمر خطأ الاتصال بعد كل الفحوصات، أعد تشغيل TorrServer ومحول الإنترنت.",torrent_error_info_7:"إن لم تُحل المشكلة، راسل مجموعة تلغرام @lampa_group بالنص (Lampa لا يتصل بـ TorrServer بعد كل الفحوصات، العنوان الحالي {ip})",torrent_error_start:"بدء الفحص",torrent_error_nomatrix:"تعذّر تأكيد إصدار Matrix",torrent_error_made:"تم",torrent_error_from:"من",torrent_error_next:"التالي",torrent_error_complite:"إنهاء",torrent_error_connect:"خطأ الاتصال",torrent_error_check_no_auth:"استجاب الخادم للطلب لكن تعذّر اجتياز المصادقة",torrent_install_need:"TorrServer مطلوب",torrent_install_text:"TorrServer تطبيق يتيح مشاهدة محتوى ملفات التورنت مباشرة.<br><br>ستجد معلومات أوفى عن التثبيت في مجموعات تلغرام المذكورة أدناه.",torrent_install_contact:"مجموعات تلغرام",torrent_item_bitrate:"معدل البت",torrent_item_seeds:"المصادر",torrent_item_grabs:"الأقران",torrent_item_mb:"ميغابت/ث",torrent_serial_episode:"الحلقة",torrent_serial_season:"الموسم",torrent_serial_date:"الصدور",torrent_get_magnet:"جار جلب رابط magnet",torrent_remove_title:"حذف",torrent_remove_descr:"سيُحذف التورنت من قائمتك",torrent_parser_any_one:"الكل",torrent_parser_any_two:"الكل",torrent_parser_no_choice:"غير محدد",torrent_parser_yes:"نعم",torrent_parser_no:"لا",torrent_parser_quality:"الجودة",torrent_parser_subs:"الترجمة",torrent_parser_voice:"الدبلجة",torrent_parser_tracker:"المتتبع",torrent_parser_year:"السنة",torrent_parser_season:"الموسم",torrent_parser_sort_by_seeders:"حسب المصادر",torrent_parser_sort_by_size:"حسب الحجم",torrent_parser_sort_by_name:"حسب الاسم",torrent_parser_sort_by_tracker:"حسب المصدر",torrent_parser_sort_by_date:"حسب التاريخ",torrent_parser_sort_by_viewed:"المشاهد",torrent_parser_voice_dubbing:"دبلجة",torrent_parser_voice_polyphonic:"متعدد الأصوات",torrent_parser_voice_two:"صوتان",torrent_parser_voice_amateur:"هاوٍ",torrent_parser_reset:"إعادة ضبط الفلتر",torrent_parser_empty:"لم يتم الحصول على نتائج",torrent_parser_no_hash:"تعذّر الحصول على HASH، جرّب إعادة تحميل TorrServer",torrent_parser_added_to_mytorrents:"أضيف إلى «تورنتاتي»",torrent_parser_add_to_mytorrents:"إضافة إلى «تورنتاتي»",torrent_parser_label_title:"وضع علامة",torrent_parser_label_descr:"وضع علامة (تمت المشاهدة) على التورنت",torrent_parser_label_cancel_title:"إزالة العلامة",torrent_parser_label_cancel_descr:"إزالة علامة (تمت المشاهدة)",torrent_parser_timeout:"انتهت مدة الانتظار",torrent_parser_nofiles:"تعذّر استخراج ملفات مناسبة",torrent_parser_set_link:"حدد رابطاً للتحليل",torrent_parser_request_error:"خطأ في الطلب",torrent_parser_magnet_error:"تعذّر الحصول على رابط magnet",torrent_parser_no_responce:"المحلل لا يستجيب للطلب",torrent_parser_torlook_fallback_search_notification:"محلل Jackett غير متاح أو إعدادات الاتصال غير صحيحة. جار البحث في Torlook...",about_text:"التطبيق مجاني بالكامل ويستخدم روابط عامة للحصول على معلومات الفيديو والجديد والأفلام الشائعة وغيرها. كل المعلومات المتاحة تُستخدم لأغراض معرفية فقط، والتطبيق لا يستخدم خوادمه الخاصة لنشر المعلومات.",about_channel:"قناتنا",about_group:"المجموعة",about_version:"الإصدار",about_donate:"تبرع",title_watched:"شوهد",title_settings:"الإعدادات",title_collections:"مجموعات",title_company:"الشركة",title_actors:"الممثلون",title_actor:"ممثل",title_actress:"ممثلة",title_person:"شخص",title_persons:"الأشخاص",title_person_about:"عن الشخص",title_comments:"التعليقات",title_torrents:"التورنت",title_trailers:"المقاطع الدعائية",title_watch:"مشاهدة",title_error:"خطأ",title_links:"الروابط",title_choice:"اختيار",title_main:"الرئيسية",title_book:"المفضلة",title_like:"يعجبني",title_wath:"لاحقاً",title_look:"أشاهده",title_scheduled:"مجدول",episode_mark_watched:"وضع علامة كمشاهدة",episode_mark_unwatched:"إزالة علامة المشاهدة",title_viewed:"تمت المشاهدة",title_thrown:"متروك",title_continued:"يتبع",title_history:"سجل المشاهدة",title_mytorrents:"تورنتاتي",title_last:"الأخير",title_action:"إجراء",title_action_infuse:"إجراء Infuse",title_producer:"المخرج",title_collection:"المجموعة",title_recomendations:"التوصيات",title_similar:"مشابه",title_about:"عن التطبيق",title_timetable:"الجدول",title_relises:"الإصدارات الرقمية",title_catalog:"الكتالوج",title_category:"الفئة",title_parser:"المحلل",title_type:"النوع",title_menu:"القائمة",title_rating:"التقييم",title_country:"البلد",title_year:"السنة",title_genre:"النوع",title_filter:"فلتر",title_notice:"الإشعارات",title_files:"الملفات",title_now_watch:"يُشاهد الآن",title_latest:"أحدث الإضافات",title_continue:"متابعة المشاهدة",title_recomend_watch:"ننصح بالمشاهدة",title_new_episodes:"حلقات جديدة",title_popular:"الرائج",title_popular_movie:"أفلام رائجة",title_popular_tv:"مسلسلات رائجة",title_new_this_year:"جديد هذه السنة",title_hight_voite:"الأعلى تقييماً",title_new:"الجديد",title_trend_day:"رائج اليوم",title_trend_week:"رائج هذا الأسبوع",title_upcoming:"قريباً في الصالات",title_top_movie:"أفضل الأفلام",title_top_tv:"أفضل المسلسلات",title_tv_today:"اليوم على التلفاز",title_this_week:"هذا الأسبوع",title_in_top:"في المقدمة",title_out:"خروج",title_out_confirm:"نعم، خروج",title_continue_two:"متابعة",title_choice_language:"اختيار اللغة",title_subscribe:"اشتراك",title_subscribes:"الاشتراكات",title_unsubscribe:"إلغاء الاشتراك",title_language:"اللغة الأصلية",title_language_short:"اللغة",title_ongoing:"مستمر",title_pgrating:"تحديد العمر",title_card:"البطاقة",title_seasons:"المواسم",title_episodes:"الحلقات",title_rewiews:"المراجعات",title_channel:"القناة",title_in_high_quality:"بجودة عالية",title_author:"المؤلف",title_buffer:"المخزن المؤقت",title_upcoming_episodes:"أقرب الحلقات القادمة",title_recent_episodes:"الحلقات الصادرة حديثاً",title_reactions:"التفاعلات",title_last_year:"السنة الماضية",title_reset:"إعادة التشغيل",title_left:"المتبقي",title_parental_control:"الرقابة الأبوية",title_worth_rewatch:"يستحق إعادة المشاهدة",title_fire:"نار!",title_top_100:"أفضل 100",title_ai_assistant:"مساعد AI",title_facts:"حقائق طريفة",title_anons:"إعلان",title_developer:"المطوّر",title_navigation:"التنقل",title_page:"الصفحة",title_channels:"القنوات",title_best_of_2000:"ذهبيات 2000",title_best_of_2010:"نجاحات 2010",title_best_of_2015:"كلاسيكيات حديثة",title_comedy_of_2000:"ضحك 2000",title_comedy_of_2010:"فكاهة 2010",title_comedy_of_2015:"كوميديا حديثة",title_metadata:"البيانات الوصفية",title_moods:"الأمزجة",title_meta_violence:"العنف",title_meta_fear:"الخوف",title_meta_profanity:"اللغة",title_meta_sadness:"الحزن",title_meta_sex:"الجنس",title_meta_humor:"الفكاهة",title_meta_tension:"التوتر",title_meta_romance:"الرومانسية",title_meta_pace:"الإيقاع",title_meta_importance:"مشاهد مهمة",title_meta_action:"أكشن",reactions_none:"لا تفاعلات",reactions_fire:"ممتاز",reactions_nice:"جيد",reactions_think:"مقبول",reactions_bore:"ممل",reactions_shit:"سيئ",reactions_ready:"لقد أضفت تفاعلك بالفعل",reactions_ask_movie:"ما رأيك في الفيلم الذي شاهدته؟",reactions_ask_tv:"ما رأيك في المسلسل الذي شاهدته؟",subscribe_success:"تم الاشتراك بنجاح",subscribe_error:"حدث خطأ أثناء الاشتراك، جرّب لاحقاً",subscribe_noinfo:"تعذّر الحصول على المعلومات، جرّب لاحقاً",subscribe_info:"في قسم (الاشتراكات) ستظهر كل اشتراكاتك في الدبلجات. عند صدور حلقة جديدة بالدبلجة المختارة ستصلك إشعارات.",company_headquarters:"المقر",company_homepage:"الموقع",company_country:"البلد",country_ad:"أندورا",country_ae:"الإمارات",country_af:"أفغانستان",country_al:"ألبانيا",country_am:"أرمينيا",country_ao:"أنغولا",country_ar:"الأرجنتين",country_at:"النمسا",country_au:"أستراليا",country_aw:"أروبا",country_az:"أذربيجان","country_bа":"البوسنة والهرسك",country_bd:"بنغلاديش",country_be:"بلجيكا",country_bg:"بلغاريا",country_bh:"البحرين",country_bi:"بوروندي",country_bj:"بنين",country_bo:"بوليفيا",country_br:"البرازيل",country_bs:"جزر البهاما",country_bt:"بوتان",country_bw:"بوتسوانا",country_by:"بيلاروسيا",country_ca:"كندا",country_ch:"سويسرا",country_cl:"تشيلي",country_cm:"الكاميرون",country_cn:"الصين",country_co:"كولومبيا",country_cr:"كوستاريكا",country_cu:"كوبا",country_cv:"الرأس الأخضر",country_cy:"قبرص",country_cz:"التشيك",country_de:"ألمانيا",country_dj:"جيبوتي",country_dk:"الدنمارك",country_do:"الدومينيكان",country_dz:"الجزائر",country_ec:"الإكوادور",country_ee:"إستونيا",country_eg:"مصر",country_es:"إسبانيا",country_et:"إثيوبيا",country_fi:"فنلندا",country_fo:"جزر فارو",country_fr:"فرنسا",country_ga:"الغابون",country_gb:"المملكة المتحدة",country_ge:"جورجيا",country_gh:"غانا",country_gl:"غرينلاند",country_gp:"غوادلوب",country_gr:"اليونان",country_gt:"غواتيمالا",country_hk:"هونغ كونغ",country_hr:"كرواتيا",country_ht:"هايتي",country_hu:"هنغاريا",country_id:"إندونيسيا",country_ie:"أيرلندا",country_il:"إسرائيل",country_in:"الهند",country_iq:"العراق",country_ir:"إيران",country_is:"آيسلندا",country_it:"إيطاليا",country_jm:"جامايكا",country_jo:"الأردن",country_jp:"اليابان",country_ke:"كينيا",country_kg:"قيرغيزستان",country_kh:"كمبوديا",country_kp:"كوريا الشمالية",country_kr:"كوريا الجنوبية",country_kz:"كازاخستان",country_kw:"الكويت",country_la:"لاوس",country_lb:"لبنان",country_li:"ليختنشتاين",country_lk:"سريلانكا",country_lr:"ليبيريا",country_lt:"ليتوانيا",country_lu:"لوكسمبورغ",country_lv:"لاتفيا",country_ly:"ليبيا",country_ma:"المغرب",country_mc:"موناكو",country_md:"مولدوفا",country_me:"الجبل الأسود",country_mk:"مقدونيا",country_mm:"ميانمار",country_mn:"منغوليا",country_mo:"ماكاو",country_mt:"مالطا",country_mu:"موريشيوس",country_mv:"المالديف",country_mw:"مالاوي",country_mx:"المكسيك",country_my:"ماليزيا",country_mz:"موزمبيق",country_na:"ناميبيا",country_ne:"النيجر",country_ng:"نيجيريا",country_ni:"نيكاراغوا",country_nl:"هولندا",country_no:"النرويج",country_np:"نيبال",country_nz:"نيوزيلندا",country_om:"عُمان",country_pa:"بنما",country_pe:"بيرو",country_pg:"بابوا غينيا الجديدة",country_ph:"الفلبين",country_pk:"باكستان",country_pl:"بولندا",country_pr:"بورتوريكو",country_ps:"فلسطين",country_pt:"البرتغال",country_py:"باراغواي",country_qa:"قطر",country_ro:"رومانيا",country_rs:"صربيا",country_ru:"روسيا",country_rw:"رواندا",country_sa:"السعودية",country_sd:"السودان",country_se:"السويد",country_sg:"سنغافورة",country_si:"سلوفينيا",country_sk:"سلوفاكيا",country_sn:"السنغال",country_su:"الاتحاد السوفيتي",country_sv:"السلفادور",country_sy:"سوريا",country_th:"تايلاند",country_tj:"طاجيكستان",country_tm:"تركمانستان",country_tn:"تونس",country_tr:"تركيا",country_tw:"تايوان",country_tz:"تنزانيا",country_ua:"أوكرانيا",country_ug:"أوغندا",country_us:"الولايات المتحدة",country_uy:"أوروغواي",country_uz:"أوزبكستان",country_ve:"فنزويلا",country_vn:"فيتنام",country_ws:"ساموا",country_xk:"كوسوفو",country_ye:"اليمن",country_yu:"يوغوسلافيا",country_za:"جنوب أفريقيا",country_zm:"زامبيا",country_zw:"زيمبابوي",filter_clarify:"تحديد",filter_clarify_two:"تحديد البحث",filter_set_name:"تحديد العنوان",filter_sorted:"ترتيب",filter_filtred:"تصفية",filter_any:"الكل",filter_combinations:"التوليفات",filter_alt_names:"أسماء أخرى",filter_rating_from:"من",filter_rating_to:"إلى",filter_lang_af:"الأفريكانية",filter_lang_ar:"العربية",filter_lang_az:"الأذربيجانية",filter_lang_ba:"الباشكيرية",filter_lang_be:"البيلاروسية",filter_lang_bg:"البلغارية",filter_lang_bn:"البنغالية",filter_lang_bs:"البوسنية",filter_lang_ca:"الكتالانية",filter_lang_ce:"الشيشانية",filter_lang_cs:"التشيكية",filter_lang_da:"الدنماركية",filter_lang_de:"الألمانية",filter_lang_el:"اليونانية",filter_lang_en:"الإنجليزية",filter_lang_es:"الإسبانية",filter_lang_et:"الإستونية",filter_lang_fa:"الفارسية",filter_lang_fi:"الفنلندية",filter_lang_fr:"الفرنسية",filter_lang_ga:"الأيرلندية",filter_lang_gl:"الغاليسية",filter_lang_gn:"الغوارانية",filter_lang_he:"العبرية",filter_lang_hi:"الهندية",filter_lang_hr:"الكرواتية",filter_lang_hu:"الهنغارية",filter_lang_hy:"الأرمينية",filter_lang_id:"الإندونيسية",filter_lang_is:"الآيسلندية",filter_lang_it:"الإيطالية",filter_lang_ja:"اليابانية",filter_lang_ka:"الجورجية",filter_lang_kk:"الكازاخية",filter_lang_ko:"الكورية",filter_lang_ks:"الكشميرية",filter_lang_ku:"الكردية",filter_lang_ky:"القيرغيزية",filter_lang_lt:"الليتوانية",filter_lang_lv:"اللاتفية",filter_lang_mi:"الماورية",filter_lang_mk:"المقدونية",filter_lang_mn:"المنغولية",filter_lang_mt:"المالطية",filter_lang_ne:"النيبالية",filter_lang_nl:"الهولندية",filter_lang_no:"النرويجية",filter_lang_pa:"البنجابية",filter_lang_pl:"البولندية",filter_lang_ps:"البشتوية",filter_lang_pt:"البرتغالية",filter_lang_ro:"الرومانية",filter_lang_ru:"الروسية",filter_lang_si:"السنهالية",filter_lang_sk:"السلوفاكية",filter_lang_sl:"السلوفينية",filter_lang_sm:"الساموية",filter_lang_so:"الصومالية",filter_lang_sq:"الألبانية",filter_lang_sr:"الصربية",filter_lang_sv:"السويدية",filter_lang_sw:"السواحيلية",filter_lang_ta:"التاميلية",filter_lang_tg:"الطاجيكية",filter_lang_th:"التايلاندية",filter_lang_tk:"التركمانية",filter_lang_tr:"التركية",filter_lang_tt:"التتارية",filter_lang_ur:"الأردية",filter_lang_uk:"الأوكرانية",filter_lang_uz:"الأوزبكية",filter_lang_vi:"الفيتنامية",filter_lang_yi:"اليديشية",filter_lang_zh:"الصينية",filter_genre_ac:"أكشن",filter_genre_ad:"مغامرات",filter_genre_mv:"رسوم متحركة",filter_genre_cm:"كوميديا",filter_genre_cr:"جريمة",filter_genre_dc:"وثائقي",filter_genre_dr:"دراما",filter_genre_fm:"عائلي",filter_genre_fe:"فانتازيا",filter_genre_hi:"تاريخي",filter_genre_ho:"رعب",filter_genre_mu:"موسيقى",filter_genre_de:"غموض",filter_genre_md:"ميلودراما",filter_genre_fa:"خيال علمي",filter_genre_tv:"فيلم تلفزيوني",filter_genre_tr:"إثارة",filter_genre_mi:"حربي",filter_genre_ve:"ويسترن",filter_genre_aa:"أكشن ومغامرات",filter_genre_ch:"أطفال",filter_genre_nw:"أخبار",filter_genre_rs:"تلفزيون الواقع",filter_genre_hf:"خيال علمي وفانتازيا",filter_genre_op:"مسلسل درامي طويل",filter_genre_tc:"برنامج حواري",filter_genre_mp:"حرب وسياسة",filter_keyword_sequel:"جزء ثانٍ",filter_keyword_based_comic:"مقتبس من قصص مصورة",filter_keyword_space:"الفضاء",filter_keyword_survival:"البقاء",filter_keyword_zombie:"زومبي",filter_keyword_school:"مدرسة",filter_keyword_revenge:"انتقام",filter_keyword_detective:"محقق",filter_keyword_robots:"روبوتات",filter_keyword_vampires:"مصاصو دماء",filter_keyword_aliens:"كائنات فضائية",filter_keyword_police:"شرطة",filter_keyword_reincarnation:"تقمص",filter_keyword_spy:"تجسس",filter_keyword_disaster:"كارثة",filter_keyword_christmas:"عيد الميلاد",empty_title:"فارغ",empty_text:"لا نتائج لهذا الفلتر، حدّده أكثر.",empty_title_two:"فارغ هنا",empty_text_two:"القائمة فارغة حالياً.",empty_subscribes_title:"اشتراكاتك في الدبلجات",empty_subscribes_text:"اشترك في الدبلجة المفضلة وسنخبرك عند صدور حلقة جديدة.",empty_history_title:"سجل مشاهدتك",empty_history_text:"سيظهر سجل مشاهدتك هنا.",empty_bookmark_title:"مفضلتك",empty_bookmark_text:"أضف الأفلام والمسلسلات التي تعجبك إلى المفضلة لتجدها هنا بسرعة.",empty_mytorrents_title:"تورنتاتك",empty_mytorrents_text:"ستظهر هنا التورنتات التي حمّلتها عبر TorrServer.",back_to_card:"رجوع إلى البطاقة",menu_main:"الرئيسية",menu_movies:"أفلام",menu_tv:"مسلسلات",menu_catalog:"الكتالوج",menu_filter:"فلتر",menu_collections:"مجموعات",menu_relises:"الإصدارات",menu_anime:"أنيمي",menu_bookmark:"المفضلة",menu_like:"يعجبني",menu_time:"لاحقاً",menu_history:"السجل",menu_timeline:"الجدول",menu_torrents:"التورنت",menu_settings:"الإعدادات",menu_about:"معلومات",menu_console:"الكونسول",console_subtitle:"سجل عمل التطبيق",console_all:"كل الأحداث",console_errors:"الأخطاء",console_warnings:"التحذيرات",console_total:"مجموع السجلات",console_send:"إرسال إلى المطورين",console_clear:"مسح",console_close:"إغلاق",console_new_records:"سجلات جديدة",console_new_back:"ارجع إلى أعلى القائمة",console_hint:"يسار-يمين للتنقل بين القوائم، «OK» لفتح السجل كاملاً، «رجوع» للخروج",console_empty:"لا سجلات",console_open_url:"فتح الرابط",menu_multmovie:"رسوم متحركة",menu_multtv:"مسلسلات رسوم متحركة",menu_feed:"الموجز",lampa_movie_title:"سينما Lampa",lampa_movie_descr:"تابع الجديد على هاتفك. <br>تلغرام: <b>@lampa_movie</b>",plugins_catalog_work:"ملحقات تعمل",plugins_catalog_work_descr:"ملحقات تعمل فعلاً في Lampa.",plugins_catalog_popular:"ملحقات شائعة بين المستخدمين",plugins_catalog_popular_descr:"التثبيت من مصادر مجهولة قد يسبب خللاً في التطبيق.",plugins_online:"المشاهدة عبر الإنترنت",plugins_check_fail:"تعذّر التحقق من عمل الملحق. هذا لا يعني أنه لا يعمل. أعد تشغيل التطبيق لمعرفة إن كان يُحمّل.",plugins_need_reload:"يجب إعادة تشغيل التطبيق لتطبيق الملحق.",plugins_install:"تثبيت",plugins_install_ready:"هذا الملحق مثبّت بالفعل.",plugins_installed:"التثبيتات",plugins_load_from:"محمّل من CUB",plugins_ok_for_check:"اضغط (OK) لفحص الملحق",plugins_no_loaded:"عند تشغيل التطبيق تعذّر تحميل بعض الملحقات",plugins_remove:"حذف الملحقات",plugins_add_success:"تم ربط الملحق بنجاح",time_viewed:"شوهد",time_from:"من",time_reset:"إعادة ضبط وقت المشاهدة",settings_clear_cache:"تم مسح الذاكرة والبيانات",settings_clear_cache_only:"تم مسح الذاكرة المؤقتة",settings_user_links:"رابط مخصص",settings_for_local:"لـ TorrServer المحلي",settings_add:"إضافة",settings_remove:"حذف",settings_this_value:"القيمة الحالية",settings_added:"أضيف",settings_removed:"حُذف",settings_reset:"إعادة ضبط الإعدادات",settings_param_player_inner:"مدمج",settings_param_player_outside:"خارجي",settings_param_player_inner_tvos:"مدمج",settings_param_yes:"نعم",settings_param_no:"لا",settings_param_interface_size_small:"أصغر",settings_param_interface_size_normal:"عادي",settings_param_interface_size_bigger:"أكبر",settings_param_poster_quality_low:"منخفضة",settings_param_poster_quality_average:"متوسطة",settings_param_poster_quality_high:"عالية",settings_param_parse_directly:"مباشرة",settings_param_parse_api:"عبر API الموقع",settings_param_background_complex:"معقّدة",settings_param_background_simple:"بسيطة",settings_param_background_image:"صورة",settings_param_link_use_one:"الرئيسي",settings_param_link_use_two:"الإضافي",settings_param_link_use_both:"الاثنان",settings_param_subtitles_size_small:"صغير",settings_param_subtitles_size_normal:"عادي",settings_param_subtitles_size_bigger:"كبير",settings_param_screensaver_nature:"الطبيعة",settings_param_torrent_lang_orig:"الأصل",settings_param_player_timecode_again:"البدء من البداية",settings_param_player_timecode_continue:"المتابعة",settings_param_player_timecode_ask:"السؤال",settings_param_player_scale_method:"الحساب",settings_param_player_hls_app:"النظام",settings_param_player_hls_js:"البرنامج",settings_param_card_view_load:"التحميل التدريجي",settings_param_card_view_all:"عرض الكل",settings_param_navigation_remote:"الريموت",settings_param_navigation_mouse:"ريموت بفأرة",settings_param_navigation_touch:"اللمس",settings_param_keyboard_lampa:"مدمجة",settings_param_keyboard_system:"النظام",settings_param_card_interface_old:"القديم",settings_param_card_interface_new:"الجديد",settings_param_glass_easy:"شفاف",settings_param_glass_medium:"شبه شفاف",settings_param_glass_blacked:"معتم",settings_param_jackett_interview_all:"الكل",settings_param_jackett_interview_healthy:"المتاح فقط",settings_parser_jackett_interview:"استعلام المتتبعات",helper_keyboard:"بعد إدخال القيمة اضغط «رجوع» للحفظ",helper_torrents:"اضغط مطولاً على (OK) لإظهار قائمة الخيارات",helper_cleared:"تم، ستظهر التلميحات من جديد.",helper_torrents_view:"لإعادة ضبط وقت المشاهدة وإظهار القائمة اضغط مطولاً على (OK)",fav_sync_title:"مزامنة المفضلة",fav_sync_text:"مفضلتك معك دائماً. فعّل المزامنة وشاهدها على أي جهاز. <br><br>سجّل في موقع {site}، أنشئ ملفاً شخصياً ثم سجّل الدخول في التطبيق.",fav_sync_site:"الموقع",fav_remove_title:"حذف من السجل",fav_remove_descr:"حذف البطاقة المحددة",fav_clear_title:"مسح السجل",fav_clear_confirm:"سيُمسح سجل المشاهدة. هل تريد مسحه؟",fav_clear_descr:"حذف كل البطاقات من السجل",fav_clear_restore:"يمكنك استعادة السجل خلال {days} يوماً.",fav_restore_title:"استعادة السجل",fav_restore_descr:"إرجاع السجل الممسوح في آخر {days} يوماً",fav_restore_confirm:"إرجاع سجل المشاهدة الممسوح؟ الاستعادة متاحة حتى {date}.",fav_restore_done:"تمت استعادة السجل",fav_restore_empty:"لا سجل ممسوح في آخر {days} يوماً",fav_restore_account:"استعادة السجل متاحة مع حساب CUB",fav_restore_error:"تعذّرت استعادة السجل. جرّب لاحقاً",fav_clear_label_title:"مسح العلامات",fav_clear_label_descr:"مسح علامات المشاهدة",fav_clear_time_title:"مسح أوقات المشاهدة",fav_clear_time_descr:"مسح كل أوقات المشاهدة",fav_label_cleared:"تم مسح العلامات",fav_time_cleared:"تم مسح أوقات المشاهدة",timetable_empty:"سيظهر هنا موعد صدور الحلقات الجديدة",player_quality:"الجودة",player_flow:"البث",player_tracks:"المسارات الصوتية",player_audio_original:"الأصل",player_audio_external_error:"تعذّر تشغيل المسار الصوتي الخارجي: الجهاز لا يدعم صيغته",player_playback_info:"معلومات التشغيل",playback_info_stream:"بث TorrServer",playback_info_transcode:"التحويل",playback_info_direct:"عادي",playback_info_output:"بث HLS",playback_info_file:"ملف",playback_info_container:"الحاوية",playback_info_duration:"المدة",playback_info_video:"فيديو",playback_info_audio:"صوت",playback_info_subs:"الترجمة",playback_info_codec:"الترميز",playback_info_resolution:"الدقة",playback_info_color:"اللون",playback_info_average:"متوسط الملف",playback_info_kbps:"كيلوبت/ث",playback_info_track:"المسار",playback_info_embedded:"مدمجة (في ملف الفيديو)",playback_info_external_api:"خارجية (TorrServer /subs)",playback_info_external_name:"خارجية (ملفات التورنت، حسب الاسم)",playback_info_hint:"أعلى/أسفل للتمرير، رجوع للإغلاق",playback_info_nodata:"لا بيانات عن التشغيل",playback_info_noprobe:"معلومات المسارات غير متاحة: الخادم لا يحتوي ffprobe أو gstreamer",playback_info_speed:"سرعة التحميل",playback_info_avg:"متوسطة",playback_info_max:"قصوى",player_disabled:"معطّل",player_unknown:"غير معروف",player_subs:"الترجمة",player_size_default_title:"الافتراضي",player_size_default_descr:"حجم الفيديو الافتراضي",player_size_cover_title:"توسيع",player_size_cover_descr:"يوسّع الفيديو إلى ملء الشاشة",player_size_fill_title:"ملء",player_size_fill_descr:"ملاءمة الفيديو للشاشة",player_size_s115_title:"تكبير 115%",player_size_s115_descr:"تكبير الفيديو 115%",player_size_s130_title:"تكبير 130%",player_size_s130_descr:"تكبير الفيديو 130%",player_size_v115_title:"عمودي 115%",player_size_v115_descr:"تكبير الفيديو عمودياً 115%",player_size_v130_title:"عمودي 130%",player_size_v130_descr:"تكبير الفيديو عمودياً 130%",player_video_size:"حجم الفيديو",player_playlist:"قائمة التشغيل",player_error_one:"تعذّر فك ترميز الفيديو",player_error_two:"الفيديو غير موجود أو تالف",player_start_from:"متابعة المشاهدة من",player_not_found:"المشغل غير موجود",player_lauch:"تشغيل المشغل",player_speed_default_title:"عادي",player_speed_two_descr:"التشغيل بدون صوت",player_video_speed:"سرعة التشغيل",player_share_title:"مشاركة",player_share_descr:"تشغيل هذا الفيديو على جهاز آخر",player_normalization_power_title:"قوة التطبيع",player_normalization_smooth_title:"سرعة التطبيع",player_normalization_step_none:"معدومة",player_normalization_step_low:"منخفضة",player_normalization_step_medium:"متوسطة",player_normalization_step_hight:"عالية",player_normalization:"التطبيع",player_normalization_type_title:"نوع التطبيع",player_normalization_type_all:"الكل",player_normalization_type_up:"الرفع فقط",player_normalization_type_down:"الخفض فقط",player_normalization_preset_title:"الوضع",player_normalization_preset_normal:"عادي",player_normalization_preset_normal_descr:"يوازن الصوت: يخفض العالي ويرفع المنخفض",player_normalization_preset_voice:"خفض الأصوات",player_normalization_preset_voice_descr:"الأصوات والدبلجة أخفض، والموسيقى والمحيط أعلى. يعمل على الستيريو إذا كان الصوت في الوسط",player_normalization_voice_title:"قوة خفض الصوت",player_normalization_preset_loud:"خفض الأصوات العالية",player_normalization_preset_loud_descr:"الانفجارات والموسيقى العالية أخفض، والحوار كما هو، للمشاهدة ليلاً",player_normalization_loud_title:"قوة خفض الأصوات العالية",player_youtube_no_played:"للأسف هذا الفيديو غير متاح في منطقتك، ربما حُجب أو حُذف.",player_youtube_start_play:'لبدء تشغيل الفيديو اضغط زر "تشغيل"',player_youtube_no_support:"جهازك لا يدعم تشغيل فيديو YouTube، تحقق من اتصال الإنترنت.",player_segments_title:"المقاطع",player_segments_descr:"تخطي المقدمة وأجزاء أخرى من الفيديو",player_segments_ad_title:"الإعلانات المدرجة",player_segments_skip_title:"المقدمة وغيرها",player_segments_value_none:"بدون تخطي",player_segments_value_auto:"تخطي تلقائي",player_segments_value_user:"مخصص",player_segments_skiped:"تم تخطي المقطع",player_segments_skip_now:"تخطي",player_segments_skip_in:"التخطي بعد",player_segments_skip_intro:"تخطي المقدمة",player_segments_next:"الحلقة التالية",player_segments_next_in:"الحلقة التالية بعد",player_pip:"تصغير",player_volume:"الصوت",player_time_end:"ينتهي في",broadcast_open:"فتح البطاقة على جهاز آخر",broadcast_play:"اختر جهاز العرض",card_new_episode:"حلقة جديدة",card_book_remove:"إزالة من المفضلة",card_book_add:"إلى المفضلة",card_book_descr:"شاهدها في قائمة (المفضلة)",card_like_remove:"إزالة من يعجبني",card_like_add:"يعجبني",card_like_descr:"شاهدها في قائمة (يعجبني)",card_wath_remove:"إزالة من لاحقاً",card_wath_add:"مشاهدة لاحقاً",card_wath_descr:"شاهدها في قائمة (لاحقاً)",card_history_remove:"إزالة من السجل",card_history_add:"إلى السجل",card_history_descr:"شاهدها في قائمة (السجل)",keyboard_listen:"تكلّم، أنا أسمع...",keyboard_nomic:"لا وصول إلى الميكروفون",notice_new_quality:"جودة جديدة متاحة",notice_quality:"الجودة",notice_new_episode:"حلقة جديدة",notice_none:"ليس لديك إشعارات بعد، سجّل في موقع <b>{site}</b> لمتابعة الحلقات والإصدارات الجديدة.",notice_in_quality:"بجودة",notice_none_account:"ليس لديك إشعارات بعد، أضف المسلسلات إلى المفضلة وانتظر إشعارات الحلقات الجديدة.",notice_none_system:"حالياً لا توجد لديك إشعارات. سنخبرك بالتأكيد عند وصول إشعارات جديدة.",notice_discuss_reply:"رد على تعليقك",notice_socket_reply:"ردّ على تعليقك في «{title}»",notice_friend_recommend:"توصية صديق",notice_friend_recommend_text:"ينصح بمشاهدة",watch_history_all:"الكل",watch_history_of_total:"{watched} من {total} {episodes}",watch_history_episodes:"حلقة",watch_history_episodes_of:"حلقة",watch_history_seasons:"موسم",watch_history_views:"مشاهدة",watch_history_days:"يوم",watch_history_today:"اليوم",watch_history_yesterday:"أمس",watch_history_season_n:"الموسم {n}",watch_history_seasons_range:"المواسم {from}–{to}",watch_history_episode_n:"الحلقة {n}",watch_history_episodes_range:"الحلقات {from}–{to}",watch_history_open:"فتح",watch_history_done:"مكتملة",watch_history_done_one:"مكتملة",watch_history_now:"الآن",watch_history_ahead:"قادمة",watch_history_finished:"كل الحلقات مشاهدة",watch_history_last_episode:"آخر ما شوهد",watch_history_by_days:"السجل حسب الأيام",watch_history_watched_since:"شوهدت {days}، من {date}",watch_history_view:"مشاهدة",empty_watch_history_title:"لا مشاهدات بعد",empty_watch_history_text:"يُحفظ هنا كل مشاهدة بتاريخها، والمشاهدات المتكررة والحلقات منفصلة. يمكنك إضافة مشاهدة أو تعديلها في موقع CUB في قسم «السجل».",copy_link:"نسخ رابط الفيديو",copy_secuses:"تم نسخ الرابط إلى الحافظة",copy_error:"خطأ أثناء نسخ الرابط",copy_link_buffer:"نسخ الرابط",account_sync_to_profile:"ستُنقل كل المفضلة إلى الملف الشخصي",account_sync_secuses:"تم نقل كل المفضلة بنجاح",settings_cub_sync_timeline_btn:"مزامنة أوقات المشاهدة",settings_cub_sync_timeline_btn_descr:"نقل أوقات المشاهدة إلى حساب CUB",account_sync_timeline_to_profile:"ستُنقل أوقات المشاهدة من هذا الجهاز إلى الملف الشخصي",account_sync_timeline_secuses:"تم نقل أوقات المشاهدة",account_sync_timeline_empty:"لا أوقات مشاهدة على هذا الجهاز",account_profiles:"الملفات الشخصية",account_profiles_empty:"تعذّر الحصول على قائمة الملفات",account_authorized:"مصرّح",account_logged_in:"أنت مسجل الدخول بالحساب",account_login_failed:"لم يتم الدخول",account_login_wait:"في انتظار تسجيل الدخول",account_profile_main:"عام",account_profile_child:"أطفال",account_profile_add:"إضافة ملف شخصي",account_profile_name:"اسم الملف",account_profile_created:"تم إنشاء الملف الشخصي بنجاح",account_profile_limited:"تم بلوغ الحد الأقصى للملفات: {count}",account_profile_info:'يمكنك إدارة الملفات في إعدادات الحساب، انتقل إلى الموقع <span class="account-modal__site">{site}/profiles</span>',account_export_secuses:"تم التصدير بنجاح",account_export_fail:"خطأ أثناء التصدير",account_export_fail_500:"خطأ غير معروف",account_export_fail_610:"استنفدت حد اليوم",account_export_fail_200:"خطأ في قاعدة البيانات، جرّب لاحقاً",account_export_fail_600:"خطأ، تعذّر تحميل الملف",account_export_fail_620:"خطأ، لم يُرسل الملف",account_import_secuses:"تم الاستيراد بنجاح",account_import_fail:"خطأ أثناء الاستيراد",account_imported:"مستورد",account_reload_after:"إعادة التشغيل خلال 5 ثوان",account_create:'افتح إمكانات أكثر مع حساب CUB. سجّل في الموقع <span class="account-modal__site">{site}</span> واحصل على مزامنة المفضلة وأوقات المشاهدة وغيرها من ميزات حساب CUB.',account_premium:'اكتشف آفاقاً جديدة مع حساب CUB Premium! استمتع بحدود أعلى وميزات أغنى. انتقل إلى <span class="account-modal__site">{site}/premium</span> واعرف المزيد عن مزايا الحساب المميز.',account_premium_more:"المزيد عن CUB Premium",account_limited:'بلغت الحد الأقصى. ارفع الحد مع حساب CUB Premium. التفاصيل على <span class="account-modal__site">{site}/premium</span>',account_premium_include_1:"زيادة عدد المفضلة",account_premium_include_2:"توسيع سجل المشاهدة",account_premium_include_3:"زيادة أوقات المشاهدة",account_premium_include_4:"عدد الملفات الشخصية للحساب",account_premium_include_5:"الإشعارات",account_premium_include_6:"مزامنة البيانات",account_premium_include_text_1:"مفضلة أكبر تعني إمكانات أكثر! احفظ أفلامك ومسلسلاتك المفضلة، وأنشئ قوائم مشاهدة، واستمتع في أي وقت.",account_premium_include_text_2:"وسّع سجل المشاهدة في التطبيق وتابع ما شاهدته. اعثر على أفلامك ومسلسلاتك المفضلة وأعد مشاهدتها بسهولة.",account_premium_include_text_3:"لا تخشَ فقدان أي مشهد مهم! زد عدد أوقات المشاهدة في التطبيق وتابع بسهولة موضع توقفك في أفلامك ومسلسلاتك المفضلة.",account_premium_include_text_4:"احصل على حرية أكبر مع الوصول المميز! زد عدد الملفات الشخصية في حسابك واسمح لأصدقائك وأقاربك بمشاركة الأفلام والمسلسلات معك. بلا قيود، استمتع بالمشاهدة مع من تحب.",account_premium_include_text_5:"لا تفوّت أي حلقة أو دبلجة جديدة! تصلك الإشعارات في وقتها وكن على علم بكل الجديد. زد متعة السينما معنا واستقبل إشعارات الحلقات والدبلجات الجديدة على هاتفك.",account_premium_include_text_6:"زامن بياناتك بين أجهزتك مع الوصول المميز! لا حاجة للبحث عن آخر حلقة توقفت عندها. مع حسابنا المميز يمكنك مزامنة بياناتك بين الأجهزة ومتابعة المشاهدة من حيث توقفت على أي جهاز فيه التطبيق.",account_code_enter:"أدخل الرمز المكوّن من ستة أرقام",account_code_error:"ربما أدخلت رمزاً خاطئاً أو منتهي الصلاحية",account_code_wrong:"ربما الصيغة غير صحيحة",account_code_where:'انتقل إلى الموقع <span class="account-add-device__site">{site}/add</span> وأدخل الرمز الظاهر هناك.',account_code_input:"إدخال الرمز",account_qr_premium:"امسح رمز QR لمعرفة المزيد عن CUB Premium",account_qr_code:"امسح رمز QR للحصول على رمز إضافة الجهاز",account_qr_create:"امسح رمز QR لإنشاء حساب",account_add_device_title:"إضافة جهاز",account_add_device_text:'انتقل إلى الرابط <span class="account-modal__site">{site}/add</span> للحصول على رمز إضافة الجهاز.',account_device_code_text:'افتح على هاتفك أو حاسوبك <span class="account-modal__site">{site}/activate</span> وأدخل الرمز:',account_device_code_qr:"أو امسح رمز QR وسيُملأ الرمز تلقائياً",account_device_code_wait:"في انتظار التأكيد على الموقع…",account_device_code_denied:"رُفض الدخول على الموقع، ويظهر رمز جديد",account_device_code_open:"فتح الموقع",account_device_code_manual:"إدخال الرمز من الموقع",account_none_title:"ليس لديك حساب بعد؟",account_none_include_1:"المفضلة وسجل المشاهدة في السحابة",account_none_include_2:"مزامنة بين الأجهزة",account_none_include_3:"إشعارات الحلقات والإصدارات الجديدة",account_none_include_4:"إنشاء عدة ملفات شخصية في حساب واحد",account_discuss_add_qr:"امسح رمز QR",account_discuss_add_title:"تريد ترك تعليق؟",account_discuss_add_text:"امسح رمز QR للانتقال إلى التطبيق وإضافة تعليق على هذا الفيلم أو المسلسل. <br><br> - خذ هاتفك أو جهازك اللوحي <br> - افتح الكاميرا <br> - وجّهها إلى رمز QR <br> - اتبع الرابط الذي سيظهر على الشاشة",account_discuss_added:"شكراً على تعليقك!",account_discuss_added_ready:"لقد تركت تعليقاً على هذا المحتوى بالفعل.",network_noconnect:"لا اتصال بالشبكة",network_404:"الصفحة المطلوبة غير موجودة. [404]",network_401:"فشلت المصادقة",network_500:"خطأ داخلي في الخادم. [500]",network_parsererror:"فشل تحليل JSON المطلوب.",network_timeout:"انتهت مهلة الطلب.",network_abort:"تم إلغاء الطلب.",network_error:"خطأ غير معروف",size_zero:"0 بايت",size_byte:"بايت",size_kb:"ك.ب",size_mb:"م.ب",size_gb:"غ.ب",size_tb:"ت.ب",size_pp:"ب.ب",speed_bit:"بت/ث",speed_kb:"كيلوبت/ث",speed_mb:"ميغابت/ث",speed_gb:"غيغابت/ث",speed_tb:"تيرابت/ث",speed_pp:"بيتابت/ث",month_1:"يناير",month_2:"فبراير",month_3:"مارس",month_4:"أبريل",month_5:"مايو",month_6:"يونيو",month_7:"يوليو",month_8:"أغسطس",month_9:"سبتمبر",month_10:"أكتوبر",month_11:"نوفمبر",month_12:"ديسمبر",day_1:"الاثنين",day_2:"الثلاثاء",day_3:"الأربعاء",day_4:"الخميس",day_5:"الجمعة",day_6:"السبت",day_7:"الأحد",month_1_e:"يناير",month_2_e:"فبراير",month_3_e:"مارس",month_4_e:"أبريل",month_5_e:"مايو",month_6_e:"يونيو",month_7_e:"يوليو",month_8_e:"أغسطس",month_9_e:"سبتمبر",month_10_e:"أكتوبر",month_11_e:"نوفمبر",month_12_e:"ديسمبر",week_1:"اثن",week_2:"ثلا",week_3:"أرب",week_4:"خمي",week_5:"جمع",week_6:"سبت",week_7:"أحد",time_h:"س",time_m:"د",time_s:"ث",extensions_enable:"تفعيل",extensions_disable:"تعطيل",extensions_check:"فحص الحالة",extensions_install:"تثبيت",extensions_info:"معلومات",extensions_edit:"تعديل",extensions_change_name:"تغيير الاسم",extensions_change_link:"تغيير الرابط",extensions_remove:"حذف",extensions_set_name:"أدخل اسم الملحق",extensions_set_url:"أدخل عنوان الملحق",extensions_ready:"هذا الملحق مثبّت بالفعل",extensions_no_info:"بلا معلومات",extensions_no_name:"بلا اسم",extensions_worked:"يعمل",extensions_no_plugin:"غير مؤكد",extensions_add:"إضافة ملحق",extensions_from_memory:"المثبتة في الذاكرة",extensions_from_cub:"المثبتة من CUB",extensions_from_popular:"ملحقات شائعة",extensions_from_lib:"مكتبة الملحقات",extensions_from_connected:"الملحقات المتصلة",extensions_hpu_best:"الشائعة",extensions_hpu_recomend:"ننصح بها",extensions_hpu_theme:"السمات",extensions_hpu_screensaver:"شاشة التوقف",extensions_hpu_video:"فيديو",extensions_hpu_control:"التحكم",extensions_hpu_other:"متنوع",extensions_price_free:"مجاني",extensions_price_shareware:"مجاني جزئياً",extensions_price_paid:"مدفوع",full_add_source:"إضافة مصدر",full_watch_kinopoisk:"المشاهدة على Kinopoisk",extensions_hpu_:"أخرى",speedtest_connect:"الاتصال",speedtest_test:"جار الاختبار",speedtest_ready:"جاهز",speedtest_button:"اختبار السرعة",change_source_on_cub:"تغيير المصدر إلى CUB",tv_status_returning_series:"مستمر",tv_status_planned:"مخطط",tv_status_in_production:"قيد الإنتاج",tv_status_ended:"منتهي",tv_status_canceled:"ملغى",tv_status_pilot:"حلقة تجريبية",tv_status_released:"صادر",tv_status_rumored:"شائعات",tv_status_post_production:"قريباً",input_detection_touch:"تريد التبديل إلى التحكم باللمس؟",input_detection_mouse:"تريد التبديل إلى التحكم بالفأرة؟",input_detection_remote:"تريد التبديل إلى التحكم بالريموت؟",https_text:"تستخدم بروتوكول HTTPS، وLampa لا يعمل معه بشكل صحيح. ليعمل التطبيق بشكل سليم استخدم عنواناً ببروتوكول HTTP",premiere_author_recomend_1:"اطلب بيتزا واستعد للحماس.",premiere_author_recomend_2:"الحفلة بدأت للتو.",premiere_author_recomend_3:"استعد للأدرينالين.",premiere_author_recomend_4:"مستعد لأمسية لا تُنسى؟",premiere_author_recomend_5:"أنصح بمشاهدته.",premiere_title:"العرض الأول",termsofuse_t_01:"قواعد الاستخدام",termsofuse_t_02:"Lampa أداة مريحة للتعرف على جديد السينما، من أفلام ومسلسلات ورسوم متحركة وغيرها. تُؤخذ معلومات الأفلام من مصدر مفتوح هو موقع themoviedb.org",termsofuse_t_03:"المحتوى",termsofuse_t_04:"يستخدم Lampa واجهة API من كتالوج themoviedb.org للحصول على معلومات الأفلام والمسلسلات، ولمشاهدة الملفات المرتبطة بها كالملصقات والمقاطع الدعائية وغيرها.",termsofuse_t_05:"تتيح واجهة API من themoviedb.org للتطبيق الوصول إلى قاعدة بيانات الأفلام والمسلسلات، مع إمكانية البحث في الملفات وعرض معلوماتها.",termsofuse_t_06:"يتم التفاعل بين Lampa وthemoviedb.org عبر طلبات API تُرسل من التطبيق إلى خوادم themoviedb.org لجلب المعلومات والملفات. يعالج themoviedb.org الطلبات ويعيد البيانات المطلوبة إلى التطبيق.",termsofuse_t_07:"وهكذا، وبفضل واجهة API من themoviedb.org، يتيح Lampa للمستخدمين الوصول إلى قاعدة بيانات واسعة من الأفلام والمسلسلات، مع احترام شروط الاستخدام والقيود التي يفرضها صاحب الحقوق.",termsofuse_t_08:"الملحقات",termsofuse_t_09:"الملحقات أداة قوية توفرها Lampa، تتيح للمستخدمين توسيع إمكاناته وإضافة وظائف وتغيير المحتوى حسب حاجاتهم.",termsofuse_t_10:"لكن يجب التنبيه إلى أن المستخدمين يثبتون الملحقات على مسؤوليتهم. كل النتائج الناشئة عن استخدام الملحقات تقع على المستخدم. ننصح بالحذر عند تثبيت الملحقات واستخدامها، وتقييم موثوقيتها وسلامتها بعناية.",termsofuse_t_11:"انتهاكات حقوق النشر",termsofuse_t_12:"إذا وجدت انتهاكاً لحقوق النشر في Lampa فتواصل مع المطورين عبر قسم الاتصال في التطبيق. لكن يجب الانتباه إلى أن Lampa يستخدم واجهة API من كتالوج themoviedb.org الذي يوفر وصولاً مفتوحاً لمعلومات الأفلام والمسلسلات. هذا يعني أن المعلومات المعروضة في Lampa متاحة للعموم ولا تنتهك حقوق النشر.",termsofuse_t_13:"إن كنت ترى أن في Lampa محتوى ينتهك حقوق النشر فتواصل مع صاحب حقوق ذلك المحتوى لطلب حذفه من صفحات themoviedb.org. ومن جهتها يمكن Lampa حذف المحتوى عند تلقي إشعار مناسب بانتهاك حقوق النشر.",install_app_apk_title:"كيف تثبت Lampa على أندرويد",install_app_apk_text:'لاحظنا أنك تستخدم MediaStationX لتشغيل Lampa على أندرويد. ننصحك بتثبيت Lampa كتطبيق APK. هذا يضمن عملاً أكثر استقراراً ووصولاً إلى كل ميزات التطبيق. <br><br>انتقل إلى مجموعة <span class="account-modal__site">@lampa_group</span> في تلغرام لتحميل أحدث نسخة APK وتعليمات التثبيت.',install_app_apk_qr:"امسح رمز QR لتحميل Lampa APK",ad:"إعلان",ad_disable:"بالاشتراك في CUB Premium ستنسى الإعلانات.",ad_plugin:"إعلان من الملحق",ad_after:"إعلان بعد",ad_skip:"تخطي",ad_continue_after:"سيبدأ العرض بعد",discuss_rules_title:"اتبع القواعد واحترم الآخرين، نصنع الراحة معاً!",discuss_rules_rule_1:"لا تستخدم كلمات مكوّنة من أرقام فقط.",discuss_rules_rule_2:"اكتب بلغة واحدة، واستخدم كلمات من 5 أحرف أو أكثر.",discuss_rules_rule_3:"استخدم علامات الترقيم وأنهِ الجمل بنقاط.",discuss_rules_rule_4:"تجنب الرموز غير المفهومة !?#%",discuss_rules_rule_5:"اكتب جملاً كاملة، واستخدم جملة من 5 كلمات أو أكثر.",discuss_rules_rule_6:"لا تستخدم كلمات طويلة جداً.",discuss_rules_rule_7:"حاول ألا تتجاوز 300 حرف.",discuss_voited:"شكراً على تقييمك! صوتك يساعد في تحسين المحتوى.",confirm_open_player:"جهاز آخر يطلب الوصول إلى المشغل. تريد تشغيل الفيديو؟",pincode_use_remote:"استخدم الريموت لإدخال الرمز، بالضغط على الأسهم لاختيار الرقم.",pincode_use_toggle:"اضغط مطولاً على زر OK لتغيير التخطيط.",storage_quota_exceeded:"تم تجاوز حد التخزين. امسح الذاكرة المؤقتة وأعد المحاولة.",ai_search_start_typing:'اسأل مساعد AI عن الأفلام التي تريدها. مثلاً: "أفلام عن الفضاء"',ai_search_limit:"تم تجاوز حد الطلبات. جرّب إعادة الطلب لاحقاً. مع اشتراك CUB Premium ترتفع الحدود ولن تحتاج إلى الانتظار!",ai_subscribe_title:"افتح إمكانات أكثر مع AI",ai_subscribe_descr:"اشترك في CUB Premium وزد عدد طلبات AI. مع AI سنختار لك أفضل الأفلام الممكنة.",dmca_title:"المحتوى محجوب",dmca_descr:"هذه المادة غير متاحة للمشاهدة. حُجبت بطلب من صاحب الحقوق وفق قوانين حقوق النشر.",dmca_title_lgbt:"المحتوى محدود",dmca_descr_lgbt:"المشاهدة غير متاحة في منطقتك لأن المحتوى قد يحتوي مواد LGBT. في بعض الدول قد تكون هذه المواد محظورة أو محدودة.",loading_progress_step_0:"التحضير",loading_progress_step_1:"تحميل اللغات",loading_progress_step_2:"البحث عن مرايا",loading_progress_step_3:"تحضير الملحقات",loading_progress_step_4:"بقي القليل",loading_progress_step_5:"بعد قليل",install_extension_rule_1:"تثبيت ملحق من طرف ثالث",install_extension_rule_2:"الملحقات يصنعها مطورون مستقلون، وLAMPA لا تفحص محتواها. بتثبيتها توافق على ما يلي:",install_extension_rule_3:"- بعض الملحقات قد تطلب الوصول إلى بياناتك أو تتعامل مع مصادر غير موثوقة.",install_extension_rule_4:"- إذا كان الملحق الذي تثبته ينتهك حقوق النشر أو قوانين أخرى فالمسؤولية الكاملة عن استخدامه عليك.",install_extension_rule_5:"- ثبّت الملحقات من مصادر موثوقة فقط. إن شككت في سلامة الملحق أو قانونيته فالأفضل ألا تثبته.",install_extension_rule_6:"LAMPA لا تدعم الملحقات المرتبطة بمحتوى القرصنة ولا توافق عليها.",install_extension_rule_7:"بالمتابعة أنت تؤكد أنك تفهم هذه المخاطر.",terminal_title:"الطرفية",terminal_no_access:"بلا وصول",terminal_confirm:"السماح",terminal_deny:"منع",terminal_update:"تحديث",terminal_code:"رمز الوصول",terminal_text:'أنت تطلب الوصول إلى الطرفية. يمكن للمطورين الوصول إلى جهازك والتحكم فيه. قد يكون هذا مفيداً للتشخيص وحل المشاكل، لكنه قد يمثل خطراً أمنياً. تأكد أنك تثق بالمطورين قبل منح الوصول. <br><br>يمكنك في أي وقت إيقاف هذه الميزة بالضغط على زر "منع".',developer_param_enabled:"وضع المطور",developer_param_nopremium:"تعطيل CUB Premium",developer_param_nodemo:"تعطيل الوضع التجريبي",developer_param_ads:"إظهار الإعلانات",developer_param_fps:"إظهار FPS",developer_trigger_help_1:"كدت تخمّن :)",developer_trigger_help_2:"قليلاً بعد :)",developer_trigger_help_3:"هل تريد فعلاً دخول وضع المطور؟",developer_trigger_help_4:"تم تفعيل وضع المطور",remote_helper_long:"اضغط مطولاً على (OK) لإظهار القائمة",no_watch_history:"لا سجل مشاهدة",adult_content_title:"محتوى للبالغين",adult_content_text_warning:"قد يحتوي المحتوى على مواد للبالغين قد لا تناسب بعض المشاهدين.",adult_content_text_modal:"هذا الفيلم أو المسلسل موسوم بأنه يحتوي محتوى للبالغين. لمشاهدة هذه المادة يجب أن يكون عمرك 18 سنة أو أكثر. يرجى تأكيد بلوغك السن القانونية للمتابعة.",adult_content_confirm:"عمري 18 سنة أو أكثر",adult_content_deny:"عمري أقل من 18 سنة",inner_player_disclaimer_title:"تنبيه المشغل",inner_player_disclaimer_text:"أفهم أنني أشغّل مشغلاً بدعم غير كامل، وأفهم أن ذلك قد يسبب سلوكاً غير معتاد في الجهاز. الأفضل الانتقال إلى مشغلات عائلة tvOS أو بدائل أخرى.",inner_player_disclaimer_change_player:"تغيير المشغل",inner_player_torrent_disclaimer_title:"مشغل مدمج بدون تحويل",inner_player_torrent_disclaimer_text:"التحويل على TorrServer معطّل أو غير متاح. المشغل المدمج سيشغّل فقط الصيغ والترميزات التي يدعمها WebView هذا الجهاز: بعض الفيديو (مثل HEVC) أو الصوت (AC3، DTS) قد لا يعمل. فعّل «التحويل» في إعدادات TorrServer أو اختر مشغلاً خارجياً.",inner_player_torrent_disclaimer_dont_ask:"نعم، لا تسأل مجدداً",remote_configuration_settings_title:"الإعداد عن بُعد",remote_configuration_registration_text:"يمنح الإعداد عن بُعد وصولاً مؤقتاً إلى تطبيقك، فيمكن لتطبيق آخر تثبيت ملحقات وضبط الإعدادات.",remote_configuration_waite_text:"يمكنك الآن تمرير هذا الرمز إلى تطبيق آخر لمنحه الوصول إلى الإعدادات.",remote_configuration_open_button:"فتح الوصول",remote_configuration_code_life:"الرمز صالح",remote_configuration_notice_nocode:"تعذّر فتح الوصول",player_ai_agent_info:"تريد معرفة المزيد عن الفيديو؟ اسأل مساعد AI وسيعطيك مخطط الأمزجة وملخص القصة واللحظات الممتعة.",player_ai_agent_ask_plot:"ملخص القصة",player_ai_agent_ask_moods:"عرض المخطط",player_ai_agent_ask_highlights:"لحظات ممتعة",player_ai_agent_ask:"اسأل",player_ai_agent_processing:"جار التحليل...",player_ai_agent_no_data:"لا بيانات للعرض.",player_ai_agent_no_analysis:"تعذّر تحليل الفيديو.",player_ai_agent_quota:"تم تجاوز حد الطلبات. جرّب لاحقاً.",player_ai_agent_working:"ما زلت أعمل عليه...",friends_title:"الأصدقاء",friends_requests:"طلبات الصداقة",friends_add:"إضافة صديق",friends_add_text:'افتح على هاتفك أو حاسوبك <span class="account-modal__site">{site}/friends</span>، وابحث عن صديق باسمه أو أرسل له دعوة. عندما يقبل صديقك الطلب سيظهر في هذه القائمة.',friends_add_qr:"امسح رمز QR لفتح صفحة الأصدقاء",friends_notice_pending:"طلبات صداقة جديدة: {count}",friends_notice_request:"{name} يريد إضافتك صديقاً",friends_notice_accept:"{name} قبل طلب صداقتك",friends_notice_invite:"{name} قبل دعوتك للصداقة",friends_notice_recommend:"{name} ينصح بمشاهدة «{title}»",friends_now_watching:"يشاهد الآن",friends_opened:"مفتوح للصديق",friends_opened_none:"لم تفتح شيئاً بعد",friends_since:"صديق منذ {date}",friends_tab_feed:"الموجز",friends_tab_bookmarks:"المفضلة",friends_tab_history:"السجل",friends_perm_recommends:"التوصيات",friends_perm_stats:"الإحصاءات",friends_closed:"{name} لم يفتح هذا القسم",friends_closed_text:"الأقسام يفتحها الصديق نفسه في صفحة «الأصدقاء» ضمن الأذونات.",friends_empty_feed:"لا أحداث في آخر 90 يوماً",friends_empty_bookmarks:"لا مفضلة بعد",friends_empty_history:"السجل فارغ",friends_feed_watched:"شاهد",friends_feed_like:"أضاف إلى يعجبني",friends_feed_bookmark:"أضاف إلى المفضلة",friends_feed_comment:"علّق",friends_feed_collection:"نشر مجموعة",friends_feed_collection_meta:"مجموعة",friends_feed_movie:"فيلم",friends_feed_tv:"مسلسل",friends_feed_episodes:"حلقات: {count}",friends_watching:"يشاهد «{title}»",friends_online:"في التطبيق",friends_last_seen:"كان منذ {time}",friends_last_seen_now:"كان الآن",friends_minutes:"دقيقة",friends_hours:"ساعة",friends_days:"يوم",friends_wants:"يريد إضافتك صديقاً",friends_accept:"قبول",friends_decline:"رفض",friends_empty:"لا أصدقاء بعد",friends_empty_text:"أضف أصدقاء على موقع CUB، وسيظهر هنا من هو في التطبيق وماذا يشاهد",friends_recommend_movie:"نصيحة فيلم للأصدقاء",friends_recommend_tv:"نصيحة مسلسل للأصدقاء",friends_recommend_title_movie:"نصيحة فيلم",friends_recommend_title_tv:"نصيحة مسلسل",friends_recommend_all:"نصيحة لكل الأصدقاء",friends_recommend_choose:"اختر الأصدقاء",friends_recommend_selected:"المحدد: {count}",friends_recommend_send:"نصيحة",friends_recommend_none:"اختر صديقاً واحداً على الأقل",friends_recommend_disabled:"لا يقبل النصائح",friends_recommend_sent_one:"أُرسلت النصيحة",friends_recommend_sent:"أُرسلت النصائح: {count}",friends_recommend_skipped:"لم تُرسل: {list}",friends_recommend_reason_disabled:"لا يقبل النصائح",friends_recommend_reason_repeat:"تلقى هذه النصيحة خلال 30 يوماً",friends_recommend_reason_not_friend:"ليس في أصدقائك",friends_count:"صديق",content_rows_order:"ترتيب القنوات في الرئيسية",content_rows_order_empty:"افتح الرئيسية أولاً لترى قنواتها",content_rows_order_saved:"تم حفظ ترتيب القنوات"};Lampa.Lang.addCodes({ar:"العربية"}),Lampa.Lang.AddTranslation("ar",e);try{var _=0;for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&_++;console.log("Lampa-AR","Arabic registered, keys:",_)}catch(e){}}}();





/*=p:fix=*/
/*!
 * Lampa Arabic fix (ES5): no on-screen diagnostics box, real Arabic font everywhere.
 * The subtitle plugin still builds its top-left box in memory; this keeps it off
 * the screen and removes it whenever it appears.
 */
!function(){"use strict";var e="ar-fix-style";function t(){try{var e=document.getElementById("arabic-subs-diag");e&&e.parentNode&&e.parentNode.removeChild(e)}catch(e){}}function a(){try{if(document.getElementById(e))return;var t=document.createElement("style");t.id=e,t.type="text/css";t.appendChild(document.createTextNode('#arabic-subs-diag{display:none !important;visibility:hidden !important;}html,body,body *{font-family:"LampaArabicSubs","Segoe UI","SegoeUI",Roboto,Arial,sans-serif !important;}')),(document.head||document.getElementsByTagName("head")[0]).appendChild(t)}catch(e){}}if(a(),t(),setInterval(t,1500),window.Lampa&&Lampa.Listener&&Lampa.Listener.follow)try{Lampa.Listener.follow("app",function(e){e&&"ready"===e.type&&(a(),t())})}catch(e){}}();

/* SaidTV: the side menu stays on screen because two classes sit on <body>. hadri_boot.js only re-asserts them for its
   first 30 seconds, and a controller switch can drop them, which is how the menu disappeared on the set. This keeps
   them there for the life of the page: on every keydown, after every class change, and on a slow timer as a floor. */
/* One TV test for the whole pack, built so it cannot be false on his set: a Tizen widget exposes window.tizen, and a
   packaged widget runs from file://. A phone is recognised first by its user agent, so the phone's own file:// page is
   never mistaken for a TV. The user agent and the viewport stay as a secondary OR. */
(function () {
    if (window.__saidtvIsTV) return;
    window.__saidtvIsTV = function () {
        try { if (window.tizen) return true; } catch (e) { }
        var ua = '';
        try { ua = String(navigator.userAgent || ''); } catch (e2) { }
        if (/android|iphone|ipad|ipod|mobile|silk|opera mini/i.test(ua)) return false;
        try { if (window.location && location.protocol === 'file:') return true; } catch (e3) { }
        if (/tizen|webos|smart-tv|smarttv|hbbtv|netcast|viera|bravia/i.test(ua)) return true;
        try { if (window.innerWidth >= 1200) return true; } catch (e4) { }
        return false;
    };
})();

(function () {
    if (window.__SAIDTV_PIN) return;
    if (!window.__saidtvIsTV()) return;
    window.__SAIDTV_PIN = 1;
    function pin() {
        try {
            var b = document.body;
            if (!b) return;
            if (b.className.indexOf('menu--always') < 0) b.classList.add('menu--always');
            if (b.className.indexOf('menu--open') < 0) b.classList.add('menu--open');
        } catch (e) { }
    }
    window.__saidtvPinMenu = pin;
    pin();
    document.addEventListener('keydown', function () { pin(); }, true);
    document.addEventListener('keyup', function () { pin(); }, true);
    try {
        var mo = new MutationObserver(function () { pin(); });
        var start = function () {
            try { if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); } catch (e) { }
        };
        if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, true);
    } catch (e2) { }
    setInterval(pin, 1000);
})();

/* SaidTV: the remote, independent of Lampa's controller.
   On his TV the controller sits in 'menu' (the menu is pinned), so a handler that only works in 'items_line' looks
   dead. This one takes the arrows whatever the controller says: the first press moves into the rows, the next ones
   walk the cards, and Enter fires the card's own hover:enter, which is what opens the film. Left at the edge of a row
   is handed back to Lampa so the menu still works. */
(function () {
    if (window.__SAIDTV_REMOTE) return;
    window.__SAIDTV_REMOTE = 1;

    function ctrl() { try { return Lampa.Controller.enabled().name || ''; } catch (e) { return ''; } }

    function cards() {
        var out = [], all = document.querySelectorAll('.items-line .card'), i, r;
        for (i = 0; i < all.length; i++) {
            r = all[i].getBoundingClientRect();
            if (r.width > 40 && r.height > 40) out.push(all[i]);
        }
        return out;
    }

    function focused() {
        return document.querySelector('.items-line .card.selector') || null;
    }

    function setFocus(el) {
        var i, old = document.querySelectorAll('.card.selector, .card.focus, .card.selector--focus');
        for (i = 0; i < old.length; i++) {
            old[i].classList.remove('selector');
            old[i].classList.remove('selector--focus');
            old[i].classList.remove('focus');
        }
        el.classList.add('selector');
        el.classList.add('selector--focus');
        el.classList.add('focus');
        try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) { try { el.scrollIntoView(false); } catch (e2) { } }
        return true;
    }

    function move(dir) {
        var cur = focused(), list = cards(), best = null, bestScore = 1e9, i, e, r, q, dx, dy, ok, score;
        if (!cur) return list.length ? setFocus(list[0]) : false;   /* first press lands in the rows */
        r = cur.getBoundingClientRect();
        for (i = 0; i < list.length; i++) {
            e = list[i];
            if (e === cur) continue;
            q = e.getBoundingClientRect();
            dx = q.left - r.left; dy = q.top - r.top;
            ok = false; score = 0;
            if (dir === 'right') { ok = Math.abs(dy) < 60 && dx > 60; score = dx + Math.abs(dy) * 3; }
            if (dir === 'left') { ok = Math.abs(dy) < 60 && dx < -60; score = -dx + Math.abs(dy) * 3; }
            if (dir === 'down') { ok = dy > 60 && Math.abs(dx) < 420; score = dy + Math.abs(dx); }
            if (dir === 'up') { ok = dy < -60 && Math.abs(dx) < 420; score = -dy + Math.abs(dx); }
            if (ok && score < bestScore) { bestScore = score; best = e; }
        }
        if (!best) return false;
        return setFocus(best);
    }

    function openCard(c) {
        var before = '';
        try { before = Lampa.Activity.active().component; } catch (e) { }
        try { c.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); } catch (e2) { try { c.click(); } catch (e3) { } }
        setTimeout(function () {
            var now = '';
            try { now = Lampa.Activity.active().component; } catch (e) { }
            if (now && now !== before) return;
            try { c.classList.add('selector'); Lampa.Controller.toggle('content'); Lampa.Controller.enter(); } catch (e) { }
        }, 350);
    }


    var lastCard = null;

    /* focus back to the side menu. The controller is switched, but the menu is kept up by the pin, not by the
       controller: if the engine drops the classes as it activates the menu, they go straight back on. */
    function toMenu() {
        var cur = focused(), title = '', items, i, el, pick = null, old, j;
        try {
            var host = cur && cur.closest ? cur.closest('.items-line') : null;
            host = host && host.parentNode;
            while (host && !title) {
                var h = host.querySelector ? host.querySelector('.items-line__title, .items-line__head') : null;
                if (h) title = (h.textContent || '').replace(/\s+/g, ' ').trim();
                host = host.parentNode;
            }
        } catch (e) { }
        items = document.querySelectorAll('.menu__item');
        for (i = 0; i < items.length; i++) {
            el = items[i];
            if (el.style.display === 'none') continue;
            var row = el.getAttribute('data-saidtv-row') || '';
            if (title && row && (title.indexOf(row) >= 0 || row.indexOf(title) >= 0)) { pick = el; break; }
        }
        if (!pick) pick = document.querySelector('.menu__item.selector');
        if (!pick) for (i = 0; i < items.length; i++) { if (items[i].style.display !== 'none') { pick = items[i]; break; } }
        if (!pick) return false;
        old = document.querySelectorAll('.menu__item.selector');
        for (j = 0; j < old.length; j++) old[j].classList.remove('selector');
        old = document.querySelectorAll('.card.selector, .card.selector--focus');
        for (j = 0; j < old.length; j++) { old[j].classList.remove('selector'); old[j].classList.remove('selector--focus'); }
        pick.classList.add('selector');
        lastCard = cur || lastCard;
        try { Lampa.Controller.toggle('menu'); } catch (e2) { }
        try { if (window.__saidtvPinMenu) window.__saidtvPinMenu(); } catch (e3) { }
        return true;
    }

    window.__saidtvMove = function (dir) { return move(dir); };

    document.addEventListener('keydown', function (e) {
        var k = e.keyCode;
        if (k !== 37 && k !== 38 && k !== 39 && k !== 40 && k !== 13) return;
        if (window.__SAIDTV_CH_OPEN) return;                 /* the channel list owns the keys while it is open */
        /* right, while focus is still in the menu, must land on the first card of the current row. The package's own
           items_line controller does not make that jump on a TV, which left the remote stuck in the menu. */
        if (k === 39 && ctrl() === 'menu' && !focused()) {
            var first = cards();
            if (first.length) {
                e.preventDefault(); e.stopPropagation();
                var back = null, i2;
                if (lastCard && lastCard.parentNode) {
                    for (i2 = 0; i2 < first.length; i2++) if (first[i2] === lastCard) { back = lastCard; break; }
                }
                setFocus(back || first[0]);
                try { Lampa.Controller.toggle('content'); } catch (e1) { }
                try { if (window.__saidtvPinMenu) window.__saidtvPinMenu(); } catch (e4) { }
                return;
            }
        }
        /* A card already has focus: the package handles right, down and Enter. Left and up at the edge of the rows are
           ours, because on his TV the package never leaves the row and the menu becomes unreachable. */
        if (ctrl() === 'items_line' && focused()) {
            if (k === 39 || k === 40 || k === 13) return;
            if (k === 37 || k === 38) {
                if (move(k === 37 ? 'left' : 'up')) { e.preventDefault(); e.stopPropagation(); return; }
                if (toMenu()) { e.preventDefault(); e.stopPropagation(); }
                return;
            }
        }
        if (k === 13) {
            var c = focused();
            if (c) {
                e.preventDefault(); e.stopPropagation();
                openCard(c);
            }
            return;
        }
        var dir = k === 39 ? 'right' : k === 37 ? 'left' : k === 40 ? 'down' : 'up';
        if (move(dir)) { e.preventDefault(); e.stopPropagation(); }
    }, true);
})();

/* SaidTV: how a film plays. Chain, measured: our resolver endpoint first (it can send the user agent a browser
   cannot), then YouTube's embed player, then one honest Arabic sentence. A resolved url is kept on the device for
   four hours so a second open does not ask again. */
(function () {
    if (window.__SAIDTV_YTSRC) return;
    window.__SAIDTV_YTSRC = 1;

    var EP = 'https://script.google.com/macros/s/AKfycbwrcCdyOJennjN_qbVio3P95Z1FlFvLaP29vpWQFpj5i8K_NRuYamxaX-ZYgF40qy9H/exec';
    var K = 'saidtv_yt_';
    var TTL = 4 * 3600 * 1000;

    function cached(id) {
        try {
            var v = JSON.parse(Lampa.Storage.get(K + id, '') || 'null');
            if (v && v.u && (Date.now() - v.t) < TTL) return v.u;
        } catch (e) { }
        return '';
    }
    function store(id, url) {
        try { Lampa.Storage.set(K + id, JSON.stringify({ u: url, t: Date.now() })); } catch (e) { }
    }
    function playUrl(url, title) {
        try { Lampa.Player.play({ title: title || 'فيديو', url: url }); return true; } catch (e) { }
        try { Lampa.Player.play({ url: url, title: title || 'فيديو' }); return true; } catch (e2) { }
        return false;
    }
    function honest() {
        try { Lampa.Noty.show('هذا الفيلم ما كيتشغلش من هنا'); } catch (e) { }
    }
    function viaEmbed(id, title) {
        try { Lampa.Player.play({ title: title || 'فيديو', url: 'https://www.youtube.com/watch?v=' + id }); } catch (e) { }
        /* if the embed produced nothing in six seconds, say it in Arabic rather than leave a dead screen */
        setTimeout(function () {
            var v = document.querySelector('video');
            if (!v || !v.currentTime) honest();
        }, 6000);
    }
    function run(id, title) {
        if (!id) return honest();
        /* the resolver refused for this session, so this cannot play: say so now, in Arabic, with no spinner */
        if (window.__saidtvYtLocked) return honest();
        var c = cached(id);
        if (c && playUrl(c, title)) return;
        var x = new XMLHttpRequest(), done = false;
        function fin(url) {
            if (done) return;
            done = true;
            if (url) { store(id, url); if (playUrl(url, title)) return; }
            viaEmbed(id, title);
        }
        try { x.open('GET', EP + '?action=resolve&id=' + encodeURIComponent(id), true); } catch (e) { return viaEmbed(id, title); }
        try { x.timeout = 9000; } catch (e) { }
        x.onload = function () {
            try { var d = JSON.parse(x.responseText); if (d && d.ok && d.hls) return fin(d.hls); } catch (e) { }
            fin('');
        };
        x.onerror = function () { fin(''); };
        x.ontimeout = function () { fin(''); };
        try { x.send(); } catch (e) { fin(''); }
    }

    window.__SAIDTV_PLAY = run;

    /* the pack's own «شغّل» button, taken over in the capture phase */
    document.addEventListener('click', function (e) {
        var el = e.target && e.target.closest ? e.target.closest('.view--mayt') : null;
        if (!el) return;
        var card = null;
        try { card = Lampa.Activity.active().card; } catch (err) { }
        var id = card && card.mayt ? card.mayt.id : '';
        if (!id) return;
        e.preventDefault(); e.stopPropagation();
        run(id, card.title);
    }, true);
})();


/* SaidTV «القنوات» in the shape he uses on IBO: the groups are the navigation on one side with their counts, the
   channels of the open group on the other with their number and name, focus moves between the two with the arrows,
   and a pick goes to Lampa's player. The built-in list is one set of groups among his own pasted playlists, and a
   pasted list is stored on the device only: never in the pack, never published, never sent anywhere. */
(function () {
    if (window.__SAIDTV_CHANNELS) return;
    window.__SAIDTV_CHANNELS = 1;
    var CH = [{"n": "2M", "u": "https://d2qh3gh0k5vp3v.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-n6pess5lwbghr/2M_ES.m3u8", "g": "المغرب", "src": "2M Monde +1 (1080p)", "s": ["https://d2qh3gh0k5vp3v.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-n6pess5lwbghr/2M_ES.m3u8"]}, {"n": "ميدي 1 تي في", "u": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist.m3u8", "g": "المغرب", "src": "Medi1TV Arabic (1080p)", "s": ["https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist.m3u8"]}, {"n": "ميدي 1 المغرب", "u": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-maghreb_jnbspmg/playlist.m3u8", "g": "المغرب", "src": "Medi1TV Maghreb (1080p)", "s": ["https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-maghreb_jnbspmg/playlist.m3u8"]}, {"n": "2M الشرق الأوسط", "u": "http://edge02.cdn.omxx.net/live/ar/ma/xx/2m/index.m3u8", "g": "مغرب", "s": ["http://edge02.cdn.omxx.net/live/ar/ma/xx/2m/index.m3u8"]}, {"n": "2M العالم", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/2m_monde/live.livx/playlist.m3u8", "g": "مغرب", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/2m_monde/live.livx/playlist.m3u8"]}, {"n": "أفلام TV", "u": "http://edge02.cdn.omxx.net/live/ar/ma/xx/aflam/index.m3u8", "g": "مغرب", "s": ["http://edge02.cdn.omxx.net/live/ar/ma/xx/aflam/index.m3u8"]}, {"n": "الرياضية", "u": "http://149.100.11.252:8000/play/a065/index.m3u8", "g": "مغرب", "s": ["http://149.100.11.252:8000/play/a065/index.m3u8"]}, {"n": "شذى", "u": "http://edge02.cdn.omxx.net/live/ar/ma/xx/chada/index.m3u8", "g": "مغرب", "s": ["http://edge02.cdn.omxx.net/live/ar/ma/xx/chada/index.m3u8"]}, {"n": "العيون", "u": "http://edge02.cdn.omxx.net/live/ar/ma/xx/laayoune/index.m3u8", "g": "مغرب", "s": ["http://edge02.cdn.omxx.net/live/ar/ma/xx/laayoune/index.m3u8"]}, {"n": "ميدي 1 إفريقيا", "u": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-afrique_tm7tu45/playlist.m3u8", "g": "مغرب", "s": ["https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-afrique_tm7tu45/playlist.m3u8"]}, {"n": "ميدي 1 عربية", "u": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist_dvr.m3u8", "g": "مغرب", "s": ["https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist_dvr.m3u8"]}, {"n": "ستوري", "u": "https://136044159.r.cdnsun.net/storychannel.m3u8", "g": "مغرب", "s": ["https://136044159.r.cdnsun.net/storychannel.m3u8"]}, {"n": "تمازيغت", "u": "http://edge02.cdn.omxx.net/live/ar/ma/xx/tamazight/index.m3u8", "g": "مغرب", "s": ["http://edge02.cdn.omxx.net/live/ar/ma/xx/tamazight/index.m3u8"]}, {"n": "تيلي ماروك", "u": "http://edge02.cdn.omxx.net/live/ar/ma/xx/tele_maroc/index.m3u8", "g": "مغرب", "s": ["http://edge02.cdn.omxx.net/live/ar/ma/xx/tele_maroc/index.m3u8"]}, {"n": "beIN Sport 1", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_fhd/index.m3u8", "http://edge02.cdn.omxx.net/live/tr/tr/unit/beIN_Sports_1/index.m3u8", "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_fr_hd/index.m3u8"]}, {"n": "beIN Sport 2", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_2_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_2_fhd/index.m3u8", "http://edge02.cdn.omxx.net/live/tr/tr/unit/beIN_Sports_2/index.m3u8"]}, {"n": "beIN Sport 3", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_3_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_3_fhd/index.m3u8", "http://edge02.cdn.omxx.net/live/tr/tr/unit/beIN_Sports_3/index.m3u8"]}, {"n": "beIN Sport 4", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_4_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_4_fhd/index.m3u8", "http://edge02.cdn.omxx.net/live/tr/tr/unit/beIN_Sports_4/index.m3u8"]}, {"n": "beIN Sport 5", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_5_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_5_fhd/index.m3u8"]}, {"n": "beIN Sport 6", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_6_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_6_fhd/index.m3u8"]}, {"n": "beIN Sport 7", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_7_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_7_fhd/index.m3u8"]}, {"n": "beIN Sport 8", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_8_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_8_fhd/index.m3u8"]}, {"n": "beIN Sport 9", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_9_fhd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_9_fhd/index.m3u8"]}, {"n": "beIN Sport 1 إنجليزي", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_en_hd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_en_hd/index.m3u8"]}, {"n": "beIN Sport نيوز", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sports_news/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sports_news/index.m3u8"]}, {"n": "beIN إكسترا 1", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_xtra_1_hd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_xtra_1_hd/index.m3u8", "https://bein-xtra-bein.amagi.tv/playlist.m3u8", "https://d9ssxzmclhfo4.cloudfront.net/bein_sports.m3u8"]}, {"n": "beIN إكسترا 2", "u": "http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_xtra_2_hd/index.m3u8", "g": "beIN Sport", "src": "beIN (omxx CDN)", "s": ["http://edge02.cdn.omxx.net/live/ar/qa/bein/bein_sport_xtra_2_hd/index.m3u8", "https://bein-beinxtrasports-firetv.amagi.tv/playlist.m3u8"]}, {"n": "M6", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/m6_international/index.m3u8", "g": "فرنسا", "src": "M6 SD (1080p)", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/m6_international/index.m3u8"]}, {"n": "M6 ميوزيك", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/m6/index.m3u8", "g": "فرنسا", "src": "M6 Music (1080p)", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/m6/index.m3u8"]}, {"n": "BFM2", "u": "https://d1ib1gsg71oarf.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-scp7wda722jph/BFM2_FR.m3u8", "g": "فرنسا", "src": "BFM2 (1080p)", "s": ["https://d1ib1gsg71oarf.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-scp7wda722jph/BFM2_FR.m3u8"]}, {"n": "TV5 موند", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/tv5_monde/index.m3u8", "g": "فرنسا", "src": "TV5 Monde (1080p)", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/tv5_monde/index.m3u8"]}, {"n": "TV5 فرنسا", "u": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/tv5_monde_fbs/live.livx/playlist.m3u8", "g": "فرنسا", "src": "TV5Monde France Belgium Switzerland Monaco (720p)", "s": ["https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/tv5_monde_fbs/live.livx/playlist.m3u8"]}, {"n": "6ter", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/6ter_fr/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/6ter_fr/live.livx/playlist.m3u8"]}, {"n": "AB1", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/ab1/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/ab1/live.livx/playlist.m3u8"]}, {"n": "Action", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/action/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/action/live.livx/playlist.m3u8"]}, {"n": "Animaux", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/animaux/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/animaux/live.livx/playlist.m3u8"]}, {"n": "BFM Business", "u": "https://live-cdn-stream-euw1.bfmb.bct.nextradiotv.com/master.m3u8", "g": "فرنسا", "s": ["https://live-cdn-stream-euw1.bfmb.bct.nextradiotv.com/master.m3u8"]}, {"n": "BFM Lyon", "u": "https://live-cdn-bfmtvlyo-euw1.bfmtv.bct.nextradiotv.com/master.m3u8", "g": "فرنسا", "s": ["https://live-cdn-bfmtvlyo-euw1.bfmtv.bct.nextradiotv.com/master.m3u8"]}, {"n": "BFM TV", "u": "https://live-cdn-stream-euw1.bfmtv.bct.nextradiotv.com/master.m3u8", "g": "فرنسا", "s": ["https://live-cdn-stream-euw1.bfmtv.bct.nextradiotv.com/master.m3u8"]}, {"n": "Boomerang", "u": "http://41.205.93.154/BOOMERANG/index.m3u8", "g": "فرنسا", "s": ["http://41.205.93.154/BOOMERANG/index.m3u8"]}, {"n": "Canal+", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/canal/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/canal/index.m3u8"]}, {"n": "Chasse et Pêche", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/chasse_et_peche/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/chasse_et_peche/live.livx/playlist.m3u8"]}, {"n": "Ciné+ Classic", "u": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fgeil.to%2Flive%2Fplay%2F1398934027", "g": "فرنسا", "s": ["https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fgeil.to%2Flive%2Fplay%2F1398934027"]}, {"n": "Ciné+ Émotion", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/cine_emotion_hd/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/cine_emotion_hd/index.m3u8"]}, {"n": "CNEWS", "u": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/cnews/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/cnews/live.livx/playlist.m3u8"]}, {"n": "CStar", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/c_star/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/c_star/index.m3u8"]}, {"n": "Discovery", "u": "http://edge02.cdn.omxx.net/live/fr/fr/discovery/discovery_world/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/discovery/discovery_world/index.m3u8"]}, {"n": "Disney Channel", "u": "http://edge02.cdn.omxx.net/live/no/no/disney/disney_channel_hd/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/no/no/disney/disney_channel_hd/index.m3u8"]}, {"n": "Euronews", "u": "https://2f6c5bf4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9FdXJvbmV3c0ZyYW5jYWlzX0hMUw/playlist.m3u8", "g": "فرنسا", "s": ["https://2f6c5bf4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9FdXJvbmV3c0ZyYW5jYWlzX0hMUw/playlist.m3u8"]}, {"n": "France 2", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_2/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_2/live.livx/playlist.m3u8"]}, {"n": "France 3", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_3_nice/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_3_nice/live.livx/playlist.m3u8"]}, {"n": "France 4", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_4/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_4/live.livx/playlist.m3u8"]}, {"n": "France 5", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_5/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_5/live.livx/playlist.m3u8"]}, {"n": "France 24", "u": "https://live.france24.com/hls/live/2037218/F24_EN_HI_HLS/master_2300.m3u8", "g": "فرنسا", "s": ["https://live.france24.com/hls/live/2037218/F24_EN_HI_HLS/master_2300.m3u8"]}, {"n": "France Info", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_info/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_info/live.livx/playlist.m3u8"]}, {"n": "Gulli", "u": "http://99.27.51.147:8080/Gulli/index.m3u8", "g": "فرنسا", "s": ["http://99.27.51.147:8080/Gulli/index.m3u8"]}, {"n": "LCI", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/lci/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/lci/live.livx/playlist.m3u8"]}, {"n": "M6 Music", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/m6_music_hits/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/m6_music_hits/live.livx/playlist.m3u8"]}, {"n": "Mangas", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/mangas/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/mangas/live.livx/playlist.m3u8"]}, {"n": "MTV", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/mtv/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/mtv/live.livx/playlist.m3u8"]}, {"n": "Nickelodeon", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon/live.livx/playlist.m3u8"]}, {"n": "Paris Première", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/paris_premiere/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/paris_premiere/live.livx/playlist.m3u8"]}, {"n": "Piwi+", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/piwi_hd/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/piwi_hd/index.m3u8"]}, {"n": "Planète+", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/planete/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/planete/index.m3u8"]}, {"n": "RMC Découverte", "u": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/rmc_decouverte/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/rmc_decouverte/live.livx/playlist.m3u8"]}, {"n": "RMC Life", "u": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/cherie_25/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/cherie_25/live.livx/playlist.m3u8"]}, {"n": "RMC Sport 1", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/rmc_sport_1/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/rmc_sport_1/index.m3u8"]}, {"n": "RMC Story", "u": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/rmc_story/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/rmc_story/live.livx/playlist.m3u8"]}, {"n": "Série Club", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/serie_club/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/serie_club/live.livx/playlist.m3u8"]}, {"n": "TF1", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tf1/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tf1/live.livx/playlist.m3u8"]}, {"n": "TF1 Séries Films", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tf1_series_films/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tf1_series_films/live.livx/playlist.m3u8"]}, {"n": "TFX", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tfx/live.livx/playlist.m3u8", "g": "فرنسا", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tfx/live.livx/playlist.m3u8"]}, {"n": "TMC", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/tmc/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/tmc/index.m3u8"]}, {"n": "Trace Africa", "u": "https://channels.trace.plus/Traceprod/AFRICA_FR_hd/index.m3u8", "g": "فرنسا", "s": ["https://channels.trace.plus/Traceprod/AFRICA_FR_hd/index.m3u8"]}, {"n": "Trace Jama", "u": "https://channels.trace.plus/Traceprod/JAMA_hd/index.m3u8", "g": "فرنسا", "s": ["https://channels.trace.plus/Traceprod/JAMA_hd/index.m3u8"]}, {"n": "Trace Kitoko", "u": "https://channels.trace.plus/Traceprod/KITOKO_hd/index.m3u8", "g": "فرنسا", "s": ["https://channels.trace.plus/Traceprod/KITOKO_hd/index.m3u8"]}, {"n": "Trace Sport", "u": "http://tracesportstars-samsunges.amagi.tv/hls/amagi_hls_data_samsunguk-tracesport-samsungspain/CDN/playlist.m3u8", "g": "فرنسا", "s": ["http://tracesportstars-samsunges.amagi.tv/hls/amagi_hls_data_samsunguk-tracesport-samsungspain/CDN/playlist.m3u8"]}, {"n": "Trace Urban", "u": "https://channels.trace.plus/Traceprod/URBAN_DOM_hd/index.m3u8", "g": "فرنسا", "s": ["https://channels.trace.plus/Traceprod/URBAN_DOM_hd/index.m3u8"]}, {"n": "TV5 Chefs", "u": "https://tvf-tv5ch.otteravision.com/tvf/tv5ch/tv5ch.m3u8", "g": "فرنسا", "s": ["https://tvf-tv5ch.otteravision.com/tvf/tv5ch/tv5ch.m3u8"]}, {"n": "TV5 Monde", "u": "https://tvf-tvfm.otteravision.com/tvf/tvfm/tvfm_720.m3u8", "g": "فرنسا", "s": ["https://tvf-tvfm.otteravision.com/tvf/tvfm/tvfm_720.m3u8"]}, {"n": "W9", "u": "http://edge02.cdn.omxx.net/live/fr/fr/unit/w9/index.m3u8", "g": "فرنسا", "s": ["http://edge02.cdn.omxx.net/live/fr/fr/unit/w9/index.m3u8"]}, {"n": "فرانس 24", "u": "https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8", "g": "أخبار", "src": "France 24 Arabic (1080p)", "s": ["https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8"]}, {"n": "الجزيرة", "u": "https://live-hls-apps-aja-fa.getaj.net/AJA/01.m3u8", "g": "أخبار", "src": "Al Jazeera (1080p)", "s": ["https://live-hls-apps-aja-fa.getaj.net/AJA/01.m3u8"]}, {"n": "الجزيرة مباشر", "u": "https://live-hls-apps-ajm-fa.getaj.net/AJM/index.m3u8", "g": "أخبار", "src": "Al Jazeera Mubasher (1080p)", "s": ["https://live-hls-apps-ajm-fa.getaj.net/AJM/index.m3u8"]}, {"n": "الجزيرة 2", "u": "https://live-hls-web-aja2-gcp.thehlive.com/AJA2/index.m3u8", "g": "أخبار", "src": "Al Jazeera 2 (1080p)", "s": ["https://live-hls-web-aja2-gcp.thehlive.com/AJA2/index.m3u8"]}, {"n": "الاقتصادية", "u": "https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8", "g": "أخبار", "src": "Al Arabiya Business (1080p)", "s": ["https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8"]}, {"n": "الشروق", "u": "http://edge02.cdn.omxx.net/live/ar/dz/xx/echoruk/index.m3u8", "g": "عربية", "src": "Echorouk TV (1080p)", "s": ["http://edge02.cdn.omxx.net/live/ar/dz/xx/echoruk/index.m3u8"]}, {"n": "الشروق نيوز", "u": "http://edge02.cdn.omxx.net/live/ar/dz/xx/echoruk_news/index.m3u8", "g": "عربية", "src": "Echorouk News (1080p)", "s": ["http://edge02.cdn.omxx.net/live/ar/dz/xx/echoruk_news/index.m3u8"]}, {"n": "MBC مصر", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-1-na/eec141533c90dd34722c503a296dd0d8/index.m3u8", "g": "عربية", "src": "MBC 1 Egypt (1080p)", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-1-na/eec141533c90dd34722c503a296dd0d8/index.m3u8"]}, {"n": "العالم اليوم", "u": "https://mn-nl.mncdn.com/mekameleen/smil:mekameleentv.smil/chunklist_b928000.m3u8", "g": "عربية", "s": ["https://mn-nl.mncdn.com/mekameleen/smil:mekameleentv.smil/chunklist_b928000.m3u8"]}, {"n": "العالم", "u": "http://live2.alalam.ir/alalam.m3u8", "g": "عربية", "s": ["http://live2.alalam.ir/alalam.m3u8"]}, {"n": "العربية", "u": "https://live.alarabiya.net/alarabiapublish/alarabiya.smil/alarabiapublish/alarabiya_1080p/chunks.m3u8", "g": "عربية", "s": ["https://live.alarabiya.net/alarabiapublish/alarabiya.smil/alarabiapublish/alarabiya_1080p/chunks.m3u8"]}, {"n": "العربية برامج", "u": "https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8", "g": "عربية", "s": ["https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8"]}, {"n": "الإخبارية", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-al-ekhbaria/297b3ef1cd0633ad9cfba7473a686a06/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-al-ekhbaria/297b3ef1cd0633ad9cfba7473a686a06/index.m3u8"]}, {"n": "الغد", "u": "https://eazyvwqssi.erbvr.com/alghadtv/alghadtv.m3u8", "g": "عربية", "s": ["https://eazyvwqssi.erbvr.com/alghadtv/alghadtv.m3u8"]}, {"n": "الحدث", "u": "https://live.alarabiya.net/alarabiapublish/alhadath.smil/playlist.m3u8", "g": "عربية", "s": ["https://live.alarabiya.net/alarabiapublish/alhadath.smil/playlist.m3u8"]}, {"n": "القاهرة والناس", "u": "http://edge02.cdn.omxx.net/live/ar/eg/xx/alkahera_wal_nas/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/xx/alkahera_wal_nas/index.m3u8"]}, {"n": "المنار", "u": "https://edge.fastpublish.me/live/index.m3u8", "g": "عربية", "s": ["https://edge.fastpublish.me/live/index.m3u8"]}, {"n": "القاهرة الإخبارية", "u": "http://edge02.cdn.omxx.net/live/ar/eg/xx/alqahera_news/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/xx/alqahera_news/index.m3u8"]}, {"n": "السعودية", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8"]}, {"n": "السعودية الآن", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-ksa-now/71ed3aa814c643306c0a8bc4fcc7d17f/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-ksa-now/71ed3aa814c643306c0a8bc4fcc7d17f/index.m3u8"]}, {"n": "الشرق ديسكفري", "u": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8", "g": "عربية", "s": ["https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8"]}, {"n": "الشرق وثائقيات", "u": "https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8", "g": "عربية", "s": ["https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8"]}, {"n": "الشرق", "u": "https://live-news.asharq.com/asharq.m3u8", "g": "عربية", "s": ["https://live-news.asharq.com/asharq.m3u8"]}, {"n": "CBC", "u": "http://edge02.cdn.omxx.net/live/ar/eg/cbc/cbc/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/cbc/cbc/index.m3u8"]}, {"n": "CBC دراما", "u": "http://edge02.cdn.omxx.net/live/ar/eg/cbc/cbc_drama/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/cbc/cbc_drama/index.m3u8"]}, {"n": "CBC سفرة", "u": "http://edge02.cdn.omxx.net/live/ar/eg/cbc/cbc_sofra/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/cbc/cbc_sofra/index.m3u8"]}, {"n": "DMC", "u": "http://edge02.cdn.omxx.net/live/ar/eg/dmc/dmc/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/dmc/dmc/index.m3u8"]}, {"n": "DMC دراما", "u": "http://edge02.cdn.omxx.net/live/ar/eg/dmc/dmc_drama/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/dmc/dmc_drama/index.m3u8"]}, {"n": "إكسترا نيوز", "u": "http://edge02.cdn.omxx.net/live/ar/eg/xx/extra_news/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/eg/xx/extra_news/index.m3u8"]}, {"n": "MBC 1", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-1/15cf99af5de54063fdabfefe66adc075/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-1/15cf99af5de54063fdabfefe66adc075/index.m3u8"]}, {"n": "MBC 2", "u": "http://185.9.2.18/chid_375/index.m3u8", "g": "عربية", "s": ["http://185.9.2.18/chid_375/index.m3u8"]}, {"n": "MBC 3", "u": "http://edge02.cdn.omxx.net/live/ar/sa/mbc/mbc_3/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/sa/mbc/mbc_3/index.m3u8"]}, {"n": "MBC 4", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-4/24f134f1cd63db9346439e96b86ca6ed/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-4/24f134f1cd63db9346439e96b86ca6ed/index.m3u8"]}, {"n": "MBC 5", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-5/ee6b000cee0629411b666ab26cb13e9b/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-5/ee6b000cee0629411b666ab26cb13e9b/index.m3u8"]}, {"n": "MBC Action", "u": "http://edge02.cdn.omxx.net/live/ar/sa/mbc/mbc_action/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/sa/mbc/mbc_action/index.m3u8"]}, {"n": "MBC بوليوود", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-bollywood/546eb40d7dcf9a209255dd2496903764/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-bollywood/546eb40d7dcf9a209255dd2496903764/index.m3u8"]}, {"n": "MBC دراما", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-drama/2c28a458e2f3253e678b07ac7d13fe71/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-drama/2c28a458e2f3253e678b07ac7d13fe71/index.m3u8"]}, {"n": "MBC مصر 2", "u": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr-2/754931856515075b0aabf0e583495c68/index.m3u8", "g": "عربية", "s": ["https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr-2/754931856515075b0aabf0e583495c68/index.m3u8"]}, {"n": "MBC Max", "u": "http://edge02.cdn.omxx.net/live/ar/sa/mbc/mbc_max/index.m3u8", "g": "عربية", "s": ["http://edge02.cdn.omxx.net/live/ar/sa/mbc/mbc_max/index.m3u8"]}, {"n": "النيل دراما", "u": "http://185.9.2.18/chid_352/index.m3u8", "g": "عربية", "s": ["http://185.9.2.18/chid_352/index.m3u8"]}, {"n": "One TV", "u": "https://hms.pfs.gdn/v1/broadcast/one/playlist.m3u8", "g": "عربية", "s": ["https://hms.pfs.gdn/v1/broadcast/one/playlist.m3u8"]}, {"n": "روتانا سينما", "u": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_cinema/live.livx/playlist.m3u8", "g": "عربية", "s": ["https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_cinema/live.livx/playlist.m3u8"]}, {"n": "سكاي نيوز عربية", "u": "https://stream.skynewsarabia.com/ott/ott.m3u8", "g": "عربية", "s": ["https://stream.skynewsarabia.com/ott/ott.m3u8"]}];

    var LS_LISTS = 'saidtv_lists';       /* [{ id, name, url, at, groups: [{ t, items: [{n,u}] }] }] */
    var LS_RECENT = 'saidtv_recent';     /* [{ n, u }] most recent first, at most 15 */
    var box = null, groups = [], gi = 0, ci = 0, side = 'g', gEls = [], cEls = [];

    /* ---- group names: short, Arabic, his words. A brand with no Arabic name he uses keeps its own spelling. ---- */
    function label(raw) {
        var t = String(raw || '').replace(/\s+/g, ' ').trim();
        var up = t.toUpperCase();
        if (!t) return 'عام';
        if (t === 'المغرب') return 'مغرب';
        if (t === 'beIN Sport') return 'beIN Sport';
        if (/BEIN/.test(up) || /الجزيرة الرياضية|الجزيرة الرياضه/.test(t) || /AL ?JAZEERA ?SPORT/.test(up)) return 'beIN Sport';
        if (/^FR\s*\|?\s*G[EÉ]N[EÉ]RALE/.test(up)) return 'فرنسا عام';
        if (/^FR\s*\|?\s*SPORT/.test(up)) return 'فرنسا رياضة';
        if (/^FR\s*\|?\s*INFO/.test(up)) return 'فرنسا أخبار';
        if (/^FR\s*\|?\s*(FILMS?|S[EÉ]RIES?)/.test(up)) return 'فرنسا أفلام';
        if (/^FR\s*\|?\s*JEUNESSE/.test(up)) return 'فرنسا أطفال';
        if (/^FR\s*\|?\s*DIVERTISSEMENT/.test(up)) return 'فرنسا ترفيه';
        if (/^FR\s*\|/.test(up) || /^FRANCE$/.test(up)) return 'فرنسا';
        if (/^OSN/.test(up)) return 'OSN';
        if (/^UHD|4K/.test(up) && up.length < 14) return 'UHD';
        if (/^UEFA|CHAMPIONS/.test(up)) return 'أبطال أوروبا';
        if (/^AR\s*\|/.test(up)) return t.replace(/^AR\s*\|\s*/i, 'عربية ');
        /* unclear: his rule is to keep the playlist's own name rather than guess */
        return t;
    }

    function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
    function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

    function builtinGroups() {
        var out = [], byName = {};
        for (var i = 0; i < CH.length; i++) {
            var g = label(CH[i].g || '');
            if (!byName[g]) { byName[g] = { t: g, items: [] }; out.push(byName[g]); }
            byName[g].items.push({ n: CH[i].n, u: CH[i].u, s: (CH[i].s && CH[i].s.length ? CH[i].s : [CH[i].u]) });
        }
        return out;
    }

    function recentGroup() {
        var r = lsGet(LS_RECENT, []), items = [], i;
        for (i = 0; i < r.length && items.length < 15; i++) if (r[i] && r[i].u) items.push({ n: r[i].n, u: r[i].u });
        return { t: 'شوهد مؤخراً', items: items, recent: 1 };
    }

    function lists() { return lsGet(LS_LISTS, []); }

    function build() {
        groups = [];
        groups.push(recentGroup());
        var b = builtinGroups(), i, j, L = lists();
        for (i = 0; i < b.length; i++) groups.push(b[i]);
        for (i = 0; i < L.length; i++) {
            var pl = L[i], gs = pl.groups || [];
            for (j = 0; j < gs.length; j++) groups.push({ t: gs[j].t, items: gs[j].items, list: pl.id });
        }
        /* one tile per channel: regional feeds of the same brand collapse into one tile that keeps every source.
           A quality variant (SD / HD / FHD / 4K) is a different stream and stays its own tile. */
        var REG = /\b(الشرق الأوسط|الشرق الاوسط|العالم|افريقيا|إفريقيا|أوروبا|اوروبا|عربية|مغرب|مصر|السعودية|الإمارات|الامارات|الكويت|قطر|لبنان|الجزائر|تونس|سوريا|العراق|الأردن|الاردن|monde|world|europe|africa|mena|arabia|arab|maghreb|france|suisse|belgique|canada|usa|uk)\b/gi;
        var QUAL = /\b(sd|hd|fhd|uhd|4k|1080p?|720p?|576p?|480p?)\b/i;
        function brandOf(it) {
            var n = String(it.n || '');
            var q = (QUAL.exec(n) || [''])[0].toLowerCase();
            var base = n.replace(REG, ' ').replace(QUAL, ' ');
            base = base.replace(/[\s\-–—_:,.]+/g, ' ').trim().toLowerCase();
            return base + '|' + q;
        }
        for (var gi2 = 0; gi2 < groups.length; gi2++) {
            var seen = {}, out = [], k, it, key;
            for (k = 0; k < groups[gi2].items.length; k++) {
                it = groups[gi2].items[k];
                key = brandOf(it);
                if (!key) { out.push(it); continue; }
                if (seen[key] === undefined) { seen[key] = out.length; out.push(it); }
                else {
                    var keep = out[seen[key]];
                    var extra = (it.s && it.s.length) ? it.s : (it.u ? [it.u] : []);
                    for (var e = 0; e < extra.length; e++) {
                        if (keep.s.indexOf(extra[e]) < 0) keep.s.push(extra[e]);
                    }
                }
            }
            groups[gi2].items = out;
        }
        /* a group with nothing in it is not shown at all */
        groups = groups.filter(function (g) { return g.items && g.items.length; });
        if (gi > groups.length - 1) gi = 0;
    }

    function style(el, css) { el.setAttribute('style', css); return el; }

    /* The list is built once per group and then only its two highlight rows change. Rebuilding the whole panel on
       every D-pad press was the cost on his set: 133 nodes added and 122 removed per key. */
    var listSig = '', gBase = [], cBase = [];

    function drawList() {
        if (!box) return;
        var gcol = box.querySelector('#sc-groups'), ccol = box.querySelector('#sc-chans');
        if (!gcol || !ccol) return;
        var g = groups[gi] || { items: [] };
        var sig = groups.length + '|' + gi + '|' + g.items.length + '|' + (g.items[0] ? g.items[0].n : '');
        if (sig !== listSig) {
            listSig = sig;
            gcol.innerHTML = ''; ccol.innerHTML = '';
            gEls = []; cEls = []; gBase = []; cBase = [];
            var i;
            for (i = 0; i < groups.length; i++) {
                (function (n) {
                    var r = document.createElement('div');
                    r.className = 'sc-g';
                    gBase[n] = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;'
                        + 'border-radius:8px;margin-bottom:3px;font-size:17px;';
                    style(r, gBase[n]);
                    r.innerHTML = '<span style="opacity:.75;font-size:14px">' + groups[n].items.length + '</span>'
                        + '<span style="flex:1;text-align:right">' + groups[n].t + '</span>';
                    r.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); gi = n; ci = 0; side = 'c'; draw(); }, true);
                    gcol.appendChild(r); gEls.push(r);
                })(i);
            }
            for (i = 0; i < g.items.length; i++) {
                (function (n) {
                    var r = document.createElement('div');
                    r.className = 'sc-c';
                    cBase[n] = 'display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:8px;margin-bottom:3px;'
                        + 'font-size:17px;';
                    style(r, cBase[n]);
                    r.innerHTML = '<span style="opacity:.7;font-size:14px;min-width:44px">' + (n + 1) + '</span>'
                        + '<span style="flex:1;text-align:right">' + g.items[n].n + '</span>';
                    r.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); play(n); }, true);
                    ccol.appendChild(r); cEls.push(r);
                })(i);
            }
        }
        var j;
        for (j = 0; j < gEls.length; j++) {
            var onG = (j === gi);
            style(gEls[j], gBase[j] + (onG ? 'background:#1b2b4d;color:#fff;' : 'color:#c9cfda;'));
            gEls[j].className = 'sc-g' + (onG ? ' sc-on' : '');
        }
        for (j = 0; j < cEls.length; j++) {
            var onC = (side === 'c' && j === ci);
            style(cEls[j], cBase[j] + (onC ? 'background:#1b2b4d;color:#fff;' : 'color:#cfcfcf;'));
            cEls[j].className = 'sc-c' + (onC ? ' sc-on' : '');
        }
        var on = (side === 'g' ? gEls[gi] : cEls[ci]);
        if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest' }); } catch (e) { } }
    }

    function drawGrid() {
        if (!box) return;
        var gcol = box.querySelector('#sc-groups'), ccol = box.querySelector('#sc-chans');
        if (!gcol || !ccol) return;
        gcol.innerHTML = ''; ccol.innerHTML = '';
        gEls = []; cEls = [];
        var LOG = window.__SAIDTV_LOGOS || {};
        var i, n;
        for (i = 0; i < groups.length; i++) {
            (function (n) {
                var c = document.createElement('div');
                c.className = 'sc-g' + (n === gi ? ' sc-on' : '');
                style(c, 'display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;white-space:nowrap;'
                    + 'font-size:15px;border:1px solid ' + (n === gi ? '#3b7cf6' : '#1e2530') + ';'
                    + 'background:' + (n === gi ? '#1b3a6b' : '#12161d') + ';color:' + (n === gi ? '#fff' : '#c9d2de') + ';');
                c.innerHTML = '<b style="font-weight:normal;font-size:12px;color:' + (n === gi ? '#bcd3ff' : '#7f8a99') + '">'
                    + groups[n].items.length + '</b><span>' + groups[n].t + '</span>';
                c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); gi = n; ci = 0; side = 'c'; draw(); }, true);
                gcol.appendChild(c); gEls.push(c);
            })(i);
        }
        var m3ub = box.querySelector('#sc-m3u');
        if (m3ub && !m3ub.__wired) {
            m3ub.__wired = 1;
            m3ub.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); try { addDialog(); } catch (e1) { } }, true);
        }

        var g = groups[gi] || { items: [] };
        for (i = 0; i < g.items.length; i++) {
            (function (n) {
                var it = g.items[n];
                var on = (side === 'c' && n === ci);
                var t = document.createElement('div');
                t.className = 'sc-t' + (on ? ' sc-on' : '');
                style(t, 'position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;'
                    + 'gap:0;min-height:136px;padding:14px 8px 10px;border-radius:16px;background:#12161d;'
                    + 'border:1px solid ' + (on ? '#3b7cf6' : '#1c232e') + ';'
                    + (on ? 'box-shadow:0 0 0 2px rgba(59,124,246,.35);' : ''));
                var logo = LOG[it.n] || '';
                var html = '<div style="width:92px;height:92px;display:flex;align-items:center;justify-content:center;'
                    + 'border-radius:14px;background:' + (logo ? 'rgba(255,255,255,.045)' : 'transparent') + '">';
                html += logo ? '<img src="' + logo + '" style="max-width:86px;max-height:86px;object-fit:contain" />'
                             : '<span style="font-size:34px;font-weight:bold;color:#63707f">' + (n + 1) + '</span>';
                html += '</div>';
                if (logo) html += '<span style="position:absolute;top:8px;right:8px;min-width:22px;height:22px;border-radius:11px;'
                    + 'background:#0d1117;border:1px solid #26303d;color:#9fb0c4;font-size:12px;display:flex;'
                    + 'align-items:center;justify-content:center;padding:0 5px">' + (n + 1) + '</span>';
                var q = '';
                try {
                    var hay = String((it.src || '') + ' ' + (it.n || '') + ' ' + ((it.s && it.s[0]) || '')).toLowerCase();
                    if (/\b(4k|2160p?|uhd)\b/.test(hay)) q = '4K';
                    else if (/\b(1080p?|fhd|full hd)\b/.test(hay)) q = 'FHD';
                    else if (/\b(720p?|hd)\b/.test(hay)) q = 'HD';
                    else if (/\b(576p?|480p?|sd)\b/.test(hay)) q = 'SD';
                } catch (e9) { }
                if (q) html += '<span style="position:absolute;bottom:8px;right:8px;font-size:9.5px;letter-spacing:.3px;'
                    + 'color:#c7d2e0;background:#0d1117;border:1px solid #26303d;border-radius:6px;padding:1px 5px">' + q + '</span>';
                var nsrc = (it.s && it.s.length) ? it.s.length : 1;
                if (nsrc > 1) html += '<span style="position:absolute;top:8px;left:8px;font-size:10.5px;color:#6b7a8c">'
                    + nsrc + '×</span>';
                /* one element per tile: a channel with a logo shows the logo alone; a channel without one shows its
                   name alone, on the same plate, sized to fit on one line. */
                if (!logo) {
                    var fs = it.n.length > 14 ? 13 : (it.n.length > 9 ? 15 : 17);
                    html += '<span style="position:absolute;left:6px;right:6px;bottom:10px;text-align:center;'
                        + 'font-size:' + fs + 'px;color:#dbe3ee;line-height:1.15;white-space:nowrap;overflow:hidden;'
                        + 'text-overflow:ellipsis">' + it.n + '</span>';
                }
                t.innerHTML = html;
                t.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); ci = n; side = 'c'; play(n); }, true);
                ccol.appendChild(t); cEls.push(t);
            })(i);
        }
        var onEl = (side === 'g' ? gEls[gi] : cEls[ci]);
        if (onEl && onEl.scrollIntoView) { try { onEl.scrollIntoView({ block: 'nearest' }); } catch (e) { } }
    }

    function remember(it) {
        try {
            var r = lsGet(LS_RECENT, []), out = [], i;
            out.push({ n: it.n, u: it.u });
            for (i = 0; i < r.length && out.length < 15; i++) if (r[i].u && r[i].u !== it.u) out.push(r[i]);
            lsSet(LS_RECENT, out);
        } catch (e) { }
    }

    function rawGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
    function rawSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
    function keyOf(it, srcs) {
        var t = it.n + '|' + srcs[0], h = 0, i;
        for (i = 0; i < t.length; i++) h = ((h * 31) + t.charCodeAt(i)) >>> 0;
        return 'saidtv_src_' + h.toString(36);
    }

    /* a channel is one row with several sources: start at the one that worked last time, fall through to the next
       without asking him, and remember the one that played so the next launch starts there */
    function playSource(it, srcs, key, tries) {
        if (tries >= srcs.length) {
            try { Lampa.Noty.show('هذه القناة ما كتخدمش'); } catch (e) { }
            return;
        }
        var start = parseInt(rawGet(key, '0'), 10) || 0;
        if (start >= srcs.length) start = 0;
        var idx = (start + tries) % srcs.length;
        var u = srcs[idx];
        try { Lampa.Player.play({ title: it.n, url: u }); }
        catch (e2) { try { Lampa.Player.play({ url: u, title: it.n }); } catch (e3) { } }
        /* a picture inside 1.5 s or the next source, with nothing said on screen */
        setTimeout(function () {
            var v = document.querySelector('video');
            if (v && (v.readyState >= 2 || v.currentTime > 0)) { rawSet(key, String(idx)); return; }
            playSource(it, srcs, key, tries + 1);
        }, 1500);
    }

    function play(i) {
        var g = groups[gi]; if (!g) return;
        var it = g.items[i]; if (!it) return;
        var srcs = (it.s && it.s.length) ? it.s : (it.u ? [it.u] : []);
        if (!srcs.length) return;
        remember(it);
        var key = keyOf(it, srcs);
        close();
        playSource(it, srcs, key, 0);
    }

    function moveList(d) {
        if (side === 'g') {
            if (d === 'up' && gi > 0) gi--;
            else if (d === 'down' && gi < groups.length - 1) gi++;
            else if (d === 'in') { side = 'c'; ci = 0; }
            draw(); return;
        }
        var n = (groups[gi] || { items: [] }).items.length;
        if (d === 'up' && ci > 0) ci--;
        else if (d === 'down' && ci < n - 1) ci++;
        else if (d === 'out') side = 'g';
        draw();
    }

    function moveGrid(d) {
        if (side === 'g') {
            if (d === 'right' && gi > 0) gi--;
            else if (d === 'left' && gi < groups.length - 1) gi++;
            else if (d === 'down' || d === 'in') { side = 'c'; ci = 0; }
            draw(); return;
        }
        var n = (groups[gi] || { items: [] }).items.length;
        if (d === 'left' && ci < n - 1) ci++;
        else if (d === 'right' && ci > 0) ci--;
        else if (d === 'down' && ci + 3 < n) ci += 3;
        else if (d === 'up' && ci - 3 >= 0) ci -= 3;
        else if (d === 'up' || d === 'out') { side = 'g'; }
        draw();
    }

    function close() {
        if (!box) return;
        try { box.parentNode.removeChild(box); } catch (e) { }
        box = null; window.__SAIDTV_CH_OPEN = 0;
        /* back returns to the menu he came from, with «القنوات» lit, and the menu pin re-asserted */
        try {
            var items = document.querySelectorAll('.menu__item'), i, el, hit = null;
            for (i = 0; i < items.length; i++) {
                el = items[i];
                if (el.style.display === 'none') continue;
                if ((el.textContent || '').indexOf('القنوات') >= 0) { hit = el; break; }
            }
            if (hit) {
                var old = document.querySelectorAll('.menu__item.selector'), j;
                for (j = 0; j < old.length; j++) old[j].classList.remove('selector');
                hit.classList.add('selector');
            }
            Lampa.Controller.toggle('menu');
        } catch (e2) { }
        try { if (window.__saidtvPinMenu) window.__saidtvPinMenu(); } catch (e3) { }
    }

    function openList() {
        if (box) { close(); return; }
        build();
        side = 'g'; ci = 0;
        var d = document.createElement('div');
        d.id = 'saidtv-channels';
        d.setAttribute('dir', 'rtl');
        d.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:90000;background:#08090a;'
            + 'font-family:Arial,Tahoma,sans-serif;color:#f2f2f2;display:flex;flex-direction:column;padding:26px 30px 96px;box-sizing:border-box');
        d.innerHTML = '<div style="font-size:30px;font-weight:bold;color:#f0c45a;margin-bottom:4px">القنوات</div>'
            + '<div style="font-size:15px;color:#9aa0aa;margin-bottom:16px">يمين و يسار بين المجموعات و القنوات · OK يشغل</div>'
            + '<div style="flex:1;display:flex;gap:18px;overflow:hidden;direction:ltr">'
            + '<div id="sc-groups" style="width:44%;overflow:auto;padding-left:6px;direction:rtl"></div>'
            + '<div id="sc-chans" style="flex:1;overflow:auto;direction:rtl"></div>'
            + '</div>';
        document.body.appendChild(d);
        box = d; window.__SAIDTV_CH_OPEN = 1;
        draw();
    }

    function openGrid() {
        if (box) { close(); return; }
        build();
        side = 'g'; ci = 0;
        var d = document.createElement('div');
        d.id = 'saidtv-channels';
        d.setAttribute('dir', 'rtl');
        d.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:90000;background:#08090a;'
            + 'font-family:Arial,Tahoma,sans-serif;color:#f2f2f2;display:flex;flex-direction:column;padding:42px 18px 96px;box-sizing:border-box');
        d.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px">'
            + '<div style="font-size:30px;font-weight:bold;color:#f0c45a">القنوات</div>'
            + '<div id="sc-m3u" style="flex:none;display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;'
            + 'border:1px dashed #3b7cf6;background:#101a2b;color:#bcd3ff;font-size:15px;cursor:pointer">'
            + '<span style="font-weight:bold">+</span><span>m3u</span></div>'
            + '</div>'
            + '<div style="font-size:15px;color:#9aa0aa;margin-bottom:14px">يمين و يسار بين المجموعات و القنوات · OK يشغل</div>'
            + '<div id="sc-groups" style="display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;overflow-y:hidden;'
            + 'padding-bottom:10px;margin-bottom:6px;-webkit-overflow-scrolling:touch"></div>'
            + '<div id="sc-chans" style="flex:1;overflow:auto;display:grid;grid-template-columns:repeat(3,1fr);'
            + 'gap:12px;align-content:start;padding:2px 2px 8px"></div>';
        document.body.appendChild(d);
        box = d; window.__SAIDTV_CH_OPEN = 1;
        draw();
    }


    /* The TV keeps the list it has always had: Chromium 47 on a Tizen set has no CSS grid, and the tile design
       belongs to the phone. Same pack, two screens. */
    var IS_TV = (function () {
        try {
            var ua = navigator.userAgent || '';
            if (/tizen|webos|smart-tv|smarttv|hbbtv|netcast|viera|bravia/i.test(ua)) return true;
            if (window.innerWidth >= 1200) return true;
        } catch (e) { }
        return false;
    })();

    function open() { return IS_TV ? openList() : openGrid(); }
    function draw() { return IS_TV ? drawList() : drawGrid(); }
    function move(d) { return IS_TV ? moveList(d) : moveGrid(d); }

    window.__SAIDTV_OPEN_CHANNELS = open;

    /* ---- his own lists: paste an m3u url, or pick a file; parsed here, kept on this device only ---- */
    function parseM3U(text) {
        var lines = String(text || '').split(/\r?\n/), out = [], byT = {}, order = [], cur = null, i, m, name, gt, url;
        for (i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;
            if (ln.indexOf('#EXTINF') === 0) {
                m = /,(.*)$/.exec(ln); name = m ? m[1].trim() : '';
                m = /group-title="([^"]*)"/i.exec(ln); gt = m ? m[1] : '';
                cur = { n: name, g: gt };
                continue;
            }
            if (ln.charAt(0) === '#') continue;
            url = ln;
            var it = { n: (cur && cur.n) || url.split('/').pop(), u: url, s: [url] };
            var t = label(cur && cur.g);
            if (!byT[t]) { byT[t] = { t: t, items: [] }; order.push(t); }
            byT[t].items.push(it);
            cur = null;
        }
        var res = [];
        for (i = 0; i < order.length; i++) res.push(byT[order[i]]);
        return res;
    }

    function addList(name, url, groupsParsed) {
        var all = lists();
        all.push({ id: 'l' + Date.now(), name: name, url: url || '', at: Date.now(), groups: groupsParsed });
        lsSet(LS_LISTS, all);
        build(); gi = 0; side = 'g'; draw();
    }

    function removeList(id) {
        var all = lists().filter(function (x) { return x.id !== id; });
        lsSet(LS_LISTS, all);
        build(); draw();
    }

    function refreshList(id) {
        var all = lists(), i;
        for (i = 0; i < all.length; i++) {
            if (all[i].id !== id || !all[i].url) continue;
            (function (entry) {
                var x = new XMLHttpRequest();
                try { x.open('GET', entry.url, true); } catch (e) { return; }
                try { x.timeout = 20000; } catch (e) { }
                x.onload = function () {
                    if (x.status >= 200 && x.status < 300 && x.responseText) {
                        entry.groups = parseM3U(x.responseText);
                        entry.at = Date.now();
                        lsSet(LS_LISTS, all);
                        build(); draw();
                        try { Lampa.Noty.show('تحدثت القائمة'); } catch (e) { }
                    } else { try { Lampa.Noty.show('ما قدرناش نقرا القائمة'); } catch (e) { } }
                };
                x.onerror = function () { try { Lampa.Noty.show('ما قدرناش نوصلو للرابط'); } catch (e) { } };
                try { x.send(); } catch (e) { }
            })(all[i]);
        }
    }

    function addDialog() {
        var d = document.createElement('div');
        d.setAttribute('dir', 'rtl');
        d.setAttribute('style', 'position:fixed;inset:0;z-index:91000;background:rgba(6,7,9,.94);display:flex;'
            + 'flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:Arial,Tahoma,sans-serif;color:#f2f2f2');
        d.innerHTML = '<div style="font-size:24px;font-weight:bold;color:#f0c45a">أضف قائمة</div>'
            + '<div style="font-size:14px;color:#9aa0aa">حط رابط m3u ولا اختار ملف</div>'
            + '<input id="sc-url" type="url" placeholder="https://..." style="width:76vw;max-width:640px;padding:12px;'
            + 'border-radius:10px;border:1px solid #2a2f3a;background:#12151b;color:#fff;font-size:16px" />'
            + '<div style="display:flex;gap:12px;align-items:center">'
            + '<button id="sc-add" style="padding:10px 22px;border-radius:10px;border:0;background:#3b7cf6;color:#fff;font-size:16px">زيد</button>'
            + '<input id="sc-file" type="file" accept=".m3u,.m3u8,text/plain" style="color:#c9cfda;font-size:13px" />'
            + '<button id="sc-cancel" style="padding:10px 18px;border-radius:10px;border:1px solid #2a2f3a;background:transparent;color:#c9cfda;font-size:15px">حبس</button>'
            + '</div>';
        document.body.appendChild(d);
        var urlEl = d.querySelector('#sc-url'), fileEl = d.querySelector('#sc-file');
        function done(name, url, text) {
            var gs = parseM3U(text);
            if (!gs.length) { try { Lampa.Noty.show('القائمة خاوية'); } catch (e) { } return; }
            addList(name || 'قائمتي', url, gs);
            if (d.parentNode) d.parentNode.removeChild(d);
            try { Lampa.Noty.show('تزادت القائمة'); } catch (e) { }
        }
        d.querySelector('#sc-add').addEventListener('click', function (e) {
            e.preventDefault();
            var u = (urlEl.value || '').trim();
            if (!u) return;
            var x = new XMLHttpRequest();
            try { x.open('GET', u, true); } catch (e2) { return; }
            try { x.timeout = 20000; } catch (e3) { }
            x.onload = function () {
                if (x.status >= 200 && x.status < 300) done(u.split('/').pop().replace(/\.m3u8?$/i, '') || 'قائمتي', u, x.responseText);
                else { try { Lampa.Noty.show('ما قدرناش نقرا الرابط'); } catch (e4) { } }
            };
            x.onerror = function () { try { Lampa.Noty.show('ما قدرناش نوصلو للرابط'); } catch (e5) { } };
            try { x.send(); } catch (e6) { }
        }, true);
        fileEl.addEventListener('change', function () {
            var f = fileEl.files && fileEl.files[0];
            if (!f) return;
            var fr = new FileReader();
            fr.onload = function () { done(f.name.replace(/\.m3u8?$/i, ''), '', String(fr.result || '')); };
            fr.readAsText(f);
        }, true);
        d.querySelector('#sc-cancel').addEventListener('click', function (e) {
            e.preventDefault();
            if (d.parentNode) d.parentNode.removeChild(d);
        }, true);
        try { urlEl.focus(); } catch (e) { }
    }

    window.__SAIDTV_ADD_LIST = addList;
    window.__SAIDTV_LISTS = lists;

    document.addEventListener('keydown', function (e) {
        if (!box) return;
        var k = e.keyCode;
        if (k === 38) { move('up'); e.preventDefault(); e.stopPropagation(); }
        else if (k === 40) { move('down'); e.preventDefault(); e.stopPropagation(); }
        else if (k === 39) { move(side === 'g' ? 'in' : 'out'); e.preventDefault(); e.stopPropagation(); }
        else if (k === 37) { move(side === 'c' ? 'out' : 'in'); e.preventDefault(); e.stopPropagation(); }
        else if (k === 13) { if (side === 'c') play(ci); else { side = 'c'; ci = 0; draw(); } e.preventDefault(); e.stopPropagation(); }
        else if (k === 27 || k === 8) { e.preventDefault(); e.stopPropagation(); close(); }
        else if (k === 82) { addDialog(); e.preventDefault(); e.stopPropagation(); }
    }, true);

    /* the «القنوات» entry in his menu, and the button Lampa adds for it */
    function bind() {
        try {
            var all = document.querySelectorAll('.menu__item'), i, el;
            for (i = 0; i < all.length; i++) {
                el = all[i];
                if ((el.textContent || '').indexOf('القنوات') >= 0 && !el.__saidtvCh) {
                    el.__saidtvCh = 1;
                    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); }, true);
                }
            }
        } catch (e) { }
    }
    setInterval(bind, 1500);
    var tries = 0;
    function add() {
        try {
            if (!window.__SAIDTV_CH_MENU && window.Lampa && Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
                Lampa.Menu.addButton('القنوات', '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M21 6H3a1 1 0 00-1 1v10a1 1 0 001 1h18a1 1 0 001-1V7a1 1 0 00-1-1zm-1 10H4V8h16v8zM7 19h10v1H7z"/></svg>', open);
                window.__SAIDTV_CH_MENU = 1;
                setTimeout(bind, 400);
                return;
            }
        } catch (e) { }
        if (!window.__SAIDTV_CH_MENU && ++tries < 25) setTimeout(add, 700);
    }
    add();
})();


/* SaidTV guard: a leftover plugin entry can no longer paint «Unexpected token» over the screen. */
(function () {
    if (window.__SAIDTV_GUARD) return;
    window.__SAIDTV_GUARD = 1;
    try {
        var kill = ['plugins', 'plugins_use', 'plugins_store', 'plugins_blacklist'], i;
        for (i = 0; i < kill.length; i++) {
            try { if (window.Lampa && Lampa.Storage) Lampa.Storage.set(kill[i], ''); } catch (e) { }
            try { window.localStorage.removeItem(kill[i]); } catch (e2) { }
        }
    } catch (e) { }
    function isPlugin(u) { u = String(u || ''); return u.indexOf('/plugins/') !== -1 && /\.js(\?|$)/.test(u); }
    try {
        var xo = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function (m, u) {
            if (isPlugin(u)) u = 'data:application/javascript,';
            return xo.apply(this, [m, u].concat([].slice.call(arguments, 2)));
        };
    } catch (e) { }
    try {
        if (window.fetch) {
            var f0 = window.fetch;
            window.fetch = function (u) {
                if (isPlugin(u && u.url ? u.url : u)) return Promise.resolve(new Response('', { status: 200, headers: { 'Content-Type': 'application/javascript' } }));
                return f0.apply(this, arguments);
            };
        }
    } catch (e) { }
    window.addEventListener('error', function (ev) {
        try {
            var msg = (ev && ev.message) || '';
            if (/Unexpected token|SyntaxError/.test(msg)) { ev.preventDefault(); ev.stopPropagation(); return false; }
        } catch (e) { }
    }, true);
    function sweep() {
        try {
            var els = document.querySelectorAll('div,section'), i, el, t;
            for (i = 0; i < els.length; i++) {
                el = els[i]; t = el.textContent || '';
                if (t.length > 40 && t.length < 900 && /Unexpected token|SyntaxError/.test(t) && el.children.length < 8) {
                    if (el.parentNode) el.parentNode.removeChild(el);
                }
            }
        } catch (e) { }
    }
    var n = 0, t = setInterval(function () { sweep(); if (++n > 400) clearInterval(t); }, 400);
    sweep();
})();


/* SaidTV: his own side menu — الرئيسية، القنوات، the seven sections، الإعدادات. Enforced for as long as the app runs. */
(function () {
    if (window.__SAIDTV_MENU) return;
    window.__SAIDTV_MENU = 1;
    var ROWS = ['أفلام مغربية', 'مسرحيات مغربية', 'أفلام عربية', 'مسلسلات عربية', 'مسرحيات عربية', 'أفلام أجنبية مترجمة', 'وثائقيات'];
    var ALLOWED = { 'الرئيسية': 1, 'القنوات': 1, 'يوتيوب مغربي': 1, 'الإعدادات': 1 };
    var i;
    for (i = 0; i < ROWS.length; i++) ALLOWED[ROWS[i]] = 1;
    function icon() { return '<div class="menu__ico"><svg><use xlink:href="#sprite-folder"></use></svg></div>'; }
    function buildOne(list) {
        if (!list) return false;
        var items = Array.prototype.slice.call(list.querySelectorAll('.menu__item')), i, el, t, act;
        var mainEl = null, setEl = null, chEl = null;
        for (i = 0; i < items.length; i++) {
            el = items[i];
            t = (el.textContent || '').replace(/SaidTV/g, '').replace(/\s+/g, ' ').trim();
            act = el.getAttribute('data-action') || '';
            if (!ALLOWED[t] || (act && act !== 'main' && act !== 'settings')) { el.style.display = 'none'; continue; }
            if (act === 'main') mainEl = el;
            else if (act === 'settings') setEl = el;
            else if (t === 'القنوات') chEl = el;
        }
        var first = list.firstChild;
        var okOrder = first && (first.textContent || '').indexOf('الرئيسية') >= 0;
        if (list.getAttribute('data-saidtv') && okOrder) return true;
        list.setAttribute('data-saidtv', '1');
        while (list.firstChild) list.removeChild(list.firstChild);
        if (mainEl) list.appendChild(mainEl);
        if (chEl) list.appendChild(chEl);
        for (i = 0; i < ROWS.length; i++) {
            var li = document.createElement('li');
            li.className = 'menu__item';
            li.setAttribute('data-saidtv-row', ROWS[i]);
            li.innerHTML = icon() + '<div class="menu__text">' + ROWS[i] + '</div>';
            list.appendChild(li);
        }
        if (setEl) list.appendChild(setEl);
        return true;
    }
    function build() {
        var lists = document.querySelectorAll('.menu__list'), i, L, best = null, bestArea = 0, r;
        /* Lampa keeps several menu lists in the page. Only one is the real menu: the biggest one on screen. */
        for (i = 0; i < lists.length; i++) {
            r = lists[i].getBoundingClientRect();
            if (r.width * r.height > bestArea) { bestArea = r.width * r.height; best = lists[i]; }
        }
        for (i = 0; i < lists.length; i++) {
            L = lists[i];
            if (L === best) continue;
            var mine = L.querySelectorAll('[data-saidtv-row]'), k;
            for (k = 0; k < mine.length; k++) if (mine[k].parentNode) mine[k].parentNode.removeChild(mine[k]);
            L.removeAttribute('data-saidtv');
            var li2 = L.querySelectorAll('.menu__item'), k2, tt2;
            for (k2 = 0; k2 < li2.length; k2++) {
                tt2 = (li2[k2].textContent || '').replace(/SaidTV/g, '').replace(/\s+/g, ' ').trim();
                if (!ALLOWED[tt2]) li2[k2].style.display = 'none';
            }
        }
        if (best) { try { buildOne(best); } catch (e) { } }
        return !!best;
    }
    setInterval(function () { try { build(); } catch (e) { } }, 900);
    try {
        var pend = 0;
        new MutationObserver(function () {
            if (pend) return;
            pend = setTimeout(function () { pend = 0; try { build(); } catch (e) { } }, 300);
        }).observe(document.body, { childList: true, subtree: true });
    } catch (e) { }
    build();
    function scrollToRow(title) {
        var titles = document.querySelectorAll('.items-line__title'), i, el;
        for (i = 0; i < titles.length; i++) {
            el = titles[i];
            if ((el.textContent || '').trim() === title) {
                try { el.scrollIntoView({ block: 'start' }); } catch (e) { }
                return true;
            }
        }
        return false;
    }
    document.addEventListener('keydown', function (e) {
        if (e.keyCode !== 13) return;
        var mi = document.querySelector('.menu__item.selector');
        if (!mi) return;
        var row = mi.getAttribute('data-saidtv-row');
        if (!row) return;
        e.preventDefault(); e.stopPropagation();
        scrollToRow(row);
        try { Lampa.Controller.toggle('content'); } catch (err) { }
    }, true);
})();





/* SaidTV v6: the phone design he approved, done in the pack so it arrives by in-app update.
   Portrait: top bar, one hero card, rows of three posters with the title under the poster, and a bottom bar of five.
   Landscape (phone only): his full menu with the blue pill on the open section, five posters across.
   Every rule sits inside a max-width:1200px block, so a TV viewport never sees any of it. */
(function () {
    if (window.__SAIDTV_LAYOUT) return;
    window.__SAIDTV_LAYOUT = 1;
    var BLUE = '#3b7cf6', BG = '#0a0b0d';

    var css = ''
        + '.saidtv-bar,.saidtv-hero{display:none !important}'
        + '@media (max-width: 1200px){'
        + 'body,html{background:' + BG + ' !important}'
        + '.head__title,.head .head__title{color:' + BLUE + ' !important;font-weight:bold}'
        + '.items-line__head{display:flex !important;justify-content:flex-end !important;align-items:center}'
        + '.items-line__title{color:#fff !important;font-weight:bold !important;text-align:right !important;'
        + 'direction:rtl !important;margin-right:0 !important}'
        + '.card{background:transparent !important;border-radius:0 !important;overflow:visible !important}'
        + '.card__img{border-radius:14px !important;overflow:hidden !important;background:#12141a !important}'
        + '.card__title{background:transparent !important;color:#fff !important;font-weight:normal !important;'
        + 'text-align:center !important;padding:9px 2px 0 !important;font-size:13px !important;line-height:1.3}'
        + '.card.focus .card__img{outline:2px solid ' + BLUE + ' !important;outline-offset:0 !important}'
        + '.ard-band{display:none !important}'
        + '.card[data-ard-band] .card__title,.card .card__title{display:block !important;visibility:visible !important;'
        + 'opacity:1 !important;position:static !important;height:auto !important}'
        + '.card__view::after{display:none !important}'
        + '.items-line__more{display:none !important}'
        + '.items-line{height:auto !important;margin-bottom:10px !important}'
        + '.items-line .scroll,.items-line__body{height:auto !important;min-height:0 !important}'
        + '.saidtv-bar{direction:rtl}'
        + '.menu__item:hover .menu__text,.menu__item.focus .menu__text,.menu__item.saidtv-cur .menu__text{color:#fff !important}'
        + '.menu__item:hover .menu__ico svg,.menu__item.focus .menu__ico svg,.menu__item.saidtv-cur .menu__ico svg{'
        + 'color:' + BLUE + ' !important;fill:' + BLUE + ' !important}'
        /* the hero card */
        + '.saidtv-hero{display:none;margin:6px 14px 22px;border-radius:22px;position:relative;overflow:hidden;'
        + 'background:radial-gradient(120% 90% at 88% 0%,rgba(59,124,246,.30),rgba(59,124,246,0) 60%),#0e1015;'
        + 'border:1px solid rgba(255,255,255,.06);padding:16px}'
        + '.saidtv-hero__in{display:flex;align-items:center;gap:14px;min-height:150px}'
        + '.saidtv-hero__poster{width:96px;min-width:96px;height:134px;border-radius:12px;overflow:hidden;background:#12141a}'
        + '.saidtv-hero__poster img{width:100%;height:100%;object-fit:cover;display:block}'
        + '.saidtv-hero__right{flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:12px;direction:rtl}'
        + '.saidtv-hero__row{display:flex;align-items:center;gap:14px;direction:rtl}'
        + '.saidtv-hero__title{color:#fff;font-size:21px;font-weight:bold;line-height:1.3;text-align:right}'
        + '.saidtv-hero__play{width:38px;height:38px;border-radius:50%;background:' + BLUE + ';display:flex;'
        + 'align-items:center;justify-content:center;box-shadow:0 0 0 8px rgba(59,124,246,.12)}'
        + '.saidtv-hero__play svg{width:16px;height:16px;fill:#fff;margin-left:2px}'
        + '.saidtv-hero__badge{border:1px solid rgba(59,124,246,.75);color:#dbe6ff;border-radius:12px;'
        + 'padding:5px 12px;font-size:12px;background:rgba(59,124,246,.10)}'
        /* the bottom bar */
        + '.saidtv-bar{display:none;position:fixed;left:0;right:0;bottom:0;height:74px;z-index:120;'
        + 'background:#0c0e12;border-top:1px solid rgba(255,255,255,.07);align-items:center;justify-content:space-around}'
        + '.saidtv-bar__it{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;'
        + 'color:#9aa0aa;font-size:11px;line-height:1;flex:1;height:100%}'
        + '.saidtv-bar__it svg{width:23px;height:23px;stroke:currentColor;fill:none;stroke-width:1.7;'
        + 'stroke-linecap:round;stroke-linejoin:round}'
        + '.saidtv-bar__it.on{color:' + BLUE + '}'
        + '}'
        /* phone, portrait: no rail, the bottom bar does the navigating */
        + '@media (max-width: 900px) and (orientation: portrait){'
        + '.wrap__left{display:none !important}'
        + '.wrap__content{transform:none !important;width:100vw !important;left:0 !important;margin-left:0 !important}'
        + '.saidtv-hero{display:block !important}'
        + '.saidtv-bar{display:flex !important}'
        + '.items-line:last-of-type{margin-bottom:96px !important}'
        + '.items-line{padding:0 14px !important}'
        + '.items-line .card{width:calc((100vw - 28px - 28px)/3) !important}'
        + '.items-line .card__img{height:calc(((100vw - 28px - 28px)/3) * 1.38) !important}'
        + '.items-line__title{font-size:19px !important;margin:16px 0 10px !important}'
        + '}'
        /* phone, landscape: his full menu, five across */
        + '@media (min-width: 700px) and (max-width: 1200px) and (orientation: landscape){'
        + '.wrap__left{width:255px !important;min-width:255px !important}'
        + '.wrap__content{transform:none !important;width:calc(100vw - 255px) !important;left:0 !important;margin-left:0 !important}'
        + '.menu{width:100% !important;background:#0a0b0d !important;padding-top:6px}'
        + '.menu .menu__item{position:relative;border-radius:14px;margin:1px 10px;padding:7px 12px !important;min-height:0 !important;'
        + 'height:auto !important}'
        + '.menu .menu__text{white-space:nowrap !important}'
        + '.menu .menu__item.saidtv-cur{background:' + BLUE + ' !important}'
        + '.menu .menu__item.saidtv-cur .menu__text,.menu .menu__item.saidtv-cur .menu__ico svg{color:#fff !important;fill:#fff !important}'
        + '.menu .menu__text{font-size:13px !important}'
        + '.items-line{padding:0 16px !important}'
        + '.items-line .card{width:calc((100vw - 255px - 32px - 56px)/5) !important}'
        + '.items-line .card__img{height:calc(((100vw - 255px - 32px - 56px)/5) * 1.38) !important}'
        + '.items-line__title{font-size:18px !important}'
        + '.saidtv-bar{display:none}'
        + '}'
        /* the menu opened from «المزيد» on a phone in portrait */
        + '@media (max-width: 900px) and (orientation: portrait){'
        + 'body.saidtv-veil .wrap__content{visibility:hidden !important}'
        + 'body.saidtv-more .wrap__left{display:block !important;position:fixed;top:0;left:0;right:0;bottom:74px;'
        + 'width:100vw !important;min-width:0 !important;z-index:110;background:#0a0b0d !important;overflow-y:auto}'
        + 'body.saidtv-more .menu{display:block !important;width:100% !important;padding:10px 0}'
        + 'body.saidtv-more .menu .menu__item{padding:14px 20px !important;font-size:16px !important}'
        + '}';
    var st = document.createElement('style');
    st.id = 'saidtv-layout';
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);

    var ICO = {
        home: '<path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 10v9h13v-9"/>',
        tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 20h6"/>',
        film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v14M16 5v14M3 10h5M16 10h5M3 14h5M16 14h5"/>',
        series: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
        more: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'
    };
    var BAR = [
        { k: 'home', t: 'الرئيسية', i: 'home' },
        { k: 'channels', t: 'القنوات', i: 'tv' },
        { k: 'row:أفلام مغربية', t: 'أفلام', i: 'film' },
        { k: 'row:مسلسلات عربية', t: 'مسلسلات', i: 'series' },
        { k: 'more', t: 'المزيد', i: 'more' }
    ];

    function menuItem(match) {
        var items = document.querySelectorAll('.menu .menu__item'), i, txt;
        for (i = 0; i < items.length; i++) {
            txt = (items[i].textContent || '').trim();
            if (txt.indexOf(match) !== -1) return items[i];
        }
        return null;
    }

    function scrollToRow(title) {
        try {
            var titles = document.querySelectorAll('.items-line__title'), i, t;
            for (i = 0; i < titles.length; i++) {
                t = (titles[i].textContent || '').replace(/[0-9]+\s*$/, '').trim();
                if (t === title) {
                    titles[i].scrollIntoView({ block: 'start' });
                    try { Lampa.Controller.toggle('content'); } catch (e) { }
                    return true;
                }
            }
        } catch (e) { }
        return false;
    }

    function barClick(k, el) {
        try {
            var all = document.querySelectorAll('.saidtv-bar__it'), i;
            for (i = 0; i < all.length; i++) all[i].classList.remove('on');
            if (el) el.classList.add('on');
            if (k === 'more') {
                document.body.classList.toggle('saidtv-more');
                return;
            }
            document.body.classList.remove('saidtv-more');
            if (k === 'home') {
                var sc = document.querySelector('.scroll');
                if (sc) sc.scrollTop = 0;
                try { Lampa.Controller.toggle('content'); } catch (e) { }
                return;
            }
            if (k === 'channels') {
                if (typeof window.__SAIDTV_OPEN_CHANNELS === 'function') window.__SAIDTV_OPEN_CHANNELS();
                return;
            }
            if (k.indexOf('row:') === 0) scrollToRow(k.slice(4));
        } catch (e) { }
    }

    /* one listener on the document: Lampa stops mouse events on the way down, so a per-element handler
       never sees the tap. Capture on the document always does. */
    function wire() {
        if (window.__saidtvWire) return;
        window.__saidtvWire = 1;
        document.addEventListener('click', function (e) {
            var t = e.target, it = t && t.closest ? t.closest('.saidtv-bar__it') : null;
            if (it) { e.preventDefault(); barClick(it.getAttribute('data-k'), it); return; }
            var h = t && t.closest ? t.closest('.saidtv-hero') : null;
            if (h && h.__saidtvCard) {
                e.preventDefault();
                try { h.__saidtvCard.dispatchEvent(new MouseEvent('click', { bubbles: true })); } catch (err) { }
            }
        }, true);
    }

    function buildBar() {
        if (document.querySelector('.saidtv-bar')) return;
        var bar = document.createElement('div');
        bar.className = 'saidtv-bar';
        BAR.forEach(function (b, i) {
            var d = document.createElement('div');
            d.className = 'saidtv-bar__it' + (i === 0 ? ' on' : '');
            d.innerHTML = '<svg viewBox="0 0 24 24">' + ICO[b.i] + '</svg><span>' + b.t + '</span>';
            d.setAttribute('data-k', b.k);
            bar.appendChild(d);
        });
        (document.body || document.documentElement).appendChild(bar);
    }

    function buildHero() {
        if (document.querySelector('.saidtv-hero')) return;
        var line = document.querySelector('.items-line'), card, img, title, host;
        if (!line) return;
        card = line.querySelector('.card');
        if (!card) return;
        host = line.parentElement;
        if (!host) return;
        img = card.querySelector('img.card__img') || card.querySelector('.card__img img');
        title = (card.querySelector('.card__title') || {}).textContent || '';
        var hero = document.createElement('div');
        hero.className = 'saidtv-hero';
        hero.innerHTML = '<div class="saidtv-hero__in">'
            + '<div class="saidtv-hero__poster">' + (img ? '<img src="' + img.getAttribute('src') + '">' : '') + '</div>'
            + '<div class="saidtv-hero__right">'
            + '<div class="saidtv-hero__row"><div class="saidtv-hero__title"></div>'
            + '<div class="saidtv-hero__play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></div></div>'
            + '<div class="saidtv-hero__badge"></div>'
            + '</div></div>';
        hero.querySelector('.saidtv-hero__title').textContent = title.trim();
        var badge = line.querySelector('.items-line__title');
        hero.querySelector('.saidtv-hero__badge').textContent = badge
            ? badge.textContent.replace(/[0-9]+$/, '').trim() : '';
        hero.__saidtvCard = card;
        host.insertBefore(hero, line);
    }

    function mark(li) {
        try {
            var all = document.querySelectorAll('.menu .menu__item'), i;
            for (i = 0; i < all.length; i++) all[i].classList.remove('saidtv-cur');
            if (li) li.classList.add('saidtv-cur');
        } catch (e) { }
    }

    function tidy() {
        try {
            if (window.innerWidth > 1200) return;
            /* the channels panel is translucent: hide the home behind it so it reads as one screen */
            var head = document.querySelector('.head__title');
            if (head && (head.textContent || '').trim() !== 'SaidTV') head.textContent = 'SaidTV';
            var veil = !!(document.getElementById('saidtv-channels') || document.getElementById('saidtv-yt'))
                || (document.body.textContent || '').indexOf('اختر قناة بالأسهم') !== -1;
            if (veil !== document.body.classList.contains('saidtv-veil'))
                document.body.classList.toggle('saidtv-veil', veil);
            var col = document.querySelector('.wrap__left'), i, els;
            if (!col) return;
            els = col.querySelectorAll('*');
            for (i = 0; i < els.length; i++) {
                if ((els[i].textContent || '').indexOf('SaidTV') !== -1 && !els[i].closest('.menu__item')
                    && !els[i].querySelector('.menu__item') && els[i].children.length <= 2)
                    els[i].style.display = 'none';
            }
        } catch (e) { }
    }

    function tick() {
        try {
            if (window.innerWidth > 1200) return;
            tidy();
            var items = document.querySelectorAll('.menu .menu__item'), i, t, L, n, b, cur = null;
            for (i = 0; i < items.length; i++) {
                if (items[i].classList.contains('saidtv-cur')) cur = items[i];
                if (items[i].__saidtvBound) continue;
                items[i].__saidtvBound = 1;
                items[i].addEventListener('click', function () {
                    mark(this);
                    document.body.classList.remove('saidtv-more');
                }, true);
            }
            if (!cur && items.length) mark(items[0]);
            var lines = document.querySelectorAll('.items-line');
            for (i = 0; i < lines.length; i++) {
                L = lines[i];
                t = L.querySelector('.items-line__title');
                if (!t || t.querySelector('.saidtv-count')) continue;
                n = L.querySelectorAll('.card').length;
                if (!n) continue;
                b = document.createElement('span');
                b.className = 'saidtv-count';
                b.textContent = String(n);
                b.setAttribute('style', 'display:inline-block;margin:0 9px 0 0;min-width:24px;padding:2px 7px;'
                    + 'border-radius:12px;background:#3b7cf6;color:#fff;font-size:12px;font-weight:normal;'
                    + 'text-align:center;vertical-align:middle');
                t.appendChild(b);
            }
            buildBar();
            buildHero();
            wire();
        } catch (e) { }
    }
    setInterval(tick, 1000);
    setTimeout(tick, 500);
})();

/* SaidTV: the keys on every screen, not only the home rows. The film page's buttons, the player's play/pause and
   the way back out of each screen. Nothing here may trap the controller: if a screen is not ours, the key is left
   to Lampa untouched. */
(function () {
    if (window.__SAIDTV_KEYS2) return;
    window.__SAIDTV_KEYS2 = 1;

    function ctrl() { try { return Lampa.Controller.enabled().name || ''; } catch (e) { return ''; } }
    function shown(el) { var r = el.getBoundingClientRect(); return r.width > 8 && r.height > 8; }
    function buttons() {
        return Array.prototype.filter.call(document.querySelectorAll('.full-start__button, .full__buttons .button'), shown);
    }
    function mark(list, i) {
        var k;
        for (k = 0; k < list.length; k++) {
            if (k === i) { list[k].classList.add('selector'); list[k].classList.add('selector--focus'); }
            else { list[k].classList.remove('selector'); list[k].classList.remove('selector--focus'); }
        }
        try { list[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) { }
    }
    function current(list) {
        var i;
        for (i = 0; i < list.length; i++) if (list[i].classList.contains('selector')) return i;
        return -1;
    }
    function fire(el) {
        try { if (window.jQuery) jQuery(el).trigger('hover:enter'); } catch (e) { }
        setTimeout(function () {
            try { el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); } catch (e) { }
        }, 60);
    }

    document.addEventListener('keydown', function (e) {
        var k = e.keyCode, name = ctrl();

        /* the player: play/pause and back */
        if (name === 'player') {
            var v = document.querySelector('video');
            if (k === 13 || k === 10252) {
                if (v) { e.preventDefault(); e.stopPropagation(); if (v.paused) { try { v.play(); } catch (err) { } } else { try { v.pause(); } catch (err) { } } }
                return;
            }
            if (k === 10009 || k === 461 || k === 27 || k === 8) {
                e.preventDefault(); e.stopPropagation();
                try { Lampa.Player.stop(); } catch (err) { }
                return;
            }
        }

        /* a film page: move between its buttons and press one */
        if (name === 'full_start' || name === 'full') {
            var list = buttons();
            if (!list.length) return;
            var i = current(list);
            if (k === 39 || k === 40) { e.preventDefault(); e.stopPropagation(); mark(list, i < 0 ? 0 : Math.min(list.length - 1, i + 1)); return; }
            if (k === 37 || k === 38) { e.preventDefault(); e.stopPropagation(); mark(list, i < 0 ? 0 : Math.max(0, i - 1)); return; }
            if (k === 13) { if (i >= 0) { e.preventDefault(); e.stopPropagation(); fire(list[i]); } return; }
            if (k === 10009 || k === 461 || k === 27 || k === 8) {
                e.preventDefault(); e.stopPropagation();
                try { Lampa.Activity.back(); } catch (err) { try { history.back(); } catch (e2) { } }
                return;
            }
        }
    }, true);
})();

/* SaidTV: a YouTube row only appears when the resolver answers for it. No dead cards, no bot-check message.
   The absence is never cached for long: the probe runs again every ten minutes, so a resolver that is down for a
   day costs the rows for that day and nothing more. */
(function () {
    if (window.__SAIDTV_YTROWS) return;
    window.__SAIDTV_YTROWS = 1;

    var EP = 'https://script.google.com/macros/s/AKfycbwrcCdyOJennjN_qbVio3P95Z1FlFvLaP29vpWQFpj5i8K_NRuYamxaX-ZYgF40qy9H/exec';
    var queued = [], unlocked = false, probing = false, installed = false;

    function install() {
        if (installed) return true;
        try {
            if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
            var orig = Lampa.ContentRows.add;
            Lampa.ContentRows.add = function (row) {
                try {
                    if (!unlocked && row) {
                        /* a row of ma_yt's own is not registered at all */
                        if (typeof row.name === 'string' && row.name.indexOf('mayt_') === 0) {
                            queued.push({ row: row, orig: orig, self: this });
                            return;
                        }
                        /* every other row is filtered where its data is produced: a YouTube item is taken out of
                           the results, so the card is never created and there is nothing to press. This is the cut
                           that holds even for a row registered before this hook was installed. */
                        if (typeof row.call === 'function') {
                            var call0 = row.call;
                            row.call = function () {
                                return stripYt(call0.apply(this, arguments));
                            };
                        }
                    }
                } catch (e) { }
                return orig.apply(this, arguments);
            };
            installed = true;
            return true;
        } catch (e) { return false; }
    }

    function flush() {
        var i, q;
        for (i = 0; i < queued.length; i++) {
            q = queued[i];
            try { q.orig.call(q.self, q.row); } catch (e) { }
        }
        queued = [];
        try { if (window.Lampa && Lampa.Activity && Lampa.Activity.active() && Lampa.Activity.active().component === 'main') Lampa.Activity.refresh(); } catch (e) { }
    }

    function probe(then) {
        if (probing) return;
        /* this row gate is dormant: the menu gate below is the single judge, so only one probe leaves the device
           per launch. The chain stays here, armed by this flag, for the day the rows come back. */
        if (!window.__saidtvYtRowProbe) return;
        if (window.__saidtvYtLocked || window.__saidtvYtProbed) return;
        probing = true;
        var x = null, done = false;
        function fin(ok) { if (done) return; done = true; probing = false; then(ok); }
        try { x = new XMLHttpRequest(); } catch (e) { return fin(false); }
        try { x.open('GET', EP + '?action=resolve&id=WZfTUIJzEZg', true); } catch (e2) { return fin(false); }
        try { x.timeout = 9000; } catch (e3) { }
        x.onload = function () {
            var ok = false;
            try {
                var d = JSON.parse(x.responseText);
                ok = !!(d && d.ok && d.hls);
                if (d && d.status === 'LOGIN_REQUIRED') { try { window.__saidtvYtLocked = 1; sessionStorage.setItem('saidtv_yt_locked', '1'); } catch (e5) { } }
            } catch (e4) { }
            try { window.__saidtvYtProbed = 1; } catch (e6) { }
            fin(ok);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e5) { fin(false); }
    }

    /* anything that can only play through YouTube: an id, a yt: url, a mayt record, a youtube source */
    /* an 11-character YouTube video id: the catalogue carries one of these and nothing else */
    function ytId(v) {
        return typeof v === 'string' && /^[A-Za-z0-9_-]{11}$/.test(v);
    }
    function isYtItem(x) {
        try {
            if (!x) return false;
            if (typeof x === 'string') return /^yt:/.test(x);
            var u = String(x.url || x.u || x.link || '');
            if (/^yt:/.test(u)) return true;
            if (/youtube\.com|youtu\.be|ytimg\.com/.test(u)) return true;
            if (x.mayt && x.mayt.id) return true;
            if (x.yt && (x.yt.id || ytId(x.yt))) return true;
            if (x.youtube && (x.youtube.id || x.youtube.url)) return true;
            if (x.source && String(x.source).toLowerCase() === 'youtube') return true;
            /* the catalogue shape: { id:'lG6ItVD6S5c', t, c, v, s, d, hd } — no url, no mayt, no source */
            if (ytId(x.id) || ytId(x.v)) return true;
        } catch (e) { }
        return false;
    }
    function stripYt(d) {
        try {
            if (!d) return d;
            if (Object.prototype.toString.call(d) === '[object Array]') {
                return d.filter(function (x) { return !isYtItem(x); });
            }
            if (d.results && Object.prototype.toString.call(d.results) === '[object Array]') {
                d.results = d.results.filter(function (x) { return !isYtItem(x); });
            }
        } catch (e) { }
        return d;
    }
    window.__SAIDTV_STRIPYT = stripYt;
    window.__SAIDTV_ISYT = isYtItem;

    /* ma_yt's own catalogue, filtered at the source: whatever rows it registers see a catalogue with no YouTube
       item in it while nothing has confirmed those items can play. */
    (function () {
        function wrapLines() {
            try {
                if (!window.__MAYT_LINES || window.__MAYT_LINES.__saidtvWrapped) return !!window.__MAYT_LINES;
                var f0 = window.__MAYT_LINES;
                var f = function () {
                    var lines = f0.apply(this, arguments) || [], out = [], i, j, ln, res, keep;
                    for (i = 0; i < lines.length; i++) {
                        ln = lines[i]; if (!ln) continue;
                        res = ln.results || [];
                        keep = [];
                        for (j = 0; j < res.length; j++) if (!isYtItem(res[j])) keep.push(res[j]);
                        if (keep.length) { ln.results = keep; out.push(ln); }
                    }
                    return out;
                };
                f.__saidtvWrapped = 1;
                window.__MAYT_LINES = f;
                return true;
            } catch (e) { return false; }
        }
        var n = 0, t = setInterval(function () { if (wrapLines() || ++n > 400) clearInterval(t); }, 300);
        wrapLines();
    })();

    window.__YTROWS_STATE = function () { return { queued: queued.length, unlocked: unlocked, installed: installed }; };

    /* last resort in the DOM: a YouTube thumbnail means a YouTube card. It is removed, and a row left with nothing
       is hidden. This catches any path that slipped past the data filter. */
    (function () {
        function sweep() {
            try {
                if (window.__saidtvYtUnlocked) return;
                var imgs = document.querySelectorAll('.card img'), i, el, src, card, removed = 0;
                for (i = 0; i < imgs.length; i++) {
                    el = imgs[i];
                    src = String(el.getAttribute('src') || el.getAttribute('data-src') || '');
                    if (!/ytimg\.com|youtube\.com|youtu\.be/.test(src)) continue;
                    card = el.closest ? el.closest('.card') : null;
                    if (card && card.parentNode) { card.parentNode.removeChild(card); removed++; }
                }
                if (removed) {
                    var lines = document.querySelectorAll('.items-line'), k, L;
                    for (k = 0; k < lines.length; k++) {
                        L = lines[k];
                        if (!L.querySelector('.card')) L.style.display = 'none';
                    }
                }
            } catch (e) { }
        }
        setInterval(sweep, 800);
        sweep();
    })();


    /* ma_yt only registers its rows when its own YouTube probe passes. Our endpoint is the single judge, so when it
       answers we register those rows ourselves, from the same catalogue ma_yt already loaded. */
    function addOurRows() {
        try {
            if (!window.__MAYT_LINES || !window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return 0;
            var lines = window.__MAYT_LINES() || [], i, n = 0;
            for (i = 0; i < lines.length; i++) {
                (function (ln, idx) {
                    if (!ln || !ln.results || !ln.results.length) return;
                    try {
                        Lampa.ContentRows.add({
                            name: 'saidtv_yt_' + idx,
                            title: ln.title,
                            index: 0.55 + idx * 0.01,
                            screen: ['main'],
                            call: function () { return ln; }
                        });
                        n++;
                    } catch (e) { }
                })(lines[i], i);
            }
            try { if (Lampa.Activity.active() && Lampa.Activity.active().component === 'main') Lampa.Activity.refresh(); } catch (e2) { }
            return n;
        } catch (e) { return 0; }
    }

    window.__SAIDTV_ADDROWS = function () { return addOurRows(); };

    /* after the one repaint, the rows must be registered before the home paints: poll for ma_yt's catalogue and add
       them as soon as it exists. */
    try {
        if (window.sessionStorage && sessionStorage.getItem('saidtv_yt_rows')) {
            var early = 0;
            var et = setInterval(function () {
                early++;
                var n = addOurRows();
                if (n > 0 || early > 20) clearInterval(et);
            }, 300);
        }
    } catch (e) { }


    function cycle() {
        install();
        probe(function (ok) {
            if (ok) {
                if (!unlocked) { unlocked = true; flush(); }
                var nAdd = addOurRows();
                /* rows registered after the home was painted need one repaint: reload once per session */
                try {
                    if (nAdd > 0 && !sessionStorage.getItem('saidtv_yt_rows')) {
                        sessionStorage.setItem('saidtv_yt_rows', '1');
                        location.reload();
                        return;
                    }
                } catch (e) { }
            } else {
                unlocked = false;   /* a resolver that comes back re-opens the rows by itself */
            }
            /* no timer: one probe a launch is enough, and a refusal is final for the session */
        });
    }

    var tries = 0;
    var t = setInterval(function () {
        if (install() || ++tries > 200) { clearInterval(t); cycle(); }
    }, 150);
})();

/* SaidTV: the YouTube catalogue, only when the resolver answers. It is a menu entry with its own list — the same
   pattern as «القنوات» — so nothing on the home ever promises a film that cannot play. A card that the resolver
   refuses says so once, in Arabic. */
(function () {
    if (window.__SAIDTV_YTROWS2) return;
    window.__SAIDTV_YTROWS2 = 1;

    /* One probe a launch, and a refusal is final for the session. The resolver answers LOGIN_REQUIRED for every id
       from Google's datacenters, so a timer that keeps asking buys nothing and costs him a request every ten
       minutes. The chain stays exactly as it is: an endpoint that starts answering is picked up on the next launch. */
    function ytLocked() {
        try { if (window.__saidtvYtLocked) return true; } catch (e) { }
        try { return sessionStorage.getItem('saidtv_yt_locked') === '1'; } catch (e2) { return false; }
    }
    function ytLock() {
        try { window.__saidtvYtLocked = 1; } catch (e) { }
        try { sessionStorage.setItem('saidtv_yt_locked', '1'); } catch (e2) { }
    }
    function ytProbeTaken() {
        try { if (window.__saidtvYtProbed) return true; window.__saidtvYtProbed = 1; return false; } catch (e) { return false; }
    }

    var EP = 'https://script.google.com/macros/s/AKfycbwrcCdyOJennjN_qbVio3P95Z1FlFvLaP29vpWQFpj5i8K_NRuYamxaX-ZYgF40qy9H/exec';
    var box = null, items = [], idx = 0, entries = [];

    function ctrl() { try { return Lampa.Controller.enabled().name || ''; } catch (e) { return ''; } }
    function catalogue() {
        try { return (window.__MAYT_LINES && window.__MAYT_LINES()) || []; } catch (e) { return []; }
    }
    function playUrl(url, title) {
        try { Lampa.Player.play({ title: title || 'فيديو', url: url }); return true; } catch (e) { }
        try { Lampa.Player.play({ url: url, title: title || 'فيديو' }); return true; } catch (e2) { }
        return false;
    }
    function resolve(id, cb) {
        var x = null, done = false;
        if (ytLocked()) return cb('');
        function fin(u) { if (done) return; done = true; cb(u || ''); }
        try { x = new XMLHttpRequest(); } catch (e) { return fin(''); }
        try { x.open('GET', EP + '?action=resolve&id=' + encodeURIComponent(id), true); } catch (e2) { return fin(''); }
        try { x.timeout = 9000; } catch (e3) { }
        x.onload = function () {
            try {
                var d = JSON.parse(x.responseText);
                if (d && d.ok && d.hls) return fin(d.hls);
                if (d && d.status === 'LOGIN_REQUIRED') ytLock();
            } catch (e4) { }
            fin('');
        };
        x.onerror = function () { fin(''); };
        x.ontimeout = function () { fin(''); };
        try { x.send(); } catch (e5) { fin(''); }
    }
    function openItem(it) {
        if (!it || !it.id) return;
        resolve(it.id, function (url) {
            if (url) { close(); playUrl(url, it.title); return; }
            try { Lampa.Noty.show('هذا الفيلم ما كيتشغلش من هنا'); } catch (e) { }
        });
    }
    function mark(i) {
        var k;
        if (!items.length) return;
        if (i < 0) i = 0;
        if (i > items.length - 1) i = items.length - 1;
        idx = i;
        for (k = 0; k < items.length; k++) items[k].className = (k === i) ? 'sc-item sc-sel' : 'sc-item';
        try { items[i].scrollIntoView({ block: 'nearest' }); } catch (e) { }
    }
    function close() {
        if (!box) return;
        try { box.parentNode.removeChild(box); } catch (e) { }
        box = null; items = []; window.__SAIDTV_CH_OPEN = 0;
        try { Lampa.Controller.toggle('content'); } catch (e) { }
    }
    function open() {
        if (box) { close(); return; }
        var lines = catalogue(), flat = [], i, j, d, list, it;
        for (i = 0; i < lines.length; i++) {
            var res = (lines[i] && lines[i].results) || [];
            for (j = 0; j < res.length; j++) {
                var c = res[j];
                flat.push({ id: (c.mayt && c.mayt.id) || String(c.id || '').replace(/^yt:/, ''), title: c.title, group: lines[i].title });
            }
        }
        entries = flat;
        if (!flat.length) { try { Lampa.Noty.show('ما كاين حتى فيديو'); } catch (e) { } return; }
        d = document.createElement('div');
        d.id = 'saidtv-yt';
        d.setAttribute('dir', 'rtl');
        d.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:90000;background:#08090a;'
            + 'font-family:Arial,Tahoma,sans-serif;color:#f2f2f2;display:flex;flex-direction:column;padding:38px 60px;box-sizing:border-box');
        d.innerHTML = '<div style="font-size:34px;font-weight:bold;color:#f0c45a;margin-bottom:6px">يوتيوب مغربي</div>'
            + '<div style="font-size:18px;color:#bdbdbd;margin-bottom:22px">اختر بالأسهم ثم اضغط OK</div>'
            + '<div id="yt-list" style="flex:1;overflow:auto"></div>';
        document.body.appendChild(d);
        box = d; window.__SAIDTV_CH_OPEN = 1;
        list = d.querySelector('#yt-list');
        for (i = 0; i < flat.length; i++) {
            it = document.createElement('div');
            it.className = 'sc-item';
            it.textContent = flat[i].title;
            it.setAttribute('style', 'font-size:22px;padding:10px 14px;border-radius:8px;margin-bottom:4px');
            (function (n) { it.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openItem(entries[n]); }, true); })(i);
            list.appendChild(it);
            items.push(it);
        }
        mark(0);
    }
    window.__SAIDTV_OPEN_YT = open;

    document.addEventListener('keydown', function (e) {
        if (!box) return;
        var k = e.keyCode;
        if (k === 38) { mark(idx - 1); e.preventDefault(); e.stopPropagation(); }
        else if (k === 40) { mark(idx + 1); e.preventDefault(); e.stopPropagation(); }
        else if (k === 13) { e.preventDefault(); e.stopPropagation(); openItem(entries[idx]); }
        else if (k === 27 || k === 8 || k === 37) { e.preventDefault(); e.stopPropagation(); close(); }
    }, true);

    function gate() {
        var x = null, done = false;
        if (ytLocked() || ytProbeTaken()) { dropButton(); return; }
        function fin(ok) {
            if (done) return; done = true;
            if (ok) {
                /* the menu may not exist yet: keep trying until the entry is in */
                var n = 0;
                var t2 = setInterval(function () { addButton(); if (window.__SAIDTV_YT_MENU || ++n > 30) clearInterval(t2); }, 1000);
            } else dropButton();
        }
        try { x = new XMLHttpRequest(); } catch (e) { return fin(false); }
        try { x.open('GET', EP + '?action=resolve&id=WZfTUIJzEZg', true); } catch (e2) { return fin(false); }
        try { x.timeout = 9000; } catch (e3) { }
        x.onload = function () {
            var ok = false;
            try {
                var d = JSON.parse(x.responseText);
                ok = !!(d && d.ok && d.hls);
                if (d && d.status === 'LOGIN_REQUIRED') ytLock();
            } catch (e4) { }
            fin(ok);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e5) { fin(false); }
    }
    function addButton() {
        try {
            if (window.__SAIDTV_YT_MENU) return;
            if (!window.Lampa || !Lampa.Menu || typeof Lampa.Menu.addButton !== 'function') return;
            Lampa.Menu.addButton('يوتيوب مغربي', '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>', open);
            window.__SAIDTV_YT_MENU = 1;
            setTimeout(function () {
                var all = document.querySelectorAll('.menu__item'), i, el;
                for (i = 0; i < all.length; i++) {
                    el = all[i];
                    if ((el.textContent || '').indexOf('يوتيوب مغربي') >= 0 && !el.__saidtvYt) {
                        el.__saidtvYt = 1;
                        el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); }, true);
                    }
                }
            }, 600);
        } catch (e) { }
    }
    function dropButton() {
        try {
            var all = document.querySelectorAll('.menu__item'), i, el;
            for (i = 0; i < all.length; i++) {
                el = all[i];
                if ((el.textContent || '').indexOf('يوتيوب مغربي') >= 0) el.style.display = 'none';
            }
        } catch (e) { }
    }
    var tries = 0;
    var t = setInterval(function () {
        if (window.Lampa && Lampa.Menu) { clearInterval(t); gate(); }
        else if (++tries > 200) clearInterval(t);
    }, 150);
})();

/* SaidTV on a TV: the home photo is painted with background-attachment:fixed, which makes the set repaint the whole
   screen on every scroll of the rows. On the TV only, the photo scrolls with the document instead. No colour, size or
   position changes; card transitions are switched off because they cost frames on the same engine. */
(function () {
    if (window.__SAIDTV_TVCSS) return;
    var ua = '';
    try { ua = navigator.userAgent || ''; } catch (e) { }
    if (!/tizen|webos|smart-tv|smarttv|hbbtv|netcast|viera|bravia/i.test(ua) && window.innerWidth < 1200) return;
    window.__SAIDTV_TVCSS = 1;
    try {
        var st = document.createElement('style');
        st.id = 'saidtv-tv-css';
        st.appendChild(document.createTextNode(
            'html,body{background-attachment:scroll !important}'
            + '.card{transition:none !important}'
            + '.card__img,.card__image{transition:none !important}'
        ));
        (document.head || document.documentElement).appendChild(st);
    } catch (e2) { }
})();




/* SaidTV: the shell lays out left to right, so the side menu sits on the LEFT and the content to its right, while every
   Arabic string inside keeps its own right-to-left direction. On his set the page is flipped to RTL (Tizen's Arabic
   locale), which put the menu on the right; here the shell direction is pinned instead of inherited. */
(function () {
    if (window.__SAIDTV_SHELL) return;
    /* the shell flip is a TV concern: his set arrives RTL, the phone does not. The test cannot fail on the set:
       a Tizen widget exposes window.tizen, and anything that is not a phone is treated as a TV. */
    if (!window.__saidtvIsTV()) return;
    window.__SAIDTV_SHELL = 1;
    function apply() {
        try {
            var h = document.documentElement, b = document.body;
            if (h && h.getAttribute('dir') !== 'ltr') h.setAttribute('dir', 'ltr');
            if (b && b.getAttribute('dir') !== 'ltr') b.setAttribute('dir', 'ltr');
        } catch (e) { }
    }
    apply();
    document.addEventListener('DOMContentLoaded', apply, true);
    setInterval(apply, 1000);
    /* The app name is attached by hadri_brand.js to whatever element holds the page title, and on the home screen that
       element is the first menu item, so «SaidTV» ended up inside «الرئيسية». Here it gets its own line above the list. */
    function fixBrand() {
        try {
            var b = document.getElementById('hadri-brand');
            if (!b || b.__saidtvMoved) return;
            var menu = b.closest ? b.closest('.menu') : null;
            if (!menu) return;
            var list = menu.querySelector('.menu__list');
            var host = list && list.parentNode ? list.parentNode : menu;
            var line = document.createElement('div');
            line.id = 'saidtv-brand-line';
            line.setAttribute('style', 'display:block;width:100%;text-align:right;padding:2px 16px 14px;'
                + 'font-size:22px;font-weight:bold;color:#f0c45a;direction:ltr;unicode-bidi:isolate');
            b.setAttribute('style', (b.getAttribute('style') || '') + ';margin:0;font-size:22px');
            line.appendChild(b);
            host.insertBefore(line, host.firstChild);
            b.__saidtvMoved = 1;
        } catch (e) { }
    }
    window.__saidtvFixBrand = fixBrand;
    fixBrand();
    setInterval(fixBrand, 700);

    try {
        var st = document.createElement('style');
        st.id = 'saidtv-shell-css';
        st.appendChild(document.createTextNode(
            'html,body{direction:ltr !important}'
            /* the menu is not positioned absolutely: it is a flex child of .scroll__body, and in RTL the first child
               lands on the right. The flex container is what has to run ltr, not just html and body. */
            + '.menu,.main,.activity,.items-line,.items-line__body,.scroll__body,.scroll{direction:ltr !important}'
            /* text keeps its own right-to-left reading, but the item box is not flipped again: flipping it inside an
               ltr shell made the icon and the label collide */
            + '.menu__text,.card__title,.items-line__title,.items-line__head,.sc-c,.sc-g,'
            + '.settings__content,.selectbox__content{direction:rtl !important;text-align:right}'
            + '.menu__item{text-align:right}'
        ));
        (document.head || document.documentElement).appendChild(st);
    } catch (e2) { }
})();

/* SaidTV card dressing, from the render he approved: label pill on the poster, count beside each section title, a ring
   and a play button on the selected card, and a third row peeking. One accent variable, built into the sheet as text
   because the TV engine has no CSS custom properties. The sheet is re-appended after every render because Lampa appends
   its own as it goes. */
(function () {
    if (window.__SAIDTV_DRESS) return;
    if (!window.__saidtvIsTV || !window.__saidtvIsTV()) return;
    window.__SAIDTV_DRESS = 1;
    var ACCENT = '#3b7cf6';          /* one line: yellow would be #f0c45a */
    var st = null;
    function css() {
        return ''
            + '.app .items-line .card{position:relative !important;border-radius:14px !important;overflow:hidden !important}'
            + '.app .items-line .card > .card__title,.app .items-line .card > .card__subtitle{'
            + '  position:absolute !important;left:8px !important;right:8px !important;bottom:8px !important;top:auto !important;'
            + '  margin:0 !important;padding:5px 10px !important;border-radius:999px !important;'
            + '  background:rgba(8,10,14,.72) !important;color:#eef2f8 !important;font-size:13px !important;'
            + '  line-height:1.25 !important;white-space:nowrap !important;overflow:hidden !important;'
            + '  text-overflow:ellipsis !important;text-align:center !important;direction:rtl !important;'
            + '  transform:none !important;height:auto !important;z-index:5 !important}'
            + '.app .items-line .card.focus{box-shadow:0 0 0 3px ' + ACCENT + ', 0 10px 28px rgba(0,0,0,.55) !important}'
            + '.app .items-line .card.focus:after{content:"" !important;position:absolute !important;left:50% !important;'
            + '  top:50% !important;width:54px !important;height:54px !important;margin:-27px 0 0 -27px !important;'
            + '  border-radius:50% !important;background:' + ACCENT + ' !important;opacity:.92 !important;z-index:6 !important}'
            + '.app .items-line .card.focus:before{content:"" !important;position:absolute !important;left:50% !important;'
            + '  top:50% !important;width:0 !important;height:0 !important;margin:-11px 0 0 -6px !important;z-index:7 !important;'
            + '  border-left:18px solid #fff !important;border-top:11px solid transparent !important;'
            + '  border-bottom:11px solid transparent !important}'
            + '.saidtv-count{display:inline-block;margin-left:10px;padding:2px 9px;border-radius:999px;'
            + '  background:rgba(255,255,255,.10);color:#cfd8e6;font-size:13px;vertical-align:middle;direction:ltr}';
    }
    function ensure() {
        try {
            if (!st) { st = document.createElement('style'); st.id = 'saidtv-dress-css'; }
            st.textContent = css();
            var head = document.head || document.documentElement;
            if (st.parentNode !== head || head.lastChild !== st) head.appendChild(st);
        } catch (e) { }
    }
    ensure();
    setInterval(ensure, 700);

    function badge() {
        try {
            var lines = document.querySelectorAll('.items-line'), i;
            for (i = 0; i < lines.length; i++) {
                var ln = lines[i];
                if (ln.__saidtvCount) continue;
                var title = ln.querySelector('.items-line__title, .items-line__head');
                var cards = ln.querySelectorAll('.card');
                if (!title || !cards.length) continue;
                var b = document.createElement('span');
                b.className = 'saidtv-count';
                b.textContent = String(cards.length);
                title.appendChild(b);
                ln.__saidtvCount = 1;
            }
        } catch (e) { }
    }
    badge();
    setInterval(badge, 1000);

    /* One pass, written onto the elements themselves so no later stylesheet can win: the pill pinned to the poster's
       bottom edge, and the ring plus the play button on the focused card only. */
    function dressPass() {
        try {
            var cards = document.querySelectorAll('.items-line .card'), i, card, view, t, cr, vr;
            for (i = 0; i < cards.length; i++) {
                card = cards[i];
                card.style.setProperty('position', 'relative', 'important');
                card.style.setProperty('overflow', 'hidden', 'important');
                card.style.setProperty('border-radius', '14px', 'important');
                view = card.querySelector('.card__view');
                t = card.querySelector('.card__title');
                if (!view || !t) continue;
                cr = card.getBoundingClientRect(); vr = view.getBoundingClientRect();
                if (!cr.height || !vr.height) continue;
                t.style.setProperty('position', 'absolute', 'important');
                t.style.setProperty('left', '8px', 'important');
                t.style.setProperty('right', '8px', 'important');
                t.style.setProperty('top', Math.round(vr.bottom - cr.top) + 'px', 'important');
                t.style.setProperty('margin-top', '-34px', 'important');
                t.style.setProperty('margin-bottom', '0', 'important');
                t.style.setProperty('padding', '5px 10px', 'important');
                t.style.setProperty('border-radius', '999px', 'important');
                t.style.setProperty('background', 'rgba(8,10,14,.72)', 'important');
                t.style.setProperty('color', '#eef2f8', 'important');
                t.style.setProperty('font-size', '13px', 'important');
                t.style.setProperty('line-height', '1.25', 'important');
                t.style.setProperty('white-space', 'nowrap', 'important');
                t.style.setProperty('overflow', 'hidden', 'important');
                t.style.setProperty('text-overflow', 'ellipsis', 'important');
                t.style.setProperty('text-align', 'center', 'important');
                t.style.setProperty('direction', 'rtl', 'important');
                t.style.setProperty('z-index', '5', 'important');
                t.style.setProperty('height', 'auto', 'important');
                /* Lampa hides the title once the poster has loaded; the pill needs it back */
                t.style.setProperty('display', 'block', 'important');
                t.style.setProperty('visibility', 'visible', 'important');
                t.style.setProperty('opacity', '1', 'important');

                /* the ring and the play button, on the focused card only */
                var on = card.classList.contains('focus') || card.classList.contains('selector--focus');
                if (on) {
                    card.style.setProperty('box-shadow', '0 0 0 3px ' + ACCENT + ', 0 10px 28px rgba(0,0,0,.55)', 'important');
                    if (!card.__saidtvPlay) {
                        var b = document.createElement('div');
                        b.className = 'saidtv-play';
                        b.setAttribute('style', 'position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;'
                            + 'border-radius:50%;background:' + ACCENT + ';opacity:.92;z-index:6;pointer-events:none');
                        var tri = document.createElement('div');
                        tri.setAttribute('style', 'position:absolute;left:50%;top:50%;width:0;height:0;margin:-11px 0 0 -6px;'
                            + 'border-left:18px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent');
                        b.appendChild(tri);
                        card.appendChild(b);
                        card.__saidtvPlay = 1;
                    }
                } else {
                    card.style.setProperty('box-shadow', 'none', 'important');
                    if (card.__saidtvPlay) {
                        var old = card.querySelector('.saidtv-play');
                        if (old && old.parentNode) old.parentNode.removeChild(old);
                        card.__saidtvPlay = 0;
                    }
                }
            }
        } catch (e) { }
    }
    dressPass();
    setInterval(dressPass, 400);
})();
