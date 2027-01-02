#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Matrix-style Arabic catalog builder for Said's Lampa TV.
Scrapes Arabic movie/series sites -> lampa/matrix-cat.json
Modes: probe / build
"""
import os, re, sys, json, time, gzip, html, urllib.parse, urllib.request, concurrent.futures as cf
from datetime import datetime, timezone

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
MODE = os.environ.get('MX_MODE', 'build')
try:
    from curl_cffi import requests as cffi_requests
except Exception:
    cffi_requests = None
try:
    from bs4 import BeautifulSoup
except Exception:
    BeautifulSoup = None

_sess = cffi_requests.Session() if cffi_requests is not None else None

def get(url, timeout=20, headers=None):
    h = {'Accept-Language': 'ar,en;q=0.8'}
    if headers: h.update(headers)
    try:
        if _sess is not None:
            r = _sess.get(url, headers=h, impersonate='chrome', timeout=timeout, allow_redirects=True)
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
        return (code or 0, url, '')

def norm(s):
    s = re.sub(r'[\u064B-\u065F\u0670\u0640]', '', s or '')
    s = re.sub(r'[\u0623\u0625\u0622]', '\u0627', s).replace('\u0649', '\u064A').replace('\u0629', '\u0647')
    return re.sub(r'\s+', ' ', s).strip()

def clean_title(t):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', str(t or '')))
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'\s*(\u0627\u0648\u0646 \u0644\u0627\u064a\u0646|\u0623\u0648\u0646 \u0644\u0627\u064a\u0646|\u0645\u062a\u0631\u062c\u0645|\u0645\u062a\u0631\u062c\u0645\u0629|\u0645\u062f\u0628\u0644\u062c|\u0645\u062f\u0628\u0644\u062c\u0629|\u0643\u0627\u0645\u0644|\u0643\u0627\u0645\u0644\u0629|HD|WEB-?DL|Bluray|1080p|720p)\s*$', '', t, flags=re.I).strip()
    return t[:90]

def year_of(t):
    m = re.search(r'(19|20)\d{2}', str(t or ''))
    return m.group(0) if m else ''

def fix_media(u, base):
    if not u: return ''
    u = str(u).strip()
    if u.startswith('//'): return 'https:' + u
    if u.startswith('data:'): return ''
    return urllib.parse.urljoin(base, u)

def soup_of(htmltext):
    return BeautifulSoup(htmltext, 'lxml') if BeautifulSoup is not None else None

def parse_akwam(body, base, kind):
    out = []
    for blk in re.findall(r'<div class="entry-box[\s\S]*?(?=<div class="entry-box|<div class="widget-end|$)', body)[:60]:
        m = re.search(r'<h3[^>]*entry-title[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)</a>', blk)
        if not m: continue
        href, title = m.group(1), clean_title(m.group(2))
        img = re.search(r'<img[^>]+(?:data-src|src)="([^"]+)"', blk)
        poster = fix_media(img.group(1), base) if img else ''
        if not title or not href: continue
        out.append({'t': title, 'p': fix_media(href, base), 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def parse_generic(body, base, kind):
    sp = soup_of(body)
    out, seen = [], set()
    if sp is None: return out
    for a in sp.find_all('a', href=True):
        img = a.find('img')
        if not img: continue
        href = fix_media(a['href'], base)
        if not href.startswith('http'): continue
        if href.split('#')[0] in seen: continue
        title = (a.get('title') or img.get('alt') or a.get_text(' ', strip=True) or '').strip()
        poster = fix_media(img.get('data-src') or img.get('data-lazy-src') or img.get('data-original') or img.get('src') or '', base)
        if not poster or len(title) < 2: continue
        seen.add(href.split('#')[0])
        out.append({'t': clean_title(title), 'p': href, 'l': poster, 'y': year_of(title), 'k': kind})
    out = [x for x in out if not re.search(r'/(category|genre|tag|page|author|section)(/|$|\?)', urllib.parse.urlparse(x['p']).path, re.I)]
    return out

def parse_wp_api(items, base):
    out = []
    for it in items or []:
        link = it.get('link') or ''
        t = it.get('title')
        title = clean_title(t.get('rendered', '') if isinstance(t, dict) else (t or ''))
        poster = ''
        try:
            emb = it.get('_embedded', {})
            med = (emb.get('wp:featuredmedia') or [{}])[0]
            poster = med.get('source_url') or ''
            if not poster:
                sizes = (med.get('media_details') or {}).get('sizes') or {}
                poster = (sizes.get('medium_large') or sizes.get('large') or sizes.get('full') or {}).get('source_url', '')
        except Exception:
            pass
        if not title or not link: continue
        slug = urllib.parse.unquote(urllib.parse.urlparse(link).path)
        kind = 's' if re.search(r'\u0645\u0633\u0644\u0633\u0644|episode|series|\u0628\u0631\u0646\u0627\u0645\u062c|\u0627\u0646\u0645\u064a|\u0623\u0646\u0645\u064a', slug + ' ' + title) else 'm'
        out.append({'t': title, 'p': link, 'l': poster, 'y': year_of(title), 'k': kind})
    return out

CANDS = [
    ('akwam', 'https://akwam.ss', 'akwam', [('m', '/movies?page={n}'), ('s', '/series?page={n}')]),
    ('arabseed', 'https://asd.bar', 'wp', []),
    ('wecima', 'https://mycima.business', 'generic', [('m', '/'), ('s', '/')]),
    ('egydead', 'https://egydead.ca', 'generic', [('m', '/movies'), ('s', '/series')]),
    ('cimanow', 'https://cimanow.me', 'generic', [('m', '/'), ('s', '/?page=2')]),
    ('faselhd', 'https://faselhd.watch', 'generic', [('m', '/'), ('s', '/')]),
    ('faselhdcc', 'https://www.faselhd.cc', 'generic', [('m', '/movies'), ('s', '/series')]),
    ('egybest', 'https://egybest.co.in', 'generic', [('m', '/Movies'), ('s', '/series')]),
    ('egybest2', 'https://egybest.bid', 'generic', [('m', '/'), ('s', '/')]),
    ('shahid4uu', 'https://shahid4uu.top', 'generic', [('m', '/'), ('s', '/')]),
    ('myseed', 'https://myseed.sbs', 'generic', [('m', '/movies'), ('s', '/series')]),
    ('egibest', 'https://egibest.info', 'generic', [('m', '/movies'), ('s', '/series')]),
]

def fetch_list(base, kind, url, n=1):
    full = base + '/' if url in ('/',) else urllib.parse.urljoin(base + '/', url.replace('{n}', str(n)).lstrip('/'))
    st, fin, body = get(full, 20)
    if st != 200 or len(body) < 1500:
        return st, []
    if kind == 'akwam':
        return st, parse_akwam(body, base, 'm' if '/movies' in url else 's')
    return st, parse_generic(body, base, 'm' if ('/movies' in url or url == '/') else 's')

def probe():
    for sid, base, kind, lists in CANDS:
        st, fin, body = get(base + '/', 20)
        print('##', sid, base, '->', st, len(body), fin)
        if st != 200 or len(body) < 1500:
            continue
        for lk, tpl in lists:
            st2, items = fetch_list(base, kind, tpl, 1)
            print('   list', lk, tpl, '->', st2, 'parsed', len(items))
            for it in items[:2]:
                print('     *', it['t'][:46], '|', it['k'], '|', it['p'][:85], '|', it['l'][:70])
        if kind == 'wp':
            u = base + '/wp-json/wp/v2/posts?per_page=5&page=1&_embed=1&_fields=id,link,title,_links,_embedded'
            st2, _, b2 = get(u, 25)
            print('   wp', st2, len(b2))
            try:
                arr = json.loads(b2)
                its = parse_wp_api(arr, base)
                print('   wp parsed', len(its))
                for it in its[:2]:
                    print('     *', it['t'][:46], '|', it['k'], '|', it['p'][:85], '|', it['l'][:70])
            except Exception as e:
                print('   wp parse err', e, b2[:90])

def build():
    all_items, stats = [], {}
    for sid, base, kind, lists in CANDS:
        st, fin, body = get(base + '/', 20)
        if st != 200 or len(body) < 1500:
            stats[sid] = 'home %s' % st; print(sid, stats[sid]); continue
        got = []
        if kind == 'wp':
            for page in range(1, 26):
                u = base + '/wp-json/wp/v2/posts?per_page=100&page=%d&_embed=1&_fields=id,link,title,_links,_embedded' % page
                st2, _, b2 = get(u, 30)
                if st2 != 200: break
                try: arr = json.loads(b2)
                except Exception: break
                if not isinstance(arr, list) or not arr: break
                its = parse_wp_api(arr, base)
                got.extend(its)
                print(sid, 'wp page', page, len(its))
                if len(arr) < 100: break
        else:
            for lk, tpl in lists:
                pages = 25 if lk == 'm' else 20
                for p in range(1, pages + 1):
                    st2, its = fetch_list(base, kind, tpl, p)
                    if not its: break
                    got.extend(its)
        seen, keep = set(), []
        for it in got:
            key = norm(it['t'])
            if not key or key in seen: continue
            seen.add(key); keep.append(it)
        for it in keep: it['s'] = sid
        print(sid, 'KEPT', len(keep))
        stats[sid] = len(keep)
        all_items.extend(keep)
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    payload = {'ts': now, 'stats': stats, 'items': all_items}
    os.makedirs('lampa', exist_ok=True)
    with open('lampa/matrix-cat.json', 'w', encoding='utf-8') as f:
        json.dump(payload, f, ensure_ascii=False, separators=(',', ':'))
    print('TOTAL', len(all_items), stats)

if MODE == 'probe':
    probe()
    sys.exit(0)
build()
