#!/usr/bin/env python3
"""Make the day's spoken briefing for listen mode.

Usage:
  python3 scripts/make_briefing.py 2026-12-15            # data/day-2026-12-15.json -> data/audio/brief-2026-12-15.{mp3,json}
  python3 scripts/make_briefing.py 2026-12-15 --script   # print the script and its estimated length, make no audio

The script comes from the day's "listen" field (DATA-SPEC section 9), written by the morning routine in Hinglish:
Hindi in Devanagari with English words left in Roman, which Kokoro reads in one voice, switching sounds mid-sentence.
A day without it gets a plainer script built from its cards. The shloka itself is always read from the verse card,
slowly, so its words are never retyped.

Voice: Kokoro (open source, kokoro-onnx), model files from KOKORO_DIR (kokoro-v1.0.onnx, voices-v1.0.bin).
Output: a small mono MP3 and a JSON list of chapters with start and end times, which the app uses to light up the
card being read. The briefing is kept to 6 minutes: it speeds up a little, then drops the last news items if needed.
Only the last KEEP days of MP3 stay in data/audio (the chapter files stay); a day's own card file is never touched.
"""
import json, os, re, subprocess, sys, glob, tempfile
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')
OUT = os.path.join(DATA, 'audio')
VOICE = os.environ.get('SUTRAS_VOICE', 'hf_alpha')
MAX_SEC = 360
KEEP = 7
ORDER = ['open', 'news', 'markets', 'world', 'lessons', 'poems', 'verse', 'close']
GAP_PART, GAP_CH = 0.55, 1.1
WPS = 2.55  # words a second at speed 1, measured on Kokoro's Hindi voice

HI_DAY = ['सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवार']
HI_MON = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर']


def plain(t):
    return re.sub(r'\s+', ' ', str(t or '').replace('*', '')).strip()


def first_sent(t):
    t = plain(t)
    m = re.match(r'(.+?[.!?])(\s|$)', t)
    return m.group(1) if m else t


def is_english(lines):
    w = re.findall(r"[A-Za-z']+", ' '.join(lines).lower())
    common = {'the', 'a', 'is', 'it', 'and', 'of', 'to', 'in', 'were', 'was', 'i', 'you', 'my', 'we', 'wishes', 'be', 'that'}
    return bool(w) and sum(x in common for x in w) / len(w) > 0.2


def cards(d):
    for kind in ['news', 'markets', 'world', 'lessons', 'poems']:
        for c in d.get(kind) or []:
            yield kind, c


def auto_script(d):
    """A plainer briefing for a day without a listen field."""
    dt = date.fromisoformat(d['date'])
    P = [{'ch': 'open', 'say': f'नमस्ते, यह है Sutras की briefing, {HI_DAY[dt.weekday()]}, {dt.day} {HI_MON[dt.month - 1]}।'}]
    news = d.get('news') or []
    for i, c in enumerate(news[:6]):
        P.append({'ch': 'news', 'to': c['key'], 'say': ('पहले आज की खबरें। ' if i == 0 else '') + plain(c['t']) + '. ' + first_sent(c['b'])})
    for i, c in enumerate((d.get('markets') or [])[:2]):
        P.append({'ch': 'markets', 'to': c['key'], 'say': ('अब markets। ' if i == 0 else '') + first_sent(c['b'])})
    les = [c for c in d.get('lessons') or [] if c.get('tp') != 'veda' and c.get('take')]
    for i, c in enumerate(les[:2]):
        P.append({'ch': 'lessons', 'to': c['key'], 'say': ('आज का lesson: ' if i == 0 else 'और: ') + plain(c['t']) + '. ' + plain(c['take'])})
    for c in d.get('poems') or []:
        if c.get('lines') and is_english(c['lines']):
            P.append({'ch': 'poems', 'to': c['key'], 'say': f"{plain(c.get('by') or '').split(',')[0]} की कविता: " + ' '.join(plain(x) for x in c['lines'])})
            break
    v = next((c for c in d.get('lessons') or [] if c.get('tp') == 'veda' and c.get('vr')), None)
    if v:
        P.append({'ch': 'verse', 'to': v['key'], 'say': 'इसका मतलब: ' + plain(v['vr'].get('en')) + ' ' + plain(v.get('try') or '')})
    P.append({'ch': 'close', 'say': 'आज के लिए इतना ही। दिन अच्छा बीते।'})
    return P


def script(d):
    L = d.get('listen')
    parts = (L or {}).get('parts') if isinstance(L, dict) else None
    return [dict(p) for p in parts] if parts else auto_script(d)


def verse_lines(d, key):
    for kind, c in cards(d):
        if c.get('key') == key and c.get('vr'):
            return [plain(x) for x in c['vr'].get('dv') or []]
    return []


def words(t):
    return len(re.findall(r'[\wऀ-ॿ]+', t))


