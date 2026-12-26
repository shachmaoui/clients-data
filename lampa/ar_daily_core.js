/*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon (ES5)
 * v1.4.0 — rows via ContentRows, source via Api.sources. No Api.main, no full hook.
 */
(function () {
    'use strict';

    var ID = 'ar_daily';
    var NAME = 'أفلام عربية يومية';
    var SRC = 'ardaily';
    var HOSTS = [
        'https://arabic-nuvio-addon.arabic-nuvio.workers.dev',
        'https://raw.githubusercontent.com/SafaaSalam/Arabic-Nuvio/data/addon'
    ];
    var PAGE = 50;
    var ROW_CARDS = 15;
    var ROW_PAGES = 1;
    var LIST_PAGES = 40;
    var listSeen = {};
    var rowTotal = {};
    var IMG_BLOCKED = /akwam|dl365/i;
    var CACHE_TTL = 2 * 3600 * 1000;
    var TMDB_KEY = '4ef0d7355d9ffb5151e987764708ce96';
    var TMDB_BASE = 'https://api.themoviedb.org/3';
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h16V7H4zm2 2h4.5v4.5H6V9zm6 0h6v2h-6V9zm0 3h6v1.5h-6V12z"/></svg>';

    var ROWS = [
        { name: 'r1', index: 1, title: 'أحدث الأفلام', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/year.json', main: 1 },
        { name: 'r2', index: 2, title: 'وثائقيات', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/top/genre=Documentary.json', main: 1 },
        { name: 'r3', index: 3, title: 'أحدث المسلسلات', type: 'series', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/series/year.json', main: 1 },
        { name: 'r4', index: 4, title: 'ننصح بالمشاهدة', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/top.json', main: 1 },
        { name: 'r5', index: 5, title: 'متابعة المشاهدة', type: 'movie', kind: 'history', main: 1 },
        { name: 'r6', index: 6, title: 'أفلام مغربية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND subject:مغربي AND title:فيلم', sort: 'downloads', main: 1 },
        { name: 'r7', index: 7, title: 'مسلسلات مغربية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND subject:مغربي AND title:مسلسل', sort: 'downloads', main: 1 },
        { name: 'r8', index: 8, title: 'مسرحيات و عروض مغربية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND (title:مسرحية OR title:مسرحيات)', sort: 'downloads', main: 1 },
        { name: 'r9', index: 9, title: 'أفلام عربية', type: 'movie', kind: 'addon', cat: 'src_3isk_movies', main: 1 },
        { name: 'r10', index: 10, title: 'مسلسلات عربية', type: 'series', kind: 'addon', cat: 'src_3isk_series', main: 1 },
        { name: 'r11', index: 11, title: 'أفلام تركية', type: 'movie', kind: 'tmdb', path: '/discover/movie?with_original_language=tr&sort_by=popularity.desc&vote_count.gte=30', main: 1 },
        { name: 'r12', index: 12, title: 'مسلسلات تركية', type: 'series', kind: 'addon', cat: 'src_shooflive_turkish_series', main: 1 },
        { name: 'r13', index: 13, title: 'أفضل الأفلام', type: 'movie', kind: 'archive', query: 'mediatype:movies AND collection:feature_films', sort: 'downloads', main: 1 },
        { name: 'r14', index: 14, title: 'أفضل المسلسلات', type: 'series', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/series/top.json', main: 1 },
        { name: 'r15', index: 15, title: 'أفلام البقاء', type: 'movie', kind: 'archive', query: 'mediatype:movies AND collection:feature_films AND subject:survival', sort: 'downloads', main: 1 },
    ];

    var FALLBACK = {
        r1: [
            { id: "cm:tt38884617", a: "tt38884617", t: "'Tis So Sweet", p: "https://images.metahub.space/poster/small/tt38884617/img" },
            { id: "cm:tt21357150", a: "tt21357150", t: "Avengers: Doomsday", p: "https://images.metahub.space/poster/small/tt21357150/img" },
            { id: "cm:tt38807532", a: "tt38807532", t: "Batman Knightfall Part 2: Knightquest", p: "https://images.metahub.space/poster/small/tt38807532/img" },
            { id: "cm:tt31378509", a: "tt31378509", t: "Dune: Part Three", p: "https://images.metahub.space/poster/small/tt31378509/img" },
            { id: "cm:tt38973703", a: "tt38973703", t: "En nombre de otro", p: "https://images.metahub.space/poster/small/tt38973703/img" },
            { id: "cm:tt37593192", a: "tt37593192", t: "Bad Day", p: "https://images.metahub.space/poster/small/tt37593192/img" },
            { id: "cm:tt39396318", a: "tt39396318", t: "Permafrost", p: "https://live.metahub.space/poster/small/tt39396318/img" },
            { id: "cm:tt34718200", a: "tt34718200", t: "The Debut", p: "https://live.metahub.space/poster/small/tt34718200/img" },
            { id: "cm:tt0321715", a: "tt0321715", t: "La classe américaine", p: "https://images.metahub.space/poster/small/tt0321715/img" },
            { id: "cm:tt34382912", a: "tt34382912", t: "The Gallerist", p: "https://images.metahub.space/poster/small/tt34382912/img" },
            { id: "cm:tt34491649", a: "tt34491649", t: "Zero A.D.: The Birth of Christ", p: "https://live.metahub.space/poster/small/tt34491649/img" },
            { id: "cm:tt27052307", a: "tt27052307", t: "Maserati: The Brothers", p: "https://live.metahub.space/poster/small/tt27052307/img" }
        ],
        r2: [
            { id: "cm:tt45368240", a: "tt45368240", t: "You Can See Everything", p: "https://images.metahub.space/poster/small/tt45368240/img" },
            { id: "cm:tt44766123", a: "tt44766123", t: "Naza", p: "https://images.metahub.space/poster/small/tt44766123/img" },
            { id: "cm:tt51547873", a: "tt51547873", t: "A Deadly Affair: The Pamela Smart Story", p: "https://images.metahub.space/poster/small/tt51547873/img" },
            { id: "cm:tt36462222", a: "tt36462222", t: "Titanic: The Digital Resurrection", p: "https://images.metahub.space/poster/small/tt36462222/img" },
            { id: "cm:tt8488126", a: "tt8488126", t: "The Inventor: Out for Blood in Silicon Valley", p: "https://images.metahub.space/poster/small/tt8488126/img" },
            { id: "cm:tt36957857", a: "tt36957857", t: "Jean-Michel Basquiat", p: "https://live.metahub.space/poster/small/tt36957857/img" },
            { id: "cm:tt39461889", a: "tt39461889", t: "The Slightest Touch", p: "https://images.metahub.space/poster/small/tt39461889/img" },
            { id: "cm:tt39150234", a: "tt39150234", t: "The History of Concrete", p: "https://images.metahub.space/poster/small/tt39150234/img" },
            { id: "cm:tt43682722", a: "tt43682722", t: "14th", p: "https://images.metahub.space/poster/small/tt43682722/img" },
            { id: "cm:tt27041231", a: "tt27041231", t: "Musk", p: "https://images.metahub.space/poster/small/tt27041231/img" },
            { id: "cm:tt7664504", a: "tt7664504", t: "Three Identical Strangers", p: "https://images.metahub.space/poster/small/tt7664504/img" },
            { id: "cm:tt34686029", a: "tt34686029", t: "Bill Burr: Drop Dead Years", p: "https://images.metahub.space/poster/small/tt34686029/img" }
        ],
        r3: [
            { id: "cm:tt31614143", a: "tt31614143", t: "The Murder of JonBenét Ramsey", p: "https://images.metahub.space/poster/small/tt31614143/img" },
            { id: "cm:tt28756872", a: "tt28756872", t: "All the Love Our Hearts Carry", p: "https://live.metahub.space/poster/small/tt28756872/img" },
            { id: "cm:tt36475261", a: "tt36475261", t: "Pride and Prejudice", p: "https://images.metahub.space/poster/small/tt36475261/img" },
            { id: "cm:tt37433759", a: "tt37433759", t: "Trinity", p: "https://images.metahub.space/poster/small/tt37433759/img" },
            { id: "cm:tt43613803", a: "tt43613803", t: "Fool Night", p: "https://images.metahub.space/poster/small/tt43613803/img" },
            { id: "cm:tt38681811", a: "tt38681811", t: "Toos: The Van der Valk Kidnapping", p: "https://live.metahub.space/poster/small/tt38681811/img" },
            { id: "cm:tt18224594", a: "tt18224594", t: "Blade Runner 2099", p: "https://images.metahub.space/poster/small/tt18224594/img" },
            { id: "cm:tt33004920", a: "tt33004920", t: "The Trials of Karen Read", p: "https://live.metahub.space/poster/small/tt33004920/img" },
            { id: "cm:tt36843594", a: "tt36843594", t: "Dig", p: "https://images.metahub.space/poster/small/tt36843594/img" },
            { id: "cm:tt38336631", a: "tt38336631", t: "Road", p: "https://images.metahub.space/poster/small/tt38336631/img" },
            { id: "cm:tt38734657", a: "tt38734657", t: "River of No Return", p: "https://live.metahub.space/poster/small/tt38734657/img" },
            { id: "cm:tt36786185", a: "tt36786185", t: "The Altruists", p: "https://images.metahub.space/poster/small/tt36786185/img" }
        ],
        r4: [
            { id: "cm:tt18270542", a: "tt18270542", t: "Ray Gunn", p: "https://images.metahub.space/poster/small/tt18270542/img" },
            { id: "cm:tt1160419", a: "tt1160419", t: "Dune", p: "https://images.metahub.space/poster/small/tt1160419/img" },
            { id: "cm:tt38973703", a: "tt38973703", t: "En nombre de otro", p: "https://images.metahub.space/poster/small/tt38973703/img" },
            { id: "cm:tt15239678", a: "tt15239678", t: "Dune: Part Two", p: "https://images.metahub.space/poster/small/tt15239678/img" },
            { id: "cm:tt45368240", a: "tt45368240", t: "You Can See Everything", p: "https://images.metahub.space/poster/small/tt45368240/img" },
            { id: "cm:tt11995650", a: "tt11995650", t: "I Play Rocky", p: "https://images.metahub.space/poster/small/tt11995650/img" },
            { id: "cm:tt33764258", a: "tt33764258", t: "The Odyssey", p: "https://images.metahub.space/poster/small/tt33764258/img" },
            { id: "cm:tt4154796", a: "tt4154796", t: "Avengers: Endgame", p: "https://images.metahub.space/poster/small/tt4154796/img" },
            { id: "cm:tt0099785", a: "tt0099785", t: "Home Alone", p: "https://images.metahub.space/poster/small/tt0099785/img" },
            { id: "cm:tt22084616", a: "tt22084616", t: "Spider-Man: Brand New Day", p: "https://images.metahub.space/poster/small/tt22084616/img" },
            { id: "cm:tt0314331", a: "tt0314331", t: "Love Actually", p: "https://images.metahub.space/poster/small/tt0314331/img" },
            { id: "cm:tt0097958", a: "tt0097958", t: "National Lampoon's Christmas Vacation", p: "https://images.metahub.space/poster/small/tt0097958/img" }
        ],
        r6: [
            { id: "ia:FilmAndalouseMonAmour", a: "FilmAndalouseMonAmour", t: "Film Andalouse , Mon Amour فيلم مغربي الأندلس مونامور", p: "https://archive.org/services/img/FilmAndalouseMonAmour" },
            { id: "ia:omar-lotfi-amal-ayouch-sexe-scene-film-marocain", a: "omar-lotfi-amal-ayouch-sexe-scene-film-marocain", t: "OMAR LOTFI AMAL AYOUCH SEXE SCENE FILM MAROCAIN فنانة مغاربة بغاو اوصلو للعالمية بسكس مشاه", p: "https://archive.org/services/img/omar-lotfi-amal-ayouch-sexe-scene-film-marocain" },
            { id: "ia:FilmMarocainNiaTaghleb", a: "FilmMarocainNiaTaghleb", t: "Film Marocain Nia Taghleb فيلم مغربي النية تغلب", p: "https://archive.org/services/img/FilmMarocainNiaTaghleb" },
            { id: "ia:FilmLaRoute", a: "FilmLaRoute", t: "Film La Route فيلم مغربي الطريق", p: "https://archive.org/services/img/FilmLaRoute" },
            { id: "ia:FilmChaouchComplet", a: "FilmChaouchComplet", t: "Film Chaouch Complet فيلم مغربي فيلم شاوش", p: "https://archive.org/services/img/FilmChaouchComplet" },
            { id: "ia:FilmMarocainYacoute", a: "FilmMarocainYacoute", t: "Film Marocain Yacoute فيلم مغربي ياقوت", p: "https://archive.org/services/img/FilmMarocainYacoute" },
            { id: "ia:FilmMarocainRajelHlima.", a: "FilmMarocainRajelHlima.", t: "Film Marocain Rajel Hlima فيلم مغربي راجل حليمة .", p: "https://archive.org/services/img/FilmMarocainRajelHlima." },
            { id: "ia:FilmMarchalHamam", a: "FilmMarchalHamam", t: "Film Marchal Hamam فيلم مغربي مرشال حمام بدون مقدمة", p: "https://archive.org/services/img/FilmMarchalHamam" },
            { id: "ia:in-shot-20260929-203806101", a: "in-shot-20260929-203806101", t: "فيلم مغربي سر الإنتقام", p: "https://archive.org/services/img/in-shot-20260929-203806101" },
            { id: "ia:film-marocain-2026-film-dramatique-marocain-complet", a: "film-marocain-2026-film-dramatique-marocain-complet", t: "Film Marocain 2026 فيلم مغربي رفيق بوبكر Film Dramatique Marocain Complet", p: "https://archive.org/services/img/film-marocain-2026-film-dramatique-marocain-complet" },
            { id: "ia:2023-film-marocain-tahaddi-720p", a: "2023-film-marocain-tahaddi-720p", t: "جديد فيلم مغربي التحدي 2023 Film Marocain Tahaddi [ 720p]", p: "https://archive.org/services/img/2023-film-marocain-tahaddi-720p" },
            { id: "ia:4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd", a: "4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd", t: "فيلم مغربي حب و خيانة", p: "https://archive.org/services/img/4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd" }
        ],
        r7: [
            { id: "ia:20240614_bamou-maghribi-fi-brazil-2024", a: "20240614_bamou-maghribi-fi-brazil-2024", t: "الحكاية وراء زواجي بفتاة برازيلية كانت مدمنة على مسلسل مغربي", p: "https://archive.org/services/img/20240614_bamou-maghribi-fi-brazil-2024" },
            { id: "ia:al-madi-la-yamut-part2", a: "al-madi-la-yamut-part2", t: "الماضي لا يموت (2019) — الجزء الثاني — مسلسل مغربي", p: "https://archive.org/services/img/al-madi-la-yamut-part2" },
            { id: "ia:al-shyatyn-la-ttwb", a: "al-shyatyn-la-ttwb", t: "الشياطين لا تتوب (2024) — مسلسل مغربي", p: "https://archive.org/services/img/al-shyatyn-la-ttwb" },
            { id: "ia:al-sdyq", a: "al-sdyq", t: "الصديق (2026) — مسلسل مغربي", p: "https://archive.org/services/img/al-sdyq" },
            { id: "ia:al-madi-la-yamut-part1", a: "al-madi-la-yamut-part1", t: "الماضي لا يموت (2019) — الجزء الأول — مسلسل مغربي", p: "https://archive.org/services/img/al-madi-la-yamut-part1" },
            { id: "ia:ash-hada", a: "ash-hada", t: "آش هادا (2024) — مسلسل مغربي", p: "https://archive.org/services/img/ash-hada" },
            { id: "ia:dyrw-al-nya", a: "dyrw-al-nya", t: "ديرو النية (2023) — مسلسل مغربي", p: "https://archive.org/services/img/dyrw-al-nya" },
            { id: "ia:rhma_20261118", a: "rhma_20261118", t: "رحمة (2025) — الموسم الأول", p: "https://archive.org/services/img/rhma_20261118" }
        ],
        r8: [
            { id: "ia:4Aflam4u", a: "4Aflam4u", t: "مسرحية الحكم لكم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل اشترك بقناتي باليوتيوب A", p: "https://archive.org/services/img/4Aflam4u" },
            { id: "ia:3Aflam4u", a: "3Aflam4u", t: "مسرحية مبروك ما ياكم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل", p: "https://archive.org/services/img/3Aflam4u" },
            { id: "ia:IMG7005", a: "IMG7005", t: "مسرحية العظماء السبعه", p: "https://archive.org/services/img/IMG7005" },
            { id: "ia:Aflam-4u", a: "Aflam-4u", t: "مسرحية اخر رجل بالعالم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل اشترك بقناتي باليو", p: "https://archive.org/services/img/Aflam-4u" },
            { id: "ia:9Aflam4u", a: "9Aflam4u", t: "مسرحية الحكم لكم جودة Full HD عالية الوضوح اشترك بالقناة", p: "https://archive.org/services/img/9Aflam4u" },
            { id: "ia:8Aflam4u", a: "8Aflam4u", t: "مسرحية مبروك ماياكم", p: "https://archive.org/services/img/8Aflam4u" },
            { id: "ia:aboalistar_20220510_1948", a: "aboalistar_20220510_1948", t: "[www.arabp2p.net]_-_مسرحيات قحفية وغترة وعقال [2021][WEB DL][Ballam][1080p]", p: "https://archive.org/services/img/aboalistar_20220510_1948" },
            { id: "ia:ar-movie.com", a: "ar-movie.com", t: "مسرحية جنوب افريقيا", p: "https://archive.org/services/img/ar-movie.com" },
            { id: "ia:20210614_20210614_1519", a: "20210614_20210614_1519", t: "مسرحية البغبغان", p: "https://archive.org/services/img/20210614_20210614_1519" },
            { id: "ia:20210203_20210203_1557", a: "20210203_20210203_1557", t: "مسرحيات زمان", p: "https://archive.org/services/img/20210203_20210203_1557" },
            { id: "ia:3nbar-9", a: "3nbar-9", t: "مسرحية عنبر 9", p: "https://archive.org/services/img/3nbar-9" },
            { id: "ia:20210510_20210510_0554", a: "20210510_20210510_0554", t: "مسرحية مدرسة المشاغبين بالألوان", p: "https://archive.org/services/img/20210510_20210510_0554" },
            { id: "ia:Ma3Alh7ekayat", a: "Ma3Alh7ekayat", t: "مسرحيات", p: "https://archive.org/services/img/Ma3Alh7ekayat" },
            { id: "ia:20191007_20191007_0141", a: "20191007_20191007_0141", t: "مسرحية آه يا درب الزلق", p: "https://archive.org/services/img/20191007_20191007_0141" },
            { id: "ia:5Aflam4u", a: "5Aflam4u", t: "مسرحية الحكم لكم جودة Full HD عالية الوضوح اشترك بالقناة", p: "https://archive.org/services/img/5Aflam4u" },
            { id: "ia:VTS011_201509", a: "VTS011_201509", t: "مسرحية الزعيم", p: "https://archive.org/services/img/VTS011_201509" },
            { id: "ia:Tariq.Ali.plays", a: "Tariq.Ali.plays", t: "مسرحية البيت بيتك", p: "https://archive.org/services/img/Tariq.Ali.plays" },
            { id: "ia:2_20210205_20210205_1649", a: "2_20210205_20210205_1649", t: "مشاهدة برنامج مسرح مصر الموسم الرابع حلقة 2 مسرحية راس السنة ماي سيما", p: "https://archive.org/services/img/2_20210205_20210205_1649" },
            { id: "ia:20191015_20191015_0401", a: "20191015_20191015_0401", t: "مسرحية خاربة خاربة", p: "https://archive.org/services/img/20191015_20191015_0401" },
            { id: "ia:1080-p-hd_202409", a: "1080-p-hd_202409", t: "مسرحية ولد بطنها( 1080 P HD)", p: "https://archive.org/services/img/1080-p-hd_202409" },
            { id: "ia:20200110_20200110_1637", a: "20200110_20200110_1637", t: "مسرحية ولد بطنها", p: "https://archive.org/services/img/20200110_20200110_1637" },
            { id: "ia:7Aflam4u", a: "7Aflam4u", t: "مسرحيات Full HD عالية الوضوح", p: "https://archive.org/services/img/7Aflam4u" },
            { id: "ia:lokandet_elfardous", a: "lokandet_elfardous", t: "مسرحية لوكاندة الفردوس 1964م", p: "https://archive.org/services/img/lokandet_elfardous" },
            { id: "ia:muslim2006_1907", a: "muslim2006_1907", t: "عاشوراء 13-12-2010+مسرحية ابو الحروف", p: "https://archive.org/services/img/muslim2006_1907" }
        ],
        r9: [
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b3~d9~84~d8~b7~d8~a7~d9~86~d8~a9-2026-~d9~85~d8~aa~d8~b1~d8~ac~d9~85", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b3~d9~84~d8~b7~d8~a7~d9~86~d8~a9-2026-~d9~85~d8~aa~d8~b1~d8~ac~d9~85", t: "فيلم سلطانة 2026 مترجم", p: "https://3shq.net/wp-content/uploads/2026/09/images-3-244x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d9~85~d8~af~d9~84~d9~84-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-hd", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d9~85~d8~af~d9~84~d9~84-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-hd", t: "فيلم المدلل مترجم HD", p: "https://3shq.net/wp-content/uploads/2025/06/صورة-المدلل-241x300.webp" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~84~d8~a7-~d8~aa~d8~b1~d8~ad~d9~84~d9~8a-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-njpoc", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~84~d8~a7-~d8~aa~d8~b1~d8~ad~d9~84~d9~8a-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-njpoc", t: "فيلم لا ترحلي 2022 مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/11/MV5BNzVkNjA0MmYtZGFjOC00ODNmLWE2OTUtMDE2MmM2ZGQ5MTBlXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_SX700-393x550-1-214x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~85~d9~87~d8~b1~d8~ac~d8~a7~d9~86-~d8~a7~d9~84~d8~aa~d8~b1~d9~88~d8~a8~d8~a7~d8~af~d9~88~d8~b1-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-yybto", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~85~d9~87~d8~b1~d8~ac~d8~a7~d9~86-~d8~a7~d9~84~d8~aa~d8~b1~d9~88~d8~a8~d8~a7~d8~af~d9~88~d8~b1-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-yybto", t: "فيلم مهرجان التروبادور 2022 مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/09/MV5BMGFmNGRjZjAtNTQ3ZS00MmYxLWIyOWQtMjEyNDJjNTk1MDU3XkEyXkFqcGdeQXVyMTI1NDEyNTM5._V1_FMjpg_UX1000_-.jpg_UY1200--240x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d8~b9~d9~86~d9~82~d8~a7~d8~a1-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-8au8a", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d8~b9~d9~86~d9~82~d8~a7~d8~a1-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-8au8a", t: "فيلم العنقاء مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/07/فيلم-Anka-2022-200x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~82~d9~8a~d8~a7~d9~85~d8~a9-~d8~a7~d9~84~d8~ad~d8~a8-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-endk3", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~82~d9~8a~d8~a7~d9~85~d8~a9-~d8~a7~d9~84~d8~ad~d8~a8-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-endk3", t: "فيلم قيامة الحب مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/06/MV5BMDgyMGE5MjMtNGIxZi00OGI0LTk3ZDctZjdmYTZiZDA1YTRhXkEyXkFqcGdeQXVyMTUxNzAwNw@@._V1_-scaled-1-200x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b9~d9~86-~d8~a7~d9~84~d8~ad~d8~a8-~d9~88~d8~a7~d9~84~d8~a7~d8~b7~d8~a8~d8~a7~d9~82-~d8~a7~d9~84~d8~b7~d8~a7~d8~a6~d8~b1~d8~a9-2022-~d9~85~d8~aa~d8~b1~d8~ac-4f79171e", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b9~d9~86-~d8~a7~d9~84~d8~ad~d8~a8-~d9~88~d8~a7~d9~84~d8~a7~d8~b7~d8~a8~d8~a7~d9~82-~d8~a7~d9~84~d8~b7~d8~a7~d8~a6~d8~b1~d8~a9-2022-~d9~85~d8~aa~d8~b1~d8~ac-4f79171e", t: "فيلم عن الحب والاطباق الطائرة 2022 مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/05/MV5BYTI2MzliNzQtZGJkMy00ZDI3LWFjNjctZDA0N2VmYzE4ZmYyXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200--214x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~af~d8~b1~d8~a8-~d8~a7~d9~84~d8~b3~d9~84~d8~a7~d9~85~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-btuce", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~af~d8~b1~d8~a8-~d8~a7~d9~84~d8~b3~d9~84~d8~a7~d9~85~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-btuce", t: "فيلم درب السلامة مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/05/MV5BZDFlNjcwMmYtMGFkYi00YTQ4LTlhZmUtZmNlYzE5ZmY0Y2NmXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200--214x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a8~d9~8a~d9~86-~d8~a7~d9~8a~d8~af-~d8~a7~d9~85~d9~8a~d9~86~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-isqsu", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a8~d9~8a~d9~86-~d8~a7~d9~8a~d8~af-~d8~a7~d9~85~d9~8a~d9~86~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-isqsu", t: "فيلم بين ايد امينة مترجم HD", p: "https://3shq.net/wp-content/uploads/2022/03/MV5BZmRkNTJhYWYtZDM2My00ZDAwLTg5MGItNjE4NjlhNWE5ZjMzXkEyXkFqcGdeQXVyMTkyOTU2NzQ@._V1_FMjpg_UX1000_-.jpg_UY1200-440x550-1-240x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~83~d9~85~d8~a7~d9~86-~d8~a7~d8~a8~d9~8a-babamin-kemani-2022-81pgx", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~83~d9~85~d8~a7~d9~86-~d8~a7~d8~a8~d9~8a-babamin-kemani-2022-81pgx", t: "فيلم كمان ابي 2022 مترجم", p: "https://3shq.net/wp-content/uploads/2022/01/MV5BYTAwMDQ3MmYtZmJmOC00NzU2LWI3YTEtMjVkNWY2OTE3MzliXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200-393x550-1-214x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a7~d8~b1~d8~b3-~d8~a7~d9~84~d8~a7~d8~ae-brothers-keeper-2021-cbipa", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a7~d8~b1~d8~b3-~d8~a7~d9~84~d8~a7~d8~ae-brothers-keeper-2021-cbipa", t: "فيلم حارس الاخ Brother’s Keeper 2021 مترجم", p: "https://3shq.net/wp-content/uploads/2022/01/315x420_c377b51429db8af7054f6e64f9de418e370cb58f7a6c02d2c326bc23cb31b2bb-225x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~86~d8~a7-~d8~a7~d8~b3~d8~aa~d8~ad~d9~82-~d8~ad~d8~a8~d9~83-2021-wogui", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~86~d8~a7-~d8~a7~d8~b3~d8~aa~d8~ad~d9~82-~d8~ad~d8~a8~d9~83-2021-wogui", t: "فيلم انا استحق حبك 2021 مترجم", p: "https://3shq.net/wp-content/uploads/2021/11/MV5BODViMTFmNzQtY2FmZC00N2E3LWFhMjktN2RiZGJlMWQzMDQ3XkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_-392x550-1-214x300.jpg" },
            { id: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d8~b9~d8~b1~d8~a7~d9~81-4-~d9~85~d8~b1~d9~8a~d9~85-2020-0idst", a: "3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d8~b9~d8~b1~d8~a7~d9~81-4-~d9~85~d8~b1~d9~8a~d9~85-2020-0idst", t: "فيلم اعراف 4 : مريم 2020 مترجم", p: "https://3shq.net/wp-content/uploads/2021/10/MV5BMTUwYTM3Y2EtMmI1NC00MmNjLTkwMjEtNDY0ZTY1ZThkMWE2XkEyXkFqcGdeQXVyMTE2MTc3MzU1._V1_SX700-388x550-1-212x300.jpg" },
            { id: "3isk_~d9~85~d8~b4~d8~a7~d9~87~d8~af~d8~a9-~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a8-~d8~a8~d9~84~d8~a7-~d9~88~d8~b9~d9~8a-gxuta", a: "3isk_~d9~85~d8~b4~d8~a7~d9~87~d8~af~d8~a9-~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a8-~d8~a8~d9~84~d8~a7-~d9~88~d8~b9~d9~8a-gxuta", t: "مشاهدة فيلم حب بلا وعي مترجم", p: "https://3shq.net/wp-content/uploads/2021/08/MV5BZmQ0NThlY2EtZmJkNC00NjhiLTkxZjYtZWI3ODQwYzI5ZWVjXkEyXkFqcGdeQXVyNDg4MjkzNDk@._V1_-381x550-1-208x300.jpg" },
            { id: "3isk_watch-movies-movie-sag-salim", a: "3isk_watch-movies-movie-sag-salim", t: "فيلم صاغ سليم Sag Salim 2012 مترجم", p: "https://3iskk.xyz/wp-content/uploads/2026/12/coCanvmNLFhD07LrFPV8BMtRetS.jpg" },
            { id: "3isk_watch-movies-movie-takva", a: "3isk_watch-movies-movie-takva", t: "فيلم تقوى Takva 2006 مترجم", p: "https://3iskk.xyz/wp-content/uploads/2026/12/ta0V8MRI7rQJXNRdnaKARpgUASw.jpg" },
            { id: "3isk_watch-movies-movie-kalandar-sogugu", a: "3isk_watch-movies-movie-kalandar-sogugu", t: "فيلم برد كالاندار Kalandar Sogugu 2016 مترجم", p: "https://3iskk.xyz/wp-content/uploads/2026/12/94eZ1ox44Y6MY3Ku9XEcriI3l22.jpg" },
            { id: "3isk_watch-movies-movie-musallat", a: "3isk_watch-movies-movie-musallat", t: "فيلم مسلط Musallat 2007 مترجم", p: "https://3iskk.xyz/wp-content/uploads/2026/12/vswySUyQns74QCVcwcLaGNjJ27I.jpg" },
            { id: "3isk_watch-movies-movie-plastik-ruya", a: "3isk_watch-movies-movie-plastik-ruya", t: "فيلم الحلم البلاستيكي Plastik Rüya 2021 مترجم", p: "https://3iskk.xyz/wp-content/uploads/2026/12/xjhVrkDvAmZM81bUGl87sTahFET.jpg" },
            { id: "3isk_watch-movies-movie-susuz-yaz", a: "3isk_watch-movies-movie-susuz-yaz", t: "فيلم صيف جاف Susuz Yaz 1963 مترجم", p: "https://3iskk.xyz/wp-content/uploads/2026/12/uUuxr9C5TAQTfladuNR6F6soACf.jpg" }
        ],
        r10: [
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~87~d8~b0~d8~a7-~d8~a7~d9~84~d8~a8~d8~ad~d8~b1-~d8~b3~d9~88~d9~81-~d9~8a~d9~81~d9~8a~d8~b6", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~87~d8~b0~d8~a7-~d8~a7~d9~84~d8~a8~d8~ad~d8~b1-~d8~b3~d9~88~d9~81-~d9~8a~d9~81~d9~8a~d8~b6", t: "مسلسل هذا البحر سوف يفيض", p: "https://3shq.net/wp-content/uploads/2026/10/images-239x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b4~d8~b1~d8~a7~d8~a8-~d8~a7~d9~84~d8~aa~d9~88~d8~aa", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b4~d8~b1~d8~a7~d8~a8-~d8~a7~d9~84~d8~aa~d9~88~d8~aa", t: "مسلسل شراب التوت", p: "https://3shq.net/wp-content/uploads/2024/09/Sharab-long-201x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d9~86~d9~81~d8~b3~d8~ac", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d9~86~d9~81~d8~b3~d8~ac", t: "مسلسل البنفسج", p: "https://3shq.net/wp-content/uploads/2026/12/7Ktw2nFun67hebWdHetW7xZuJER-200x300.webp" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d9~8a~d8~ab-~d8~aa~d8~b4~d8~b1~d9~82-~d8~a7~d9~84~d8~b4~d9~85~d8~b3", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d9~8a~d8~ab-~d8~aa~d8~b4~d8~b1~d9~82-~d8~a7~d9~84~d8~b4~d9~85~d8~b3", t: "مسلسل حيث تشرق الشمس", p: "https://3shq.net/wp-content/uploads/2026/09/images-4-225x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~8a~d8~a7~d9~85-~d9~85~d8~b4~d9~85~d8~b3~d8~a9", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~8a~d8~a7~d9~85-~d9~85~d8~b4~d9~85~d8~b3~d8~a9", t: "مسلسل أيام مشمسة", p: "https://3shq.net/wp-content/uploads/2026/12/952374825_18181677154454212_4324187089917595575_n-225x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~86~d8~aa-~d9~85~d9~86-~d8~a3~d8~ad~d8~a8", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~86~d8~aa-~d9~85~d9~86-~d8~a3~d8~ad~d8~a8", t: "مسلسل أنت من أحب", p: "https://3shq.net/wp-content/uploads/2025/12/598121816_122166181934608682_1887353635369791631_n-240x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d8~a6~d8~b1-~d8~a7~d9~84~d9~85~d8~b8~d9~84~d9~85", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d8~a6~d8~b1-~d8~a7~d9~84~d9~85~d8~b8~d9~84~d9~85", t: "مسلسل البئر المظلم", p: "https://3shq.net/wp-content/uploads/2026/12/841651333_18174772840454212_1287709308814655308_n-225x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a8~d8~a7~d8~a6~d8~b9~d8~a9-~d8~a7~d9~84~d8~b2~d9~87~d9~88~d8~b1", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a8~d8~a7~d8~a6~d8~b9~d8~a9-~d8~a7~d9~84~d8~b2~d9~87~d9~88~d8~b1", t: "مسلسل بائعة الزهور", p: "https://3shq.net/wp-content/uploads/2026/12/6Xr5GQqwxceVpzpKXC6ZOt42slH-200x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d8~a8~d9~83-~d9~86~d8~a7~d8~b1", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d8~a8~d9~83-~d9~86~d8~a7~d8~b1", t: "مسلسل حبك نار", p: "https://3shq.net/wp-content/uploads/2026/09/Nar-long-201x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~aa~d8~ad~d8~aa-~d8~a7~d9~84~d8~a3~d8~b1~d8~b6", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~aa~d8~ad~d8~aa-~d8~a7~d9~84~d8~a3~d8~b1~d8~b6", t: "مسلسل تحت الأرض", p: "https://3shq.net/wp-content/uploads/2026/10/Taht-ard-long-201x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~82~d9~87~d9~88~d8~a9-~d8~a7~d9~84~d9~85~d8~a7~d9~84~d8~ad~d8~a9", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~82~d9~87~d9~88~d8~a9-~d8~a7~d9~84~d9~85~d8~a7~d9~84~d8~ad~d8~a9", t: "مسلسل القهوة المالحة", p: "https://3shq.net/wp-content/uploads/2026/09/images-1-170x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~86~d8~b5~d9~81-~d8~a7~d9~84~d8~a3~d9~85", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~86~d8~b5~d9~81-~d8~a7~d9~84~d8~a3~d9~85", t: "مسلسل نصف الأم", p: "https://3shq.net/wp-content/uploads/2026/09/images-6-239x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b5~d9~8a~d9~81-~d8~ac~d8~a7~d9~81", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b5~d9~8a~d9~81-~d8~ac~d8~a7~d9~81", t: "مسلسل صيف جاف", p: "https://3shq.net/wp-content/uploads/2026/11/images-224x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~af~d9~8a~d9~86~d8~a9-~d8~a7~d9~84~d8~a8~d8~b9~d9~8a~d8~af~d8~a9", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~af~d9~8a~d9~86~d8~a9-~d8~a7~d9~84~d8~a8~d8~b9~d9~8a~d8~af~d8~a9", t: "مسلسل المدينة البعيدة", p: "https://3shq.net/wp-content/uploads/2026/09/medine-S03-long-201x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a5~d8~b3~d8~b7~d9~86~d8~a8~d9~88~d9~84-~d8~b1~d8~a3~d8~b3~d8~a7~d9~8b-~d8~b9~d9~84~d9~89-~d8~b9~d9~82~d8~a8", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a5~d8~b3~d8~b7~d9~86~d8~a8~d9~88~d9~84-~d8~b1~d8~a3~d8~b3~d8~a7~d9~8b-~d8~b9~d9~84~d9~89-~d8~b9~d9~82~d8~a8", t: "مسلسل إسطنبول رأساً على عقب", p: "https://3shq.net/wp-content/uploads/2026/06/Istanbul-long-201x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d8~b4~d8~b1~d9~81-~d8~aa~d9~8a~d9~83", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d8~b4~d8~b1~d9~81-~d8~aa~d9~8a~d9~83", t: "مسلسل أشرف تيك", p: "https://3shq.net/wp-content/uploads/2026/12/939320643_18444008890181182_7048715262046812955_n-227x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~b2~d9~88~d8~a7~d8~ac-~d8~ac~d9~85~d9~8a~d9~84", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~b2~d9~88~d8~a7~d8~ac-~d8~ac~d9~85~d9~8a~d9~84", t: "مسلسل الزواج جميل", p: "https://3shq.net/wp-content/uploads/2026/09/196-143908-series-marriage-beautiful-air-channel-2-225x300.jpeg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~81~d9~8a-~d8~a7~d9~84~d8~b3~d8~a7~d8~a8~d8~b9~d8~a9-~d8~b9~d8~b4~d8~b1", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~81~d9~8a-~d8~a7~d9~84~d8~b3~d8~a7~d8~a8~d8~b9~d8~a9-~d8~b9~d8~b4~d8~b1", t: "مسلسل في السابعة عشر", p: "https://3shq.net/wp-content/uploads/2026/05/0f3da6c7-b339-4d53-972d-f79eb8d12b62-or-227x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~b9~d9~84~d9~85-~d8~a3~d9~88~d9~85~d9~88~d8~b1", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~b9~d9~84~d9~85-~d8~a3~d9~88~d9~85~d9~88~d8~b1", t: "مسلسل المعلم أومور", p: "https://3shq.net/wp-content/uploads/2026/09/images-7-201x300.jpg" },
            { id: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d9~86~d8~b8~d9~85~d8~a9", a: "3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d9~86~d8~b8~d9~85~d8~a9", t: "مسلسل المنظمة", p: "https://3shq.net/wp-content/uploads/2024/09/GYAg5UIXEAArWo9-213x300.jpg" }
        ],
        r11: [
            { id: "tmdb:47215", a: "47215", t: "Güneşe Yolculuk", p: "https://image.tmdb.org/t/p/w300/vxCwZGCg6JR45VXPKFEtOfR4UC0.jpg" },
            { id: "tmdb:654795", a: "654795", t: "Güzelliğin Portresi", p: "https://image.tmdb.org/t/p/w300/uA31e8p2tZK9qwspeSHnWFf1Oc8.jpg" },
            { id: "tmdb:1248795", a: "1248795", t: "فن الحب", p: "https://image.tmdb.org/t/p/w300/hjYb3zdvuedWmTH4tSD9UU3VjkZ.jpg" },
            { id: "tmdb:474698", a: "474698", t: "سِـجّـين 4", p: "https://image.tmdb.org/t/p/w300/hVATg6SJpfW5FC8rYpMxhqUyV7l.jpg" },
            { id: "tmdb:540841", a: "540841", t: "Deliler", p: "https://image.tmdb.org/t/p/w300/eLxFpYttwHHbvVb1qak2XZ8unMp.jpg" },
            { id: "tmdb:637920", a: "637920", t: "معجزة في الزنزانة 7", p: "https://image.tmdb.org/t/p/w300/sOfUbzu6OUL5cscGODPdpHn9C1g.jpg" },
            { id: "tmdb:546507", a: "546507", t: "سجّين 5", p: "https://image.tmdb.org/t/p/w300/n35ni2r90lNB0KUGVAuPeksmlHS.jpg" },
            { id: "tmdb:1318917", a: "1318917", t: "Rüzgara Bırak", p: "https://image.tmdb.org/t/p/w300/pg6sFi0pv8cPelkJGLZqmUxh24F.jpg" },
            { id: "tmdb:449546", a: "449546", t: "نيابة عنا", p: "https://image.tmdb.org/t/p/w300/a1bwLkRg8I2p6QVPEhFEhDGb3PB.jpg" },
            { id: "tmdb:674349", a: "674349", t: "مؤتمر التجّار", p: "https://image.tmdb.org/t/p/w300/1NDdIO4LhCtYgYgF0iEiAwx2vOE.jpg" },
            { id: "tmdb:1495723", a: "1495723", t: "أملي الأخير", p: "https://image.tmdb.org/t/p/w300/lGaVDZ6kLPqxypkio1fREN3z3Li.jpg" },
            { id: "tmdb:334175", a: "334175", t: "سِـجّـين", p: "https://image.tmdb.org/t/p/w300/fYbhwSIVl42JA4f6rs3MeE2wR4s.jpg" }
        ],
        r12: [
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D8~AA~D8~AF~D8~B1~D8~A8", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D8~AA~D8~AF~D8~B1~D8~A8", t: "المتدرب", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/Cirak-2-2026-Cover-title-only-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~B4~D8~B1~D9~81-~D8~AA~D9~8A~D9~83", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~B4~D8~B1~D9~81-~D8~AA~D9~8A~D9~83", t: "أشرف تيك", p: "https://www.shooflive.watch/wp-content/uploads/2026/11/Esref-Tek-2026-Cover-b9965d4ef6a5-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D9~87~D8~AF~D9~8A-~D8~A7~D9~84~D9~85~D9~86~D8~AA~D8~B8~D8~B1", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D9~87~D8~AF~D9~8A-~D8~A7~D9~84~D9~85~D9~86~D8~AA~D8~B8~D8~B1", t: "المهدي المنتظر", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/beklenen-mehdi-keyart-en-cover-20261218-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A5~D9~8A~D8~AC~D8~AF~D8~B1~D9~87~D8~A7~D9~86", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A5~D9~8A~D8~AC~D8~AF~D8~B1~D9~87~D8~A7~D9~86", t: "إيجدرهان", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/ejderhan-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AA~D8~AC~D8~B3~D8~B3", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AA~D8~AC~D8~B3~D8~B3", t: "تجسس", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/espiyonaj-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~B9~D9~85~D9~84~D9~8A~D8~A9-~D8~A3~D9~84~D9~8A~D8~B3~D8~AA~D8~A7", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~B9~D9~85~D9~84~D9~8A~D8~A9-~D8~A3~D9~84~D9~8A~D8~B3~D8~AA~D8~A7", t: "عملية أليستا", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/operasyon-alesta-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D8~B3~D8~AA~D9~85~D8~B9", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D8~B3~D8~AA~D9~85~D8~B9", t: "استمع", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/bi-dinle-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D8~A3~D8~AD~D8~AF-~D8~A7~D9~84~D8~B9~D8~A7~D8~B5~D9~81", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D8~A3~D8~AD~D8~AF-~D8~A7~D9~84~D8~B9~D8~A7~D8~B5~D9~81", t: "الأحد العاصف", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/ruzgarli-pazar-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A8~D9~8A~D8~B1~D8~A7-~D8~A7~D9~86~D8~B8~D8~B1-~D8~A5~D9~84~D9~8A~D9~91", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A8~D9~8A~D8~B1~D8~A7-~D8~A7~D9~86~D8~B8~D8~B1-~D8~A5~D9~84~D9~8A~D9~91", t: "بيرا: انظر إليّ", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/pera-gor-beni-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~BA~D9~86~D9~8A~D8~A9-~D8~B4~D8~AE~D8~B5-~D8~A2~D8~AE~D8~B1", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~BA~D9~86~D9~8A~D8~A9-~D8~B4~D8~AE~D8~B5-~D8~A2~D8~AE~D8~B1", t: "أغنية شخص آخر", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/baskasinin-sarkisi-official-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AC~D9~88~D9~87~D8~B1", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AC~D9~88~D9~87~D8~B1", t: "جوهر", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/cevher-cover-671x377.webp" },
            { id: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D9~84~D9~81-~D9~84~D9~8A~D9~84~D8~A9-~D9~88~D9~84~D9~8A~D9~84~D8~A9", a: "shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D9~84~D9~81-~D9~84~D9~8A~D9~84~D8~A9-~D9~88~D9~84~D9~8A~D9~84~D8~A9", t: "ألف ليلة وليلة", p: "https://www.shooflive.watch/wp-content/uploads/2026/12/binbir-gece-masallari-cover-671x377.webp" }
        ],
        r13: [
            { id: "ia:HisNewJobCharlesChaplin-1915", a: "HisNewJobCharlesChaplin-1915", t: "CUKESIM's New Job! ( Charles Chaplin-1915)", p: "https://archive.org/services/img/HisNewJobCharlesChaplin-1915" },
            { id: "ia:sex_madness", a: "sex_madness", t: "Sex Madness", p: "https://archive.org/services/img/sex_madness" },
            { id: "ia:charlie_chaplin_film_fest", a: "charlie_chaplin_film_fest", t: "Charlie Chaplin Festival", p: "https://archive.org/services/img/charlie_chaplin_film_fest" },
            { id: "ia:TheFastandtheFuriousJohnIreland1954goofyrip", a: "TheFastandtheFuriousJohnIreland1954goofyrip", t: "The Fast And The Furious", p: "https://archive.org/services/img/TheFastandtheFuriousJohnIreland1954goofyrip" },
            { id: "ia:Dr.Sex", a: "Dr.Sex", t: "Dr. Sex.", p: "https://archive.org/services/img/Dr.Sex" },
            { id: "ia:his_girl_friday", a: "his_girl_friday", t: "His Girl Friday", p: "https://archive.org/services/img/his_girl_friday" },
            { id: "ia:VoyagetothePlanetofPrehistoricWomen", a: "VoyagetothePlanetofPrehistoricWomen", t: "Voyage to the Planet of Prehistoric Women", p: "https://archive.org/services/img/VoyagetothePlanetofPrehistoricWomen" },
            { id: "ia:house_on_haunted_hill_ipod", a: "house_on_haunted_hill_ipod", t: "House on Haunted Hill", p: "https://archive.org/services/img/house_on_haunted_hill_ipod" },
            { id: "ia:JungleBook", a: "JungleBook", t: "Jungle Book", p: "https://archive.org/services/img/JungleBook" },
            { id: "ia:reefer_madness1938", a: "reefer_madness1938", t: "Reefer Madness", p: "https://archive.org/services/img/reefer_madness1938" },
            { id: "ia:Sita_Sings_the_Blues", a: "Sita_Sings_the_Blues", t: "Sita Sings the Blues", p: "https://archive.org/services/img/Sita_Sings_the_Blues" },
            { id: "ia:utopia", a: "utopia", t: "Utopia", p: "https://archive.org/services/img/utopia" }
        ],
        r14: [
            { id: "cm:tt33043892", a: "tt33043892", t: "Dexter: Resurrection", p: "https://images.metahub.space/poster/small/tt33043892/img" },
            { id: "cm:tt31614143", a: "tt31614143", t: "The Murder of JonBenét Ramsey", p: "https://images.metahub.space/poster/small/tt31614143/img" },
            { id: "cm:tt7441658", a: "tt7441658", t: "Black Clover", p: "https://images.metahub.space/poster/small/tt7441658/img" },
            { id: "cm:tt37196475", a: "tt37196475", t: "Frisco King", p: "https://images.metahub.space/poster/small/tt37196475/img" },
            { id: "cm:tt26598805", a: "tt26598805", t: "Nocturne", p: "https://images.metahub.space/poster/small/tt26598805/img" },
            { id: "cm:tt11691774", a: "tt11691774", t: "Only Murders in the Building", p: "https://images.metahub.space/poster/small/tt11691774/img" },
            { id: "cm:tt9813792", a: "tt9813792", t: "From", p: "https://images.metahub.space/poster/small/tt9813792/img" },
            { id: "cm:tt36475261", a: "tt36475261", t: "Pride and Prejudice", p: "https://images.metahub.space/poster/small/tt36475261/img" },
            { id: "cm:tt16358384", a: "tt16358384", t: "Tulsa King", p: "https://images.metahub.space/poster/small/tt16358384/img" },
            { id: "cm:tt8014982", a: "tt8014982", t: "The Body", p: "https://images.metahub.space/poster/small/tt8014982/img" },
            { id: "cm:tt31038430", a: "tt31038430", t: "The Hunting Wives", p: "https://images.metahub.space/poster/small/tt31038430/img" },
            { id: "cm:tt4406178", a: "tt4406178", t: "The Gilded Age", p: "https://images.metahub.space/poster/small/tt4406178/img" }
        ],
        r15: [
            { id: "ia:1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv", a: "1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv", t: "Mujeres Salvajes ( 1984)", p: "https://archive.org/services/img/1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv" },
            { id: "ia:mujeres-salvajes-1984-1080p", a: "mujeres-salvajes-1984-1080p", t: "Mujeres Salvajes ( 1984) 1080p", p: "https://archive.org/services/img/mujeres-salvajes-1984-1080p" },
            { id: "ia:onibaba.-1964_202511", a: "onibaba.-1964_202511", t: "Onibaba (1964)", p: "https://archive.org/services/img/onibaba.-1964_202511" },
            { id: "ia:ciclo-n", a: "ciclo-n", t: "CICLÓN(1978)", p: "https://archive.org/services/img/ciclo-n" },
            { id: "ia:hombre-1967_202511", a: "hombre-1967_202511", t: "Hombre (1967)", p: "https://archive.org/services/img/hombre-1967_202511" },
            { id: "ia:the.big.house.1930", a: "the.big.house.1930", t: "The Big House (1930)", p: "https://archive.org/services/img/the.big.house.1930" },
            { id: "ia:the-glass-house-1972_202511", a: "the-glass-house-1972_202511", t: "The Glass House (1972)", p: "https://archive.org/services/img/the-glass-house-1972_202511" },
            { id: "ia:survival-zone-1983", a: "survival-zone-1983", t: "Survival Zone - Camilla Sparv, Zoli Marki", p: "https://archive.org/services/img/survival-zone-1983" },
            { id: "ia:high-voltage-1929_202506", a: "high-voltage-1929_202506", t: "High Voltage (1929)", p: "https://archive.org/services/img/high-voltage-1929_202506" },
            { id: "ia:national-geographic-i-should-be-dead-buried-alive", a: "national-geographic-i-should-be-dead-buried-alive", t: "National Geographic I Should Be Dead Buried Alive", p: "https://archive.org/services/img/national-geographic-i-should-be-dead-buried-alive" }
        ]
    };


    var mem = {};
    var DIAG = [];
    var rowsReady = false;
    var lastLoad = 'لم يجرّب بعد';

    function diag(m) {
        DIAG.push(m);
        if (DIAG.length > 40) DIAG.shift();
        try { if (window.console && console.log) console.log('ar_daily: ' + m); } catch (e) { }
    }
    function diagText() { return DIAG.join('\n'); }
    function sget(k, d) {
        try {
            var v = Lampa.Storage.get(ID + '_' + k, d);
            if (v === undefined || v === null || v === 'undefined' || v === 'null') return d;
            return v;
        } catch (e) { return d; }
    }
    function sset(k, v) { try { Lampa.Storage.set(ID + '_' + k, v); } catch (e) { } }
    function cacheRead(k) {
        try {
            var raw = sget('cache_' + k, '');
            if (!raw) return null;
            var o = JSON.parse(raw);
            if (!o || !o.t || (Date.now() - o.t) > CACHE_TTL) return null;
            return o.v || null;
        } catch (e) { return null; }
    }
    function cacheWrite(k, v) { try { sset('cache_' + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) { } }
    function clearCache() {
        for (var i = 0; i < ROWS.length; i++) sset('cache_' + (ROWS[i].cat || ROWS[i].name), '');
        mem = {};
        lastLoad = 'تم مسح الكاش';
    }

    function getJSON(url, ok, fail, ms) {
        var x = null, done = false;
        function finish(fn, arg) { if (done) return; done = true; if (fn) fn(arg); }
        try { x = new XMLHttpRequest(); } catch (e) { finish(fail, 'no xhr'); return; }
        try { x.open('GET', url, true); } catch (e2) { finish(fail, 'open'); return; }
        try { x.timeout = ms || 12000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                var d = null;
                try { d = JSON.parse(x.responseText); } catch (e4) { finish(fail, 'json'); return; }
                finish(ok, d);
            } else finish(fail, 'HTTP ' + x.status);
        };
        x.onerror = function () { finish(fail, 'net'); };
        x.ontimeout = function () { finish(fail, 'timeout'); };
        try { x.send(); } catch (e5) { finish(fail, 'send'); }
    }
    function getText(url, ok, fail) {
        var x = null, done = false;
        function finish(fn, arg) { if (done) return; done = true; if (fn) fn(arg); }
        try { x = new XMLHttpRequest(); } catch (e) { finish(fail, 'no xhr'); return; }
        try { x.open('GET', url, true); } catch (e2) { finish(fail, 'open'); return; }
        try { x.timeout = 25000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) finish(ok, x.responseText);
            else finish(fail, 'HTTP ' + x.status);
        };
        x.onerror = function () { finish(fail, 'net'); };
        x.ontimeout = function () { finish(fail, 'timeout'); };
        try { x.send(); } catch (e5) { finish(fail, 'send'); }
    }
    function parseM3U(text) {
        var lines = String(text || '').split('\n'), out = [], i, meta, url, name, group, comma, line, j;
        for (i = 0; i < lines.length; i++) {
            line = lines[i].replace(/\r$/, '');
            if (line.indexOf('#EXTINF') !== 0) continue;
            url = ''; j = i + 1;
            while (j < lines.length && lines[j].indexOf('#') === 0) j++;
            if (j < lines.length) url = String(lines[j]).replace(/\r$/, '').replace(/^\s+|\s+$/g, '');
            if (!/^https?:\/\//i.test(url)) continue;
            meta = line.match(/tvg-logo="([^"]*)"/i); var logo = meta ? meta[1] : '';
            meta = line.match(/group-title="([^"]*)"/i); group = meta ? meta[1] : '';
            comma = line.lastIndexOf(',');
            name = comma >= 0 ? line.slice(comma + 1).replace(/^\s+|\s+$/g, '') : '';
            if (!name) continue;
            out.push({ name: name, logo: logo, group: group, url: url });
            if (out.length >= 400) break;
        }
        return out;
    }

    function imgUrl(url, w) {
        if (!url) return '';
        var u = String(url);
        if (u.indexOf('wsrv.nl') >= 0) return u;
        if (IMG_BLOCKED.test(u)) return u;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(u.replace(/^https?:\/\//, '')) + '&w=' + (w || 300) + '&output=jpg&q=80';
    }
    function cardOfChannel(ch, idx) {
        return {
            id: 'ch' + idx, title: ch.name, poster: '', img: '', background_image: '',
            source: SRC, method: 'movie',
            ard: { type: 'channel', id: 'ch' + idx, url: ch.url, name: ch.name, group: ch.group || '' }
        };
    }
    function tmdbUrl(row, page) {
        var sep = row.path.indexOf('?') >= 0 ? '&' : '?';
        return TMDB_BASE + row.path + sep + 'api_key=' + TMDB_KEY + '&language=ar&page=' + (page || 1);
    }
    function cardOfTmdb(m, type) {
        if (!m || !m.id) return null;
        var poster = m.poster_path ? ('https://image.tmdb.org/t/p/w300' + m.poster_path) : '';
        var bg = m.backdrop_path ? ('https://image.tmdb.org/t/p/w780' + m.backdrop_path) : poster;
        var title = m.title || m.name || '';
        var isTv = (type === 'series');
        return {
            id: 'tmdb:' + m.id, title: title,
            poster: imgUrl(poster, 220), img: imgUrl(poster, 220), background_image: imgUrl(bg, 780),
            overview: m.overview || '', release_date: m.release_date || m.first_air_date || '',
            vote_average: m.vote_average || 0, source: SRC, method: isTv ? 'tv' : 'movie',
            ard: { type: 'foreign', id: m.id, name: title, sub: isTv ? 'series' : 'movie' }
        };
    }
    function fetchTmdb(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) { var cached = cacheRead(rk); if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; } }
        getJSON(tmdbUrl(row, page), function (data) {
            var res = (data && data.results) || [], cards = [], i, c;
            for (i = 0; i < res.length; i++) { c = cardOfTmdb(res[i], row.type); if (c) cards.push(c); }
            mem[key] = cards;
            if (page === 1 && cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, res.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }
    /* one card per channel: of the same channel in SD/HD/FHD keep the best one */
    function chKey(name) {
        var n = String(name || '').toLowerCase();
        n = n.replace(/\b(fhd|uhd|4k|hd|sd|1080p?|720p?|480p?|hevc|h\.?26[45])\b/g, ' ');
        n = n.replace(/[\(\)\[\]\-_\.\|:]+/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
        return n;
    }
    function chQuality(name) {
        var n = String(name || '').toLowerCase();
        if (/\b(4k|uhd)\b/.test(n)) return 4;
        if (/\b(fhd|1080p?)\b/.test(n)) return 3;
        if (/\b(hd|720p?)\b/.test(n)) return 2;
        if (/\b(sd|480p?)\b/.test(n)) return 0;
        return 1;   /* no quality marker: better than an explicit SD feed */
    }
    function bestChannels(list) {
        var out = [], pos = {}, i, c, k;
        for (i = 0; i < list.length; i++) {
            c = list[i];
            if (!c || !c.name) continue;
            k = chKey(c.name) || ('#' + i);
            if (pos[k] === undefined) { pos[k] = out.length; out.push(c); continue; }
            if (chQuality(c.name) > chQuality(out[pos[k]].name)) out[pos[k]] = c;
        }
        return out;
    }

    function fetchM3U(url, ok, fail) { getText(url, function (text) { var list = parseM3U(text); if (!list.length) { fail('empty m3u'); return; } ok(bestChannels(list)); }, fail); }
    function fetchRadio(url, ok, fail) {
        getJSON(url, function (data) {
            var arr = data || [], out = [], i, st, u;
            for (i = 0; i < arr.length && out.length < 400; i++) {
                st = arr[i] || {};
                u = st.url_resolved || st.url || '';
                if (!u || !/^https?:\/\//i.test(u)) continue;
                out.push({ name: st.name || ('إذاعة ' + (i + 1)), logo: st.favicon || '', group: 'radio', url: u });
            }
            if (!out.length) { fail('empty radio'); return; }
            ok(out);
        }, fail);
    }
    function archiveUrl(row, page) {
        return 'https://archive.org/advancedsearch.php?q=' + encodeURIComponent(row.query) +
            '&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=' + PAGE +
            '&page=' + (page || 1) + '&output=json&sort%5B%5D=downloads+desc';
    }
    function cardOfArchive(doc) {
        if (!doc || !doc.identifier) return null;
        var t = doc.title;
        if (t && typeof t === 'object') t = t[0];
        t = String(t || doc.identifier);
        var img = 'https://archive.org/services/img/' + doc.identifier;
        return {
            id: 'ia:' + doc.identifier, title: t,
            poster: imgUrl(img, 300), img: imgUrl(img, 300), background_image: imgUrl(img, 600),
            overview: '', release_date: doc.year ? String(doc.year) : '', vote_average: 0,
            source: SRC, method: 'movie', ard: { type: 'archive', id: doc.identifier, name: t }
        };
    }
    function fetchArchive(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) { var cached = cacheRead(rk); if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; } }
        getJSON(archiveUrl(row, page), function (data) {
            var docs = (data && data.response && data.response.docs) || [], cards = [], i, c;
            try { rowTotal[rk] = parseInt((data && data.response && data.response.numFound) || 0, 10) || 0; } catch (e0) { }
            for (i = 0; i < docs.length; i++) { c = cardOfArchive(docs[i]); if (c) cards.push(c); }
            mem[key] = cards;
            if (page === 1 && cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, docs.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }
    function cardOfCinemeta(m, rowType) {
        if (!m || !m.id) return null;
        var poster = m.poster || '';
        return {
            id: 'cm:' + m.id, title: m.name || '',
            poster: imgUrl(poster, 220), img: imgUrl(poster, 220), background_image: imgUrl(m.background || poster, 600),
            overview: m.description || '', release_date: m.releaseInfo || '',
            vote_average: parseFloat(m.imdbRating) || 0, source: SRC,
            method: (rowType === 'series' ? 'tv' : 'movie'),
            ard: { type: 'foreign', id: m.id, name: m.name || '', sub: (rowType === 'series' ? 'series' : 'movie') }
        };
    }
    function fetchCinemeta(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) { var cached = cacheRead(rk); if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; } }
        var url = row.m3u;
        if (page > 1) url = url.replace(/\.json$/, '/skip=' + ((page - 1) * PAGE) + '.json');
        getJSON(url, function (data) {
            var metas = (data && data.metas) || [], cards = [], i, c;
            for (i = 0; i < metas.length; i++) { c = cardOfCinemeta(metas[i], row.type); if (c) cards.push(c); }
            mem[key] = cards;
            if (cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, metas.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }
    function cardOf(m) {
        if (!m || !m.id) return null;
        var poster = imgUrl(m.poster || m.landscapePoster || '', 300);
        var bg = imgUrl(m.background || m.landscapePoster || m.poster || '', 600);
        var card = {
            id: m.id, title: m.name || '', poster: poster, img: poster, background_image: bg,
            overview: m.description || '', release_date: m.releaseInfo || '',
            vote_average: parseFloat(m.imdbRating) || 0, source: SRC,
            method: (m.type === 'series' ? 'tv' : 'movie'),
            ard: { type: m.type || 'movie', id: m.id, name: m.name || '' }
        };
        if (m.type === 'series') { card.name = m.name || ''; card.first_air_date = m.releaseInfo || ''; }
        if (m.imdb_id) card.imdb_id = m.imdb_id;
        return card;
    }
    function catalogPath(cat, type, skip, query) {
        var q = '';
        if (query) q = 'search=' + encodeURIComponent(query) + (skip ? '&skip=' + skip : '');
        else if (skip) q = 'skip=' + skip;
        return '/catalog/' + encodeURIComponent(type) + '/' + encodeURIComponent(cat) + (q ? '/' + q : '') + '.json';
    }
    function rowKey(row) { return row.cat ? (row.cat + (row.query ? '_' + row.query : '')) : row.name; }

    function fetchCatalog(row, page, ok, fail) {
        var rk = rowKey(row);
        if (row.kind === 'archive') { fetchArchive(row, page, ok, fail); return; }
        if (row.kind === 'cinemeta') { fetchCinemeta(row, page, ok, fail); return; }
        if (row.kind === 'tmdb') { fetchTmdb(row, page, ok, fail); return; }
        if (row.kind === 'm3u' || row.kind === 'radio') {
            if (mem[rk]) { ok(mem[rk], mem[rk].length); return; }
            var chc = cacheRead(rk);
            if (chc && chc.length) { mem[rk] = chc; ok(chc, chc.length); return; }
            var fill = function (list) {
                var cards = [], i;
                for (i = 0; i < list.length; i++) cards.push(cardOfChannel(list[i], i));
                mem[rk] = cards;
                if (cards.length) cacheWrite(rk, cards);
                diag('OK ' + row.title + ' · ' + cards.length);
                ok(cards, cards.length);
            };
            if (row.kind === 'm3u') fetchM3U(row.m3u, fill, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
            else fetchRadio(row.m3u, fill, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
            return;
        }
        var key = rk + '_' + page;
        if (page === 1) {
            if (mem[key]) { ok(mem[key], null); return; }
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        var skip = (page - 1) * PAGE, i = 0;
        function attempt() {
            if (i >= HOSTS.length) { fail('all hosts'); return; }
            var host = HOSTS[i];
            var url = host + catalogPath(row.cat, row.type, (i === 0 ? skip : 0), row.query);
            getJSON(url, function (data) {
                var metas = (data && data.metas) || [], cards = [], k, c;
                for (k = 0; k < metas.length; k++) { c = cardOf(metas[k]); if (c) cards.push(c); }
                mem[key] = cards;
                if (page === 1 && cards.length) cacheWrite(rk, cards);
                diag('OK ' + row.cat + ' من ' + host.replace(/^https:\/\//, '').split('/')[0] + ' · ' + cards.length);
                lastLoad = row.title + ': ' + cards.length + ' عنصر';
                ok(cards, metas.length);
            }, function (e) {
                diag('FAIL ' + row.cat + ' · ' + host.replace(/^https:\/\//, '').split('/')[0] + ' · ' + e);
                i = i + 1;
                attempt();
            }, 6000);
        }
        attempt();
    }

    function rowByCat(cat) {
        for (var i = 0; i < ROWS.length; i++) if ((ROWS[i].cat || ROWS[i].name) === cat) return ROWS[i];
        return null;
    }
    function fetchRowPages(row, pages, ok, fail) {
        var all = [], page = 1;
        function next() {
            if (page > pages) { ok(all, all.length); prefetch(row, page); return; }
            fetchCatalog(row, page, function (cards) {
                if (cards && cards.length) all = all.concat(cards);
                if (!cards || !cards.length) { ok(all, all.length); return; }
                page = page + 1;
                next();
            }, function () { if (all.length) { ok(all, all.length); return; } fail('pages'); });
        }
        next();
    }
    function prefetch(row, page) {
        if (page > ROW_PAGES + 3) return;
        fetchCatalog(row, page, function (cards) { if (cards && cards.length) prefetch(row, page + 1); }, function () { });
    }
    function emptyCard(r) {
        return {
            id: 'empty_' + r.name, title: r.title + ' — تعذر التحميل دابا',
            poster: '', img: '', background_image: '', overview: 'دوس على «المزيد» باش تعاود تجرب',
            source: SRC, method: 'movie', ard: { type: 'none', id: r.name, name: r.title }
        };
    }
    function rowData(r, cards) {
        var list = (cards && cards.length) ? cards.slice(0, ROW_CARDS) : [emptyCard(r)];
        return { title: r.title, results: list, url: 'ard:' + (r.cat || r.name), source: SRC, total_pages: 2 };
    }
    function addOne(r) {
        Lampa.ContentRows.add({
            name: r.name,
            title: r.title,
            index: r.index,
            screen: ['main'],
            call: function () {
                return function (done) {
                    var sent = false;
                    function finish(cards) { if (sent) return; sent = true; done(rowData(r, cards)); }
                    try { fetchRowPages(r, ROW_PAGES, function (cards) { finish(cards); }, function () { finish(null); }); }
                    catch (e) { finish(null); }
                };
            }
        });
    }
    function addRows() {
        if (rowsReady) return true;
        if (!window.Lampa) { diag('Lampa غير موجود'); return false; }
        if (!Lampa.ContentRows || !Lampa.ContentRows.add) { diag('ContentRows غير موجود فهاد النسخة'); return false; }
        var i, r, n = 0;
        for (i = 0; i < ROWS.length; i++) {
            r = ROWS[i];
            if (!r.main) continue;
            try { addOne(r); n++; } catch (e) { diag('FAIL register ' + r.title + ' · ' + (e && e.message)); }
        }
        rowsReady = true;
        diag('تم تسجيل ' + n + ' صفوف من ' + ROWS.length);
        return true;
    }
    function openMore() {
        var items = [], i, r;
        for (i = 0; i < ROWS.length; i++) {
            r = ROWS[i];
            if (r.main) continue;
            items.push({ title: r.title, _cat: (r.cat || r.name) });
        }
        if (!items.length) { Lampa.Noty.show('ما كاين حتى مصدر زايد'); return; }
        Lampa.Select.show({
            title: 'مصادر أخرى (' + items.length + ')',
            items: items,
            onSelect: function (a) {
                if (!a || !a._cat) return;
                try { Lampa.Activity.push({ url: 'ard:' + a._cat, title: a.title, component: 'category_full', source: SRC, page: 1 }); }
                catch (e) { Lampa.Noty.show('تعذر فتح المصدر'); }
            },
            onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
        });
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api || !Lampa.Api.sources) { diag('Api.sources غير موجود'); return false; }
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.ard;
                if (!a) { if (fail) fail(); return; }
                var movie = {
                    id: card.id, title: card.title || a.name || '', original_title: card.title || a.name || '',
                    source: SRC, method: a.type === 'series' ? 'tv' : 'movie',
                    poster: card.poster || '', img: card.img || card.poster || '',
                    background_image: card.background_image || card.poster || '',
                    overview: card.overview || '', release_date: card.release_date || '', vote_average: card.vote_average || 0,
                    production_countries: [], production_companies: [], spoken_languages: [], genres: [],
                    keywords: { keywords: [] }, credits: { cast: [], crew: [] }, videos: { results: [] },
                    images: { backdrops: [], posters: [] }, budget: 0, revenue: 0, vote_count: 0, runtime: 0,
                    tagline: '', original_language: '', popularity: 0, adult: false, ard: a
                };
                if (a.type === 'series') movie.name = card.name || card.title || a.name || '';
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var cat = url.indexOf('ard:') === 0 ? url.slice(4) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                var row = rowByCat(cat);
                if (!row) { done({ results: [], page: page, total_pages: page }); return; }
                var seen = listSeen[cat];
                if (!seen || page <= 1) { seen = {}; listSeen[cat] = seen; }
                function clean(cards) {
                    var out = [], i, c;
                    for (i = 0; i < (cards || []).length; i++) {
                        c = cards[i];
                        if (!c || !c.id || seen[c.id]) continue;
                        seen[c.id] = 1;
                        out.push(c);
                    }
                    return out;
                }
                function pagesFor(cards) {
                    var rk = rowKey(row), found = rowTotal[rk] || 0;
                    if (found > 0) return Math.max(1, Math.ceil(found / PAGE));
                    return ((cards || []).length >= 10) ? LIST_PAGES : 1;
                }
                function stop() { try { if (params) params.page = 999999; } catch (e) { } }
                function fail() { stop(); done({ results: [], page: page, total_pages: page }); }
                if (row.type === 'channel') {
                    fetchCatalog(row, 1, function (all) {
                        var list = all || [], from = (page - 1) * PAGE, slice = list.slice(from, from + PAGE);
                        var more = list.length > from + PAGE;
                        if (!more) stop();
                        done({ results: clean(slice), page: page, total_pages: more ? pagesFor(list) : page });
                    }, fail);
                    return;
                }
                fetchCatalog(row, page, function (cards) {
                    var out = clean(cards);
                    var more = out.length > 0;
                    if (!more) stop();
                    done({ results: out, page: page, total_pages: more ? pagesFor(cards) : page });
                }, fail);
            },
            category: function (p, done) { done({ results: [] }); },
            /* F1: Arabic search — TMDB answers Arabic queries, and the rows we already hold
               are matched locally on their Arabic titles */
            search: function (p, done) {
                var q = String((p && (p.query || p.q || p.search)) || '').replace(/^\s+|\s+$/g, '');
                if (!q) { done({ results: [], page: 1, total_pages: 1 }); return; }
                var out = [], seen = {}, i, j, cards, c, lq = q.toLowerCase();
                try {
                    for (i = 0; i < ROWS.length; i++) {
                        if (!ROWS[i].main) continue;
                        cards = instantCards(ROWS[i]) || [];
                        for (j = 0; j < cards.length; j++) {
                            c = cards[j];
                            if (!c || !c.id) continue;
                            if (String(c.title || '').toLowerCase().indexOf(lq) < 0) continue;
                            if (seen[c.id]) continue;
                            seen[c.id] = 1;
                            out.push(c);
                        }
                    }
                } catch (e) { }
                var url = TMDB_BASE + '/search/multi?api_key=' + TMDB_KEY + '&language=ar&include_adult=false&query=' + encodeURIComponent(q);
                getJSON(url, function (d) {
                    var res = (d && d.results) || [], k, card, type;
                    for (k = 0; k < res.length && out.length < 40; k++) {
                        if (res[k].media_type === 'person') continue;
                        type = res[k].media_type === 'tv' ? 'series' : 'movie';
                        card = cardOfTmdb(res[k], type);
                        if (!card || seen[card.id]) continue;
                        seen[card.id] = 1;
                        out.push(card);
                    }
                    done({ results: out, page: 1, total_pages: 1 });
                }, function () {
                    done({ results: out, page: 1, total_pages: 1 });
                }, 9000);
            },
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
        diag('تم تسجيل المصدر');
        return true;
    }

    function showDiag() {
        var text = diagText();
        try {
            Lampa.Modal.open({
                title: 'تشخيص الإضافة', size: 'medium',
                html: $('<div style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:0.9em;line-height:1.5"></div>').text(text || 'لا شيء'),
                onBack: function () { Lampa.Modal.close(); Lampa.Controller.toggle('settings_component'); }
            });
        } catch (e) { Lampa.Noty.show(text.slice(0, 200)); }
    }
    function runDiag() {
        DIAG = [];
        diag('Lampa: ' + (window.Lampa ? 'OK' : 'NONE'));
        diag('ContentRows: ' + (window.Lampa && Lampa.ContentRows ? String(typeof Lampa.ContentRows.add) : 'NONE'));
        diag('Api.sources: ' + (window.Lampa && Lampa.Api && Lampa.Api.sources ? 'OK' : 'NONE'));
        diag('rows registered: ' + (rowsReady ? 'yes' : 'no'));
        diag('UA: ' + String(navigator.userAgent).slice(0, 70));
        getJSON(HOSTS[0] + '/catalog/movie/arabic_latest_movies.json', function (d) {
            diag('worker: OK · ' + ((d && d.metas) || []).length + ' items');
            getJSON(HOSTS[1] + '/catalog/movie/arabic_latest_movies.json', function (d2) {
                diag('github: OK · ' + ((d2 && d2.metas) || []).length + ' items'); showDiag();
            }, function (e2) { diag('github: FAIL ' + e2); showDiag(); });
        }, function (e) {
            diag('worker: FAIL ' + e);
            getJSON(HOSTS[1] + '/catalog/movie/arabic_latest_movies.json', function (d2) {
                diag('github: OK · ' + ((d2 && d2.metas) || []).length + ' items'); showDiag();
            }, function (e2) { diag('github: FAIL ' + e2); showDiag(); });
        });
    }
    function addParam(o) {
        Lampa.SettingsApi.addParam({
            component: ID,
            param: { name: ID + '_' + o.name, type: o.type, values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
            field: { name: o.title, description: o.description || '' },
            onChange: o.onChange || function () { },
            onRender: o.onRender || function () { }
        });
    }
    function init() {
        Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: ICON });
        addParam({ name: 'info', type: 'static', title: 'المصدر', description: 'سيرفر عمومي للأفلام و المسلسلات العربية كيتحدث بوحدو كل نهار. ما كيحتاجش حساب و لا مفتاح.' });
        addParam({
            name: 'status', type: 'static', title: 'الحالة', description: '',
            onRender: function (row) { try { var d = row.find('.settings-param__descr'); if (d.length) d.text(lastLoad + ' — ' + (diagText() || 'بلا معلومات').slice(-300)); } catch (e) { } }
        });
        addParam({ name: 'allsources', type: 'static', title: 'كل المصادر', description: 'كيفتح لائحة فيها كل الكتالوغات و القنوات و الإذاعات', onRender: function (row) { row.on('hover:enter', function () { openMore(); }); } });
        addParam({ name: 'diag', type: 'static', title: 'تشخيص', description: 'كيشوف واش كل شي خدام و كيبين النتيجة', onRender: function (row) { row.on('hover:enter', function () { runDiag(); }); } });
        addParam({
            name: 'errlog', type: 'static', title: 'سجل الأخطاء', description: 'آخر الأخطاء من كل أجزاء الإضافة فبلاصة واحدة. اضغط عليه باش تمسحو.',
            onRender: function (row) {
                try {
                    var d = row.find('.settings-param__descr');
                    if (d.length) d.text(logText());
                    row.on('hover:enter', function () {
                        try { Lampa.Storage.set('ar_log', '[]'); } catch (e) { }
                        Lampa.Noty.show('تمسح السجل');
                    });
                } catch (e) { }
            }
        });
        addParam({
            name: 'backup', type: 'static', title: 'نسخة احتياطية', description: 'كيحفظ لائحة الإضافات و الإعدادات. اضغط عليه باش ترجع للنسخة.',
            onRender: function (row) {
                try {
                    var d = row.find('.settings-param__descr');
                    if (d.length) d.text(backupText());
                    row.on('hover:enter', function () {
                        var ok = restoreBackup();
                        Lampa.Noty.show(ok ? 'رجعت النسخة. عاود حل لامبا.' : 'ما كايناش نسخة');
                    });
                } catch (e) { }
            }
        });
        addParam({
            name: 'backup_now', type: 'static', title: 'خذ نسخة دابا', description: 'كيسجل لائحة الإضافات و الإعدادات الحالية',
            onRender: function (row) {
                row.on('hover:enter', function () {
                    var ok = backupNow();
                    Lampa.Noty.show(ok ? 'تاخدات النسخة' : 'ما قدرتش');
                });
            }
        });
        addParam({
            name: 'refresh', type: 'static', title: 'تحديث دابا', description: 'كيمسح الكاش و كيجيب أحدث الأفلام من جديد',
            onRender: function (row) { row.on('hover:enter', function () { clearCache(); Lampa.Noty.show('تم المسح. سد لامبا و عاود حلها باش تجيب الجديد.'); }); }
        });
    }

    /* ---------- 61: back up Lampa's plugin list and settings before anything changes ---------- */

    function backupNow() {
        try {
            if (!window.Lampa || !Lampa.Storage) return false;
            var snap = { t: Date.now(), plugins: Lampa.Storage.get('plugins', []), items: {} };
            var keys = ['start_page', 'source', 'language', 'interface_size', 'card_interface', 'player',
                'plugins_use', 'animation', 'effects', 'screensaver', 'timecode'];
            var i, v;
            for (i = 0; i < keys.length; i++) {
                try { v = Lampa.Storage.get(keys[i], null); if (v !== null && v !== '') snap.items[keys[i]] = v; } catch (e) { }
            }
            Lampa.Storage.set('ar_backup', JSON.stringify(snap));
            return true;
        } catch (e) { return false; }
    }

    function restoreBackup() {
        try {
            var raw = Lampa.Storage.get('ar_backup', '');
            var snap = typeof raw === 'string' ? JSON.parse(raw) : raw;
            if (!snap) return false;
            if (snap.plugins) Lampa.Storage.set('plugins', snap.plugins);
            var k;
            for (k in snap.items) {
                if (!Object.prototype.hasOwnProperty.call(snap.items, k)) continue;
                try { Lampa.Storage.set(k, snap.items[k]); } catch (e) { }
            }
            return true;
        } catch (e2) { return false; }
    }

    function backupText() {
        try {
            var raw = Lampa.Storage.get('ar_backup', '');
            var snap = typeof raw === 'string' ? JSON.parse(raw) : raw;
            if (!snap) return 'ما كايناش نسخة احتياطية';
            var list = snap.plugins || [], urls = [], i, u;
            for (i = 0; i < list.length && i < 12; i++) {
                u = String((list[i] && list[i].url) || list[i] || '');
                try { u = u.split('/')[2] || u; } catch (e) { }
                urls.push(u);
            }
            return 'نسخة ' + new Date(snap.t).toLocaleDateString() + ' · إضافات ' + list.length + ': ' + urls.join(' , ');
        } catch (e3) { return 'خطأ ف النسخة'; }
    }

    /* ---------- 51: remove plugins only from an explicit published list ---------- */

    function normUrl(u) {
        var s2 = String(u || '').toLowerCase();
        s2 = s2.replace(/^https?:\/\//, '').replace(/\?.*$/, '').replace(/\/$/, '');
        return s2;
    }

    function protectedUrl(u) {
        var n = normUrl(u);
        return n.indexOf('shachmaoui.github.io') === 0 || n.indexOf('cub.best') >= 0 ||
            n.indexOf('yumata.github.io') === 0 || n.indexOf('localhost') === 0;
    }

    function applyRemoval() {
        getJSON(BASE + 'ar_remove.json', function (d) {
            var list = (d && d.urls) || [], i, j, plugs, u, n, removed = [], keep;
            if (!list.length) return;
            try { plugs = Lampa.Storage.get('plugins', []) || []; } catch (e) { plugs = []; }
            if (!plugs.length) return;
            keep = [];
            for (i = 0; i < plugs.length; i++) {
                u = String((plugs[i] && plugs[i].url) || plugs[i] || '');
                n = normUrl(u);
                var hit = false;
                if (!protectedUrl(u)) {
                    for (j = 0; j < list.length; j++) {
                        if (n === normUrl(list[j])) { hit = true; break; }
                    }
                }
                if (hit) removed.push(u); else keep.push(plugs[i]);
            }
            if (!removed.length) return;
            backupNow();
            try { Lampa.Storage.set('plugins', keep); } catch (e2) { }
            try { Lampa.Storage.set('ar_removed', JSON.stringify({ t: Date.now(), urls: removed })); } catch (e3) { }
            diag('removed ' + removed.length + ' plugin(s)');
        }, function () { }, 6000);
    }

    /* ---------- 77: one error log, in one place ---------- */

    function logPush(kind, text, extra) {
        try {
            var raw = Lampa.Storage.get('ar_log', '');
            var list = typeof raw === 'string' && raw ? JSON.parse(raw) : (raw || []);
            if (!list || typeof list.length !== 'number') list = [];
            list.push({ t: Date.now(), k: kind, m: String(text || '').slice(0, 200), x: String(extra || '').slice(0, 120) });
            while (list.length > 40) list.shift();
            Lampa.Storage.set('ar_log', JSON.stringify(list));
        } catch (e) { }
    }

    function logText() {
        try {
            var raw = Lampa.Storage.get('ar_log', '');
            var list = typeof raw === 'string' && raw ? JSON.parse(raw) : (raw || []);
            if (!list || !list.length) return 'ما كاين حتى خطأ';
            var out = [], i, e;
            for (i = Math.max(0, list.length - 3); i < list.length; i++) {
                e = list[i] || {};
                out.push(new Date(e.t).toLocaleTimeString() + ' ' + (e.k || '') + ': ' + (e.m || ''));
            }
            return out.join(' | ');
        } catch (e2) { return 'خطأ ف السجل'; }
    }

    function installErrorLog() {
        try {
            if (window.__AR_ERRLOG) return;
            window.__AR_ERRLOG = true;
            window.addEventListener('error', function (ev) {
                try { logPush('error', ev && ev.message, (ev && ev.filename ? String(ev.filename).split('/').pop() : '') + ':' + (ev && ev.lineno)); } catch (e) { }
            });
            window.addEventListener('unhandledrejection', function (ev) {
                try { logPush('promise', (ev && ev.reason && (ev.reason.message || ev.reason)) || ''); } catch (e) { }
            });
        } catch (e2) { }
    }

    var earlyDone = false;
    function fetchHistory(row, ok, fail) {
        var hist = [];
        try { hist = Lampa.Storage.get('history', []) || []; } catch (e) { hist = []; }
        var cards = [], i, h, title, poster;
        for (i = 0; i < hist.length && cards.length < 40; i++) {
            h = hist[i] || {};
            title = h.title || h.name || '';
            if (!title) continue;
            poster = h.poster || h.img || '';
            cards.push({
                id: 'hist' + i,
                title: title,
                poster: imgUrl(poster, 220),
                img: imgUrl(poster, 220),
                background_image: imgUrl(poster, 600),
                overview: h.overview || '',
                release_date: h.release_date || '',
                vote_average: h.vote_average || 0,
                source: SRC,
                method: h.method === 'tv' ? 'tv' : 'movie',
                ard: { type: 'foreign', id: 'hist' + i, name: title, sub: h.method === 'tv' ? 'series' : 'movie' }
            });
        }
        if (!cards.length) { if (fail) fail('empty history'); return; }
        ok(cards);
    }

    function fallbackCards(r) {
        var list = FALLBACK[r.name] || [], out = [], i, it, isIa;
        for (i = 0; i < list.length; i++) {
            it = list[i];
            if (!it || !it.id) continue;
            isIa = String(it.id).indexOf('ia:') === 0;
            out.push({
                id: it.id,
                title: it.t,
                poster: imgUrl(it.p, 220),
                img: imgUrl(it.p, 220),
                background_image: imgUrl(it.p, 600),
                overview: '',
                release_date: '',
                vote_average: 0,
                source: SRC,
                method: (r.type === 'series' ? 'tv' : 'movie'),
                ard: { type: (isIa ? 'archive' : 'foreign'), id: it.a, name: it.t, sub: (r.type === 'series' ? 'series' : 'movie') }
            });
        }
        return out;
    }

    function instantCards(r) {
        if (r.kind === 'history') {
            var hist = [];
            try { fetchHistory(r, function (cards) { hist = cards; }, function () { }); } catch (e) { hist = []; }
            return hist;
        }
        var cached = null;
        try { cached = cacheRead(rowKey(r)); } catch (e2) { cached = null; }
        if (cached && cached.length) return cached;
        return fallbackCards(r);
    }

    /* rows.json: the first page of every row, captured from a real run.
       It lets the home paint before any catalog request. */
    function snapshotCards(r) {
        try {
            var snap = window.__AR_SNAPSHOT;
            if (!snap || !snap.rows) return null;
            var i, j, row, cards, out, c;
            for (i = 0; i < snap.rows.length; i++) {
                row = snap.rows[i];
                if (!row || row.title !== r.title || !row.cards || !row.cards.length) continue;
                cards = row.cards, out = [];
                for (j = 0; j < cards.length; j++) {
                    c = cards[j];
                    if (!c || !c.id) continue;
                    out.push({
                        id: c.id, title: c.title || '',
                        poster: c.poster || '', img: c.poster || '',
                        background_image: c.bg || c.poster || '',
                        overview: '', release_date: c.rd || '', vote_average: c.va || 0,
                        source: c.src || SRC, method: c.m || 'movie',
                        ard: c.ard, ako: c.ako, mayt: c.mayt
                    });
                }
                return out.length ? out : null;
            }
        } catch (e) { }
        return null;
    }

    function dedupeLines(lines) {
        var seen = {}, out = [], i, j, l, cards, keep, id, n;
        for (i = 0; i < lines.length; i++) {
            l = lines[i];
            if (!l || !l.results) { out.push(l); continue; }
            cards = l.results;
            keep = [];
            for (j = 0; j < cards.length; j++) {
                id = String((cards[j] && cards[j].id) || '');
                if (!id) { keep.push(cards[j]); continue; }
                if (seen[id]) continue;
                seen[id] = 1;
                keep.push(cards[j]);
            }
            /* a row thinned too far keeps its own cards: a short row is worse than a repeat */
            if (keep.length < 8 && cards.length >= 8) { keep = cards; }
            l.results = keep;
            out.push(l);
        }
        return out;
    }

    function buildLines() {
        var rows = [], lines = [], i, snap;
        for (i = 0; i < ROWS.length; i++) if (ROWS[i].main) rows.push(ROWS[i]);
        for (i = 0; i < rows.length; i++) {
            try {
                snap = snapshotCards(rows[i]);
                lines.push(rowData(rows[i], snap || instantCards(rows[i])));
            } catch (e) { }
        }
        return dedupeLines(lines);
    }

    function isTmdbLine(l) {
        var u = String((l && l.url) || ''), n = String((l && l.row_name) || '');
        if (u.indexOf('ard:') === 0) return true;
        if (/^(discover\/|trending\/|movie\/|tv\/|person\/|company\/|collection\/)/.test(u)) return true;
        if (/^tmdb_/.test(n)) return true;
        return false;
    }

    var partsPatched = false;
    function patchParts() {
        var Api = (window.Lampa && Lampa.Api) ? Lampa.Api : null;
        if (!Api || typeof Api.partNext !== 'function' || partsPatched) return;
        var orig = Api.partNext;
        Api.partNext = function (parts, limit, loaded, empty) {
            try {
                if (parts && parts.length) {
                    var keep = [], i, p, n;
                    for (i = 0; i < parts.length; i++) {
                        p = parts[i];
                        if (!p) continue;
                        n = p.row_name;
                        if (n && /^(tmdb_|cub_)/.test(n)) continue;
                        if (!n && typeof p === 'function') continue;
                        keep.push(p);
                    }
                    if (keep.length) {
                        parts.length = 0;
                        for (i = 0; i < keep.length; i++) parts.push(keep[i]);
                    }
                }
            } catch (e) { }
            return orig.call(Api, parts, 100, loaded, empty);
        };
        partsPatched = true;
    }

    var mainApiReady = false;
    function patchMainApi() {
        var Api = (window.Lampa && Lampa.Api) ? Lampa.Api : null;
        if (!Api || typeof Api.main !== 'function') return false;
        if (mainApiReady) return true;
        var orig = Api.main;
        Api.main = function (object, complete, error) {
            var delivered = false;
            function wrapped(data) {
                if (delivered) return;
                delivered = true;
                var extra = [], lines = [], i, l;
                try {
                    var list = (data && typeof data.length === 'number') ? data : ((data && data.results) || []);
                    for (i = 0; i < list.length; i++) {
                        l = list[i];
                        if (!l || !l.results || !l.results.length) continue;
                        if (isTmdbLine(l)) continue;
                        extra.push(l);
                    }
                } catch (e) { }
                lines = buildLines().concat(extra);
                try {
                    if (typeof window.__MAYT_LINES === 'function') {
                        var ytl = window.__MAYT_LINES() || [];
                        for (var q = 0; q < ytl.length; q++) if (ytl[q] && ytl[q].results && ytl[q].results.length) lines.push(ytl[q]);
                    }
                } catch (e3) { }
                if (!lines || !lines.length) { if (complete) complete(data); return; }
                try { lines.results = lines.slice(0); } catch (e2) { }
                if (complete) complete(lines);
            }
            try { return orig.call(Api, object, wrapped, error); } catch (e) { if (error) error(); }
        };
        mainApiReady = true;
        return true;
    }

    var refreshStarted = false;
    function refreshRows() {
        if (refreshStarted) return;
        refreshStarted = true;
        /* 57: refresh the catalogues once a day, not on every start */
        try {
            var last = parseInt(Lampa.Storage.get('ar_refresh_at', 0), 10) || 0;
            if (last && (Date.now() - last) < 24 * 3600 * 1000) return;
            Lampa.Storage.set('ar_refresh_at', Date.now());
        } catch (e) { }
        var rows = [], i = 0, k;
        for (k = 0; k < ROWS.length; k++) if (ROWS[k].main) rows.push(ROWS[k]);
        function step() {
            if (i >= rows.length) return;
            var r = rows[i++];
            try { fetchCatalog(r, 1, function () { setTimeout(step, 300); }, function () { setTimeout(step, 300); }); }
            catch (e) { setTimeout(step, 300); }
        }
        setTimeout(step, 2500);
    }

    function bootEarly() {
        if (earlyDone) return true;
        if (!window.Lampa || !Lampa.Storage) return false;
        installErrorLog();
        try { if (!Lampa.Storage.get('ar_backup', '')) backupNow(); } catch (e) { }
        try { applyRemoval(); } catch (e2) { }
        registerSource();
        patchParts();
        patchMainApi();
        if (!addRows()) return false;
        refreshRows();
        earlyDone = true;
        return true;
    }
    if (!bootEarly()) {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (bootEarly() || tries > 300) clearInterval(timer);
        }, 200);
    }

    var patchTries = 0;
    var patchTimer = setInterval(function () {
        patchTries++;
        if ((mainApiReady && partsPatched) || patchTries > 100) { clearInterval(patchTimer); return; }
        try { patchParts(); patchMainApi(); } catch (e) { }
    }, 200);

    if (window.appready) init();
    else Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
})();
