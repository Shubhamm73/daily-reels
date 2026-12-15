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
| `data/history-YYYY-MM.json` | `{"month","entries":[{k,kind,tp,t,fp,c,d,lv,fx,by?}]}` for every non-world card ever published; `kind` is `news markets lesson poem`, `fp` the headline fingerprint (section 9), `c` the first 160 characters of `b` | appended, never rewritten |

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
| `art` | picture plan — section 6. Required on news, markets and poems. Optional on World now (it draws its own panel) and lessons (chalkboard fallback) |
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
- `hero` — `1` on the top 3 to 5 news cards of the day. A hero card gets a bespoke composed picture
  (section 6.2) and a taller frame. At most 5 per day.

**Markets**: the first card is the day's `snapshot` (chart with 8 tiles).

**World**: keys persist across days and are copied forward; `rev` goes up by 1 whenever a fact changes.
`w-levers` carries a `quad` chart pointing at 4 of today's cards (`go` = key).

**Lessons**: `hook`, `b`, `take` <200, `try` <160, `q` `{q, o:[3–4 options], a:index of the right one, w:why}`, `lv` 1–3,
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

### 6.2 Composed pictures (`kit`)
For stories no preset fits, and for every hero card, the picture is composed from a kit of drawn parts:

```
"art": { "s": "kit", "set": <place>, "sky": <sky>, "parts": [ {"p": <part>, "x": 0-360, "y": 0-200, "z": 0.3-2.4, "l": <label?>, ...options} ], "tag": "...", "cap": "..." }
```

- `set` — the place: `plain mountains village dry desert airport city coast sea farmland chamber office space`.
  Parts stand on the ground at or below the place's horizon (about y 145–160; `sea` 120; `space` has no ground).
- `sky` — `day dawn dusk night overcast snow haze storm space indoor`. The app enforces tone: a grim card
  never gets `day` or `dawn` (it becomes `overcast`), a tense card never gets `day`, and a hopeful or
  upbeat card never gets `storm`. Use `indoor` with `chamber` and `office`, `space` with `space`.
- `parts` — up to 8. Each part stands on its base point (`x`,`y`) on the 360 x 200 grid; `z` scales it
  (1 is the drawn size). Parts lower on the picture are drawn in front. `l` puts a small dark label above the
  part (keep it under about 22 characters). Options: `r: 1` mirrors a part; `c` is a colour (`#rrggbb`);
  `f` is a two-letter flag code (section 6.3).
- Rule: the parts come from the story's own facts (what happened, where, to whom). No two cards in the last
  7 days may share the same `set` + parts list. `cap` describes the picture in plain words (alt text).
- A composed picture is never cropped: lay it out for the whole 360 x 200 frame.

Parts (drawn height at `z: 1`, options):

| Group | Parts |
|---|---|
| Places and buildings | `house` (44, `c` wall colour; snow on its roof under a `snow` sky), `ruin` (34, a collapsed home), `tent` (34, `c`), `tower` (86, airport control tower), `terminal` (40), `datacenter` (50), `rack` (60, server rack), `bank` (90), `parl` (90, parliament), `factory` (70), `hall` (60, columned hall) |
| People | `person` (108, `pose` stand/point/think/hold/wave/cheer, `sk` skin 0–4, `hs` hair short/swept/side/bald/long/bun/cap, `c` clothes), `rescuer` (108, helmet and orange vest), `child` (70), `crowd` (70, four people), `queue` (70, five people waiting), `leader` (108, in a suit; `f` lapel flag; `pose` also shakeR/shakeL for a handshake pair) |
| Transport | `prop` (40, turboprop airliner), `jet` (34, `climb: 1`), `truck` (40, relief truck), `car` (34), `ship` (40, `oil: 1` tanker, `war: 1` warship) |
| Land and weather | `tree` (56), `pine` (60), `acacia` (56), `dryplant` (24, withered plants), `crop` (30), `crack` (6, a crack across the ground, about 120 wide), `rubble` (14), `rock` (22), `smoke` (60), `fire` (30), `cloud` (40, `rain: 1`), `bird` (20, flying), `perch` (22, a bird sitting), `dove` (30, with an olive branch), `branch` (30) |
| Things | `bowl` (16, empty bowl), `sack` (30, food sack), `crate` (24), `chair` (44), `table` (30, about 140 wide), `flag` (66, flag on a pole, `f`), `sign` (44, with `l`), `pin` (40, map pin), `screen` (60, video screen, `f` shows a flag on it), `heater` (24), `well` (34), `cloudup` (44, cloud with an up arrow), `pill` (40, medicine bottle), `laptop` (50, laptop with a falling line), `seesaw` (30, `w` width, `tilt` degrees) |
| Space | `sun` (24, a far, small sun), `planet` (40, `rr` radius, `ring: 1`, `q: 1` draws a question mark), `icy` (10, a small icy body), `orbit` (an orbit ellipse centred on x,y; `w` half-width; `dash: 1`), `telescope` (50) |

Hero cards (`hero: 1`, section 4) must use `kit` and are shown in a taller frame: the picture gains 40 units of
sky above y 0, so keep the tag and labels within the normal frame.

### 6.3 Flags
Two-letter codes the app can draw (an unknown code draws nothing): us in cn jp il ir ru ua rs de fr it be ca gb eu
za br eg kr un sa so ss ye sy iq ae qa tr pk bd np lk af mx ar au nz id pl nl at hu bg ee lt lv th ie ro ng ml td
ci pe es pt ch se no dk fi gr vn ph my sg tw kp cl co ve cu ke et sd ly ma dz gh ps jo lb kw om bh az am ge by kz
mm ht.

