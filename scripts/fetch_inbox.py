#!/usr/bin/env python3
"""Fetch one day's feed from the shared Drive folder "Daily reels inbox".

Usage: python3 scripts/fetch_inbox.py DATE OUT.json [--folder ID]

The daily routine saves each day as "daily-reels-YYYY-MM-DD.json" in that folder, which is shared
"anyone with the link can view". This reads the folder's public listing page (embeddedfolderview,
an unofficial Google page) and downloads the file for DATE.

The folder keeps a canary file, daily-reels-2000-01-01.json. If the listing no longer shows it,
the listing page has changed or stopped working, and this fails loudly rather than reporting
"no feed yet".

Exit codes: 0 the file was saved to OUT; 3 no file for DATE yet; 2 the folder could not be read.
"""
import html, json, re, sys, urllib.request

FOLDER = '1P26X1FVUrgY979Cxv_HeG7wsgtW0L2Z5'
CANARY = '2000-01-01'
UA = {'User-Agent': 'Mozilla/5.0 (daily-reels import)'}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def listing(folder):
    page = get(f'https://drive.google.com/embeddedfolderview?id={folder}').decode('utf-8', 'replace')
    files = {}
    # each entry is a link to /file/d/ID/... whose text holds the file name
    for m in re.finditer(r'href="https://drive\.google\.com/file/d/([A-Za-z0-9_-]{10,})/[^"]*"[^>]*>(.*?)</a>', page, re.S):
        name = html.unescape(re.sub(r'<[^>]+>', ' ', m.group(2)))
        d = re.search(r'daily-reels-(\d{4}-\d{2}-\d{2})\.json', name)
        if d:
            files.setdefault(d.group(1), []).append(m.group(1))
    return files


def main(a):
    if len(a) < 2:
        print(__doc__); return 2
    date, out = a[0], a[1]
    folder = a[a.index('--folder') + 1] if '--folder' in a else FOLDER
    try:
        files = listing(folder)
    except Exception as e:
        print(f'ERROR could not open the inbox folder listing: {e}'); return 2
    if CANARY not in files:
        print('ERROR the inbox folder listing did not show the canary file daily-reels-2000-01-01.json: '
              'the folder is no longer shared by link, the canary was removed, or Google changed the listing page')
        return 2
    ids = list(dict.fromkeys(files.get(date, [])))
    if not ids:
        print(f'NONE no file for {date} in the inbox yet'); return 3
    best, best_upd = None, ''
    for fid in ids:  # if the routine saved the day twice, keep the copy with the latest "updated" time
        try:
            raw = get(f'https://drive.google.com/uc?export=download&id={fid}')
            day = json.loads(raw.decode('utf-8'))
        except Exception as e:
            print(f'WARN could not read one copy of {date}: {e}'); continue
        upd = str(day.get('updated', '')) if isinstance(day, dict) else ''
        if best is None or upd > best_upd:
            best, best_upd = raw, upd
    if best is None:
        print(f'ERROR found {date} in the inbox but could not download it as JSON'); return 2
    with open(out, 'wb') as f:
        f.write(best)
    print(f'GOT {date} ({len(ids)} copy)' if len(ids) == 1 else f'GOT {date} (newest of {len(ids)} copies)')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
