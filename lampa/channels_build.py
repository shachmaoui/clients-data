#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# Daily channel health + big extra channel library (Arabic countries, documentaries, Arabic language lists)
import urllib.request, json, re, concurrent.futures as cf, time
from datetime import datetime, timezone

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
PLAYLIST = 'https://ar.bouleluc3.workers.dev/big'
MAX_EXTRA = 6000

def get(url, timeout=25):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Cache-Control': 'no-cache'})
    return urllib.request.urlopen(req, timeout=timeout).read()

def extinf(line):
    comma = -1; inq = False
    for k, ch in enumerate(line):
        if ch == '"': inq = not inq
        elif ch == ',' and not inq: comma = k; break
    head = line[:comma] if comma >= 0 else line
    name = line[comma + 1:].strip() if comma >= 0 else ''
    g = re.search(r'group-title="([^"]*)"', head)
    l = re.search(r'tvg-logo="([^"]*)"', head)
    co = re.search(r'tvg-country="([^"]*)"', head)
    la = re.search(r'tvg-language="([^"]*)"', head)
    return name, (g.group(1) if g else ''), (l.group(1) if l else ''), (co.group(1) if co else ''), (la.group(1) if la else '')

def parse_m3u(text):
    out = []; cur = None; sticky = ''
    for line in text.splitlines():
        line = line.strip()
        if not line: continue
        if line.startswith('#'):
            if line.upper().startswith('#EXTINF'): cur = extinf(line)
            elif line.upper().startswith('#EXTGRP:'): sticky = line[8:].strip()
            continue
        if re.match(r'^https?://', line):
            if cur: name, g, logo, co, la = cur
            else: name, g, logo, co, la = '', sticky, '', '', ''
            cur = None
            if name: out.append({'t': name, 'g': g, 'l': logo, 'u': line, 'co': co, 'la': la})
    return out

def norm(s):
    s = re.sub(r'[\u064B-\u065F\u0670\u0640]', '', s or '')
    s = re.sub(r'[\u0623\u0625\u0622]', '\u0627', s)
    s = s.replace('\u0649', '\u064A').replace('\u0629', '\u0647').lower()
    return re.sub(r'\s+', ' ', s).strip()

def clean_name(name):
    t = re.sub(r'\s*[\(\[]\s*\d{3,4}[pi]\s*[\)\]]', '', str(name or ''))
    t = re.sub(r'\s*\[\s*(Geo|Not 24/7|Not 24h)\s*\]', '', t, flags=re.I)
    return re.sub(r'\s+', ' ', t).strip()

def probe(u):
    try:
        req = urllib.request.Request(u, headers={'User-Agent': UA, 'Range': 'bytes=0-1023'}, method='GET')
        r = urllib.request.urlopen(req, timeout=8)
        st = r.status
        ct = (r.headers.get('Content-Type') or '').lower()
        b = r.read(400)
        if st not in (200, 206): return False
        low = b.lower()
        if b'<html' in low or b'<!doctype' in low: return False
        if ct.startswith('text/html'): return False
        return True
    except Exception:
        return False

GROUPS = {
    'news': 'أخبار', 'sports': 'رياضة', 'sport': 'رياضة', 'general': 'عامة', 'movies': 'أفلام', 'movie': 'أفلام',
    'series': 'مسلسلات', 'kids': 'أطفال', 'children': 'أطفال', 'music': 'موسيقى', 'documentary': 'الوثائقيات',
    'documentaries': 'الوثائقيات', 'religious': 'دينية', 'religion': 'دينية', 'culture': 'ثقافة',
    'entertainment': 'ترفيه', 'cooking': 'طبخ', 'business': 'اقتصاد', 'comedy': 'كوميديا', 'family': 'عائلة',
    'education': 'تعليم', 'classic': 'كلاسيك', 'animation': 'أطفال', 'science': 'علوم', 'travel': 'سفر',
    'outdoor': 'طبيعة', 'shop': 'تسوق', 'shopping': 'تسوق', 'lifestyle': 'منوعات', 'auto': 'سيارات',
    'weather': 'طقس', 'legislative': 'سياسة', 'culture;documentary': 'الوثائقيات'
}

def map_group(g):
    s = str(g or '').strip()
    if not s: return ''
    low = s.lower()
    if re.search(r'document|وثائق', low): return 'الوثائقيات'
    if ';' in low:
        for part in low.split(';'):
            part = part.strip()
            if part in GROUPS: return GROUPS[part]
    if low in GROUPS: return GROUPS[low]
    if re.search(r'[\u0600-\u06FF]', s): return s
    return ''

