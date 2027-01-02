#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Matrix-style Arabic catalog builder for Said's Lampa.
Scrapes Arabic movie/series sites and writes lampa/matrix-cat.json
Sources (Kodi Matrix-style addon + CloudStream/Nuvio providers researched):
  akwam, arabseed, faselhd, wecima, egydead, cimanow
  + two largest extra libraries: egybeest, shahid4u
Modes: probe (print HTML diagnostics), build (write catalog)
"""
import os, re, sys, json, time, gzip, html, urllib.parse, urllib.request, concurrent.futures as cf
from datetime import datetime, timezone

UA = 'Mozilla/5.0 (Linux; Android 13; SM-A037G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
MODE = os.environ.get('MX_MODE', 'build')

SOURCES = [
    dict(id='akwam', ar='\u0623\u0643\u0648\u0627\u0645', bases=['https://akwam.ss', 'https://ak.sv'],
         films=['/movies', '/movies?page={n}'], series=['/series', '/series?page={n}']),
    dict(id='arabseed', ar='\u0639\u0631\u0628 \u0633\u064a\u062f', bases=['https://asd.bar', 'https://arabseed.show', 'https://k70.arabseed.ink'],
         films=['/', '/library/?page={n}'], series=['/library/?page={n}']),
    dict(id='faselhd', ar='\u0641\u0627\u0635\u0644', bases=['https://www.faselhd.center', 'https://faselhd.center'],
         films=['/', '/movies/page/{n}', '/movies/page/{n}/'], series=['/', '/series/page/{n}', '/series/page/{n}/']),
    dict(id='wecima', ar='\u0648\u064a \u0633\u064a\u0645\u0627', bases=['https://wecima.cx', 'https://mycima.business'],
         films=['/', '/category/%D8%A3%D9%81%D9%84%D8%A7%D9%85/page/{n}/'], series=['/', '/category/%D9%85%D8%B3%D9%84%D8%B3%D9%84%D8%A7%D8%AA/page/{n}/']),
    dict(id='egydead', ar='\u0625\u064a\u062c\u064a \u062f\u064a\u062f', bases=['https://egydead.space', 'https://egydead.ca'],
         films=['/', '/category/movies/page/{n}/'], series=['/', '/category/series/page/{n}/']),
    dict(id='cimanow', ar='\u0633\u064a\u0645\u0627 \u0646\u0627\u0648', bases=['https://cimanow.cc'],
         films=['/', '/category/%d8%a7%d9%81%d9%84%d8%a7%d9%85-%d8%b9%d8%b1%d8%a8%d9%8a%d8%a9/page/{n}/'], series=['/']),
    dict(id='egybeest', ar='\u0625\u064a\u062c\u064a \u0628\u0633\u062a', bases=['https://egybeest.com'],
         films=['/', '/?page={n}'], series=['/', '/?page={n}']),
    dict(id='shahid4u', ar='\u0634\u0627\u0647\u062f \u0641\u0648\u0631 \u064a\u0648', bases=['https://sheed4u.net', 'https://shahied-4u.net'],
         films=['/', '/?page={n}'], series=['/', '/?page={n}']),
]

def get(url, timeout=20, headers=None, retries=1):
    h = {'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,*/*;q=0.8',
         'Accept-Language': 'ar,en;q=0.8', 'Accept-Encoding': 'gzip'}
    if headers: h.update(headers)
    last = None
    for _ in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers=h)
            r = urllib.request.urlopen(req, timeout=timeout)
            data = r.read()
            if (r.headers.get('Content-Encoding') or '').lower() == 'gzip':
                try: data = gzip.decompress(data)
                except Exception: pass
            return r.status, r.geturl(), data.decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            last = (e.code, url, '')
        except Exception as e:
            last = (0, url, '')
    return last

def probe():
    for s in SOURCES:
        print('\n### SOURCE', s['id'], s['ar'])
        base_ok = None
        for b in s['bases']:
            st, fin, body = get(b + '/', 15)
            tt = ''
            mt = re.search(r'<title[^>]*>(.*?)</title>', body, re.S | re.I)
            if mt: tt = mt.group(1).strip()[:80]
            print(' base', b, '->', st, 'len', len(body), 'title', tt)
            if st == 200 and len(body) > 2000 and not base_ok: base_ok = b
        if not base_ok:
            print('  NO WORKING BASE'); continue
        st, fin, body = get(base_ok + '/', 20)
        paths = {}
        for m in re.finditer(r'href=["\']([^"\']+)["\']', body):
            u = m.group(1)
            p = urllib.parse.urlparse(u).path
            seg = '/' + (p.split('/')[1] if '/' in p else '') if p.startswith('/') else p[:20]
            paths[seg] = paths.get(seg, 0) + 1
        top = sorted(paths.items(), key=lambda x: -x[1])[:14]
        print('  href prefixes:', top)
        imgs = list(re.finditer(r'<img[^>]+>', body))[:4]
        for im in imgs:
            print('  IMG:', im.group(0)[:260].replace('\n', ' '))
        for kw in ['poster', 'thumb', 'item', 'movie', 'film']:
            i = body.lower().find(kw)
            if i > 0:
                seg = body[max(0, i - 200):i + 350].replace('\n', ' ').replace('\r', ' ')
                print('  around[%s]: %s' % (kw, seg[:480]))
                break
        for kind in ('films', 'series'):
            tmpl = s[kind][0]
            if '{n}' in tmpl: tmpl = tmpl.replace('{n}', '2')
            url = base_ok + tmpl
            st2, fin2, body2 = get(url, 20)
            print('  list', kind, tmpl, '->', st2, 'len', len(body2))
            if st2 == 200 and len(body2) > 2000:
                pcount = {}
                for m in re.finditer(r'href=["\']([^"\']+)["\']', body2):
                    p = urllib.parse.urlparse(m.group(1)).path
                    pre = '/'.join(p.split('/')[:2])
                    pcount[pre] = pcount.get(pre, 0) + 1
                print('   list hrefs:', sorted(pcount.items(), key=lambda x: -x[1])[:10])
                im = re.search(r'<img[^>]+>', body2)
                if im: print('   list img sample:', im.group(0)[:220])

if MODE == 'probe':
    probe()
    sys.exit(0)

print('build mode not implemented yet')