### 6.4 Lesson pictures
A lesson draws a board with its title and an icon for its idea. The app picks the icon from words in the
title and never repeats one on the same day. To choose it yourself, set `ic` on the lesson to one of:
`dtree hourglass pen layers anchor flagp pin bell three quest gap gate split scale target brain bulb book eye
clock globe person people gear shield chat heart bolt coin chip gov deal leaf factory up down`.

## 7. Motion: `fx`

`entrance/background/headline`, for example `drop/stars/rise`. **Today the app draws only the headline part**
(and a gentle tone effect chosen from `tone`); the entrance and background parts are checked and stored so
cards stay varied, and start to show when the app learns them. Grim cards and anything in `elegy`, `ink` or
`essay` lettering use only `rise blur slide` for the headline.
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
Per day: `stat` ≤ 8, `steps` ≤ 10, `bars` + `hbars` ≤ 10. New kind from item 4: `spans`.

### 8.1 Parameters by kind

Common: `cap` (caption under the chart, ≤ 60 chars; it is also the heading of the "Show the exact
figures" table), `dec` (decimals), `pre` (before a value, such as `$`), `suf` or `unit` (after a value).

| kind | fields | items (`items[]`) |
|---|---|---|
| `bars` | `items` (2–6), `max`, `dec`, `unit`, `lg` [solid label, dashed label] | `l` ≤ 12, `v`, `hi`, `f` (estimate or forecast, drawn dashed) |
| `hbars` | `items` (2–6), `max`, `suf` | `l` ≤ 22, `v`, `hi` |
| `dbars` | `items` (2–6), `dec`, `unit`, `lim` (fixed scale either way, so a tiny move looks tiny) | `l`, `v` (signed) |
| `split` | `rows`, `mode` | `l`, `a`, `b`, `la`, `lb` |
| `line` | `pts` (3–12), `dec`, `pre`, `unit` | `l`, `v` |
| `donut` | `items` (parts of one whole, 2–5), `dec`, `unit` | `l`, `v` |
| `gauge` | `v`, `max`, `t`, `dec`, `suf`, `l`, `sub` | |
| `stat` | `v`, `l`, `dec`, `pre`, `suf`, `of` (the whole it is part of) | |
| `steps` | `items` (2–5 strings; "Date: text" for dated steps), `cycle` (true only if the steps loop) | |
| `spans` | `from`, `to` (YYYY-MM-DD or year), `marks[]`, `note` | `l`, `a`, `b`, `hi`, `f` (ended or planned, drawn grey), `s` (right label) |
| `quad` | `items` (4) | `l`, `go` (a card key) |
| `snapshot` | `tiles` (8) | `l`, `v`, `c` (% change), `dec`, `pre`, `suf` |

### 8.2 How the chart shape is chosen

The app sorts each chart into a family by meaning (`stat`: one number; `steps`: an order of events;
amounts: `bars` or `hbars`) and picks a shape from that family that is honest for these numbers. Fields that
open honest shapes: `of` (a part of a known whole), `cycle`, `whole` (amounts that really add up to one
total), `time` (amounts at points in time). A forecast or estimate always gets plain bars with dashed
outlines. To force one shape, set `chart` to a name from the family:
`stat`: `ring odo stamp dots meter thermo blocks years`;
`steps`: `rail chev cards flow pills cal circle`;
amounts: `bars hbars lolli versus stack slope`.
A forced shape that breaks a rule above is ignored. Never stack amounts that don't add up, and never draw
plain amounts as areas or in 3D.

## 9. Uniqueness

- A `key` never repeats history (World now keys excepted: they are kept and copied forward).
- A headline's fingerprint (its first 8 different content words, lower case, without possessive 's, one-letter
  words and small words such as the, of, who, how) shares at most 4 words with any earlier one.
- A preset scene is shared by at most 2 cards a day; grim or tense cards get no cheerful scene.
- No picture, chart or composed scene identical to one from the last 7 days.

## 10. How a new day is published

1. The daily routine writes the day as `daily-reels-YYYY-MM-DD.json` (this format, compact JSON) into the
   Drive folder **Daily reels inbox**, which is shared "anyone with the link can view" (nothing in it is
   private). Routines cannot push to GitHub, so they never touch the repo. The routine saves each day once.
2. The GitHub Action `.github/workflows/import-day.yml` runs at 7:05, 7:35 and 8:35 AM IST. It runs
   `scripts/fetch_inbox.py`, which reads the folder's public listing page (an unofficial Google page) and
   downloads today's file. The folder keeps the canary file `daily-reels-2000-01-01.json`: if the listing stops
   showing it, the run fails loudly, because the page changed or the folder lost its link sharing. Never
   delete the canary. A manual run with "test" ticked only fetches, and publishes nothing.
3. `scripts/import_day.py` refuses the day unless it passes `scripts/check_day.py`, is today or yesterday in
   India, is newer than the newest published day and has no file yet. It then writes `day-DATE.json`,
   `latest.json`, and appends to `index.json` and `history-YYYY-MM.json`. Nothing else in the repo changes.
4. The Action commits "Feed for DATE", pushes to main and waits until the live `latest.json` shows the date.
   A failure shows as a failed run, which GitHub emails to the repo owner.

**Checker and app stay in step.** `scripts/vocab.json` lists every name the app can draw (scenes, kit parts,
places, skies, charts, chart shapes, lettering, headline motions, props, icons, flags). `node scripts/vocab.cjs`
writes it from the built app, so a change to what the app can draw updates this file, the checker and
QUALITY-RULES.md in the same commit.
