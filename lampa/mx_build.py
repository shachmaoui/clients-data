#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Matrix-style Arabic catalog builder for Said's Lampa. Modes: probe / build."""
import os, re, sys, json, time, gzip, html, urllib.parse, urllib.request, concurrent.futures as cf
from datetime import datetime, timezone

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
MODE = os.environ.get('MX_MODE', 'build')

try:
    from curl_cffi import requests as cffi_requests
except Exception:
    cffi_requests = None

def get(url, timeout=20, headers=None, retries=1):
    h = {'Accept-Language': 'ar,en;q=0.8'}
    if headers: h.update(headers)
    last = (0, url, '')
    for _ in range(retries + 1):
        try:
            if cffi_requests is not None:
                r = cffi_requests.get(url, headers=h, impersonate='chrome', timeout=timeout, allow_redirects=True)
                return r.status_code, str(r.url), r.text
            req = urllib.request.Request(url, headers=dict(h, **{'User-Agent': UA}))
            r = urllib.request.urlopen(req, timeout=timeout)
            data = r.read()
            if (r.headers.get('Content-Encoding') or '').lower() == 'gzip':
                try: data = gzip.decompress(data)
                except Exception: pass
            return r.status, r.geturl(), data.decode('utf-8', 'replace')
        except Exception as e:
            code = getattr(e, 'status_code', getattr(e, 'code', 0)) or 0
            last = (code or 0, url, '')
    return last

def title_of(body):
    m = re.search(r'<title[^>]*>(.*?)</title>', body, re.S | re.I)
    return html.unescape(m.group(1).strip())[:90] if m else ''

def prefixes(body, limit=12):
    d = {}
    for m in re.finditer(r'href=["\']([^"\']+)["\']', body):
        p = urllib.parse.urlparse(m.group(1)).path
        pre = '/'.join(p.split('/')[:2]) if p.startswith('/') else p[:24]
        d[pre] = d.get(pre, 0) + 1
    return sorted(d.items(), key=lambda x: -x[1])[:limit]

def around(body, kw, span=420, start=0):
    i = body.lower().find(kw.lower(), start)
    if i < 0: return ''
    return body[max(0, i - span // 2): i + span // 2].replace('\n', ' ').replace('\r', ' ')[:span]

BASES = {
    'akwam': ['https://akwam.ss', 'https://ak.sv'],
    'arabseed': ['https://asd.bar', 'https://arabseed.show'],
    'faselhd': ['https://www.faselhd.center'],
    'wecima': ['https://mycima.business', 'https://wecima.cx'],
    'egydead': ['https://egydead.ca', 'https://egydead.space'],
    'cimanow': ['https://cimanow.cc', 'https://cimanow.net'],
    'egybeest': ['https://egybeest.com', 'https://egybest.com'],
    'shahid4u': ['https://sheed4u.net', 'https://shahied-4u.net', 'https://sshahed4u.net'],
}

def probe():
    print('curl_cffi:', bool(cffi_requests))
    for sid, bases in BASES.items():
        print('\n### SOURCE', sid)
        base = None
        for b in bases:
            st, fin, body = get(b + '/', 15)
            print(' base', b, '->', st, 'len', len(body), 'final', fin, 'title', title_of(body))
            if st == 200 and len(body) > 1500 and not base: base = b
        if not base:
            print('  NO WORKING BASE'); continue
        st, fin, body = get(base + '/', 25)
        print('  prefixes:', prefixes(body))
        if sid == 'akwam':
            for u in ['/movies?page=2', '/series?page=2']:
                st2, _, b2 = get(base + u, 20)
                print('  ', u, '->', st2, len(b2), prefixes(b2, 6))
                print('   sample:', around(b2, 'entry-box', 420))
                print('   title sample:', around(b2, 'entry-title', 300))
        elif sid == 'arabseed':
            for u in ['/wp-json/wp/v2/posts?per_page=3&page=1', '/wp-json/wp/v2/categories?per_page=5', '/page/2/', '/?paged=2']:
                st2, _, b2 = get(base + u, 20)
                print('  ', u, '->', st2, len(b2), b2[:160].replace('\n', ' '))
            print('   sample:', around(body, 'attachment-full', 400))
        elif sid == 'faselhd':
            for u in ['/movies', '/movies/page/2', '/series', '/series/page/2']:
                st2, _, b2 = get(base + u, 20)
                print('  ', u, '->', st2, len(b2), prefixes(b2, 6))
                if st2 == 200 and len(b2) > 3000: print('   sample:', around(b2, 'poster', 360))
        elif sid == 'wecima':
            for u in ['/page/2/', '/movies', '/series', '/category/%D8%A3%D9%81%D9%84%D8%A7%D9%85']:
                st2, _, b2 = get(base + u, 20)
                print('  ', u, '->', st2, len(b2), prefixes(b2, 6))
            print('   sample:', around(body, '--poster', 420))
            cats = sorted(set(re.findall(r'href="[^"]*?(?:/category/|/genre/)([^"/]+)', body)))[:25]
            print('   categories:', [urllib.parse.unquote(c) for c in cats])
        elif sid == 'egydead':
            print('   scripts:', re.findall(r'<script[^>]*src="([^"]+)"', body)[:6])
            print('   api hits:', sorted(set(re.findall(r'["\'](/api/[^"\']{0,60}|https?://[^"\']+/api/[^"\']{0,60})', body)))[:12])
            print('   sample:', around(body, 'poster', 300))
            for u in ['/api/movies', '/api/v1/movies', '/movies', '/series']:
                st2, _, b2 = get(base + u, 15)
                print('  ', u, '->', st2, len(b2), b2[:120].replace('\n', ' '))
        elif sid == 'cimanow':
            print('  prefixes:', prefixes(body))
            print('   sample:', around(body, 'poster', 400))
            for u in ['/category/%d8%a7%d9%81%d9%84%d8%a7%d9%85', '/page/2/']:
                st2, _, b2 = get(base + u, 20)
                print('  ', u, '->', st2, len(b2), prefixes(b2, 6))
        elif sid in ('egybeest', 'shahid4u'):
            print('  prefixes:', prefixes(body))
            print('   sample:', around(body, 'class="post', 400))
            for u in ['/?page=2', '/page/2/']:
                st2, _, b2 = get(base + u, 20)
                print('  ', u, '->', st2, len(b2), prefixes(b2, 6))
            m = re.search(r'<a[^>]+href="[^"]+/(film|movie|episode|series)[^"]*"[^>]*>', body)
            if m: print('   anchor:', body[m.start():m.start() + 360].replace('\n', ' '))

if MODE == 'probe':
    probe()
    sys.exit(0)
print('build not ready')
