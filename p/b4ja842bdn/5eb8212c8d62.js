/**
 * Lampa: choose the audio track by language - Arabic first, then French, then English.
 *
 * Rules:
 *  - at every playback start it looks at the audio tracks of the file;
 *  - if one of ar / fr / en is there, it selects the first one in that order;
 *  - if none of them is there, or the file has fewer than two tracks, it does nothing
 *    and leaves whatever Lampa chose;
 *  - after its choice it checks for a few seconds that nothing put the track back
 *    (Lampa restores a track number, the build's own track memory restores a language),
 *    and sets it again; after that it never touches the track again, so a choice made
 *    by hand in the player panel stays.
 *
 * Works on Tizen (AVPlay <object>: audioTracks[i].enabled = true -> setSelectTrack('AUDIO', i))
 * and on the inner player (native audioTracks). Plain ES5, no dependencies, no UI.
 */
(function () {
    'use strict';

    if (!window.document) return;
    if (window.__audioLangLoaded) return;
    window.__audioLangLoaded = true;

    var ORDER = ['ar', 'fr', 'en'];
    var POLL_MS = 600;        // how often we look at the player
    var GIVE_UP_MS = 25000;   // no tracks at all for that long - stop looking
    var SETTLE_MS = 4000;     // after our choice, re-check it for this long
    var MAX_SETS = 4;         // and set it at most this many times
    var PLAYING = 0.2;        // seconds of playback before we touch the track

    var session = { key: '', pick: null, sets: 0, lastSet: 0, done: false, t0: 0, tracks0: 0 };

    function log() {
        try { console.log.apply(console, ['[AUDIO]'].concat([].slice.call(arguments))); } catch (e) {}
    }

    /* 'ara', 'ar-MA', 'Arabic', 'arabic (egypt)' -> 'ar'; 'fre', 'fra-FR', 'français' -> 'fr';
       'eng', 'en-US', 'English' -> 'en'. Anything else keeps its main subtag, so 'rus' stays 'rus'. */
    function norm(lang) {
        var value = String(lang || '').toLowerCase().replace(/_/g, '-').replace(/^\s+|\s+$/g, '');
        if (!value) return '';
        var main = value.split('-')[0].split(' ')[0];
        if (main === 'ar' || main === 'ara' || /^arab/.test(value)) return 'ar';
        if (main === 'fr' || main === 'fra' || main === 'fre' || /^fren/.test(value) || /^fran/.test(value)) return 'fr';
        if (main === 'en' || main === 'eng' || /^engl/.test(value)) return 'en';
        return main;
    }

    function langOf(track) {
        if (!track) return '';
        var extra = track.extra || {};
        return track.language || extra.language || extra.track_lang || track.lang || track.label || track.name || '';
    }

    function video() {
        try { return window.Lampa.PlayerVideo.video(); } catch (e) { return null; }
    }

    function trackList() {
        var v = video();
        if (!v) return [];
        var raw = null;
        try { raw = v.audioTracks; } catch (e) { return []; }
        if (!raw || !raw.length) return [];
        var list = [];
        for (var i = 0; i < raw.length; i++) if (raw[i]) list.push(raw[i]);
        return list;
    }

    function pick(list) {
        for (var k = 0; k < ORDER.length; k++) {
            for (var i = 0; i < list.length; i++) {
                if (norm(langOf(list[i])) === ORDER[k]) return list[i];
            }
        }
        return null;
    }

    function playing() {
        var v = video();
        if (!v) return false;
        try { return typeof v.currentTime === 'number' && v.currentTime > PLAYING; } catch (e) { return false; }
    }

    /* which audio track AVPlay is really playing now (the wrapper's enabled flag is write-only) */
    function currentIndex() {
        try {
            if (!window.webapis || !window.webapis.avplay || !window.webapis.avplay.getCurrentStreamInfo) return null;
            var info = window.webapis.avplay.getCurrentStreamInfo() || [];
            for (var i = 0; i < info.length; i++) {
                if (info[i] && info[i].type === 'AUDIO') return parseInt(info[i].index, 10);
            }
        } catch (e) {}
        return null;
    }

    function reset() {
        session.key = '';
        session.pick = null;
        session.sets = 0;
        session.lastSet = 0;
        session.done = false;
        session.t0 = 0;
        session.tracks0 = 0;
    }

    function step() {
        var opened = false;
        try { opened = window.Lampa.Player.opened(); } catch (e) {}

        if (!opened) { reset(); return; }

        var data = null;
        try { data = window.Lampa.Player.playdata(); } catch (e) {}
        var key = String((data && (data.url || data.title)) || '');

        if (key !== session.key) {          // new film or new episode
            reset();
            session.key = key;
        }

        if (session.done) return;

        var now = Date.now();
        if (!session.t0) session.t0 = now;

        var list = trackList();
        if (list.length < 2) {              // nothing to choose (yet)
            if (now - session.t0 > GIVE_UP_MS) session.done = true;
            return;
        }

        if (!session.tracks0) session.tracks0 = now;

        if (!session.pick) {
            var target = pick(list);
            if (!target) {
                log('no ar/fr/en among', list.length, 'tracks:', list.map(langOf).join(','));
                session.done = true;
                return;
            }
            session.pick = target;
            log('picked', norm(langOf(target)), '#' + target.index);
        }

        if (!playing()) return;             // AVPlay refuses a track change before playback

        var cur = currentIndex();
        var settled = now - session.tracks0 > SETTLE_MS;

        if (cur !== null && cur === session.pick.index) {
            if (settled) {
                log('on', norm(langOf(session.pick)), '#' + session.pick.index);
                session.done = true;
            }
            return;                          // right track, but keep an eye on it for a moment
        }

        if (cur === null && session.sets) {  // cannot see the current track: one set, then trust it
            session.done = true;
            return;
        }

        if (session.sets >= MAX_SETS || (session.sets && now - session.lastSet > SETTLE_MS)) {
            session.done = true;
            return;
        }

        try {
            session.pick.enabled = true;
            session.sets++;
            session.lastSet = now;
            log('set', norm(langOf(session.pick)), '#' + session.pick.index, 'try', session.sets);
        } catch (e) {
            log('could not set the track:', e && e.message);
            session.done = true;
        }
    }

    function boot() {
        if (!window.Lampa || !window.Lampa.Player || !window.Lampa.Player.listener
            || !window.Lampa.PlayerVideo || !window.Lampa.PlayerVideo.video) {
            return setTimeout(boot, 300);
        }

        setInterval(step, POLL_MS);

        /* the player tells us the moment the track list is ready - react at once, not on the next tick */
        try {
            window.Lampa.PlayerVideo.listener.follow('tracks', function () {
                session.pick = null;
                session.sets = 0;
                session.lastSet = 0;
                session.done = false;
                session.t0 = Date.now();
                session.tracks0 = 0;
                step();
            });
        } catch (e) {}

        try {
            window.Lampa.Player.listener.follow('ready', function () {
                session.pick = null;
                session.sets = 0;
                session.lastSet = 0;
                session.done = false;
                session.t0 = Date.now();
                session.tracks0 = 0;
            });
        } catch (e) {}

        try {
            window.Lampa.Player.listener.follow('destroy', reset);
        } catch (e) {}

        window.__audioLang = { norm: norm, order: ORDER.slice(), state: session };
        log('plugin ready');
    }

    boot();
})();
