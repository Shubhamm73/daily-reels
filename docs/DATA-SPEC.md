# Daily reels day-data format (format 2)

Status: **draft, 15 Dec 2026.** This file is the single source of truth for what a day file may contain.
Fields marked *(planned: item N)* are agreed but not drawn by the app yet; the app ignores them until that
checklist item lands, and this file is updated in the same commit. Item 9 finishes this file with a full
worked example card for every kind and the complete scene and chart parameter tables.

The rule behind format 2: **every card carries its own drawing plan** (art, lettering, chart, motion, mood).
The app holds no per-day tables. Anything the app guesses from words is only a fallback for old files.

## 1. Files

| File | What | Written how |
|---|---|---|
| `data/day-YYYY-MM-DD.json` | one day | compact JSON (`,` `:` separators, keys sorted, UTF-8, no trailing newline) |
| `data/latest.json` | byte-identical copy of the newest day | same |
| `data/index.json` | `{"days":[{date,news,markets,world,lessons,poems}]}`, one entry per day, oldest first | appended, never rewritten |
| `data/history-YYYY-MM.json` | `{"entries":[{k,kind,tp,t,fp,c,d,lv,fx,by?}]}` for every non-world card ever published | appended, never rewritten |

A past day's file is never deleted or overwritten by the daily run. Plain text only inside strings: no
`< > " \` \\` (curly quotes are fine), no HTML, no empty strings, no NaN.

## 2. The day

```
{ "fmt": 2, "date": "2026-12-15", "updated": "2026-12-15T06:55:00+05:30", "note": "...",
  "news": [8–10], "markets": [5–7], "world": [≥5], "lessons": [13–17], "poems": [2–3] }
```

- `fmt` — 2 for this format. Files without it are format 1 (13 and 14 Dec until they are redrawn).
- `updated` — IST, `+05:30`.
- `note` — one line on the day, < 200 characters.

## 3. Fields every card has

| Field | Rule |
|---|---|
| `key` | lower-case slug, unique in this day and never used in history (world cards keep their key forever) |
| `tp` | `news`, `markets`, `world`, `poem`, or a lesson topic: `micro game psych pers ethics math cs ai ml philo` |
| `t` | headline, < 90 |
| `sh` | 2–3 word short name |
| `tone` | `grim tense steady hopeful upbeat` — how the story feels; drives palette, lettering and motion strength |
| `mood` | markets `up down flat`; news and world `good bad tense neutral`; lessons and poems `curious thinking playful tender proud calm` |
| `fx` | `entrance/background/headline` — see section 7 |
| `ty` | lettering style, optional — section 5 |
| `art` | picture plan — section 6. Required on news, markets, world, poems. Optional on lessons (chalkboard fallback) |
| `prop` | the story's subject, drawn small on its section pages: one of `oil chip coins bank capitol parl factory ship blast storm tree globe dish house wheat car`, or `flags:xx` / `flags:xx,yy` (2 flags max) |
| `links` | `[{to, r <90, an:1 if it is our analysis}]`; every `to` is a key in this day; each news card links to at least one card |
| `s` | sources `[[name, https url], ...]` from pages actually read that day |

## 4. Fields by kind

**News and markets**: `when`, `hook` <110, `b` <380, `why` <260, `facts` (≤3 pairs, label ≤14, value ≤12),
`v` (chart, section 8), `dt` (story page):
- `dt.d` — `p` 300–460 characters, `pts` 3–4 items of 60–130.
- `dt.n` — `f` 3–4 pairs (label ≤18, value ≤14), `p` 120–260, optional `v` chart.
- `dt.w` — `pts` exactly 3 items of 60–130.
- `dt.s` — extra https sources.
- `hero` — `1` on the top 3 to 5 news cards of the day *(planned: item 3)*. A hero card gets a bespoke
  composed picture (section 6.2) and a taller frame. At most 5 per day.

**Markets**: the first card is the day's `snapshot` (chart with 8 tiles).

**World**: keys persist across days and are copied forward; `rev` goes up by 1 whenever a fact changes.
`w-levers` carries a `quad` chart pointing at 4 of today's cards (`go` = key).

**Lessons**: `hook`, `b`, `take` <200, `try` <160, `q` `{q, o:[4], a:index, w:why}`, `lv` 1–3,
`ref` (key of an earlier lesson it builds on, must exist in history). Every topic appears at least once a day.

**Poems**: `lines` 2–6, `by` (poet, or `Original for Daily reels`), `b` <300. Roman script. Original or truly
public domain, always attributed. Never glorifies despair, self-harm or giving up; ends on reflection,
dignity or a small way forward.

## 5. Lettering: `ty`

