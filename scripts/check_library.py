#!/usr/bin/env python3
"""Check the starter library of timeless cards, lib/timeless.json (DATA-SPEC 3.2, QUALITY-RULES 4c).

  python3 scripts/check_library.py          every card meets the timeless card rules; keys and ideas are unique
  python3 scripts/check_library.py --live   also opens every source page (GitHub Actions: workflow "Library sources")

Each card follows the same rules as a day's timeless cards (check_day.timeless_card_problems), reading levels
included (check_day.level_problems, DATA-SPEC 3.3). A card's `go` is
optional here; when given, every `to` is another library card, a card on a published day or a built-in lesson.
Every card has a chart `v` (19 Dec: no flat cards in the endless tail). The topics stay balanced: each timeless topic has at least LIB_MIN_SHARE of the cards. Standard library only.
"""
import os, re, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_day as C

LIB_MIN_SHARE = 0.1
LIB_MIN_CARDS = 120
LIB_MIN_ASK = 0.1


def problems():
    out = []
    cards = C.library_cards()
    if len(cards) < LIB_MIN_CARDS:
        out.append(f'library: {len(cards)} cards; at least {LIB_MIN_CARDS}')
    hist = {e.get('k'): e for e in C.history_entries() if e.get('k')}
    keys, fps = {}, {}
    for i, c in enumerate(cards):
        w = f'cards[{i}] {c.get("key", "?")}'
        for p in C.timeless_card_problems(c):
            out.append(f'{w}: {p}')
        if not isinstance(c.get('v'), dict) or not c['v'].get('k'):
            out.append(f'{w}: no chart v: every library card has a picture that shows its idea (steps or quad without numbers), '
                       'never only see beside an icon (DATA-SPEC 3.2 and 3.10)')
        for f, p in C.level_problems('timeless', c):
            out.append(f'{w}: {f}: {p}')
        k = c.get('key')
        if k in keys:
            out.append(f'{w}: key {k!r} is also cards[{keys[k]}]')
        keys.setdefault(k, i)
        if k in hist:
            out.append(f'{w}: key {k!r} is already a card on {hist[k].get("d")}')
        fp = tuple(C.fingerprint(str(c.get('t', ''))))
        if fp in fps:
            out.append(f'{w}: the same idea as cards[{fps[fp]}] ({c.get("t")!r})')
        fps.setdefault(fp, i)
    for i, c in enumerate(cards):
        for g in c.get('go') or []:
            to = g.get('to') if isinstance(g, dict) else None
            if to not in keys and to not in hist:
                out.append(f'cards[{i}] {c.get("key")}: go to {to!r} is not a library card, a published card or a built-in lesson')
            if not isinstance(g, dict) or not isinstance(g.get('w'), str) or not C.GO_W_MIN <= len(g.get('w', '')) <= C.GO_W_MAX:
                out.append(f'cards[{i}] {c.get("key")}: go w says what the reader finds there, {C.GO_W_MIN} to {C.GO_W_MAX} characters')
    n = len(cards) or 1
    for tp in C.TIMELESS_TOPICS:
        k = sum(1 for c in cards if c.get('tp') == tp)
        if k < LIB_MIN_SHARE * n:
            out.append(f'library: only {k} {tp} cards; each topic has at least {int(LIB_MIN_SHARE * 100)}% of the cards')
    a = sum(1 for c in cards if c.get('ask'))
    if a < LIB_MIN_ASK * n:
        out.append(f'library: only {a} ask cards; at least {int(LIB_MIN_ASK * 100)}%')
    return out, cards


def live(cards):
    from concurrent.futures import ThreadPoolExecutor
    urls = []
    for c in cards:
        for s in c.get('s') or []:
            if isinstance(s, list) and len(s) == 2 and s[1] not in urls:
                urls.append(s[1])
    import time
    # a few at a time: reference sites answer a burst of requests with "too many requests"
    with ThreadPoolExecutor(3) as ex:
        res = dict(zip(urls, ex.map(C.fetch_page, urls)))
    for u in [u for u in urls if res[u][0] == 'unknown']:
        time.sleep(1.5)
        res[u] = C.fetch_page(u)
    out = []
    for i, c in enumerate(cards):
        words = {x for x in re.findall(r'[a-z]{5,}', (str(c.get('sh', '')) + ' ' + str(c.get('t', ''))).lower())}
        for s in c.get('s') or []:
            st, page = res.get(s[1], ('unknown', ''))
            if st == 'gone':
                out.append(f'cards[{i}] {c.get("key")}: source {s[1]} does not open (page not found)')
            elif st == 'ok':
                m = re.search(r'<title[^>]*>(.*?)</title>', page, re.S | re.I)
                title = html.unescape(m.group(1).strip()) if m else '?'
                low = html.unescape(page).lower()
                hit = [w for w in words if w in low]
                print(f'  {c.get("key")}: {s[1]} -> {title[:90]}' + ('' if hit else '   (no word of the headline on the page)'))
    n_ok = sum(1 for s, _ in res.values() if s == 'ok')
    print(f'--live: {len(urls)} source pages; {n_ok} opened; the rest could not be read from here (not held against the library)')
    for u in urls:
        if res[u][0] == 'unknown':
            print(f'  not read: {u}')
    return out


def main(argv):
    out, cards = problems()
    if '--live' in argv:
        out += live(cards)
    if out:
        print(f'FAIL lib/timeless.json: {len(out)} problem(s)')
        for n, p in enumerate(out[:120], 1):
            print(f'  {n}. {p}')
        return 1
    print(f'PASS lib/timeless.json ({len(cards)} cards)')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
