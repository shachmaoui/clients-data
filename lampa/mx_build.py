#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Matrix-style Arabic catalog builder for Said's Lampa TV.
Scrapes Arabic movie/series sites -> lampa/matrix-cat.json
Modes: probe (diagnostics) / build (write catalog)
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

def get(url, timeout=15, headers=None):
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
    t = re.sub(r'^(مشاهدة|تحميل)\s+', '', t)
    t = re.sub(r'\s*(اون لاين|أون لاين|مترجم|مترجمة|مدبلج|مدبلجة|كامل|كاملة|بجودة.*|HD|WEB-?DL|Bluray|1080p|720p|4K)\s*$', '', t, flags=re.I).strip()
    t = re.sub(r'\s*(اون لاين|أون لاين|مترجم|مترجمة|مدبلج|مدبلجة|كامل|كاملة|HD|WEB-?DL|Bluray|1080p|720p)\s*$', '', t, flags=re.I).strip()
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

# ---------- parsers ----------
def parse_akwam(body, base, kind):
    out = []
    chunks = body.split('<div class="entry-box')
    for blk in chunks[1:]:
        m = re.search(r'<h3[^>]*entry-title[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)</a>', blk)
        if not m: continue
        href, title = m.group(1), clean_title(m.group(2))
        img = re.search(r'<img[^>]+(?:data-src|src)="([^"]+)"', blk)
        poster = fix_media(img.group(1), base) if img else ''
        if not title or not href: continue
        out.append({'t': title, 'p': fix_media(href, base), 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def parse_generic(body, base, kind):
    sp = BeautifulSoup(body, 'lxml') if BeautifulSoup is not None else None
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
    out = [x for x in out if not re.search(r'/(category|genre|tag|page|author|section|movies|series)(/|$|\?)', urllib.parse.urlparse(x['p']).path, re.I)]
    return out

def parse_wecima(body, base):
    out, seen = [], set()
    for m in re.finditer(r'<a\b([^>]*)>([\s\S]*?)</a>', body):
        attrs, inner = m.group(1), m.group(2)
        hm = re.search(r'href="([^"]+)"', attrs)
        pm = re.search(r'--poster\s*:\s*url\(([^)]+)\)', attrs)
        if not hm or not pm: continue
        href = fix_media(hm.group(1), base)
        poster = fix_media(pm.group(1).strip('"\''), base)
        if not href.startswith('http') or not poster: continue
        if href.split('#')[0] in seen: continue
        tm = re.search(r'title="([^"]+)"', attrs) or re.search(r'aria-label="([^"]+)"', attrs)
        title = tm.group(1) if tm else re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', inner)).strip()
        title = clean_title(title)
        if len(title) < 2: continue
        seen.add(href.split('#')[0])
        low = href.lower()
        kind = 's' if re.search(r'مسلسل|series|episode|حلقة|برنامج', urllib.parse.unquote(low)) else 'm'
        out.append({'t': title, 'p': href, 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def parse_wp_api(items, base):
    out = []
    for it in items or []:
        link = it.get('link') or ''
        title = clean_title(it.get('title', {}).get('rendered', '') if isinstance(it.get('title'), dict) else it.get('title', ''))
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
        kind = 's' if re.search(r'مسلسل|episode|حلقة|حلقه|series|برنامج|انمي|أنمي', slug + ' ' + title) else 'm'
        out.append({'t': title, 'p': link, 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def stream_hints(body):
    hits = []
    for pat in [r'https?://[^"\'\s<>]+\.(?:mp4|m3u8)(?:\?[^"\'\s<>]*)?', r'<iframe[^>]+src="([^"]+)"', r'<source[^>]+src="([^"]+)"']:
        for h in re.findall(pat, body, re.I)[:4]:
            if isinstance(h, tuple): h = h[0]
            if h not in hits: hits.append(h[:120])
    return hits

def probe():
    print('curl_cffi:', bool(cffi_requests), 'bs4:', BeautifulSoup is not None)
    base = 'https://akwam.ss'
    st, fin, body = get(base + '/', 15)
    print('## akwam home', st, len(body), fin)
    for u, kind in [('/movies?page=1', 'm'), ('/series?page=1', 's')]:
        st2, _, b2 = get(base + u, 20)
        items = parse_akwam(b2, base, kind) if st2 == 200 else []
        print('  ', u, '->', st2, len(b2), 'parsed', len(items))
        for it in items[:3]:
            print('     *', it['t'][:44], '|', it['y'], '|', it['p'][:80], '|', it['l'][:80])
        if items:
            p = items[0]['p']
            st3, fin3, b3 = get(p, 15)
            print('    detail', st3, len(b3), fin3[:90])
            for h in stream_hints(b3)[:5]: print('      hint:', h)
            wm = re.findall(r'href="([^"]*watch[^"]*)"', b3)[:3]
            print('      watch links:', wm)
            if wm:
                w = fix_media(wm[0], base)
                st4, _, b4 = get(w, 15)
                print('      watch', st4, len(b4))
                for h in stream_hints(b4)[:5]: print('        w-hint:', h)

    base = 'https://asd.bar'
    st, fin, body = get(base + '/', 15)
    print('## arabseed home', st, len(body), fin)
    u = base + '/wp-json/wp/v2/posts?per_page=5&page=1&_embed=1'
    st2, _, b2 = get(u, 20)
    print('   wp', st2, len(b2))
    if st2 == 200:
        try:
            arr = json.loads(b2)
            its = parse_wp_api(arr, base)
            print('   wp parsed', len(its))
            for it in its[:5]:
                print('     *', it['t'][:44], '|', it['k'], '|', it['y'], '|', it['p'][:80], '|', it['l'][:80])
            if its:
                st3, fin3, b3 = get(its[0]['p'], 15)
                print('    detail', st3, len(b3), fin3[:90])
                for h in stream_hints(b3)[:5]: print('      hint:', h)
        except Exception as e:
            print('   wp parse err', e, b2[:100])

    base = 'https://mycima.business'
    st, fin, body = get(base + '/', 15)
    print('## wecima home', st, len(body), fin)
    if st == 200:
        items = parse_wecima(body, base)
        print('   parsed', len(items))
        for it in items[:3]:
            print('     *', it['t'][:44], '|', it['k'], '|', it['p'][:80], '|', it['l'][:80])
        if items:
            st3, fin3, b3 = get(items[0]['p'], 15)
            print('    detail', st3, len(b3), fin3[:90])
            for h in stream_hints(b3)[:5]: print('      hint:', h)

    others = [
        ('myseed', 'https://myseed.sbs/wp-json/wp/v2/posts?per_page=2', None),
        ('faselhdcc', 'https://www.faselhd.cc/', 'generic'),
        ('egydead', 'https://egydead.ca/', None),
        ('egybestA', 'https://egybest.co.in/Movies', 'generic'),
        ('egybestB', 'https://egybest.bid/', 'generic'),
        ('shahid4uu', 'https://shahid4uu.top/', 'generic'),
        ('egibest', 'https://egibest.info/movies', 'generic'),
        ('arabseedShow', 'https://arabseed.show/wp-json/wp/v2/posts?per_page=2', None),
    ]
    for sid, u, how in others:
        st, fin, body = get(u, 12)
        extra = ''
        if st == 200 and how == 'generic':
            its = parse_generic(body, urllib.parse.urljoin(u, '/'), 'm')
            extra = ' generic=' + str(len(its)) + (' :: ' + its[0]['t'][:30] + ' | ' + its[0]['l'][:50] if its else '')
        if st == 200 and 'wp-json' in u:
            try:
                arr = json.loads(body)
                extra = ' wp items=' + str(len(arr) if isinstance(arr, list) else -1)
            except Exception as e:
                extra = ' wp err'
        print('##', sid, u[:60], '->', st, len(body), fin[:70], extra)

if MODE == 'probe':
    probe()
    sys.exit(0)

# ---------- build (v4: akwam + arabseed WP + wecima home) ----------
def build():
    all_items, stats = [], {}
    seen_global = set()

    def add_items(sid, got, cap):
        keep = []
        for it in got:
            key = norm(it['t']) + '|' + it['k']
            if not key or key in seen_global: continue
            seen_global.add(key)
            it['s'] = sid
            keep.append(it)
            if len(keep) >= cap: break
        stats[sid] = len(keep)
        print(sid, 'KEPT', len(keep))
        all_items.extend(keep)

    base, sid = 'https://akwam.ss', 'akwam'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 1500:
        got = []
        for kind, tpl, pages, cap in [('m', '/movies?page=%d', 40, 1400), ('s', '/series?page=%d', 30, 900)]:
            for p in range(1, pages + 1):
                st2, _, b2 = get(base + (tpl % p), 20)
                if st2 != 200 or len(b2) < 1500: break
                its = parse_akwam(b2, base, kind)
                if not its: break
                got.extend(its)
                print('akwam', kind, 'page', p, len(its))
                if len(got) >= cap: break
        add_items(sid, got, 2300)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    base, sid = 'https://asd.bar', 'arabseed'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 1500:
        got = []
        for page in range(1, 31):
            u = base + '/wp-json/wp/v2/posts?per_page=100&page=%d&_embed=1' % page
            st2, _, b2 = get(u, 25)
            if st2 != 200 or not b2: break
            try: arr = json.loads(b2)
            except Exception: break
            if not isinstance(arr, list) or not arr: break
            its = parse_wp_api(arr, base)
            got.extend(its)
            print('arabseed wp page', page, len(its))
            if len(arr) < 100: break
        add_items(sid, got, 2600)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    base, sid = 'https://mycima.business', 'wecima'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 1500:
        its = parse_wecima(body, base)
        add_items(sid, its, 300)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    payload = {'ts': now, 'stats': stats, 'items': all_items}
    os.makedirs('lampa', exist_ok=True)
    with open('lampa/matrix-cat.json', 'w', encoding='utf-8') as f:
        json.dump(payload, f, ensure_ascii=False, separators=(',', ':'))
    print('TOTAL', len(all_items), stats)

build()