# (url, mode) mode: 'country:<Arabic country>' | 'doc' | 'auto'
ARAB_NAME = {'MA': 'المغرب', 'DZ': 'الجزائر', 'TN': 'تونس', 'LY': 'ليبيا', 'EG': 'مصر', 'MR': 'موريتانيا',
             'SD': 'السودان', 'SO': 'الصومال', 'DJ': 'جيبوتي', 'KM': 'جزر القمر', 'SA': 'السعودية',
             'AE': 'الإمارات', 'QA': 'قطر', 'KW': 'الكويت', 'BH': 'البحرين', 'OM': 'عُمان', 'YE': 'اليمن',
             'JO': 'الأردن', 'LB': 'لبنان', 'SY': 'سوريا', 'IQ': 'العراق', 'PS': 'فلسطين'}

EXTRA_SRCS = [
    # iptv-org country feeds (rebuilt daily)
    ('https://iptv-org.github.io/iptv/countries/ma.m3u', 'country:المغرب'),
    ('https://iptv-org.github.io/iptv/countries/dz.m3u', 'country:الجزائر'),
    ('https://iptv-org.github.io/iptv/countries/tn.m3u', 'country:تونس'),
    ('https://iptv-org.github.io/iptv/countries/ly.m3u', 'country:ليبيا'),
    ('https://iptv-org.github.io/iptv/countries/eg.m3u', 'country:مصر'),
    ('https://iptv-org.github.io/iptv/countries/mr.m3u', 'country:موريتانيا'),
    ('https://iptv-org.github.io/iptv/countries/sd.m3u', 'country:السودان'),
    ('https://iptv-org.github.io/iptv/countries/sa.m3u', 'country:السعودية'),
    ('https://iptv-org.github.io/iptv/countries/ae.m3u', 'country:الإمارات'),
    ('https://iptv-org.github.io/iptv/countries/kw.m3u', 'country:الكويت'),
    ('https://iptv-org.github.io/iptv/countries/qa.m3u', 'country:قطر'),
    ('https://iptv-org.github.io/iptv/countries/bh.m3u', 'country:البحرين'),
    ('https://iptv-org.github.io/iptv/countries/om.m3u', 'country:عُمان'),
    ('https://iptv-org.github.io/iptv/countries/ye.m3u', 'country:اليمن'),
    ('https://iptv-org.github.io/iptv/countries/jo.m3u', 'country:الأردن'),
    ('https://iptv-org.github.io/iptv/countries/lb.m3u', 'country:لبنان'),
    ('https://iptv-org.github.io/iptv/countries/sy.m3u', 'country:سوريا'),
    ('https://iptv-org.github.io/iptv/countries/iq.m3u', 'country:العراق'),
    ('https://iptv-org.github.io/iptv/countries/ps.m3u', 'country:فلسطين'),
    ('https://iptv-org.github.io/iptv/countries/fr.m3u', 'country:فرنسا'),
    # iptv-org language + category feeds
    ('https://iptv-org.github.io/iptv/languages/ara.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/documentary.m3u', 'doc'),
    ('https://iptv-org.github.io/iptv/categories/movies.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/series.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/kids.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/animation.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/sports.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/music.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/religious.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/culture.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/science.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/classic.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/comedy.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/family.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/cooking.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/travel.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/outdoor.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/relax.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/education.m3u', 'auto'),
    ('https://iptv-org.github.io/iptv/categories/entertainment.m3u', 'auto'),
    # Open TV Atlas (rebuilt daily from iptv-org)
    ('https://iman-py.github.io/open-tv-atlas/playlists/ara/all.m3u', 'auto'),
    ('https://iman-py.github.io/open-tv-atlas/playlists/ara/documentary.m3u', 'doc'),
    ('https://iman-py.github.io/open-tv-atlas/playlists/ara/documentary_hd.m3u', 'doc'),
    # other daily Arabic playlists on GitHub
    ('https://raw.githubusercontent.com/spyzoro/iptv-arabic-playlists/main/playlists/arabic_general.m3u', 'auto'),
    ('https://raw.githubusercontent.com/spyzoro/iptv-arabic-playlists/main/playlists/arabic_kids.m3u', 'auto'),
    ('https://dearbulut.github.io/iptv/playlists/language/ara.m3u', 'auto'),
    ('https://raw.githubusercontent.com/jlak-gist/tv-playlists/main/arabic.m3u', 'auto'),
    # Free-TV country lists + Arabic/English documentaries
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_egypt.m3u8', 'country:مصر'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_iraq.m3u8', 'country:العراق'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_lebanon.m3u8', 'country:لبنان'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_qatar.m3u8', 'country:قطر'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_saudi_arabia.m3u8', 'country:السعودية'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_united_arab_emirates.m3u8', 'country:الإمارات'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_somalia.m3u8', 'country:الصومال'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_france.m3u8', 'country:فرنسا'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_documentaries_ar.m3u8', 'doc'),
    ('https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_documentaries_en.m3u8', 'doc'),
    # documentary lists
    ('https://raw.githubusercontent.com/nexonic-technologies/nexonic-iptv/main/playlists/categories/documentary.m3u', 'doc'),
    ('https://doubo.tv/m3u/topics/documentaries.m3u', 'doc'),
    # full iptv-org index: keep only Arabic-language or Arab-country entries
    ('https://iptv-org.github.io/iptv/index.m3u', 'index_arab'),
]

