/*
 * SaidTV runtime — the app's opening, carried by the live pack.
 *
 * This runs on every entry into the app, whatever package the TV has installed, so the greeting and the photo do
 * not depend on an install any more. It does three things and nothing else:
 *
 *   1. covers the app with the photo and plays the greeting clip over it, to its end;
 *   2. reveals the app when the clip ends, or after a short guard if the clip cannot play;
 *   3. keeps the side menu open and the splash opaque.
 *
 * If the clip or the photo cannot be fetched, the app still opens: the cover is removed on the guard and nothing
 * is left on screen. No errors, no black screen, no network message.
 *
 * ES5 only: this runs on the TV's old Chromium.
 */
(function () {
    'use strict';

    var RELAY = 'https://saidtv-relay.bouleluc3.workers.dev';
    function keyNow() {
        var k = '';
        try { if (window.HadriNative && window.HadriNative.getKey) k = String(window.HadriNative.getKey() || ''); } catch (e) { }
        if (!k) { try { k = window.localStorage.getItem('saidtv_relay_key') || ''; } catch (e2) { } }
        k = String(k || '').toLowerCase();
        return /^[0-9a-f]{40}$/.test(k) ? k : '';
    }
    var KEY = keyNow();
    var HOST = KEY ? (RELAY + '/s/' + KEY + '/') : '';
    var INTRO = HOST ? HOST + 'saidtv-intro.mp4' : '';
    var PHOTO = HOST ? HOST + 'saidtv-splash.jpg' : '';
    var GUARD = 12000;          /* the clip is 4.4 s; this only exists for a clip that never reports its end */

    function pinMenu() {
        try {
            var tv = (window.innerWidth || 0) >= 960 || /Tizen|SmartTV|Web0S|CrOS/i.test(navigator.userAgent || '');
            if (!tv) return;
            var b = document.body;
            if (!b) return;
            if (b.className.indexOf('menu--always') < 0) b.classList.add('menu--always');
            if (b.className.indexOf('menu--open') < 0) b.classList.add('menu--open');
        } catch (e) { }
    }

    function opaqueSplash() {
        try {
            if (document.getElementById('saidtv-runtime-style')) return;
            var st = document.createElement('style');
            st.id = 'saidtv-runtime-style';
            st.textContent = '#hadri-splash{background:#0c0d0e !important}' +
                '#hadri-splash::before{opacity:1 !important}' +
                '#hadri-intro{opacity:1 !important}';
            document.head.appendChild(st);
        } catch (e) { }
    }

    function opening() {
        if (!INTRO) return;                       /* no key: no cover, no clip — the app opens straight away */
        /* A package that already plays the clip itself (1.0.4 and later) owns this; nothing is doubled. */
        if (document.getElementById('hadri-intro')) return;
        /* a second entry in the same launch (an in-app update reload, for one) must not greet him again */
        try {
            var g = JSON.parse(sessionStorage.getItem('saidtv_greet_v1') || 'null');
            if (g && (Date.now() - g.t) < 120000) return;
            sessionStorage.setItem('saidtv_greet_v1', JSON.stringify({ t: Date.now() }));
        } catch (e0) { }

        var cover = document.createElement('div');
        cover.id = 'saidtv-cover';
        cover.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:100000;background:#0c0d0e ' +
            'url(' + PHOTO + ') center center / cover no-repeat';

        var v = document.createElement('video');
        v.id = 'saidtv-greeting';
        v.src = INTRO;
        v.preload = 'auto';
        v.setAttribute('playsinline', '');
        v.setAttribute('webkit-playsinline', '');
        v.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;' +
            'object-fit:cover;background:transparent';

        var closed = false;
        function reveal() {
            if (closed) return;
            closed = true;
            try { v.pause(); } catch (e) { }
            try { if (cover.parentNode) cover.parentNode.removeChild(cover); } catch (e) { }
            pinMenu();
        }

        try {
            cover.appendChild(v);
            document.body.appendChild(cover);
        } catch (e) { reveal(); return; }

        try {
            var p = v.play();
            if (p && typeof p.then === 'function') {
                p.catch(function () {
                    /* sound blocked: play it muted rather than skip the greeting, and unmute on the first key */
                    try { v.muted = true; v.play(); } catch (e) { }
                    function unmute() { try { v.muted = false; if (v.paused) v.play(); } catch (e) { } }
                    document.addEventListener('keydown', unmute, true);
                    document.addEventListener('click', unmute, true);
                });
            }
        } catch (e) { }

        v.addEventListener('ended', reveal);
        v.addEventListener('error', function () {
            /* the clip could not be fetched or decoded: keep the photo a moment, then open the app */
            setTimeout(reveal, 900);
        });
        setTimeout(reveal, GUARD);
    }

    function start() {
        opaqueSplash();
        pinMenu();
        opening();
        var n = 0;
        var t = setInterval(function () { pinMenu(); if (++n > 40) clearInterval(t); }, 1000);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
