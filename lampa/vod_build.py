#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import urllib.request, urllib.parse, json, re, gzip, concurrent.futures as cf, time, os, threading
from datetime import datetime, timezone

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
ROWS = 220
FILMS_MAX = 2500
PLAYS_MAX = 1200
SHOWS_MAX = 600
EPS_MAX = 35
SERIES_ITEMS_MAX = 7000

def get(url, timeout=25, headers=None):
    h = {'User-Agent': UA, 'Cache-Control': 'no-cache'}
    if headers: h.update(headers)
    req = urllib.request.Request(url, headers=h)
    return urllib.request.urlopen(req, timeout=timeout).read()

def norm(s):
    s = re.sub(r'[\u064B-\u065F\u0670\u0640]', '', s or '')
    s = re.sub(r'[\u0623\u0625\u0622]', '\u0627', s)
    s = s.replace('\u0649', '\u064A').replace('\u0629', '\u0647').lower()
    return re.sub(r'[^0-9a-z\u0621-\u063A\u0641-\u064A]+', ' ', s).strip()

def clean_title(t, sid):
    t = re.sub(r'\s+', ' ', str(t or '')).strip()
    if not t: t = str(sid or '').replace('_', ' ').strip()
    t = re.sub(r'\.(mp4|mkv|avi|webm|mov)$', '', t, flags=re.I)
    return t[:120]

RELIG = re.compile(r'(فتوى|فتاوى|خطب[ةه]?|نبي الرحمة|السيرة النبوية|رجال حول الرسول|عليه السلام|دعاء|أدعية|ادعية|قرآن|قران|مصحف|تلاوة|تلاوات|تراويح|تهجد|ترتيل|مرتل|مجود|خاشع|خاشعة|مواعظ|موعظة|بكاء|أناشيد|اناشيد|نشيد|إسلامي|اسلامي|عظات|قداس|إنجيل|انجيل|رهبان|كنيسة|الشيخ|شيخ|علماء|داعية|دعاة|محاضرة|محاضرات|ندوة|تفسير|سيرة|فقه|زكاة|الصلاة|صلاة|الحرم|النبوي|المكي|جزء عم|حزب|سورة|رمضان|quran|koran|fatwa|fatawa|sermon|khutba|sheikh|sheik|dawah|salaf|sunnah|hadith|tafsir|mosque|islamic|nasheed|anasheed|tajweed|ramadan|tarawih|taraweeh|prayer|doaa|preacher|muezzin|imam)', re.I)
JUNK = re.compile(r'(أغنية|اغنية|أغاني|اغاني|كليب|حفلات|مهرجان|ألبوم|البوم|ريمكس|remix|podcast|تيك توك|tiktok|instagram|فيديو كليب|حفلة|حفل زفاف|عرس|رقص|مقلب|مقالب|prank|تسجيل صوتي)', re.I)

def search(q, pages):
    out, seen = [], set()
    for page in range(1, pages + 1):
        url = ('https://archive.org/advancedsearch.php?q=' + urllib.parse.quote(q)
               + '&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=downloads&fl%5B%5D=subject'
               + '&sort%5B%5D=downloads+desc&rows=' + str(ROWS) + '&page=' + str(page) + '&output=json')
        try:
            data = json.loads(get(url, 45).decode('utf-8', 'replace'))
        except Exception as e:
            print('search failed', page, e); break
        docs = [d for d in ((data.get('response') or {}).get('docs') or []) if d.get('identifier')]
        if not docs: break
        new = 0
        for d in docs:
            sid = d['identifier']
            if sid in seen: continue
            seen.add(sid); out.append(d); new += 1
        print('search', q[:44], 'page', page, 'docs', len(docs), 'new', new)
        if len(docs) < ROWS: break
    return out

def meta(sid):
    try:
        return json.loads(get('https://archive.org/metadata/' + urllib.parse.quote(sid), 30).decode('utf-8', 'replace'))
    except Exception:
        return None

