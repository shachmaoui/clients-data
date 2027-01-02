#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Matrix-style Arabic catalog builder for Said's Lampa TV (v10).
Scrapes Arabic movie/series/plays sites -> lampa/matrix-films/series/plays.json (+ index)
Modes: probe (diagnostics) / build (write catalog)

Catalog item: {t: title, l: poster url, y: year, k: 'm'|'s'|'p', s: site id, u?: direct stream}
"""
import os, re, sys, json, time, gzip, html, threading, urllib.parse, urllib.request, concurrent.futures as cf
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

_local = threading.local()

def sess():
    s = getattr(_local, 's', None)
    if s is None and cffi_requests is not None:
        s = cffi_requests.Session()
        _local.s = s
    return s

def get(url, timeout=15, headers=None):
    h = {'Accept-Language': 'ar,en;q=0.8'}
    if headers: h.update(headers)
    try:
        s = sess()
        if s is not None:
            r = s.get(url, headers=h, impersonate='chrome', timeout=timeout, allow_redirects=True)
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

PROXIES = [
    ('allorigins', lambda u: 'https://api.allorigins.win/raw?url=' + urllib.parse.quote(u, safe='')),
    ('codetabs', lambda u: 'https://api.codetabs.com/v1/proxy?quest=' + urllib.parse.quote(u, safe='')),
    ('corsproxy', lambda u: 'https://corsproxy.io/?url=' + urllib.parse.quote(u, safe='')),
    ('jina', lambda u: 'https://r.jina.ai/' + u),
]

def get_proxy(url, timeout=25):
    for name, mk in PROXIES:
        try:
            st, fin, b = get(mk(url), timeout)
            if st == 200 and b and len(b) >= 800:
                return st, url, b, name
        except Exception:
            pass
    return 0, url, '', ''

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
    m = re.search(r'(?:19|20)\d{2}', str(t or ''))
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
        out.append({'t': strip_type_word(title, kind), 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def parse_generic(body, base, kind):
    sp = BeautifulSoup(body, 'lxml') if BeautifulSoup is not None else None
    out, seen = [], set()
    if sp is None: return out
    for a in sp.find_all('a', href=True):
        href0 = str(a.get('href') or '')
        if re.search(r'/(category|genre|tag|page|author|section|movies|series)(/|$|\?)', href0, re.I): continue
        img = a.find('img')
        if not img: continue
        href = fix_media(a['href'], base)
        if not href.startswith('http'): continue
        if href.split('#')[0] in seen: continue
        title = (a.get('title') or img.get('alt') or a.get_text(' ', strip=True) or '').strip()
        poster = fix_media(img.get('data-src') or img.get('data-lazy-src') or img.get('data-original') or img.get('src') or '', base)
        if not poster or len(title) < 2: continue
        seen.add(href.split('#')[0])
        out.append({'t': strip_type_word(clean_title(title), kind), 'l': poster, 'y': year_of(title), 'k': kind})
    out = [x for x in out if not re.search(r'(egybest|مشاهدة افلام ومسلسلات|موقع)', str(x.get('t', '')), re.I)]
    return out

def parse_wecima(body, base, kind_default='m'):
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
        if re.search(r'مسرح|play|theater', low + ' ' + title): kind = 'p'
        elif re.search(r'مسلسل|series|episode|حلقة|برنامج', low): kind = 's'
        else: kind = kind_default
        out.append({'t': strip_type_word(title, kind), 'l': poster, 'y': year_of(title), 'k': kind})
    return out

def parse_wp_api(items, base, kind):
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
        title2 = strip_type_word(title, kind)
        if kind == 's':
            t3 = re.sub(r'\s*(الموسم\s*\S+(\s*\S+)?|الحلقة\s*\d+|الحلقه\s*\d+).*$', '', title2).strip()
            if len(t3) >= 2: title2 = t3
        if kind == 'p':
            t3 = re.sub(r'\s*(الموسم\s*\S+|الحلقة\s*\d+).*$', '', title2).strip()
            if len(t3) >= 2: title2 = t3
        out.append({'t': title2, 'l': poster, 'y': year_of(title), 'k': kind})
    return out

# ---------- poster adult filter (by the poster image itself) ----------
NSFW_EXPOSED = {'FEMALE_GENITALIA_EXPOSED', 'MALE_GENITALIA_EXPOSED', 'ANUS_EXPOSED', 'BUTTOCKS_EXPOSED', 'FEMALE_BREAST_EXPOSED'}
NSFW_COVERED = {'FEMALE_BREAST_COVERED': 0.80, 'BUTTOCKS_COVERED': 0.80, 'BELLY_EXPOSED': 0.80, 'FEMALE_GENITALIA_COVERED': 0.90}
ADULT_HOST = re.compile(r'(porn|xxx\d|xnxx|xvideo|nsfw|erotic|hentai|sexvideo|sexcam)', re.I)
_det = threading.local()
_have_det = None

def detector():
    global _have_det
    d = getattr(_det, 'd', None)
    if d is None and _have_det is not False:
        try:
            from nudenet import NudeDetector
            d = NudeDetector()
            _det.d = d
            _have_det = True
        except Exception as e:
            _have_det = False
            print('nudenet unavailable:', e)
    return d

def poster_adult(url):
    if not url: return False
    if ADULT_HOST.search(url): return True
    d = detector()
    if d is None: return False
    small = 'https://wsrv.nl/?url=' + urllib.parse.quote(url, safe='') + '&w=180&output=jpg'
    try:
        r = sess().get(small, impersonate='chrome', timeout=20)
        if r.status_code != 200 or len(r.content) < 400:
            return False
        data = r.content
    except Exception:
        return False
    tmp = '/tmp/nsfw_%d_%d.jpg' % (os.getpid(), threading.get_ident())
    try:
        open(tmp, 'wb').write(data)
        res = d.detect(tmp)
    except Exception:
        return False
    finally:
        try: os.remove(tmp)
        except Exception: pass
    for it in res or []:
        lab = it.get('class') or it.get('label') or ''
        sc = float(it.get('score', 0) or 0)
        if lab in NSFW_EXPOSED and sc >= 0.30: return True
        if lab in NSFW_COVERED and sc >= NSFW_COVERED[lab]: return True
    return False

def filter_adult(items, workers=12):
    if not items: return items, 0
    posters = {}
    for it in items:
        u = it.get('l', '')
        if u and u not in posters: posters[u] = None
    plist = list(posters.keys())
    with cf.ThreadPoolExecutor(max_workers=workers) as ex:
        flags = list(ex.map(poster_adult, plist))
    for u, bad in zip(plist, flags): posters[u] = bad
    out = [it for it in items if not posters.get(it.get('l', ''))]
    return out, len(items) - len(out)

# ---------- translate foreign titles to Arabic (gtx) ----------
def translate_items(items, workers=12):
    cache = {}
    def is_ar(s): return bool(re.search(r'[\u0600-\u06FF]', s or ''))
    todo = [it for it in items if it.get('t') and not is_ar(it.get('t')) and re.search(r'[A-Za-z]', it['t'])]
    def one(it):
        t = str(it.get('t') or '').strip()
        key = norm(t).lower()
        if key in cache:
            if cache[key]:
                it['t'] = cache[key]; return 1
            return 0
        u = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ar&dt=t&q=' + urllib.parse.quote(t)
        for attempt in range(2):
            try:
                st, _, b = get(u, 10)
                if st == 200 and b:
                    arr = json.loads(b)
                    out = ''.join(x[0] for x in (arr[0] or []) if x and x[0]).strip()
                    if out and is_ar(out):
                        cache[key] = out[:90]
                        it['t'] = cache[key]
                        return 1
                break
            except Exception:
                time.sleep(0.4)
        cache[key] = ''
        return 0
    if not todo: return 0
    with cf.ThreadPoolExecutor(max_workers=workers) as ex:
        return sum(ex.map(one, todo))

# ---------- generic crawling ----------
def crawl_pages(base, tpl, max_pages, kind, parser, sleep=0.12, label='akwam'):
    got = []
    fails = 0
    dup_streak = 0
    seen = set()
    for n in range(1, max_pages + 1):
        st, fin, b = 0, '', ''
        for attempt in range(2):
            st, fin, b = get(base + (tpl % n), 25)
            if st == 200 and len(b) >= 1500:
                break
            time.sleep(1.2)
        its = parser(b, base, kind) if st == 200 and len(b) >= 1500 else []
        if not its:
            fails += 1
            if fails >= 5:
                print(label, kind, 'stop at page', n, 'status', st)
                break
            continue
        fails = 0
        new = 0
        for it in its:
            k = norm(it.get('t', '')) + '|' + it.get('k', '')
            if not k or len(norm(it.get('t', ''))) < 2: continue
            if k in seen: continue
            seen.add(k)
            got.append(it)
            new += 1
        if new == 0:
            dup_streak += 1
            if dup_streak >= 4:
                print(label, kind, 'stop: repeated pages at', n)
                break
        else:
            dup_streak = 0
        if n <= 2 or n % 25 == 0: print(label, kind, 'page', n, 'items', len(its), 'new', new, 'total', len(got))
        time.sleep(sleep)
    return got

# ---------- WordPress REST crawler (arabseed, myseed and other WP sites) ----------
EXCLUDE_CAT = re.compile(r'(انمي|أنمي|انيمي|برامج|برنامج|مصارعة|رياضة|العاب|ألعاب|تطبيقات|كورة|اغاني|أغاني|بث مباشر|قنوات|تيك ?توك|shorts|ريلز)', re.I)

def cat_kind(name):
    n = str(name or '')
    if EXCLUDE_CAT.search(n): return ''
    if re.search(r'مسرح', n): return 'p'
    if re.search(r'مسلسل', n): return 's'
    if re.search(r'فيلم|افلام|أفلام', n): return 'm'
    return ''

def wp_categories(base):
    cats = []
    for pg in range(1, 12):
        st, _, b = get(base + '/wp-json/wp/v2/categories?per_page=100&page=%d&_fields=id,name,count,slug' % pg, 30)
        if st != 200 or not b: break
        try: arr = json.loads(b)
        except Exception: break
        if not isinstance(arr, list) or not arr: break
        cats.extend(arr)
        if len(arr) < 100: break
    return cats

def build_wp_site(base, sid, fallback_cats=None, max_rows=90000, workers=6):
    st, fin, body = get(base + '/', 15)
    if st != 200 or len(body) < 1200:
        print(sid, 'home fail', st); return []
    cats = wp_categories(base)
    targets = []
    for c in cats:
        k = cat_kind(c.get('name'))
        cnt = int(c.get('count') or 0)
        if k and cnt >= 1: targets.append((c.get('id'), k, cnt))
    if not targets and fallback_cats:
        targets = fallback_cats
    print(sid, 'cats', len(cats), 'targets', len(targets), 'rows_expected', sum(x[2] for x in targets))
    rows = []
    def one_cat(cid, kind, cnt):
        out = []
        pages = min((cnt + 99) // 100 + 1, 400)
        for pg in range(1, pages + 1):
            u = base + '/wp-json/wp/v2/posts?per_page=100&page=%d&_fields=link,title,featured_media&categories=%d' % (pg, cid)
            st2, _, b2 = get(u, 30)
            if st2 != 200 or not b2: break
            try: arr = json.loads(b2)
            except Exception: break
            if not isinstance(arr, list) or not arr: break
            for it in arr:
                link = it.get('link') or ''
                tt = it.get('title', {})
                title = tt.get('rendered', '') if isinstance(tt, dict) else str(tt or '')
                if link and title:
                    out.append((kind, link, title, it.get('featured_media') or 0))
            if len(arr) < 100: break
        return out
    with cf.ThreadPoolExecutor(max_workers=workers) as ex:
        for res in ex.map(lambda t: one_cat(*t), targets):
            rows.extend(res)
            if len(rows) >= max_rows: break
    print(sid, 'rows', len(rows))
    # clean + collapse episodes to shows + dedupe BEFORE media lookups
    uniq = {}
    for kind, link, title, fm in rows:
        t2 = clean_title(title)
        if not t2: continue
        t2 = strip_type_word(t2, kind)
        if kind == 's':
            t3 = re.sub(r'\s*(الموسم\s*\S+(\s*\S+)?|الحلقة\s*\d+|الحلقه\s*\d+|حلقة\s*\d+).*$', '', t2).strip()
            if len(t3) >= 2: t2 = t3
        if kind == 'p':
            t3 = re.sub(r'\s*(الموسم\s*\S+|الحلقة\s*\d+|الحلقه\s*\d+).*$', '', t2).strip()
            if len(t3) >= 2: t2 = t3
        k = norm(t2) + '|' + kind
        if len(norm(t2)) < 2: continue
        if k in uniq:
            if not uniq[k].get('fm') and fm: uniq[k]['fm'] = fm
            continue
        uniq[k] = {'t': t2, 'y': year_of(title), 'k': kind, 'fm': fm}
    items = list(uniq.values())
    print(sid, 'unique before media', len(items))
    fm_ids = sorted(set(it['fm'] for it in items if it.get('fm')))
    media_map = {}
    def mfetch(batch):
        u = base + '/wp-json/wp/v2/media?include=' + ','.join(str(x) for x in batch) + '&per_page=100&_fields=id,source_url'
        st2, _, b2 = get(u, 30)
        out = {}
        if st2 == 200 and b2:
            try:
                for m in json.loads(b2): out[m.get('id')] = m.get('source_url') or ''
            except Exception: pass
        return out
    batches = [fm_ids[i:i + 100] for i in range(0, len(fm_ids), 100)]
    if batches:
        with cf.ThreadPoolExecutor(max_workers=10) as ex:
            for res in ex.map(mfetch, batches): media_map.update(res)
    print(sid, 'media', len(media_map), 'of', len(fm_ids))
    out = []
    for it in items:
        out.append({'t': it['t'], 'l': media_map.get(it.get('fm'), ''), 'y': it['y'], 'k': it['k']})
    return out

# ---------- probe ----------
def probe():
    print('=== probe v10 ===')
    cands = [
        ('akwam', ['https://akwam.ss', 'https://akwam.ee', 'https://www.akwam.pro', 'https://akwam.cm']),
        ('arabseed', ['https://asd.bar', 'https://arabseed.top', 'https://arabseed.show', 'https://myseed.tv', 'https://myseed.sbs']),
        ('egybest', ['https://egibest.info', 'https://egybesttv.net', 'https://egybest.com', 'https://egybest.co', 'https://egybest.live', 'https://egy.best']),
        ('wecima', ['https://mycima.business', 'https://mycima.wang', 'https://mycima.tv', 'https://mycima.cafe', 'https://mycima.video', 'https://wecima.club']),
        ('cimanow', ['https://cimanow.cc', 'https://cimanow.tv', 'https://cimanow.net', 'https://cimanow.co', 'https://cimanow.cam']),
        ('faselhd', ['https://faselhd.co', 'https://faselhd.now', 'https://faselhd.cc', 'https://faselhd.cloud', 'https://faselhd.tv']),
        ('egydead', ['https://egydead.ca', 'https://egydead.live', 'https://egydead.tv', 'https://egydead.net']),
        ('shahid4u', ['https://shahid4u.tv', 'https://we-4u.com', 'https://shahid4u.start', 'https://shahid4u.online']),
        ('other', ['https://fushaar.com', 'https://filmora.tv', 'https://cima4u.info', 'https://arab-lionz.com', 'https://arabseed.top']),
    ]
    for name, urls in cands:
        for base in urls:
            st, fin, b = get(base + '/', 15)
            wp = ''
            parsed = 0
            if st == 200 and b:
                st2, _, b2 = get(base + '/wp-json/wp/v2/posts?per_page=1&_fields=id', 12)
                if st2 == 200 and b2.strip().startswith('['): wp = 'WP'
                parsed = len(parse_akwam(b, base, 'm')) or len(parse_wecima(b, base)) or len(parse_generic(b, base, 'm'))
            print(name.upper(), base, '->', st, len(b), fin if fin != base + '/' else '', wp, 'parsed', parsed)
    print('--- akwam deep pages ---')
    for u in ['https://akwam.ss/movies?page=50', 'https://akwam.ss/movies?page=150', 'https://akwam.ss/movies?page=300',
              'https://akwam.ss/series?page=80', 'https://akwam.ss/series?page=160', 'https://akwam.ss/shows?section=45&page=20']:
        st, _, b = get(u, 20)
        print('AKWAM', u.split('/')[-1], st, len(b), 'parsed', len(parse_akwam(b, 'https://akwam.ss', 'p' if 'section=45' in u else 'm')))
    print('--- arabseed categories ---')
    cats = wp_categories('https://asd.bar')
    print('ASD cats', len(cats))
    shown = sorted([c for c in cats if int(c.get('count') or 0) >= 20], key=lambda c: -int(c.get('count') or 0))[:45]
    for c in shown:
        print('CAT', c.get('id'), c.get('count'), cat_kind(c.get('name')) or '-', c.get('name'))
    print('--- proxies on blocked sites ---')
    for u in ['https://cimanow.cc/', 'https://faselhd.cloud/', 'https://faselhd.co/', 'https://egydead.ca/', 'https://shahid4u.tv/']:
        st, _, b, pname = get_proxy(u, 20)
        print('PROXY', pname, u, st, len(b), 'parsed', len(parse_generic(b, u, 'm')) if b else 0)

# ---------- build ----------
def build():
    all_items, stats = [], {}
    seen_global = set()

    def add_items(sid, got, cap):
        keep = []
        for it in got:
            key = norm(it.get('t', '')) + '|' + it.get('k', '')
            if not key or len(norm(it.get('t', ''))) < 2 or key in seen_global: continue
            if not it.get('l'): continue
            seen_global.add(key)
            it['s'] = sid
            keep.append(it)
            if len(keep) >= cap: break
        stats[sid] = len(keep)
        print(sid, 'KEPT', len(keep))
        all_items.extend(keep)

    # ----- akwam: films + series + plays (/shows?section=45) -----
    base, sid = 'https://akwam.ss', 'akwam'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 1500:
        got = []
        for kind, tpl, pages in [('m', '/movies?page=%d', 800), ('s', '/series?page=%d', 500), ('p', '/shows?section=45&page=%d', 200)]:
            part = crawl_pages(base, tpl, pages, kind, parse_akwam, label='akwam')
            print('akwam collected', kind, len(part))
            got.extend(part)
        add_items(sid, got, 45000)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])
    stats['akwam_streams'] = 0

    # ----- arabseed: dynamic WP categories (films + series + plays, episode rows collapse to shows) -----
    fallback = [(34461, 'p', 300), (1220, 's', 2600), (29832, 's', 2500), (2, 's', 1800), (189, 's', 500), (8754, 's', 40),
                (261, 's', 2300), (297, 's', 2600), (2660, 's', 1000),
                (1625, 'm', 300), (395, 'm', 1000), (1827, 'm', 150), (2062, 'm', 250), (15018, 'm', 30), (41159, 'm', 30),
                (42, 's', 2600), (14, 's', 2200), (65, 's', 1600)]
    got = build_wp_site('https://asd.bar', 'arabseed', fallback_cats=fallback)
    add_items('arabseed', got, 60000)

    # ----- other WordPress sites (generic, same approach) -----
    for wbase, wsid in [('https://myseed.sbs', 'myseed')]:
        try:
            got = build_wp_site(wbase, wsid, workers=4)
            if got: add_items(wsid, got, 20000)
        except Exception as e:
            print(wsid, 'fail', e)

    # ----- egybest -----
    base, sid = 'https://egibest.info', 'egybest'
    st, fin, body = get(base + '/movies', 15)
    if st == 200 and len(body) > 3000:
        root = fin if fin.endswith('/') else fin.rsplit('/', 1)[0] + '/'
        got = []
        for kind, base_path, pages in [('m', 'movies', 400), ('s', 'series', 300)]:
            fails = 0
            seen = set()
            dup_streak = 0
            for n in range(1, pages + 1):
                u = urllib.parse.urljoin(root, base_path) if n == 1 else urllib.parse.urljoin(root, '%s/page/%d/' % (base_path, n))
                st2, _, b2 = get(u, 20)
                its = parse_generic(b2, root, kind) if st2 == 200 and len(b2) > 3000 else []
                if not its:
                    fails += 1
                    if fails >= 3:
                        print('egybest', kind, 'stop at page', n, 'status', st2)
                        break
                    continue
                fails = 0
                new = 0
                for it in its:
                    k = norm(it.get('t', '')) + '|' + it.get('k', '')
                    if k in seen: continue
                    seen.add(k); got.append(it); new += 1
                if new == 0:
                    dup_streak += 1
                    if dup_streak >= 4: print('egybest', kind, 'stop: repeated pages at', n); break
                else: dup_streak = 0
                if n <= 2 or n % 25 == 0: print('egybest', kind, 'page', n, len(its), 'total', len(got))
                time.sleep(0.12)
        add_items(sid, got, 15000)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    # ----- egybest mirror (egybest.live) -----
    base, sid = 'https://egybest.live', 'egybest2'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 3000:
        root = fin if fin.endswith('/') else fin.rsplit('/', 1)[0] + '/'
        got = []
        for kind, base_path, pages in [('m', 'movies', 250), ('s', 'series', 200)]:
            fails = 0; seen = set(); dup_streak = 0
            for n in range(1, pages + 1):
                u = urllib.parse.urljoin(root, base_path) if n == 1 else urllib.parse.urljoin(root, '%s/page/%d/' % (base_path, n))
                st2, _, b2 = get(u, 20)
                its = parse_generic(b2, root, kind) if st2 == 200 and len(b2) > 3000 else []
                if not its:
                    fails += 1
                    if fails >= 4:
                        print('egybest2', kind, 'stop at page', n, 'status', st2)
                        break
                    continue
                fails = 0
                new = 0
                for it in its:
                    k = norm(it.get('t', '')) + '|' + it.get('k', '')
                    if k in seen: continue
                    seen.add(k); got.append(it); new += 1
                if new == 0:
                    dup_streak += 1
                    if dup_streak >= 4: print('egybest2', kind, 'stop: repeated pages at', n); break
                else: dup_streak = 0
                if n <= 2 or n % 25 == 0: print('egybest2', kind, 'page', n, len(its), 'total', len(got))
                time.sleep(0.12)
        add_items(sid, got, 12000)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    # ----- wecima / mycima -----
    base, sid = 'https://mycima.business', 'wecima'
    st, fin, body = get(base + '/', 15)
    if st == 200 and len(body) > 1500:
        got = parse_wecima(body, base)
        fails = 0
        for p in range(2, 80):
            gotp = False
            for u in [base + '/page/%d/' % p, base + '/?page=%d' % p]:
                st2, _, b2 = get(u, 15)
                if st2 == 200 and len(b2) > 1500:
                    its = parse_wecima(b2, base)
                    if its:
                        got.extend(its); gotp = True; break
            if not gotp:
                fails += 1
                if fails >= 4: print('wecima stop at page', p); break
            else: fails = 0
            if p % 20 == 0: print('wecima page', p, len(got))
        add_items(sid, got, 4000)
    else:
        stats[sid] = 'home %s' % st; print(sid, stats[sid])

    # ----- translate foreign titles to Arabic -----
    ntr = translate_items(all_items, workers=12)
    print('titles translated to Arabic:', ntr)
    stats['translated'] = ntr

    # ----- adult poster filter (poster image only) on series/plays -----
    t0 = time.time()
    targets = [it for it in all_items if it.get('k') in ('s', 'p')]
    print('poster check on', len(targets), 'series/plays items (films untouched)...')
    kept, dropped = filter_adult(targets, workers=14)
    kept_ids = set(id(x) for x in kept)
    all_items = [it for it in all_items if (it.get('k') not in ('s', 'p')) or id(it) in kept_ids]
    stats['nsfw_dropped'] = dropped
    print('poster filter: removed', dropped, 'kept', len(all_items), 'in', round(time.time() - t0, 1), 's')

    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    counts = {'m': 0, 's': 0, 'p': 0}
    for it in all_items: counts[it.get('k', 'm')] = counts.get(it.get('k', 'm'), 0) + 1
    files = {}
    for kind, fname in [('m', 'matrix-films.json'), ('s', 'matrix-series.json'), ('p', 'matrix-plays.json')]:
        items_k = [it for it in all_items if it.get('k', 'm') == kind]
        payload = {'ts': now, 'kind': kind, 'count': len(items_k), 'items': items_k}
        with open('lampa/' + fname, 'w', encoding='utf-8') as f:
            json.dump(payload, f, ensure_ascii=False, separators=(',', ':'))
        files[kind] = fname
        print('WROTE', fname, len(items_k), os.path.getsize('lampa/' + fname))
    index = {'ts': now, 'stats': stats, 'counts': counts, 'files': files}
    with open('lampa/matrix-cat.json', 'w', encoding='utf-8') as f:
        json.dump(index, f, ensure_ascii=False, separators=(',', ':'))
    print('TOTAL', len(all_items), counts, stats)
    print('INDEX', os.path.getsize('lampa/matrix-cat.json'))

if MODE == 'probe':
    probe()
    sys.exit(0)
build()
