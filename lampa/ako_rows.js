/*!
 * Lampa: AKO rows — removed.
 * The 15 AKO rows (r90-r104: Akwam, ShoofVod, TopCinema, VidiPlay, MovieBox,
 * TXCima, QFilm, ArabFleex) returned nothing (one grey card each), so they were
 * dropped. This file stays as a no-op so an old loader/cache that still asks
 * for it loads nothing instead of failing.
 */
(function () {
    'use strict';
    window.__AKO_ROWS_ADDED = true;
})();