def probe(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Range': 'bytes=0-2047'}), timeout=12)
        if r.status not in (200, 206): return False
        b = r.read(600).lower()
        if b'<html' in b or b'<!doctype' in b: return False
        ct = (r.headers.get('Content-Type') or '').lower()
        return not ct.startswith('text/html')
    except Exception:
        return False

# poster-only adult check (NudeNet)
NSFW_EXPOSED = {'FEMALE_GENITALIA_EXPOSED', 'MALE_GENITALIA_EXPOSED', 'ANUS_EXPOSED', 'BUTTOCKS_EXPOSED', 'FEMALE_BREAST_EXPOSED'}
NSFW_COVERED = {'FEMALE_BREAST_COVERED': 0.80, 'BUTTOCKS_COVERED': 0.80, 'BELLY_EXPOSED': 0.80, 'FEMALE_GENITALIA_COVERED': 0.90}
ADULT_HOST = re.compile(r'(porn|xxx\d|xnxx|xvideo|nsfw|erotic|hentai|sexvideo)', re.I)
_tl = threading.local(); _have = [None]
def detector():
    d = getattr(_tl, 'd', None)
    if d is None and _have[0] is not False:
        try:
            from nudenet import NudeDetector
            d = NudeDetector(); _tl.d = d; _have[0] = True
        except Exception as e:
            _have[0] = False; print('nudenet unavailable:', e)
    return d
def poster_adult(url):
    if not url: return False
    if ADULT_HOST.search(url): return True
    d = detector()
    if d is None: return False
    data = None
    for src in ['https://wsrv.nl/?url=' + urllib.parse.quote(url, safe='') + '&w=180&output=jpg', url]:
        try:
            data = get(src, 20)
            if data and len(data) > 400: break
            data = None
        except Exception:
            data = None
    if not data: return False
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

# titles already in his playlist: skip duplicates
have = set()
try:
    big = get('https://ar.bouleluc3.workers.dev/big', 45).decode('utf-8', 'replace')
    for line in big.splitlines():
        if line.startswith('#EXTINF'):
            i = line.rfind(',')
            if i > 0: have.add(norm(line[i + 1:]))
except Exception as e:
    print('big fetch failed', e)

def arabic(s): return bool(re.search(r'[\u0600-\u06FF]', str(s or '')))

def clean_file_title(name):
    t = re.sub(r'\.(mp4|mkv|avi|webm|mov|m4v)$', '', str(name), flags=re.I)
    t = re.sub(r'[._]+', ' ', t)
    t = re.sub(r'\b(1080p|720p|480p|360p|WEB-?DL|BluRay|HDRip|DVDRip|x264|x265|HEVC|AAC|AC3|HC|YTS|YIFY|RARBG|Arabp2p|POWER|YANGO|SHAHID|OSN|STC|NF)\b', ' ', t, flags=re.I)
    t = re.sub(r'\s+', ' ', t).strip(' -')
    return t[:100]

# ============ FILMS ============
film_docs = []
for _q, _pg in [
    ('mediatype:movies AND (title:"فيلم" OR title:"فيلم مغربي" OR title:"فيلم عربي" OR subject:"أفلام عربية" OR subject:"افلام عربيه" OR subject:"أفلام مغربية" OR subject:"فيلم مغربي" OR subject:"أفلام مصرية")', 18),
    ('mediatype:movies AND (subject:"أفلام" OR subject:"افلام" OR subject:"سينما عربية" OR subject:"أفلام جزائرية" OR subject:"أفلام تونسية" OR subject:"أفلام خليجية" OR subject:"أفلام سورية" OR subject:"أفلام لبنانية" OR subject:"أفلام عراقية" OR subject:"فيلم مصري")', 12),
    ('mediatype:movies AND title:"فيلم" AND (subject:"كوميدي" OR subject:"أكشن" OR subject:"دراما" OR subject:"رومانسي" OR subject:"جريمة")', 10),
]:
    film_docs.extend(search(_q, _pg))
_seen_fd = set(); _uniq_fd = []
for _d in film_docs:
    if _d.get('identifier') in _seen_fd: continue
    _seen_fd.add(_d.get('identifier')); _uniq_fd.append(_d)
film_docs = _uniq_fd[:5500]
print('film docs', len(film_docs))
films = []
def film_from_doc(d):
    sid = d['identifier']
    md = meta(sid)
    if not md: return []
    mtitle = ((md.get('metadata') or {}).get('title') if isinstance((md.get('metadata') or {}).get('title'), str) else '') or str(d.get('title') or '')
    subj = ' '.join([mtitle, str(d.get('subject') or ''), str((md.get('metadata') or {}).get('subject') or '')])
    if RELIG.search(subj) or JUNK.search(subj): return []
    files = [f for f in (md.get('files') or []) if re.search(r'\.(mp4|m4v|webm|mkv|avi)$', str(f.get('name', '')), re.I)]
    files = [f for f in files if not (f.get('size') is not None and str(f.get('size')).isdigit() and int(f.get('size')) < 4000000)]
    if not files: return []
    base = 'https://archive.org/download/' + sid + '/'
    poster = 'https://archive.org/services/img/' + sid
    out = []
    multi = len(files) > 1 and (len(files) >= 4 or re.search(r'(movies|أفلام|افلام|سينما|cinema)', mtitle, re.I))
    if multi:
        for f in files[:45]:
            nm = str(f.get('name') or '')
            if '/' in nm and len(nm.split('/')[-1]) < 4: continue
            tt = clean_file_title(nm.split('/')[-1])
            if len(tt) < 3 or RELIG.search(tt) or JUNK.search(tt): continue
            out.append({'t': tt, 'g': 'أفلام عربية', 'sec': 'films', 'u': base + urllib.parse.quote(nm), 'l': poster, 'y': (re.search(r'(19|20)\d{2}', nm).group(0) if re.search(r'(19|20)\d{2}', nm) else '')})
    else:
        f = files[0]
        tt = clean_title(mtitle, sid)
        if len(tt) < 3 or RELIG.search(tt) or JUNK.search(tt): return []
        cy = clean_file_title(f.get('name') or '')
        yr = re.search(r'(19|20)\d{2}', cy)
        out.append({'t': tt, 'g': 'أفلام عربية', 'sec': 'films', 'u': base + urllib.parse.quote(str(f.get('name'))), 'l': poster, 'y': yr.group(0) if yr else ''})
    return out
with cf.ThreadPoolExecutor(max_workers=28) as ex:
    for res in ex.map(film_from_doc, film_docs):
        for it in res:
            if norm(it['t']) in have: continue
            films.append(it)
            if len(films) >= FILMS_MAX: break
        if len(films) >= FILMS_MAX: break
print('films collected', len(films))

# ============ PLAYS ============
play_docs = []
for _q, _pg in [
    ('mediatype:movies AND (title:"مسرحية" OR title:"مسرحيات" OR title:"المسرحية" OR subject:"مسرحيات" OR subject:"مسرحية")', 10),
    ('mediatype:movies AND (subject:"مسرحيات مصرية" OR subject:"مسرح مصري" OR subject:"المسرح العربي" OR subject:"مسرحيات عربية" OR subject:"مسرح عربي" OR subject:"مسرحيات مغربية" OR subject:"مسرحيات جزائرية" OR subject:"مسرحيات تونسية" OR subject:"مسرحيات خليجية" OR subject:"مسرحيات سورية" OR subject:"مسرحيات لبنانية" OR subject:"مسرحيات عراقية")', 10),
    ('mediatype:movies AND (title:"مسرح" OR title:"المسرح" OR title:"عرض مسرحي" OR title:"مسرحية مصرية" OR title:"مسرحية مغربية" OR subject:"مسرح")', 8),
]:
    play_docs.extend(search(_q, _pg))
_seen_pd = set(); _uniq_pd = []
for _d in play_docs:
    if _d.get('identifier') in _seen_pd: continue
    _seen_pd.add(_d.get('identifier')); _uniq_pd.append(_d)
play_docs = _uniq_pd[:1600]
print('play docs', len(play_docs))
plays = []
for d in play_docs:
    sid = d['identifier']
    md = meta(sid)
    if not md: continue
    mtitle = ((md.get('metadata') or {}).get('title') if isinstance((md.get('metadata') or {}).get('title'), str) else '') or str(d.get('title') or '')
    subj = ' '.join([mtitle, str(d.get('subject') or '')])
    if not arabic(mtitle) or RELIG.search(subj) or JUNK.search(subj): continue
    if not re.search(r'مسرح', mtitle + ' ' + subj): continue
    files = [f for f in (md.get('files') or []) if re.search(r'\.(mp4|m4v|webm|mkv|avi)$', str(f.get('name', '')), re.I)]
    if not files: continue
    f = files[0]
    tt = clean_title(mtitle, sid)
    if norm(tt) in have: continue
    yr = re.search(r'(19|20)\d{2}', tt + ' ' + str(f.get('name')))
    plays.append({'t': tt, 'g': 'مسرحيات عربية', 'sec': 'plays', 'u': 'https://archive.org/download/' + sid + '/' + urllib.parse.quote(str(f.get('name'))), 'l': 'https://archive.org/services/img/' + sid, 'y': yr.group(0) if yr else ''})
    if len(plays) >= PLAYS_MAX: break
print('plays collected', len(plays))

# ============ SERIES ============
ser_docs = []
for _q, _pg in [
    ('mediatype:movies AND (title:"مسلسل" OR title:"مسلسلات" OR subject:"مسلسلات" OR subject:"مسلسلات عربية" OR subject:"مسلسل")', 14),
    ('mediatype:movies AND (subject:"مسلسلات مصرية" OR subject:"مسلسلات مغربية" OR subject:"مسلسلات خليجية" OR subject:"مسلسلات سورية" OR subject:"مسلسلات تركية" OR subject:"مسلسلات لبنانية" OR subject:"مسلسل مصري" OR subject:"مسلسل مغربي")', 10),
]:
    ser_docs.extend(search(_q, _pg))
_seen_sd = set(); _uniq_sd = []
for _d in ser_docs:
    if _d.get('identifier') in _seen_sd: continue
    _seen_sd.add(_d.get('identifier')); _uniq_sd.append(_d)
ser_docs = _uniq_sd[:3200]
print('series docs', len(ser_docs))
def ep_num(s):
    m = re.search(r'(?:الحلقة|حلقه|episode|ep|e)\s*[._ -]?(\d{1,4})', str(s), re.I) or re.search(r'(?:^|[\s_\-.])(\d{1,3})(?:[\s_\-.]|$)', str(s))
    return int(m.group(1)) if m else 0
def series_from_doc(d):
    sid = d['identifier']
    md = meta(sid)
    if not md: return None
    mtitle = ((md.get('metadata') or {}).get('title') if isinstance((md.get('metadata') or {}).get('title'), str) else '') or str(d.get('title') or '')
    subj = ' '.join([mtitle, str(d.get('subject') or '')])
    if RELIG.search(subj) or JUNK.search(subj): return None
    files = [f for f in (md.get('files') or []) if re.search(r'\.(mp4|m4v|webm|mkv|avi)$', str(f.get('name', '')), re.I)]
    if not files: return None
    files.sort(key=lambda f: ep_num(f.get('name')))
    show = re.sub(r'\s*(الحلقة|حلقه|حلقة|episode|ep)?\s*\d{1,4}\s*$', '', mtitle, flags=re.I)
    show = re.sub(r'\s*[-_.]*\s*[Ss]\d{1,2}\s*[Ee]\d{1,4}.*$', '', show)
    show = re.sub(r'^\s*مسلسل\s+', '', show).strip(' -_')
    if len(show) < 2: show = clean_title(mtitle, sid)
    show = clean_title(show, sid)
    if not show: return None
    poster = 'https://archive.org/services/img/' + sid
    eps = []
    for f in files[:EPS_MAX * 2]:
        n = str(f.get('name') or '')
        e = ep_num(n) or (len(eps) + 1)
        eps.append((e, 'https://archive.org/download/' + sid + '/' + urllib.parse.quote(n)))
    seen_e = set(); uniq = []
    for e, u in eps:
        if e in seen_e: continue
        seen_e.add(e); uniq.append((e, u))
    uniq.sort()
    return {'name': show, 'poster': poster, 'd': int(d.get('downloads') or 0), 'eps': uniq[:EPS_MAX], 'y': (re.search(r'(19|20)\d{2}', mtitle).group(0) if re.search(r'(19|20)\d{2}', mtitle) else '')}
shows = {}
with cf.ThreadPoolExecutor(max_workers=28) as ex:
    for res in ex.map(series_from_doc, ser_docs):
        if not res: continue
        k = norm(res['name'])
        if not k or len(k) < 2: continue
        sh = shows.get(k)
        if sh is None: shows[k] = res
        else:
            sh['d'] += res['d']
            have_e = set(e for e, u in sh['eps'])
            for e, u in res['eps']:
                if e not in have_e and len(sh['eps']) < EPS_MAX:
                    sh['eps'].append((e, u)); have_e.add(e)
            sh['eps'].sort()
ranked = sorted(shows.values(), key=lambda s: -s['d'])[:SHOWS_MAX]
series_items = []
for sh in ranked:
    for e, u in sh['eps']:
        tt = '%s الحلقة %d' % (sh['name'], e)
        if norm(tt) in have: continue
        series_items.append({'t': tt, 'g': 'مسلسلات عربية', 'sec': 'series', 'u': u, 'l': sh['poster'], 'y': sh.get('y', ''), 'd': sh['d']})
series_items = series_items[:SERIES_ITEMS_MAX]
print('shows kept', len(ranked), 'series items', len(series_items))

# ============ probe all files, keep working only ============

def to_arabic(t):
    t = str(t or '').strip()
    if not t or len(t) < 2 or re.search(r'[\u0600-\u06FF]', t):
        return t
    try:
        u = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ar&dt=t&q=' + urllib.parse.quote(t[:120])
        raw = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=15).read().decode('utf-8', 'replace')
        data = json.loads(raw)
        out = ''.join(seg[0] for seg in (data[0] or []) if seg and seg[0])
        out = re.sub(r'\s+', ' ', out).strip()
        if out and re.search(r'[\u0600-\u06FF]', out):
            return out[:120]
    except Exception:
        pass
    return t