def main():
    pl = get(PLAYLIST).decode('utf-8', 'replace')
    all_items = parse_m3u(pl)
    chans = [c for c in all_items if re.search(r'\u0642\u0646\u0648\u0627\u062A|\u0642\u0646\u0627\u0629', c.get('g') or '')]
    urls = []
    for c in chans:
        if c['u'] not in urls: urls.append(c['u'])
    print('base channels', len(chans), 'unique urls', len(urls))

    alive = set(); dead = []
    with cf.ThreadPoolExecutor(max_workers=40) as ex:
        futs = {ex.submit(probe, u): u for u in urls}
        for f in cf.as_completed(futs):
            u = futs[f]
            try: ok = f.result()
            except Exception: ok = False
            if ok: alive.add(u)
            else: dead.append(u)
    print('base alive', len(alive), 'dead', len(dead))

    have_url = set(urls)
    extra_cand = []
    stats = {}
    for src, mode in EXTRA_SRCS:
        try:
            txt = get(src, 40).decode('utf-8', 'replace')
        except Exception as e:
            print('fetch fail', src, e); continue
        items = parse_m3u(txt)
        n0 = len(items)
        added = 0
        for it in items:
            t = clean_name(it['t'])
            if len(t) < 2: continue
            if re.search(r'radio|\u0631\u0627\u062F\u064A\u0648|like gecko|mozilla', t, re.I): continue
            g0 = it.get('g') or ''
            if re.search(r'radio|\u0631\u0627\u062F\u064A\u0648', g0, re.I): continue
            u = it['u']
            if u in have_url: continue
            if mode == 'index_arab':
                co = (it.get('co') or '').split(';')[0].strip().upper()
                la = (it.get('la') or '').lower()
                if not (co in ARAB_NAME or 'ara' in la or 'arab' in la): continue
            if mode.startswith('country:'):
                g = mode.split(':', 1)[1]
            elif mode == 'doc':
                g = 'الوثائقيات'
            elif mode == 'index_arab':
                g = 'الوثائقيات' if re.search(r'doc|\u0648\u062B\u0627\u0626\u0642', g0 + ' ' + t, re.I) else (ARAB_NAME.get((it.get('co') or '').split(';')[0].strip().upper()) or map_group(g0) or 'عربية')
            else:
                g = map_group(g0)
            have_url.add(u)
            extra_cand.append({'t': t, 'g': g, 'l': it.get('l', ''), 'u': u})
            added += 1
        stats[src] = (n0, added)
        print('src', src.split('/')[-1][:30], mode, 'items', n0, 'new', added)

    print('extra candidates', len(extra_cand))
    extra_alive = []
    if extra_cand:
        with cf.ThreadPoolExecutor(max_workers=48) as ex:
            futs = {ex.submit(probe, c['u']): c for c in extra_cand}
            for f in cf.as_completed(futs):
                try:
                    if f.result(): extra_alive.append(futs[f])
                except Exception:
                    pass
    # order: Morocco first, Bein, documentaries, France, then rest; inside, preserve source order
    def rank(c):
        g = c.get('g') or ''
        if g == 'المغرب': return 0
        if 'Bein' in g or 'بين' in g: return 1
        if g == 'الوثائقيات': return 2
        if g == 'فرنسا': return 3
        return 4
    extra_alive = sorted(extra_alive[:MAX_EXTRA], key=rank)
    cats = {}
    for c in extra_alive:
        cats[c.get('g') or '?'] = cats.get(c.get('g') or '?', 0) + 1
    print('extra alive', len(extra_alive), 'top cats', sorted(cats.items(), key=lambda x: -x[1])[:15])
    doc_n = sum(1 for c in extra_alive if c.get('g') == 'الوثائقيات')
    print('documentaries alive', doc_n)

    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    health = {'ts': now, 'playlist': PLAYLIST, 'channels': len(chans), 'urls': len(urls),
              'alive': len(alive), 'dead': sorted(dead)}
    open('lampa/channels-health.json', 'w', encoding='utf-8').write(json.dumps(health, ensure_ascii=False))
    open('lampa/extra-channels.json', 'w', encoding='utf-8').write(json.dumps({'ts': now, 'items': extra_alive}, ensure_ascii=False))
    print('WROTE extra', len(extra_alive), 'health', len(chans), 'alive', len(alive), 'dead', len(dead))

if __name__ == '__main__':
    main()