def estimate(P, d, speed=1.0):
    s = 0.0
    for p in P:
        n = words(p['say']) + (words(' '.join(verse_lines(d, p.get('to')))) * 1.4 if p['ch'] == 'verse' else 0)
        s += n / WPS / speed + GAP_PART
    return s


class Voice:
    def __init__(self):
        from kokoro_onnx import Kokoro
        kd = os.environ.get('KOKORO_DIR', os.path.join(ROOT, '.kokoro'))
        self.k = Kokoro(os.path.join(kd, 'kokoro-v1.0.onnx'), os.path.join(kd, 'voices-v1.0.bin'))
        self.sr = 24000

    def ph(self, t):
        # Kokoro's Hindi reading drops the danda, so sentences ran together: read it as a full stop.
        # Roman words come back marked (en)...(hi); the marks are not speech.
        p = self.k.tokenizer.phonemize(t.replace('।', '.').replace('॥', '.'), 'hi')
        return re.sub(r'\((?:en|hi|en-us|en-gb)\)', '', p).strip()

    def say(self, t, speed):
        import numpy as np
        out = []
        for s in re.split(r'(?<=[.!?।॥])\s+', plain(t)):
            if not s.strip():
                continue
            a, sr = self.k.create(self.ph(s), voice=VOICE, speed=speed, is_phonemes=True)
            out += [a, np.zeros(int(sr * 0.16), dtype=a.dtype)]
        return np.concatenate(out) if out else np.zeros(1, dtype='float32')


def render(d, P, speed):
    import numpy as np
    V = Voice()
    chunks, meta, t = [], [], 0.0
    prev = None
    for p in P:
        gap = (GAP_CH if prev and prev != p['ch'] else GAP_PART) if prev else 0.3
        z = np.zeros(int(V.sr * gap), dtype='float32')
        chunks.append(z); t += gap
        t0 = t
        if p['ch'] == 'verse':
            for line in verse_lines(d, p.get('to')):  # the shloka, slow, with a breath between its lines
                a = V.say(line, speed * 0.8)
                chunks += [a, np.zeros(int(V.sr * 0.5), dtype='float32')]
                t += len(a) / V.sr + 0.5
            chunks.append(np.zeros(int(V.sr * 0.6), dtype='float32')); t += 0.6
        a = V.say(p['say'], speed)
        chunks.append(a); t += len(a) / V.sr
        meta.append({**{k: p[k] for k in ('ch', 'to') if p.get(k)}, 't0': round(t0, 2), 't1': round(t, 2), 'say': p['say']})
        prev = p['ch']
    chunks.append(np.zeros(int(V.sr * 0.6), dtype='float32')); t += 0.6
    return np.concatenate(chunks), V.sr, meta, round(t, 2)


def fit(d, P):
    """Speed up a touch, then drop the last news items, until the estimate fits in MAX_SEC."""
    speed = 1.0
    while estimate(P, d, speed) > MAX_SEC and speed < 1.12:
        speed = round(speed + 0.04, 2)
    while estimate(P, d, speed) > MAX_SEC:
        news = [i for i, p in enumerate(P) if p['ch'] == 'news']
        if len(news) <= 3:
            break
        P.pop(news[-1])
    return P, speed


def prune():
    mp3 = sorted(glob.glob(os.path.join(OUT, 'brief-*.mp3')))
    for f in mp3[:-KEEP]:
        os.remove(f)


def main(argv):
    ds = argv[0]
    d = json.load(open(os.path.join(DATA, f'day-{ds}.json'), encoding='utf-8'))
    P, speed = fit(d, script(d))
    if '--script' in argv:
        for p in P:
            print(f"[{p['ch']}{' ' + p['to'] if p.get('to') else ''}] {p['say']}")
        print(f'estimated {estimate(P, d, speed):.0f} s at speed {speed}')
        return 0
    audio, sr, meta, dur = render(d, P, speed)
    if dur > MAX_SEC + 20:  # the estimate was off: once more, faster
        speed = round(speed * dur / MAX_SEC, 2)
        audio, sr, meta, dur = render(d, P, speed)
    os.makedirs(OUT, exist_ok=True)
    import soundfile as sf
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, 'b.wav')
        sf.write(wav, audio, sr)
        mp3 = os.path.join(OUT, f'brief-{ds}.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '40k',
                        '-metadata', f'title=Sutras briefing, {ds}', '-metadata', 'artist=Sutras', mp3], check=True)
    info = {'date': ds, 'dur': dur, 'voice': VOICE, 'speed': speed, 'src': 'listen' if d.get('listen') else 'auto',
            'size': os.path.getsize(mp3), 'parts': meta}
    with open(os.path.join(OUT, f'brief-{ds}.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(info, ensure_ascii=False, separators=(',', ':')))
    prune()
    print(f'Briefing for {ds}: {dur:.0f} s, {len(meta)} parts, {info["size"] // 1024} KB, speed {speed}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
