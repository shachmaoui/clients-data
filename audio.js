/**
 * Lampa: choose the audio track by language - Arabic, then French, then English.
 *
 * If the film has fewer than two audio tracks, or none of those languages is there,
 * it does nothing at all and leaves whatever Lampa chose.
 *
 * Works on Tizen (AVPlay <object>) and on the inner player: both expose audioTracks,
 * and enabling an entry selects it (AVPlay: setSelectTrack('AUDIO', index)).
 * Plain ES5, no dependencies, no UI.
 */
(function () {
    'use strict';

    if (!window.document) return;
    if (window.__audioLangLoaded) return;
    window.__audioLangLoaded = true;

    var ORDER = ['ar', 'fr', 'en'];
    var POLL_MS = 800;
    var GIVE_UP_MS = 20000;

    var session = { key: '', done: false, started: 0 };

    function log() {
        try { console.log.apply(console, ['[AUDIO]'].concat([].slice.call(arguments))); } catch (e) {}
    }

    function norm(lang) {
        var value = String(lang || '').toLowerCase().trim().replace(/_/g, '-');
        if (!value) return '';
        var main = value.split('-')[0];

        if (main === 'ar' || main === 'ara' || value.indexOf('arab') === 0) return 'ar';
        if (main === 'fr' || main === 'fra' || main === 'fre' || value.indexOf('fren') === 0 || value.indexOf('fran') === 0) return 'fr';
        if (main === 'en' || main === 'eng' || value.indexOf('engl') === 0) return 'en';
        return main;
    }

    function trackList() {
        var video = null;
        try { video = window.Lampa.PlayerVideo.video(); } catch (e) {}
        if (!video) return [];

        var raw = null;
        try { raw = video.audioTracks; } catch (e) { return []; }
        if (!raw || !raw.length) return [];

        var list = [];
        for (var i = 0; i < raw.length; i++) {
            if (raw[i]) list.push(raw[i]);
        }
        return list;
    }

    function pick(list) {
        for (var k = 0; k < ORDER.length; k++) {
            for (var i = 0; i < list.length; i++) {
                if (norm(list[i].language) === ORDER[k]) return list[i];
            }
        }
        return null;
    }

    function playing() {
        var video = null;
        try { video = window.Lampa.PlayerVideo.video(); } catch (e) {}
        if (!video) return false;
        try { return typeof video.currentTime === 'number' && video.currentTime > 0; } catch (e) { return false; }
    }

    function sourceHasVoiceovers() {
        try {
            var data = window.Lampa.Player.playdata();
            return Boolean(data && data.voiceovers && data.voiceovers.length);
        } catch (e) { return false; }
    }

    function step() {
        var opened = false;
        try { opened = window.Lampa.Player.opened(); } catch (e) {}

        if (!opened) {
            session.key = '';
            session.done = false;
            return;
        }

        if (session.done) return;

        var data = null;
        try { data = window.Lampa.Player.playdata(); } catch (e) {}
        var key = String((data && (data.url || data.title)) || '');
        if (key !== session.key) {
            session.key = key;
            session.done = false;
            session.started = Date.now();
        }

        if (Date.now() - session.started > GIVE_UP_MS) {
            session.done = true;
            return;
        }

        if (!playing()) return;

        /* the source brings its own list of dubbings: that is its business, not ours */
        if (sourceHasVoiceovers()) {
            session.done = true;
            log('source has voiceovers, leaving the track alone');
            return;
        }

        var list = trackList();

        if (list.length < 2) {
            /* one track or none: nothing to choose */
            session.done = true;
            return;
        }

        var target = pick(list);
        session.done = true;

        if (!target) {
            log('no ar/fr/en track among', list.length, 'tracks');
            return;
        }

        try {
            target.enabled = true;
            log('selected track', target.index, norm(target.language));
        } catch (e) {
            log('could not select the track', e && e.message);
        }
    }

    function boot() {
        if (!window.Lampa || !window.Lampa.Player || !window.Lampa.Player.listener
            || !window.Lampa.PlayerVideo || !window.Lampa.PlayerVideo.video) {
            return setTimeout(boot, 300);
        }

        setInterval(step, POLL_MS);

        try {
            window.Lampa.Player.listener.follow('ready', function () {
                session.key = '';
                session.done = false;
            });
        } catch (e) {}

        try {
            window.Lampa.Player.listener.follow('destroy', function () {
                session.key = '';
                session.done = false;
            });
        } catch (e) {}

        log('plugin ready');
    }

    boot();
})();
