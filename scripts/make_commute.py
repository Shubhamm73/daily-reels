#!/usr/bin/env python3
"""Commute mode's story voice (item 107): reads each English story card of a day aloud with Chatterbox Turbo, a free
open model that runs on the GitHub runner's CPU (no account, no key), and writes one MP3 per card.

  python3 scripts/make_commute.py DATE --list                 the cards and the words each one will say
  python3 scripts/make_commute.py DATE --shard 1/4 --out DIR  make that quarter of the cards' audio in DIR
  python3 scripts/make_commute.py DATE --same               exit 0 when the manifest already matches the day's words
  python3 scripts/make_commute.py DATE --manifest DIR [--base URL]
                                                             write data/audio/commute-DATE.json from DIR

The MP3s are not committed: .github/workflows/commute.yml puts them on a GitHub release named commute-DATE and
deletes releases older than COMMUTE_DAYS days. Only the small manifest (which cards have a voice, and how long each
runs) goes in data/audio/. A card with no file is read by the phone's own voice in the app. DATA-SPEC 3.7.
"""
import hashlib, json, os, re, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KINDS = ('news', 'markets', 'world', 'lessons', 'timeless')   # poems and Shastras are not read: they are not English prose
SKIP_TP = ('veda',)
COMMUTE_DAYS = 14
MAX_CHARS = 900          # about 55 seconds of speech; a longer card stops at a sentence end
VOICE = 'Chatterbox Turbo'
DEV = re.compile(r'[\u0900-\u097F]')

def day(d):
    with open(os.path.join(ROOT, 'data', f'day-{d}.json'), encoding='utf-8') as f:
        return json.load(f)

def clean(s):
    s = re.sub(r'\*([^*]+)\*', r'\1', s or '')
    s = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', s)
    s = re.sub(r'https?://\S+', '', s)
    s = s.replace('—', ', ').replace('–', ' to ').replace('&', ' and ')
    return re.sub(r'\s+', ' ', s).strip()

def ends(s):
    s = s.strip()
    return s if not s or s[-1] in '.!?' else s + '.'

def words_of(c):
    """What the voice says for one card: its headline, the standard telling and why it matters (or the take)."""
    parts = [ends(clean(c.get('t'))), clean(c.get('b'))]
    extra = clean(c.get('why') or c.get('take') or '')
    if extra:
        parts.append(('Why it matters: ' if c.get('why') else '') + ends(extra))
    txt = ' '.join(p for p in parts if p)
    if len(txt) > MAX_CHARS:
        cut = txt[:MAX_CHARS]
        i = max(cut.rfind('. '), cut.rfind('? '), cut.rfind('! '))
        txt = cut[:i + 1] if i > 200 else cut.rsplit(' ', 1)[0] + '.'
    return txt

def safe(k):
    return re.sub(r'[^a-z0-9-]+', '-', str(k).lower()).strip('-')[:80]

def cards(d):
    D = day(d); out = []
    for kind in KINDS:
        for c in D.get(kind) or []:
            if not c.get('key') or c.get('tp') in SKIP_TP or DEV.search(c.get('t') or ''):
                continue
            txt = DEV.sub('', words_of(c)).strip()
            if len(txt) >= 40:
                out.append({'k': c['key'], 'f': safe(c['key']) + '.mp3', 'kind': kind, 'txt': txt})
    return out

def words_hash(d):
    return hashlib.sha1(json.dumps([[c['k'], c['txt']] for c in cards(d)], ensure_ascii=False).encode()).hexdigest()[:16]

def same(d):
    p = os.path.join(ROOT, 'data', 'audio', f'commute-{d}.json')
    try:
        return json.load(open(p)).get('src') == words_hash(d)
    except Exception:
        return False

def shard_of(L, spec):
    i, n = (int(x) for x in spec.split('/'))
    return [c for j, c in enumerate(L) if j % n == i - 1]

def make(d, spec, out):
    L = shard_of(cards(d), spec)
    os.makedirs(out, exist_ok=True)
    if not L:
        print('No cards in this shard.'); return
    import torch, torchaudio as ta
    torch.set_num_threads(max(1, os.cpu_count() or 4))
    from chatterbox.tts_turbo import ChatterboxTurboTTS as M
    t = time.time(); m = M.from_pretrained(device='cpu'); print(f'Model loaded in {time.time() - t:.0f} s')
    done = 0
    for c in L:
        try:
            t = time.time(); wav = m.generate(c['txt']); dur = wav.shape[-1] / m.sr
            w = os.path.join(out, c['f'][:-4] + '.wav'); ta.save(w, wav, m.sr)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', w, '-ac', '1', '-b:a', '56k', os.path.join(out, c['f'])], check=True)
            os.remove(w)
            with open(os.path.join(out, c['f'][:-4] + '.json'), 'w') as f:
                json.dump({'k': c['k'], 'f': c['f'], 'dur': round(dur, 1)}, f)
            done += 1
            print(f"{c['k']}: {len(c['txt'])} characters, {dur:.0f} s of speech in {time.time() - t:.0f} s")
        except Exception as e:   # one card failing leaves that card to the phone's voice
            print(f"::warning::{c['k']}: no audio ({type(e).__name__}: {e})")
    print(f'{done} of {len(L)} cards made.')

def manifest(d, src, base):
    got = {}
    for n in sorted(os.listdir(src)) if os.path.isdir(src) else []:
        if n.endswith('.json'):
            j = json.load(open(os.path.join(src, n)))
            if os.path.exists(os.path.join(src, j['f'])):
                got[j['k']] = {'f': j['f'], 'dur': j['dur']}
    if not got:
        print('No audio made, so no manifest.'); return False
    M = {'date': d, 'voice': VOICE, 'base': base.rstrip('/') + '/', 'keep_days': COMMUTE_DAYS, 'src': words_hash(d), 'cards': got}
    p = os.path.join(ROOT, 'data', 'audio', f'commute-{d}.json'); os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(M, f, ensure_ascii=False, separators=(',', ':'))
    print(f'Wrote {p}: {len(got)} cards, {sum(v["dur"] for v in got.values()) / 60:.1f} minutes')
    return True

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or not re.fullmatch(r'\d{4}-\d\d-\d\d', a[0]):
        print(__doc__); sys.exit(2)
    d = a[0]; opt = lambda k, v=None: a[a.index(k) + 1] if k in a else v
    if '--same' in a:
        sys.exit(0 if same(d) else 1)
    if '--list' in a:
        L = cards(d)
        for c in L: print(f"[{c['kind']}] {c['k']} ({len(c['txt'])}): {c['txt']}\n")
        print(f"{len(L)} cards, {sum(len(c['txt']) for c in L)} characters")
    elif '--manifest' in a:
        repo = os.environ.get('GITHUB_REPOSITORY', '')
        base = opt('--base') or (f'https://github.com/{repo}/releases/download/commute-{d}/' if repo else '')
        if not base: print('Give --base: no GITHUB_REPOSITORY to build the release address from.'); sys.exit(2)
        sys.exit(0 if manifest(d, opt('--manifest'), base) else 1)
    else:
        make(d, opt('--shard', '1/1'), opt('--out', '/tmp/commute'))
