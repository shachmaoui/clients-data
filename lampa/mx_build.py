#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Matrix-style Arabic catalog builder for Said's Lampa TV.
Scrapes Arabic movie/series sites -> lampa/matrix-cat.json
Modes: probe (diagnostics) / build (write catalog)

Catalog item: {t: title, p: page url, l: poster url, y: year, k: 'm'|'s', s: site id, u?: direct stream}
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
_thread_local = None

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

TRIM_END = r'\s*(اون لاين|أون لاين|مترجم|مترجمة|مدبلج|مدبلجة|كامل|كاملة|بجودة.*|HD|WEB-?DL|Bluray|1080p|720p|4K)\s*$'

def clean_title(t):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', str(t or '')))
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'^(مشاهدة|تحميل)\s+', '', t)
    for _ in range(3):
        nt = re.sub(TRIM_END, '', t, flags=re.I).strip()
        if nt == t: break
        t = nt
    return t[:90]

def strip_type_word(t, kind):
    s = str(t or '').strip()
    s = re.sub(r'^(فيلم|مسلسل|مسرحية|برنامج|انمي|أنمي|فيلم\s+اجنبي)\s+', '', s)
    return s.strip()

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
        out.append({'t': strip_type_word(title, kind), 'p': fix_media(href, base), 'l': poster, 'y': year_of(title), 'k': kind})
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
        out.append({'t': strip_type_word(clean_title(title), kind), 'p': href, 'l': poster, 'y': year_of(title), 'k': kind})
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
        low = urllib.parse.unquote(href.lower())
        kind = 's' if re.search(r'مسلسل|series|episode|حلقة|برنامج', low) else 'm'
        out.append({'t': strip_type_word(title, kind), 'p': href, 'l': poster, 'y': year_of(title), 'k': kind})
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
        title2 = strip_type_word(title, kind)
        if kind == 's':
            t3 = re.sub(r'\s*(الموسم\s*\S+(\s*\S+)?|الحلقة\s*\d+|الحلقه\s*\d+).*$', '', title2).strip()
            if len(t3) >= 2: title2 = t3
        out.append({'t': title2, 'p': link, 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def probe():
    print('probe v5: nothing to probe; build only')

# ---------- direct stream from akwam watch page ----------
def akwam_stream(base, page_url):
    try:
        st, _, b = get(page_url, 12)
        if st != 200 or not b: return ''
        m = re.search(r'href="([^"]*/watch/[^"]+)"', b) or re.search(r'href="([^"]*/episode/[^"]+)"', b)
        if not m: return ''
        w = fix_media(m.group(1), base)
        st2, _, wb = get(w, 12)
        if st2 != 200 or not wb: return ''
        h = re.findall(r'https?://[^"\'\s<>]+\.m3u8(?:\?[^"\'\s<>]*)?', wb)
        if h: return h[0][:400]
        h = re.findall(r'https?://[^"\'\s<>]+\.mp4(?:\?[^"\'\s<>]*)?', wb)
        if h: return h[0][:400]
        return ''
    except Exception:
        return ''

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
    akwam_items = []
    if st == 200 and len(body) > 1500:
        got = []
        for kind, tpl, pages in [('m', '/movies?page=%d', 40), ('s', '/series?page=%d', 30)]:
            for p in range(1, pages + 1):
                st2, _, b2 = get(base + (tpl % p), 20)
                if st2 != 200 or len(b2) < 1500: break
                its = parse_akwam(b2, base, kind)
                if not its: break
                got.extend(its)
                print('akwam', kind, 'page', p, len(its))
        add_items(sid, got, 2000)
        akwam_items = [x for x in all_items if x.get('s') == 'akwam']
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    films = [x for x in akwam_items if x.get('k') == 'm'][:500]
    if films:
        t0 = time.time()
        with cf.ThreadPoolExecutor(max_workers=12) as ex:
            futs = {ex.submit(akwam_stream, base, it['p']): it for it in films}
            ok = 0
            for fut in cf.as_completed(futs):
                it = futs[fut]
                try: u = fut.result()
                except Exception: u = ''
                if u:
                    it['u'] = u
                    ok += 1
        print('akwam streams resolved', ok, '/', len(films), 'in', round(time.time() - t0, 1), 's')
        stats['akwam_streams'] = ok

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

    base, sid = 'https://egibest.info', 'egybest'
    st, fin, body = get(base + '/movies', 15)
    if st == 200 and len(body) > 3000:
        root = fin if fin.endswith('/') else fin.rsplit('/', 1)[0] + '/'
        got = []
        for kind, base_path, pages in [('m', 'movies', 20), ('s', 'series', 15)]:
            for p in range(1, pages + 1):
                if p == 1:
                    urls = [urllib.parse.urljoin(root, base_path)]
                else:
                    urls = [urllib.parse.urljoin(root, '%s/page/%d/' % (base_path, p)),
                            urllib.parse.urljoin(root, '%s?page=%d' % (base_path, p))]
                its = []
                for u in urls:
                    st2, _, b2 = get(u, 15)
                    if st2 == 200 and len(b2) > 3000:
                        its = parse_generic(b2, root, kind)
                        if its: break
                if not its: break
                got.extend(its)
                print('egybest', kind, 'page', p, len(its))
        add_items(sid, got, 500)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    base, sid = 'https://mycima.business', 'wecima'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 1500:
        its = parse_wecima(body, base)
        add_items(sid, its, 100)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    payload = {'ts': now, 'stats': stats, 'items': all_items}
    os.makedirs('lampa', exist_ok=True)
    with open('lampa/matrix-cat.json', 'w', encoding='utf-8') as f:
        json.dump(payload, f, ensure_ascii=False, separators=(',', ':'))
    print('TOTAL', len(all_items), stats)
    print('SIZE', os.path.getsize('lampa/matrix-cat.json'))

if MODE == 'probe':
    probe()
    sys.exit(0)
build()