One named style per card, optional. All fonts are free (SIL OFL 1.1) and stored in `fonts/` (see
fonts/LICENSES.md). Body text is always Inter. The headline animates word by word with the third part of
`fx`.

| `ty` | face | feel | use for |
|---|---|---|---|
| `report` | Inter, heavy | plain and firm | steady news, default |
| `elegy` | Newsreader | quiet serif | deaths, disasters, grief |
| `alarm` | Anybody, condensed and heavy | urgent | tense news, sharp market falls |
| `warm` | Fraunces, soft | warm and human | hopeful news, deals, rescues |
| `bright` | Bricolage Grotesque | lively | upbeat news, records, launches |
| `ledger` | Space Grotesk | numbers first | markets on an ordinary day |
| `essay` | Fraunces italic | reflective | philosophy and ethics lessons |
| `lab` | Space Grotesk | precise | maths, computing, ML and AI lessons |
| `play` | Bricolage, slightly narrow | curious | game theory, psychology, persuasion, economics lessons |
| `ink` | Cormorant italic | lyrical | poems |
| `atlas` | Anybody, wide | big picture | World now |

If `ty` is missing or unknown, the app picks: poems `ink`; World now `atlas`; lessons by topic as above;
markets `alarm` when tone is grim or tense, else `ledger`; news by tone (grim `elegy`, tense `alarm`,
hopeful `warm`, upbeat `bright`, steady `report`). Set `ty` only to override that choice.
Grief and poems (`elegy`, `ink`, `essay`, any grim card) only use the calm headline motions
`rise blur slide`.

## 6. Pictures: `art`

### 6.1 Preset scenes (works today)
`{ "s": <scene>, ...parameters, "tag": <short label on the picture>, "cap": <one-line description, used as alt text> }`

Scenes in use: `deal summit peace road blast climate space market oil bond bank chip dial piles vote capitol
strait factory flows council levers board duo ship lock meet poem chalk`. Each has its own parameters
(for example `deal`: `fa fb la lb doc goal`; `dial`: `v` (the figure shown), `g` (needle 0–1, or a short name such as `VIX`; then `v` sets the needle on `min`–`max`, VIX defaults 10–45), `lo hi tag`; `piles`: `items [label, n, colour, text]` (n is the real amount; piles are scaled so the biggest is 14 coins);
`poem`: `m` = `moon stars heart garden sunlight seasons mirror phone weight`). The full parameter table is
added in item 9. The scene `scene` (raw drawing) is never written by the daily run.

### 6.2 Composed pictures *(planned: item 3)*
For stories no preset fits, and for every hero card, the picture is composed from a kit of drawn parts:

```
"art": { "s": "kit", "set": <backdrop>, "sky": <sky>, "parts": [ {"p": <part>, "x": 0-360, "y": 0-200, "z": 0.5-2, "l": <label?>} ], "tag": "...", "cap": "..." }
```

- `set` — the place type (for example mountains, city, coast, desert, farmland, sea, chamber, office).
- `sky` — time and weather, matched to `tone` (a grim card never gets a bright sunny sky).
- `parts` — up to 8 drawn objects, people poses, landmarks or simple original map outlines, placed on a
  360 x 200 grid. The part list is fixed by item 3 and published here.
- Rule: the parts come from the story's own facts (what happened, where, to whom). No two cards in the last
  7 days may share the same `set` + parts list.

## 7. Motion: `fx`

`entrance/background/headline`, for example `drop/stars/rise`.
- entrance: `rise zoom iris tilt slide flip curtain drop swirl unfold`
- background: `orbs aurora grid rays dots waves stars silk`
- headline: `rise blur slide scale drop skew flip`

Poems use soft parts only. No part equal to the card before it; no topic reuses yesterday's `fx`; at least
7 entrances and 6 backgrounds used per day. Item 5 may add parts; it adds them here.

## 8. Charts: `v`

`{ "k": <kind>, ... }`. Kinds: `bars hbars dbars split line donut gauge stat steps quad snapshot council
hemi pyramid oil capitol chip link`. Every number in a chart comes from the card's sources; illustrative
numbers are not allowed (use `steps` or `quad` for ideas without numbers).
`gauge`: `v` value, `max`, `l` label, optional `sub`, `dec`, `suf` (shown after the value, such as `%`)
and `t` (a number that draws a threshold mark; anything else is ignored).
Per day: `stat` ≤ 8, `steps` ≤ 10, `bars` + `hbars` ≤ 10. Item 4 adds the per-kind parameter table and any
new kinds.

## 9. Uniqueness

- A `key` never repeats history.
- A headline's fingerprint (its first 8 content words) shares at most 4 words with any earlier one.
- A preset scene is shared by at most 2 cards a day; grim or tense cards get no cheerful scene.
- No picture, chart or composed scene identical to one from the last 7 days.