def translate_items(items, workers=8):
    todo = {}
    for it in items:
        t = str(it.get('t') or '')
        if t and not re.search(r'[\u0600-\u06FF]', t) and t not in todo:
            todo[t] = None
    if not todo: return 0
    keys = list(todo.keys())
    with cf.ThreadPoolExecutor(max_workers=workers) as ex:
        res = list(ex.map(to_arabic, keys))
    for k, v in zip(keys, res):
        todo[k] = v
    n = 0
    for it in items:
        t = str(it.get('t') or '')
        if t in todo and todo[t] and todo[t] != t:
            it['t'] = todo[t]
            n += 1
    return n

jobs = films + plays + series_items
def chk(it):
    return (it, probe(it['u']))
good = []
with cf.ThreadPoolExecutor(max_workers=40) as ex:
    for it, ok in ex.map(chk, jobs):
        if ok: good.append(it)
films = [x for x in good if x['sec'] == 'films']
plays = [x for x in good if x['sec'] == 'plays']
series_items = [x for x in good if x['sec'] == 'series']
print('probed', len(jobs), 'working', len(films), len(plays), len(series_items))

# ============ poster-only adult filter ============
all_items = films + plays + series_items
# poster filter (NudeNet) ONLY on the series/plays section — films stay untouched
targets = [it for it in all_items if it.get('sec') in ('series', 'plays')]
posters = {}
for it in targets:
    if it.get('l') and it['l'] not in posters:
        posters[it['l']] = None
