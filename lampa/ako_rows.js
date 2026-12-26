/*!
 * Lampa: AKO rows — adds 15 Arabic rows from AKO Arabic Sources (akotv.sweenyxq.me)
 * Loaded after ar_daily_core.js; pushes rows into window.__ARD.ROWS.
 */
(function () {
    'use strict';
    if (window.__AKO_ROWS_ADDED) return;

    var BASE = 'https://akotv.sweenyxq.me/catalog/';
    var AKO = [
        { name: 'r90', index: 90, title: 'Akwam — أفلام عربية', type: 'movie', cat: 'akwam-arabic-movies' },
        { name: 'r91', index: 91, title: 'Akwam — مسلسلات عربية', type: 'series', cat: 'akwam-arabic-series' },
        { name: 'r92', index: 92, title: 'ShoofVod — أفلام عربية', type: 'movie', cat: 'shoofvod-movies' },
        { name: 'r93', index: 93, title: 'ShoofVod — مسلسلات عربية', type: 'series', cat: 'shoofvod-series' },
        { name: 'r94', index: 94, title: 'TopCinema — أفلام', type: 'movie', cat: 'topcinema-movies' },
        { name: 'r95', index: 95, title: 'TopCinema — مسلسلات', type: 'series', cat: 'topcinema-series' },
        { name: 'r96', index: 96, title: 'VidiPlay — أفلام عربية', type: 'movie', cat: 'vidiplay-arabic-movies' },
        { name: 'r97', index: 97, title: 'VidiPlay — مسلسلات عربية', type: 'series', cat: 'vidiplay-arabic-series' },
        { name: 'r98', index: 98, title: 'MovieBox — أفلام عربية', type: 'movie', cat: 'moviebox-movies' },
        { name: 'r99', index: 99, title: 'MovieBox — مسلسلات عربية', type: 'series', cat: 'moviebox-series' },
        { name: 'r100', index: 100, title: 'TXCima — أفلام عربية', type: 'movie', cat: 'txcima-arabic-movies' },
        { name: 'r101', index: 101, title: 'QFilm — أفلام عربية', type: 'movie', cat: 'qfilm-arabic-movies' },
        { name: 'r102', index: 102, title: 'QFilm — مسلسلات', type: 'series', cat: 'qfilm-series' },
        { name: 'r103', index: 103, title: 'ArabFleex — أفلام', type: 'movie', cat: 'arabfleex-movies' },
        { name: 'r104', index: 104, title: 'ArabFleex — مسلسلات', type: 'series', cat: 'arabfleex-series' }
    ];

    function addRows() {
        if (!window.__ARD || !window.__ARD.ROWS) return false;
        if (window.__AKO_ROWS_ADDED) return true;
        var ROWS = window.__ARD.ROWS, i, j, r, exists;
        for (i = 0; i < AKO.length; i++) {
            r = AKO[i];
            exists = false;
            for (j = 0; j < ROWS.length; j++) {
                if (ROWS[j] && (ROWS[j].name === r.name || ROWS[j].cat === r.cat)) { exists = true; break; }
            }
            if (exists) continue;
            ROWS.push({
                name: r.name,
                index: r.index,
                title: r.title,
                type: r.type,
                kind: 'cinemeta',
                m3u: BASE + r.type + '/' + r.cat + '.json',
                main: 1
            });
        }
        window.__AKO_ROWS_ADDED = true;
        return true;
    }

    var tries = 0;
    var iv = setInterval(function () {
        tries = tries + 1;
        if (addRows()) { clearInterval(iv); return; }
        if (tries > 100) clearInterval(iv);
    }, 100);
})();
