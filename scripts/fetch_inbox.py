#!/usr/bin/env python3
"""Fetch one day's feed from the shared Drive folder "Daily reels inbox".

Usage: python3 scripts/fetch_inbox.py DATE OUT.json [--folder ID]

A run that cannot push (DAILY-EDITION.md way 3e, for example the Gemini app's daily task) saves the day in that
folder, which is shared "anyone with the link can view", as a file "daily-reels-YYYY-MM-DD.json", or as a Google
Doc or plain text file named "daily-reels-YYYY-MM-DD" (with or without .json) holding only the day's JSON. This
reads the folder's public listing page (embeddedfolderview, an unofficial Google page) and downloads the day for
DATE (a Google Doc is exported as plain text). Code fences or text around the JSON are dropped.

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
    # each entry is a link whose text holds the file name:
    # a plain file links to drive.google.com/file/d/ID, a Google Doc to docs.google.com/document/d/ID
    pat = r'href="https://(drive\.google\.com/file|docs\.google\.com/document)/d/([A-Za-z0-9_-]{10,})[^"]*"[^>]*>(.*?)</a>'
    for m in re.finditer(pat, page, re.S):
        name = html.unescape(re.sub(r'<[^>]+>', ' ', m.group(3)))
        d = re.search(r'daily-reels-(\d{4}-\d{2}-\d{2})(?![\d-])', name)
        if d:
            kind = 'doc' if m.group(1).startswith('docs') else 'file'
            files.setdefault(d.group(1), []).append((kind, m.group(2)))
    return files


def only_json(raw):
    """The day's JSON alone: drops a byte-order mark, code fences and any words before the first { or after the
    last } (a Google Doc or a chat tool may add them). The checker still checks every field afterwards."""
    t = raw.decode('utf-8', 'replace').lstrip('\ufeff')
    i, j = t.find('{'), t.rfind('}')
    return (t[i:j + 1] if 0 <= i < j else t).encode('utf-8')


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
    for kind, fid in ids:  # if the day was saved twice, keep the copy with the latest "updated" time
        try:
            url = (f'https://docs.google.com/document/d/{fid}/export?format=txt' if kind == 'doc'
                   else f'https://drive.google.com/uc?export=download&id={fid}')
            raw = only_json(get(url))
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