plist = list(posters.keys())
t0 = time.time()
with cf.ThreadPoolExecutor(max_workers=14) as ex:
    flags = list(ex.map(poster_adult, plist))
for u, bad in zip(plist, flags): posters[u] = bad
kept_all = [it for it in all_items if (it.get('sec') == 'films') or not posters.get(it.get('l'))]
ntr = translate_items(kept_all, workers=16)
print('titles translated to Arabic:', ntr)
removed_nsfw = len(targets) - sum(1 for it in kept_all if it.get('sec') in ('series', 'plays'))
print('poster filter (series/plays only): checked', len(plist), 'removed items', removed_nsfw, 'in', round(time.time() - t0, 1), 's')
counts = {'films': 0, 'plays': 0, 'series': 0}
for it in kept_all: counts[it['sec']] = counts.get(it['sec'], 0) + 1

now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
payload = {'ts': now, 'counts': counts, 'removed': {'nsfw': removed_nsfw}, 'items': kept_all}
open('lampa/extra-vod.json', 'w', encoding='utf-8').write(json.dumps(payload, ensure_ascii=False))
print('shows sample', [s['name'] for s in ranked[:8]])
print('KEPT', counts, 'total', len(kept_all), 'removed nsfw', removed_nsfw, 'size', os.path.getsize('lampa/extra-vod.json'))