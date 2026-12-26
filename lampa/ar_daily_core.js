/*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon
 * v1.2.0 — ES5 only, two hosts, visible diagnostics for old TVs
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
    var ROW_LIMIT = 30;
    var PAGE = 50;
    var ROW_PAGES = 1;
    var CHANNEL_ROW_LIMIT = 80;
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
        { name: 'r16', index: 16, title: 'الجديد — أفلام عربية', type: 'movie', cat: 'arabic_latest_movies' },
        { name: 'r17', index: 17, title: 'الجديد — مسلسلات عربية', type: 'series', cat: 'arabic_latest_series' },
        { name: 'r18', index: 18, title: 'EGYBET — أفلام', type: 'movie', cat: 'src_egybet_movies' },
        { name: 'r19', index: 19, title: 'AflamStream — أفلام', type: 'movie', cat: 'src_aflamstream_movies' },
        { name: 'r20', index: 20, title: 'AflamStream — مسلسلات', type: 'series', cat: 'src_aflamstream_series' },
        { name: 'r21', index: 21, title: 'MySeed — أفلام', type: 'movie', cat: 'src_myseed_movies' },
        { name: 'r22', index: 22, title: 'MySeed — مسلسلات', type: 'series', cat: 'src_myseed_series' },
        { name: 'r23', index: 23, title: 'أكوام — أفلام', type: 'movie', cat: 'src_akwam_movies' },
        { name: 'r24', index: 24, title: 'أكوام — مسلسلات', type: 'series', cat: 'src_akwam_series' },
        { name: 'r25', index: 25, title: 'شاهد وبس — أفلام', type: 'movie', cat: 'src_shahidwbas_movies' },
        { name: 'r26', index: 26, title: 'شاهد وبس — مسلسلات', type: 'series', cat: 'src_shahidwbas_series' },
        { name: 'r27', index: 27, title: 'ShoofLive — أفلام عربية', type: 'movie', cat: 'src_shooflive_arabic_movies' },
        { name: 'r28', index: 28, title: 'ShoofLive — مسلسلات عربية', type: 'series', cat: 'src_shooflive_arabic_series' },
        { name: 'r29', index: 29, title: 'ShoofLive — مسلسلات تركية', type: 'series', cat: 'src_shooflive_turkish_series' },
        { name: 'r30', index: 30, title: 'EgyBeest — أفلام', type: 'movie', cat: 'src_egybeest_movies' },
        { name: 'r31', index: 31, title: 'EgyBeest — مسلسلات', type: 'series', cat: 'src_egybeest_series' },
        { name: 'r32', index: 32, title: 'TuniFlix — أفلام تونسية', type: 'movie', cat: 'src_tuniflix_movies' },
        { name: 'r33', index: 33, title: 'Aflaam — أفلام', type: 'movie', cat: 'src_aflaam_movies' },
        { name: 'r34', index: 34, title: 'Aflaam — مسلسلات', type: 'series', cat: 'src_aflaam_series' },
        { name: 'r35', index: 35, title: 'AlooyTv — مسلسلات', type: 'series', cat: 'src_alooytv_series' },
        { name: 'r36', index: 36, title: 'LodyNet — مسلسلات', type: 'series', cat: 'src_lodynet_series' },
        { name: 'r37', index: 37, title: 'Eseek — مسلسلات', type: 'series', cat: 'src_eseek_series' },
        { name: 'r38', index: 38, title: 'Asia2TV — مسلسلات', type: 'series', cat: 'src_aia2tv_series' },
        { name: 'r39', index: 39, title: '5TV — مسلسلات', type: 'series', cat: 'src_5tv_series' },
        { name: 'r40', index: 40, title: 'MoviesDrive — أفلام', type: 'movie', cat: 'src_moviesdrive_movies' },
        { name: 'r41', index: 41, title: 'MoviesDrive — مسلسلات', type: 'series', cat: 'src_moviesdrive_series' },
        { name: 'r42', index: 42, title: 'Bollyflix — أفلام هندية', type: 'movie', cat: 'src_bollyflix_movies' },
        { name: 'r43', index: 43, title: 'Bollyflix — مسلسلات هندية', type: 'series', cat: 'src_bollyflix_series' },
        { name: 'r44', index: 44, title: 'RamoFlix — أفلام', type: 'movie', cat: 'src_ramoflix_movies' },
        { name: 'r45', index: 45, title: 'RamoFlix — مسلسلات', type: 'series', cat: 'src_ramoflix_series' },
        { name: 'r46', index: 46, title: 'FlixMomo — أفلام', type: 'movie', cat: 'src_flixmomo_movies' },
        { name: 'r47', index: 47, title: 'FlixMomo — مسلسلات', type: 'series', cat: 'src_flixmomo_series' },
        { name: 'r48', index: 48, title: 'Cineby — أفلام', type: 'movie', cat: 'src_cinebymom_movies' },
        { name: 'r49', index: 49, title: 'Cineby — مسلسلات', type: 'series', cat: 'src_cinebymom_series' },
        { name: 'r50', index: 50, title: 'مباريات معادة', type: 'movie', cat: 'src_replaymatch_movies' },
        { name: 'r51', index: 51, title: 'Anime3rb — أنيمي', type: 'series', cat: 'src_anim3rb_series' },
        { name: 'r52', index: 52, title: 'Anime4Up — أنيمي', type: 'series', cat: 'src_anime4up_series' },
        { name: 'r53', index: 53, title: 'Animerco — أنيمي', type: 'series', cat: 'src_animerco_series' },
        { name: 'r54', index: 54, title: 'WitAnime — أنيمي', type: 'series', cat: 'src_witanime_series' },
        { name: 'r55', index: 55, title: 'Anime Phoenix — أنيمي', type: 'series', cat: 'src_animephoenix_series' },
        { name: 'r56', index: 56, title: 'مسرحيات إسماعيل يس', type: 'movie', cat: 'arabic_search_movies', query: 'اسماعيل يس' },
        { name: 'r57', index: 57, title: 'أفلام مصرية', type: 'movie', cat: 'arabic_search_movies', query: 'فيلم مصري' },
        { name: 'r58', index: 58, title: 'أفلام أجنبية — الأشهر', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/top.json' },
        { name: 'r59', index: 59, title: 'مسلسلات أجنبية — الأشهر', type: 'series', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/series/top.json' },
        { name: 'r60', index: 60, title: 'قنوات أفلام', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/categories/movies.m3u' },
        { name: 'r61', index: 61, title: 'قنوات المغرب', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/ma.m3u' },
        { name: 'r62', index: 62, title: 'قنوات مصر', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/eg.m3u' },
        { name: 'r63', index: 63, title: 'قنوات السعودية', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/sa.m3u' },
        { name: 'r64', index: 64, title: 'قنوات الإمارات', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/ae.m3u' },
        { name: 'r65', index: 65, title: 'قنوات الجزائر', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/dz.m3u' },
        { name: 'r66', index: 66, title: 'إذاعات مصر', type: 'channel', kind: 'radio', m3u: 'https://de1.api.radio-browser.info/json/stations/search?countrycode=EG&language=arabic&limit=120&hidebroken=true&order=clickcount&reverse=true' },
        { name: 'r67', index: 67, title: 'إذاعات السعودية', type: 'channel', kind: 'radio', m3u: 'https://de1.api.radio-browser.info/json/stations/search?countrycode=SA&language=arabic&limit=120&hidebroken=true&order=clickcount&reverse=true' },
        { name: 'r68', index: 68, title: 'إذاعات الإمارات', type: 'channel', kind: 'radio', m3u: 'https://de1.api.radio-browser.info/json/stations/search?countrycode=AE&language=arabic&limit=120&hidebroken=true&order=clickcount&reverse=true' }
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

    var M3U_URL = 'https://iptv-org.github.io/iptv/languages/ara.m3u';

    var mem = {};
    var DIAG = [];
    var rowsReady = false;
    var lastLoad = 'لم يجرّب بعد';

    function diag(m) {
        DIAG.push(m);
        if (DIAG.length > 40) DIAG.shift();
        try { if (window.console && console.log) console.log('ar_daily: ' + m); } catch (e) { }
    }
    function diagText() {
        return DIAG.join('\n');
    }

    function sget(k, d) {
        try {
            var v = Lampa.Storage.get(ID + '_' + k, d);
            if (v === undefined || v === null || v === 'undefined' || v === 'null') return d;
            return v;
        } catch (e) { return d; }
    }
    function sset(k, v) {
        try { Lampa.Storage.set(ID + '_' + k, v); } catch (e) { }
    }
    function cacheRead(k) {
        try {
            var raw = sget('cache_' + k, '');
            if (!raw) return null;
            var o = JSON.parse(raw);
            if (!o || !o.t || (Date.now() - o.t) > CACHE_TTL) return null;
            return o.v || null;
        } catch (e) { return null; }
    }
    function cacheWrite(k, v) {
        try { sset('cache_' + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) { }
    }
    function clearCache() {
        for (var i = 0; i < ROWS.length; i++) sset('cache_' + ROWS[i].cat, '');
        mem = {};
        lastLoad = 'تم مسح الكاش';
    }

    function getJSON(url, ok, fail, ms) {
        var x = null;
        var done = false;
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
        var x = null;
        var done = false;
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
        var lines = String(text || '').split('\n');
        var out = [], i, meta, url, name, logo, group, comma, line, j;
        for (i = 0; i < lines.length; i++) {
            line = lines[i].replace(/\r$/, '');
            if (line.indexOf('#EXTINF') !== 0) continue;
            url = '';
            j = i + 1;
            while (j < lines.length && lines[j].indexOf('#') === 0) j++;
            if (j < lines.length) url = String(lines[j]).replace(/\r$/, '').replace(/^\s+|\s+$/g, '');
            if (!/^https?:\/\//i.test(url)) continue;
            logo = '';
            meta = line.match(/tvg-logo="([^"]*)"/i);
            if (meta) logo = meta[1];
            group = '';
            meta = line.match(/group-title="([^"]*)"/i);
            if (meta) group = meta[1];
            comma = line.lastIndexOf(',');
            name = comma >= 0 ? line.slice(comma + 1).replace(/^\s+|\s+$/g, '') : '';
            if (!name) continue;
            out.push({ name: name, logo: logo, group: group, url: url });
            if (out.length >= 400) break;
        }
        return out;
    }

    function cardOfChannel(ch, idx) {
        return {
            id: 'ch' + idx,
            title: ch.name,
            poster: '',
            img: '',
            background_image: '',
            source: SRC,
            method: 'movie',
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
        var date = m.release_date || m.first_air_date || '';
        var isTv = (type === 'series');
        return {
            id: 'tmdb:' + m.id,
            title: title,
            poster: imgUrl(poster, 300),
            img: imgUrl(poster, 300),
            background_image: imgUrl(bg, 780),
            overview: m.overview || '',
            release_date: date,
            vote_average: m.vote_average || 0,
            source: SRC,
            method: isTv ? 'tv' : 'movie',
            ard: { type: 'foreign', id: m.id, name: title, sub: isTv ? 'series' : 'movie' }
        };
    }

    function fetchTmdb(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) {
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        getJSON(tmdbUrl(row, page), function (data) {
            var res = (data && data.results) || [], cards = [], i, c;
            for (i = 0; i < res.length; i++) {
                c = cardOfTmdb(res[i], row.type);
                if (c) cards.push(c);
            }
            mem[key] = cards;
            if (page === 1 && cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, res.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }

    function fetchHistory(row, ok, fail) {
        var hist = [];
        try { hist = Lampa.Storage.get('history', []) || []; } catch (e) { hist = []; }
        var cards = [], i, h, title, poster, bg;
        for (i = 0; i < hist.length && cards.length < 40; i++) {
            h = hist[i] || {};
            title = h.title || h.name || '';
            if (!title) continue;
            poster = h.poster || h.img || '';
            bg = h.background_image || poster;
            cards.push({
                id: 'hist' + i,
                title: title,
                poster: imgUrl(poster, 300),
                img: imgUrl(poster, 300),
                background_image: imgUrl(bg, 600),
                overview: h.overview || '',
                release_date: h.release_date || '',
                vote_average: h.vote_average || 0,
                source: SRC,
                method: h.method === 'tv' ? 'tv' : 'movie',
                ard: { type: 'foreign', id: 'hist' + i, name: title, sub: h.method === 'tv' ? 'series' : 'movie' }
            });
        }
        if (!cards.length) { fail('empty history'); return; }
        ok(cards, cards.length);
    }

    function fetchM3U(url, ok, fail) {
        getText(url, function (text) {
            var list = parseM3U(text);
            if (!list.length) { fail('empty m3u'); return; }
            ok(list);
        }, fail);
    }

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
            id: 'ia:' + doc.identifier,
            title: t,
            poster: imgUrl(img, 300),
            img: imgUrl(img, 300),
            background_image: imgUrl(img, 600),
            overview: '',
            release_date: doc.year ? String(doc.year) : '',
            vote_average: 0,
            source: SRC,
            method: 'movie',
            ard: { type: 'archive', id: doc.identifier, name: t }
        };
    }

    function fetchArchive(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) {
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        getJSON(archiveUrl(row, page), function (data) {
            var docs = (data && data.response && data.response.docs) || [], cards = [], i, c;
            try { rowTotal[rk] = parseInt((data && data.response && data.response.numFound) || 0, 10) || 0; } catch (e0) { }
            for (i = 0; i < docs.length; i++) {
                c = cardOfArchive(docs[i]);
                if (c) cards.push(c);
            }
            mem[key] = cards;
            if (page === 1 && cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, docs.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }

    function playArchive(x, title) {
        Lampa.Noty.show('جارٍ جلب الفيلم من الأرشيف…');
        getJSON('https://archive.org/metadata/' + encodeURIComponent(x.id), function (data) {
            var files = (data && data.files) || [], best = null, i, f, sz;
            for (i = 0; i < files.length; i++) {
                f = files[i];
                if (!f || !f.name) continue;
                if (!/\.mp4$/i.test(f.name)) continue;
                sz = parseInt(f.size, 10) || 0;
                if (sz && sz < 20000000) continue;
                if (sz && sz > 2200000000) continue;
                if (!best || (sz && (!best.sz || sz < best.sz))) best = { name: f.name, sz: sz };
            }
            if (!best) { Lampa.Noty.show('ما لقيتش ملف فيديو فهاد العنصر'); diag('archive: لا mp4 · ' + x.id); return; }
            var u = 'https://archive.org/download/' + encodeURIComponent(x.id) + '/' + encodeURIComponent(best.name);
            diag('archive OK · ' + x.id);
            playList([{ title: title || x.name || '', url: u }], 0);
        }, function () { Lampa.Noty.show('تعذر الاتصال بأرشيف الإنترنت'); diag('archive FAIL · ' + x.id); });
    }

    function cardOfCinemeta(m, rowType) {
        if (!m || !m.id) return null;
        var poster = m.poster || '';
        return {
            id: 'cm:' + m.id,
            title: m.name || '',
            poster: imgUrl(poster, 300),
            img: imgUrl(poster, 300),
            background_image: imgUrl(m.background || poster, 600),
            overview: m.description || '',
            release_date: m.releaseInfo || '',
            vote_average: parseFloat(m.imdbRating) || 0,
            source: SRC,
            method: (rowType === 'series' ? 'tv' : 'movie'),
            ard: { type: 'foreign', id: m.id, name: m.name || '', sub: (rowType === 'series' ? 'series' : 'movie') }
        };
    }

    function fetchCinemeta(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) {
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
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

    function playFromId(id, title, type) {
        getJSON(streamUrl(type || 'movie', id), function (data) {
            var streams = (data && data.streams) || [], list = [], i, st;
            for (i = 0; i < streams.length; i++) {
                st = streams[i];
                if (st && st.url) list.push({ title: (title || '') + (st.name ? ' — ' + st.name : ''), url: st.url });
            }
            if (!list.length) { Lampa.Noty.show('ما لقيتش رابط لهاد الفيلم دابا'); return; }
            list = sortStreams(list);
            if (NEEDS_REF.test(list[0].url)) Lampa.Noty.show('هاد المصدر كيطلب Referer — يمكن ما يخدمش فالتلفاز');
            playList(list, 0);
        }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
    }

    function playForeign(x, title) {
        return;
        var isSeries = (x && x.sub === 'series');
        var url = HOSTS[0] + catalogPath(isSeries ? 'arabic_search_series' : 'arabic_search_movies', isSeries ? 'series' : 'movie', 0, q);
        getJSON(url, function (data) {
            var metas = (data && data.metas) || [], i, m;
            for (i = 0; i < metas.length; i++) {
                m = metas[i];
                if (!m || !m.id) continue;
                playFromId(m.id, (m.name || q), isSeries ? 'series' : 'movie');
                return;
            }
            Lampa.Noty.show('ما لقيتش نسخة عربية لهاد الفيلم');
        }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
    }

    function esc(s) {
        return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function imgUrl(url, w) {
        if (!url) return '';
        var u = String(url);
        if (u.indexOf('wsrv.nl') >= 0) return u;
        if (IMG_BLOCKED.test(u)) return u;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(u.replace(/^https?:\/\//, '')) + '&w=' + (w || 300) + '&output=jpg&q=80';
    }

    function cardOf(m) {
        if (!m || !m.id) return null;
        var poster = imgUrl(m.poster || m.landscapePoster || '', 300);
        var bg = imgUrl(m.background || m.landscapePoster || m.poster || '', 600);
        var card = {
            id: m.id,
            title: m.name || '',
            poster: poster,
            img: poster,
            background_image: bg,
            overview: m.description || '',
            release_date: m.releaseInfo || '',
            vote_average: parseFloat(m.imdbRating) || 0,
            source: SRC,
            method: (m.type === 'series' ? 'tv' : 'movie'),
            ard: { type: m.type || 'movie', id: m.id, name: m.name || '' }
        };
        if (m.type === 'series') {
            card.name = m.name || '';
            card.first_air_date = m.releaseInfo || '';
        }
        if (m.imdb_id) card.imdb_id = m.imdb_id;
        return card;
    }

    function catalogPath(cat, type, skip, query) {
        var q = '';
        if (query) q = 'search=' + encodeURIComponent(query) + (skip ? '&skip=' + skip : '');
        else if (skip) q = 'skip=' + skip;
        return '/catalog/' + encodeURIComponent(type) + '/' + encodeURIComponent(cat) + (q ? '/' + q : '') + '.json';
    }

    function rowKey(row) {
        return row.cat ? (row.cat + (row.query ? '_' + row.query : '')) : row.name;
    }

    function fetchCatalog(row, page, ok, fail) {
        var rk = rowKey(row);
        if (row.kind === 'archive') { fetchArchive(row, page, ok, fail); return; }
        if (row.kind === 'cinemeta') { fetchCinemeta(row, page, ok, fail); return; }
        if (row.kind === 'tmdb') { fetchTmdb(row, page, ok, fail); return; }
        if (row.kind === 'history') { fetchHistory(row, ok, fail); return; }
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
        var skip = (page - 1) * PAGE;
        var i = 0;
        function attempt() {
            if (i >= HOSTS.length) { fail('all hosts'); return; }
            var host = HOSTS[i];
            var url = host + catalogPath(row.cat, row.type, (i === 0 ? skip : 0), row.query);
            getJSON(url, function (data) {
                var metas = (data && data.metas) || [], cards = [], k, c;
                for (k = 0; k < metas.length; k++) {
                    c = cardOf(metas[k]);
                    if (c) cards.push(c);
                }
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
        for (var i = 0; i < ROWS.length; i++) {
            if ((ROWS[i].cat || ROWS[i].name) === cat) return ROWS[i];
        }
        return null;
    }

    function fetchRowPages(row, pages, ok, fail) {
        var all = [];
        var page = 1;
        function next() {
            if (page > pages) {
                ok(all, all.length);
                prefetch(row, page);
                return;
            }
            fetchCatalog(row, page, function (cards) {
                if (cards && cards.length) all = all.concat(cards);
                if (!cards || !cards.length) { ok(all, all.length); return; }
                page = page + 1;
                next();
            }, function () {
                if (all.length) { ok(all, all.length); return; }
                fail('pages');
            });
        }
        next();
    }

    function prefetch(row, page) {
        if (page > ROW_PAGES + 3) return;
        fetchCatalog(row, page, function (cards) {
            if (cards && cards.length) prefetch(row, page + 1);
        }, function () { });
    }

    function emptyCard(r) {
        return {
            id: 'empty_' + r.name,
            title: (r.kind === 'history' ? r.title + ' — ما بديتيش شي حاجة' : r.title + ' — تعذر التحميل دابا'),
            poster: '',
            img: '',
            background_image: '',
            overview: 'دوس على «المزيد» باش تعاود تجرب',
            source: SRC,
            method: 'movie',
            ard: { type: 'none', id: r.name, name: r.title }
        };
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
                poster: imgUrl(it.p, 300),
                img: imgUrl(it.p, 300),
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

    function rowData(r, cards) {
        var list = (cards && cards.length) ? cards : fallbackCards(r);
        if (!list.length) list = [emptyCard(r)];
        return {
            title: r.title,
            results: list,
            url: 'ard:' + (r.cat || r.name),
            source: SRC,
            total_pages: 2
        };
    }

    function mainRows() {
        var out = [], i;
        for (i = 0; i < ROWS.length; i++) if (ROWS[i].main) out.push(ROWS[i]);
        return out;
    }

    function instantCards(r) {
        if (r.kind === 'history') {
            var hist = [];
            try { fetchHistory(r, function (cards) { hist = cards; }, function () { }); } catch (e) { hist = []; }
            return hist;
        }
        var cached = null;
        try { cached = cacheRead(rowKey(r)); } catch (e) { cached = null; }
        if (cached && cached.length) return cached;
        return fallbackCards(r);
    }

    function buildMain(done) {
        var rows = mainRows(), lines = [], i;
        for (i = 0; i < rows.length; i++) {
            try { lines.push(rowData(rows[i], instantCards(rows[i]))); } catch (e) { }
        }
        done(lines);
        setTimeout(function () { refreshRows(rows); }, 1500);
    }

    var refreshStarted = false;
    function refreshRows(rows) {
        if (refreshStarted) return;
        refreshStarted = true;
        var i = 0;
        function step() {
            if (i >= rows.length) return;
            var r = rows[i++];
            try {
                fetchCatalog(r, 1, function () { setTimeout(step, 400); }, function () { setTimeout(step, 400); });
            } catch (e) { setTimeout(step, 400); }
        }
        step();
    }

    var mainApiReady = false;
    function patchMainApi() {
        var Api = (window.Lampa && Lampa.Api) ? Lampa.Api : null;
        if (!Api || typeof Api.main !== 'function') return false;
        if (mainApiReady) return true;
        Api.main = function (object, complete, error) {
            try {
                buildMain(function (lines) {
                    var arr = lines;
                    try { arr.results = lines.slice(0); } catch (e) { }
                    if (complete) complete(arr);
                });
            } catch (e) { if (error) error(); }
        };
        mainApiReady = true;
        diag('الرئيسية من الإضافة: ' + mainRows().length + ' صفوف');
        return true;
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
                    function finish(cards) {
                        if (sent) return;
                        sent = true;
                        done(rowData(r, cards));
                    }
                    try {
                        fetchRowPages(r, ROW_PAGES, function (cards) { finish(cards); }, function () { finish(null); });
                    } catch (e) { finish(null); }
                };
            }
        });
    }

    function addMoreRow() {
        Lampa.ContentRows.add({
            name: 'ard_more',
            title: 'مصادر أخرى',
            index: 90,
            screen: ['main'],
            call: function () {
                return function (done) {
                    done({
                        title: 'مصادر أخرى',
                        results: [{
                            id: 'more',
                            title: 'كل المصادر (' + (ROWS.length - 12) + ')',
                            poster: '',
                            img: '',
                            background_image: '',
                            source: SRC,
                            method: 'movie',
                            ard: { type: 'more', id: 'more', name: 'كل المصادر' }
                        }],
                        url: 'ard:more',
                        source: SRC
                    });
                };
            }
        });
    }

    var rowsRegistered = 0;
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
        rowsRegistered = n;
        rowsReady = true;
        diag('تم تسجيل ' + n + ' صفوف من ' + ROWS.length);
        return true;
    }

    function fixVideo() {
        var n = 0;
        var iv = setInterval(function () {
            n++;
            try {
                var vs = document.querySelectorAll('video');
                for (var i = 0; i < vs.length; i++) {
                    var v = vs[i];
                    if (v.getAttribute && v.getAttribute('crossorigin') !== null) {
                        var u = v.currentSrc || v.src;
                        v.removeAttribute('crossorigin');
                        if (u) {
                            v.src = u;
                            try { v.load(); } catch (e) { }
                            try { v.play(); } catch (e2) { }
                        }
                    }
                }
            } catch (e) { }
            if (n > 25) clearInterval(iv);
        }, 400);
    }

    function playList(list, idx) {
        var item = list[idx] || list[0];
        if (!item) return;
        try {
            if (list.length > 1 && Lampa.Player.playlist) Lampa.Player.playlist(list);
            Lampa.Player.play(item);
        } catch (e) {
            try { Lampa.Player.play(item.url); } catch (e2) { }
        }
        fixVideo();
    }

    var NEEDS_REF = /(myseed\.sbs|latencywriter|cdnknab|2505\.cdn\.makeup)/i;

    function sortStreams(list) {
        var good = [], bad = [], i;
        for (i = 0; i < list.length; i++) {
            if (NEEDS_REF.test(list[i].url)) bad.push(list[i]);
            else good.push(list[i]);
        }
        return good.concat(bad);
    }

    function streamUrl(type, id) {
        return HOSTS[0] + '/stream/' + encodeURIComponent(type) + '/' + encodeURIComponent(id) + '.json';
    }

    function playFilm(x, title) {
        if (x && x.type === 'more') { openMore(); return; }
        if (x && x.type === 'archive' && x.id) { playArchive(x, title); return; }
        if (x && x.type === 'foreign') { return; }
        if (x && x.type === 'channel' && x.url) {
            playList([{ title: title || x.name || '', url: x.url }], 0);
            return;
        }
        Lampa.Noty.show('جارٍ البحث على رابط…');
        getJSON(streamUrl('movie', x.id), function (data) {
            var streams = (data && data.streams) || [];
            var list = [], i, s;
            for (i = 0; i < streams.length; i++) {
                s = streams[i];
                if (s && s.url) list.push({ title: (title || x.name || '') + (s.name ? ' — ' + s.name : ''), url: s.url });
            }
            if (!list.length) { Lampa.Noty.show('ما لقيتش رابط لهاد الفيلم دابا'); diag('لا رابط: ' + x.id); return; }
            list = sortStreams(list);
            if (NEEDS_REF.test(list[0].url)) Lampa.Noty.show('هاد المصدر كيطلب Referer — يمكن ما يخدمش فالتلفاز');
            playList(list, 0);
        }, function (e) { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); diag('فشل جلب الرابط: ' + e); });
    }

    function openEpisodes(x, title) {
        Lampa.Noty.show('جارٍ جلب الحلقات…');
        getJSON(HOSTS[0] + '/meta/series/' + encodeURIComponent(x.id) + '.json', function (data) {
            var vids = (data && data.meta && data.meta.videos) || [];
            if (!vids.length) { Lampa.Noty.show('ما لقيتش حلقات'); return; }
            var items = [], i, v;
            for (i = 0; i < vids.length; i++) {
                v = vids[i];
                items.push({
                    title: (v.title || ('الحلقة ' + (v.episode || i + 1))) + ' · الموسم ' + (v.season || 1) + ' · الحلقة ' + (v.episode || i + 1),
                    _id: v.id
                });
            }
            Lampa.Select.show({
                title: title || x.name || 'الحلقات',
                items: items,
                onSelect: function (a) {
                    var id = a && a._id;
                    if (!id) return;
                    Lampa.Noty.show('جارٍ البحث على رابط…');
                    getJSON(streamUrl('series', id), function (sd) {
                        var streams = (sd && sd.streams) || [], list = [], k, s;
                        for (k = 0; k < streams.length; k++) {
                            s = streams[k];
                            if (s && s.url) list.push({ title: (a.title || '') + (s.name ? ' — ' + s.name : ''), url: s.url });
                        }
                        if (!list.length) { Lampa.Noty.show('ما لقيتش رابط لهاد الحلقة دابا'); return; }
                        list = sortStreams(list);
                        if (NEEDS_REF.test(list[0].url)) Lampa.Noty.show('هاد المصدر كيطلب Referer — يمكن ما يخدمش فالتلفاز');
                        playList(list, 0);
                    }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
                },
                onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
            });
        }, function () { Lampa.Noty.show('تعذر جلب الحلقات'); });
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
                try {
                    Lampa.Activity.push({
                        url: 'ard:' + a._cat,
                        title: a.title,
                        component: 'category_full',
                        source: SRC,
                        page: 1
                    });
                } catch (e) { Lampa.Noty.show('تعذر فتح المصدر'); }
            },
            onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
        });
    }

    var rowsPatched = false;
    function isOurs(line) {
        return String((line && line.url) || '').indexOf('ard:') === 0;
    }
    function filterLines(data) {
        try {
            if (!data) return data;
            var list = null;
            if (typeof data.length === 'number') list = data;
            else if (data.results && typeof data.results.length === 'number') list = data.results;
            if (!list || !list.length) return data;
            var out = [], ours = 0, i;
            for (i = 0; i < list.length; i++) {
                if (isOurs(list[i])) { ours = ours + 1; out.push(list[i]); }
            }
            if (!ours) return data;
            if (list === data) return out;
            data.results = out;
            return data;
        } catch (e) { return data; }
    }
    function hideTmdbRows() {
        var Api = (window.Lampa && Lampa.Api) ? Lampa.Api : null;
        if (!Api) return false;
        var ok = true, i, src;
        var names = ['tmdb', 'cub'];
        if (Api.sources) {
            for (i = 0; i < names.length; i++) {
                src = Api.sources[names[i]];
                if (!src || typeof src.main !== 'function' || src.__ardMain) continue;
                (function (s) {
                    var orig = s.main;
                    s.main = function (params, complete, error) {
                        var wrapped = function (data) { if (complete) complete(filterLines(data)); };
                        try { return orig.call(s, params, wrapped, error); } catch (e) { if (error) error(); }
                    };
                    s.__ardMain = true;
                })(src);
                diag('تم تعطيل صفوف ' + names[i]);
            }
        } else { ok = false; }
        if (typeof Api.partNext === 'function' && !Api.__ardPartNext) {
            var origNext = Api.partNext;
            Api.partNext = function (parts, limit, loaded, empty) {
                try {
                    if (parts && parts.length) {
                        var keep = [], ours = 0, j, p, n;
                        for (j = 0; j < parts.length; j++) {
                            p = parts[j];
                            if (!p) continue;
                            n = p.row_name;
                            if (n && /^(tmdb_|cub_)/.test(n)) continue;
                            if (!n && typeof p === 'function') continue;
                            if (n && /^r\d+$/.test(n)) ours = ours + 1;
                            keep.push(p);
                        }
                        if (ours > 0 && keep.length) {
                            parts.length = 0;
                            for (j = 0; j < keep.length; j++) parts.push(keep[j]);
                        }
                    }
                } catch (e) { }
                return origNext.call(Api, parts, 100, loaded, empty);
            };
            Api.__ardPartNext = true;
            diag('تم تعطيل صفوف TMDB');
        }
        rowsPatched = (Api.sources && Api.sources.tmdb && Api.sources.tmdb.__ardMain) ? true : rowsPatched;
        return ok;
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
                    id: card.id,
                    title: card.title || a.name || '',
                    original_title: card.title || a.name || '',
                    source: SRC,
                    method: a.type === 'series' ? 'tv' : 'movie',
                    poster: card.poster || '',
                    img: card.img || card.poster || '',
                    background_image: card.background_image || card.poster || '',
                    overview: card.overview || '',
                    release_date: card.release_date || '',
                    vote_average: card.vote_average || 0,
                    production_countries: [],
                    production_companies: [],
                    spoken_languages: [],
                    genres: [],
                    keywords: { keywords: [] },
                    credits: { cast: [], crew: [] },
                    videos: { results: [] },
                    images: { backdrops: [], posters: [] },
                    budget: 0,
                    revenue: 0,
                    vote_count: 0,
                    runtime: 0,
                    tagline: '',
                    original_language: '',
                    popularity: 0,
                    adult: false,
                    ard: a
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
                if (row.kind === 'history') { done({ results: [], page: page, total_pages: 1 }); return; }
                var seen = listSeen[cat];
                if (!seen || page <= 1) { seen = {}; listSeen[cat] = seen; }
                function clean(cards) {
                    var out = [], i, c;
                    for (i = 0; i < (cards || []).length; i++) {
                        c = cards[i];
                        if (!c || !c.id) continue;
                        if (seen[c.id]) continue;
                        seen[c.id] = 1;
                        out.push(c);
                    }
                    return out;
                }
                function pagesFor(cards) {
                    var rk = rowKey(row);
                    var found = rowTotal[rk] || 0;
                    if (found > 0) return Math.max(1, Math.ceil(found / PAGE));
                    return ((cards || []).length >= 10) ? LIST_PAGES : 1;
                }
                function stop() {
                    try { if (params) params.page = 999999; } catch (e) { }
                }
                function fail() {
                    stop();
                    done({ results: [], page: page, total_pages: page });
                }
                if (row.type === 'channel') {
                    fetchCatalog(row, 1, function (all) {
                        var list = all || [];
                        var from = (page - 1) * PAGE;
                        var slice = list.slice(from, from + PAGE);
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
            search: function (p, done) { done({ results: [] }); },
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
        installFullHook();
        return true;
    }

    var hookReady = false;
    function installFullHook() {
        if (hookReady || !Lampa.Listener || !Lampa.Listener.follow) return;
        hookReady = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { diag('خطأ فالكارت: ' + (err && err.message)); }
        });
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var a = movie.ard || (e.object && e.object.card && e.object.card.ard);
        if (!a || !a.id) return;
        if (a.type === 'foreign' || a.type === 'none') return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--ardaily').remove();
        var label = a.type === 'more' ? 'افتح' : (a.type === 'series' ? 'الحلقات' : 'شغل');
        var btn = $('<div class="full-start__button selector view--ardaily"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>' + label + '</span></div>');
        btn.on('hover:enter', function () {
            if (a.type === 'more') openMore();
            else if (a.type === 'series') openEpisodes(a, movie.title || movie.name);
            else playFilm(a, movie.title || movie.name);
        });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    window.__ARD = { ROWS: ROWS, fetchCatalog: fetchCatalog, mem: mem, diag: DIAG, diagText: diagText, playFilm: playFilm, openEpisodes: openEpisodes };

    function showDiag() {
        var text = diagText();
        try {
            Lampa.Modal.open({
                title: 'تشخيص الإضافة',
                size: 'medium',
                html: $('<div style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:0.9em;line-height:1.5"></div>').text(text || 'لا شيء'),
                onBack: function () { Lampa.Modal.close(); Lampa.Controller.toggle('settings_component'); }
            });
        } catch (e) {
            Lampa.Noty.show(text.slice(0, 200));
        }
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
                diag('github: OK · ' + ((d2 && d2.metas) || []).length + ' items');
                showDiag();
            }, function (e2) { diag('github: FAIL ' + e2); showDiag(); });
        }, function (e) {
            diag('worker: FAIL ' + e);
            getJSON(HOSTS[1] + '/catalog/movie/arabic_latest_movies.json', function (d2) {
                diag('github: OK · ' + ((d2 && d2.metas) || []).length + ' items');
                showDiag();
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
            onRender: function (row) {
                try {
                    var d = row.find('.settings-param__descr');
                    if (d.length) d.text(lastLoad + ' — ' + (diagText() || 'بلا معلومات').slice(-300));
                } catch (e) { }
            }
        });
        addParam({
            name: 'allsources', type: 'static', title: 'كل المصادر', description: 'كيفتح لائحة فيها كل الكتالوغات و القنوات و الإذاعات',
            onRender: function (row) { row.on('hover:enter', function () { openMore(); }); }
        });
        addParam({
            name: 'diag', type: 'static', title: 'تشخيص', description: 'كيشوف واش كل شي خدام و كيبين النتيجة',
            onRender: function (row) { row.on('hover:enter', function () { runDiag(); }); }
        });
        addParam({
            name: 'refresh', type: 'static', title: 'تحديث دابا', description: 'كيمسح الكاش و كيجيب أحدث الأفلام من جديد',
            onRender: function (row) {
                row.on('hover:enter', function () {
                    clearCache();
                    Lampa.Noty.show('تم المسح. سد لامبا و عاود حلها باش تجيب الجديد.');
                });
            }
        });
    }

    var earlyDone = false;
    function bootEarly() {
        if (earlyDone) return true;
        if (!window.Lampa || !Lampa.Storage) return false;
        registerSource();
        hideTmdbRows();
        patchMainApi();
        if (!addRows()) return false;
        earlyDone = true;
        try { window.__ARD_READY = true; } catch (e) { }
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
        if ((rowsPatched && mainApiReady) || patchTries > 150) { clearInterval(patchTimer); return; }
        try { hideTmdbRows(); } catch (e) { }
        try { patchMainApi(); } catch (e2) { }
    }, 200);

    if (window.appready) init();
    else Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
})();
