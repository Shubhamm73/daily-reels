# Daily reels day-data format (format 2)

Status: **in use from 15 Dec 2026.** This file is the single source of truth for what a day file may contain.
`docs/QUALITY-RULES.md` says what makes a day good; `scripts/check_day.py` checks a day against both, and
`scripts/render_check.mjs` checks how every card looks in Chrome. A change to what the app can draw updates
this file, QUALITY-RULES.md, the checker and `scripts/vocab.json` in the same commit. Section 11 has a full
worked example of every kind of card.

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

- `fmt` — 2 for this format. Every published day is format 2 (13 and 14 Dec were redrawn on 15 Dec).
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

### 5.1 Key words, key points and quotes

Every card styles what matters the same way, so the reader's eye lands on it. Formatting only: the
typeface does not change.

| What | How to write it | How it shows |
|---|---|---|
| Key word or phrase | wrap it in stars: `*complete ceasefire*` | bold and bright, with a soft underline in the card's colour |
| Key-point line | the fields `why` (news, markets), `take` (lessons, poems) and `try` (lessons) | a line with a coloured bar and a coloured label: Why it matters, Remember, Try it today, Take with you |
| Short quotation inside the text | curly quotes: `“all is well, Ma”` (6 to 240 characters inside) | italic, set apart |
| Pull quote | `qt`: `{"q": the exact words, "by": who said them}` (optional) | a set-apart block with a large quote mark and the speaker underneath, on the story page; poems' lines use the same look |

- **Every card's `b` marks 1 or 2 key words or phrases** with stars. Stars may also go in `why`, `take`,
  `try`, `dt.d.p`, `dt.n.p` and the `dt.d` / `dt.w` points; nowhere else (never in `t`, `sh`, `hook`,
  `facts`, `lines`, sources or links). At most 2 per field; each 1 to 8 words, at most 60 characters,
  no space just inside a star. Mark the words a reader should remember: the decision, the thing that
  changed, the idea's name. Numbers are already shown bold, so mark words, not bare numbers.
- Stars count toward a field's length limit. Anywhere the app cannot style them (share text, pictures,
  search) it shows the plain words.
- `qt.q` is the bare quoted words, 20 to 220 characters, no stars or quote marks (the app adds them).
  `qt.by` names the speaker, 2 to 80 characters. Only a quote read word for word on a page listed in
  that card's `s`, the same day. Never shorten a quote so it changes meaning, and never invent one.
- Curly quotes must be balanced in every string.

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

### 6.5 How the app draws them (round 3, from 15 Dec)
Nothing above changes for the daily run: it keeps writing the same `art`, `facts` and `v` fields. The app now
turns them into a clean line-art chart in the style of a news graphic: no figures, characters or people, only
lines, numbers and simple line icons, each section in its own colour and background pattern.

| Section | What the picture shows | What it draws from |
|---|---|---|
| News | a line icon, the key fact large, a second fact, and the story's chart | first and second `facts` pairs, `v`, words in the headline for the icon |
| Markets | the key move large (green up, red down) beside its chart (bars, diverging bars, a dial, a trend line) | `facts`, `v` |
| World now | the key fact beside a seat chart, timeline, link or bars | `facts`, `v` |
| Lessons | the subject and its steps, boxes, bars, a ring or a dial | `v` (steps, quad, bars, donut, stat), else `take` |
| Poems | one quiet line drawing of the poem's image (moon, sun, stars, heart, cloud, waves, phone) and the title | `art.m`, else words in the title and lines |

The picture's look name `line` is the app's own and is never written in a day file. Write facts so that the
first `facts` pair is the one number a reader should take away; it is the largest thing on the picture, and
the second pair sits under it. Give `v` real numbers (`items` with `v`) so the chart beside it has something
to draw; without them the picture falls back to a large line icon. A story's full page draws its "In numbers",
"What to watch", "Try it" and "Connects to" pictures from `dt.n.f` (or `facts`), `dt.w.pts`, `try` and
`links` in the same style. A picture draws its lines once when its card settles on screen, then stays still.

### 6.6 Side-by-side tables
A story's chart that compares 3 or more things (`bars`, `hbars`, `dbars`, `quad`, `spans` with 3+ `items`)
also gets a "Side by side" table under it on the story page, built from the same `items`, with the first
source as its credit. No extra field is needed. Items with `f: 1` show as forecasts.

## 7. Motion: `fx`

`entrance/background/headline`, for example `drop/stars/rise`. **Today the app draws only the headline part**
(and a gentle tone effect chosen from `tone`); the entrance and background parts are checked and stored so
cards stay varied, and start to show when the app learns them. Grim cards and anything in `elegy`, `ink` or
`essay` lettering use only `rise blur slide` for the headline.
- entrance: `rise zoom iris tilt slide flip curtain drop swirl unfold`
- background: `orbs aurora grid rays dots waves stars silk`
- headline: `rise blur slide scale drop skew flip`

Poems use soft parts only. No part equal to the same part on the card before it in the same list; no topic reuses yesterday's `fx`; at least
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
| `line` | `pts` (2–12), `dec`, `pre`, `unit` | `l`, `v` |
| `donut` | `items` (parts of one whole, 2–5), `dec`, `unit` | `l` (≤ 30 characters; wraps onto two lines of about 16), `v` |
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

**Before anything is published, the day must pass:** `python3 scripts/check_day.py FILE` (every rule in
this file and the checked rules in QUALITY-RULES.md, plus the last 7 days of history). The Checks workflow
(`.github/workflows/checks.yml`) runs on every push: the build is current, `vocab.json` is current, every day
passes the checker, and `node scripts/render_check.mjs` opens every card of every day in Chrome at 390x844 and
1440x900, in the feed and in its full story, and fails on console errors, cut-off text, labels outside their
picture, blank pictures or a page wider than the screen. It keeps a screenshot of every card as a run artifact.

**Checker and app stay in step.** `scripts/vocab.json` lists every name the app can draw (scenes, kit parts,
places, skies, charts, chart shapes, lettering, headline motions, props, icons, flags). `node scripts/vocab.cjs`
writes it from the built app, so a change to what the app can draw updates this file, the checker and
QUALITY-RULES.md in the same commit.

## 11. Worked examples

One real card of each kind from `data/day-2026-12-15.json`, exactly as published (it passes
`scripts/check_day.py`). Copy the shape, never the words.

### 11.1 News

A news card (hero, grim): the Gansu earthquake. Grim tone: a snowy mountain scene with rescuers, tents and ruins and no cheerful parts, a soft headline motion (`blur`), and no `ty`, so the app picks quiet lettering from the tone; a composed kit picture in the taller hero frame; a `split` chart.

```json
{
  "art": {
    "cap": "Collapsed mud-brick homes in a snowy mountain village, with rescuers and a tent",
    "parts": [
      {
        "p": "pine",
        "x": 334,
        "y": 154,
        "z": 0.75
      },
      {
        "p": "house",
        "x": 290,
        "y": 152,
        "z": 0.75
      },
      {
        "p": "tent",
        "x": 48,
        "y": 166,
        "z": 1
      },
      {
        "p": "ruin",
        "x": 236,
        "y": 166,
        "z": 1.5
      },
      {
        "p": "ruin",
        "x": 104,
        "y": 174,
        "z": 1.9
      },
      {
        "p": "rescuer",
        "x": 170,
        "y": 180,
        "z": 0.44
      },
      {
        "p": "rescuer",
        "pose": "hold",
        "x": 192,
        "y": 184,
        "z": 0.42
      },
      {
        "p": "crack",
        "x": 200,
        "y": 194,
        "z": 1.2
      }
    ],
    "s": "kit",
    "set": "mountains",
    "sky": "snow",
    "tag": "Huining county, Gansu"
  },
  "b": "The quake hit Huining county in Baiyin city at a depth of about 10 km, *killing at least 59* in Gansu and 2 in neighbouring Ningxia, with more than 121 injured. About 900 rescuers are searching in snow and sub-zero cold.",
  "dt": {
    "d": {
      "h": "What happened",
      "p": "The quake struck Huining county, part of Baiyin city, at 5:13 a.m. local time on Monday, while most people were asleep. It was felt in Lanzhou, about 143 km away. Rural mud-brick houses collapsed, walls cracked, and roads suffered collapses and landslides. Snow has fallen in the county since December 12, and frozen mountain roads are slowing rescuers.",
      "pts": [
        "The China Earthquake Networks Center rated it 5.8; the US Geological Survey rated it 5.4.",
        "Relief teams are sending tents, heaters and warm clothing, Seoul Economic Daily reports.",
        "Xi Jinping ordered an all-out rescue from Miami, where he is at the G20.",
        "Rural homes in the area are often built of mud brick, which collapses easily in quakes."
      ]
    },
    "n": {
      "f": [
        [
          "Magnitude (China)",
          "5.8"
        ],
        [
          "Magnitude (USGS)",
          "5.4"
        ],
        [
          "Local time",
          "5:13 a.m."
        ],
        [
          "Rescuers",
          "~900"
        ]
      ],
      "h": "By the numbers",
      "p": "The death toll rose through the day, from 39 in early reports to at least 61. Two of the dead were in Ningxia Hui Autonomous Region, next to Gansu."
    },
    "s": [
      [
        "Seoul Economic Daily",
        "https://en.sedaily.com/world/2026/12/14/magnitude-58-quake-kills-at-least-61-in-chinas-gansu"
      ],
      [
        "Al Jazeera",
        "https://www.aljazeera.com/news/2026/12/14/earthquake-in-northwest-china-kills-at-least-39"
      ]
    ],
    "w": {
      "h": "What to watch",
      "pts": [
        "Whether the toll keeps rising as rescuers reach villages cut off by landslides and snow.",
        "Shelter for families whose homes fell, with nights below freezing.",
        "Aftershocks, which often follow quakes of this size in the region."
      ]
    }
  },
  "facts": [
    [
      "Dead",
      "61+"
    ],
    [
      "Injured",
      "121+"
    ],
    [
      "Depth",
      "~10 km"
    ]
  ],
  "fx": "drop/grid/blur",
  "hero": 1,
  "hook": "It struck at 5:13 in the morning, in snow, and brought down mud-brick homes in hill villages.",
  "key": "gansu-quake",
  "links": [
    {
      "r": "Xi ordered the rescue from Miami, where he is at the G20.",
      "to": "g20-putin-video"
    }
  ],
  "mood": "bad",
  "prop": "house",
  "s": [
    [
      "Seoul Economic Daily",
      "https://en.sedaily.com/world/2026/12/14/magnitude-58-quake-kills-at-least-61-in-chinas-gansu"
    ],
    [
      "Al Jazeera",
      "https://www.aljazeera.com/news/2026/12/14/earthquake-in-northwest-china-kills-at-least-39"
    ]
  ],
  "sh": "Gansu quake",
  "t": "A 5.8 earthquake in China’s Gansu province kills at least 61 people in freezing cold",
  "tone": "grim",
  "tp": "news",
  "v": {
    "cap": "Deaths by province, early count",
    "k": "split",
    "mode": "claims",
    "rows": [
      {
        "a": 59,
        "b": 2,
        "l": "Where the dead were",
        "la": "Gansu",
        "lb": "Ningxia"
      }
    ]
  },
  "when": "Mon, Dec 14",
  "why": "China’s quake agency rated it 5.8 and the US Geological Survey 5.4. Xi Jinping, in Miami for the G20, ordered an all-out rescue."
}
```

### 11.2 Markets

A markets card: the US reversal on Monday. A `dbars` chart of the biggest movers, signed, with the main story (Boeing) highlighted; the close, the move and the reason, in that order.

```json
{
  "art": {
    "cap": "A computer chip on a falling trading screen",
    "flag": "us",
    "l": "SOX −3%",
    "s": "chip"
  },
  "b": "The S&P 500 fell 81.59 points to 6,984.58 and the Dow lost 494.33 points, with the *Philadelphia chip index* down 3.07%. Boeing fell 5.44% and Intel 5.11%, while Tesla rose 3.84%.",
  "dt": {
    "d": {
      "h": "What happened",
      "p": "Stocks rose in the morning and then sold off. CEO Economy, which tracks 44 large US companies, counted 33 that fell. Boeing closed at $151.17 and Intel at $51.86, while Tesla closed at $362.57. The small-company Russell 2000 index fell 0.97% to 2,620.58. Neither source pointed to one piece of news that turned the market.",
      "pts": [
        "Qualcomm fell 4.69% and Lam Research 4.21%, both tied to chip demand.",
        "Western Digital rose 3.77%, one of the few technology shares to gain on the day.",
        "The Dow’s 494-point drop is about 1.0%, close to the S&P 500’s fall.",
        "Last week the S&P 500 lost 3.2% and the Dow 3.5%, so Monday added to recent losses."
      ]
    },
    "n": {
      "f": [
        [
          "Dow points",
          "−494.33"
        ],
        [
          "Nasdaq points",
          "−279.21"
        ],
        [
          "Russell 2000",
          "−0.97%"
        ],
        [
          "Tesla",
          "+3.84%"
        ]
      ],
      "h": "By the numbers",
      "p": "Monday’s drop came after a week in which the S&P 500 lost 3.2%. Chip shares led both moves, which puts this week’s AI-related results in focus."
    },
    "s": [
      [
        "CEO Economy",
        "https://ceoeconomy.com/article/nyse-market-close-2026-12-14"
      ],
      [
        "Yahoo Finance",
        "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212215163.html"
      ]
    ],
    "w": {
      "h": "What to watch",
      "pts": [
        "Whether chip stocks steady after Oracle’s results and its AI cloud forecast.",
        "US retail sales and inflation data later in the week, which feed Fed rate bets.",
        "For Indian IT firms, a weaker US tech mood can weigh on their shares too."
      ]
    }
  },
  "facts": [
    [
      "S&P points",
      "−81.59"
    ],
    [
      "Chip index",
      "−3.07%"
    ],
    [
      "Fallers",
      "33 of 44"
    ]
  ],
  "fx": "swirl/grid/scale",
  "hook": "33 of 44 big US companies tracked by CEO Economy fell. Intel and Qualcomm lost about 5%.",
  "key": "us-mon-reversal",
  "links": [
    {
      "an": 1,
      "r": "Oracle reported just after the close, with AI cloud demand in focus.",
      "to": "orcl-q2"
    },
    {
      "r": "The fear gauge rose as stocks fell.",
      "to": "vix-yield-1215"
    }
  ],
  "mood": "down",
  "prop": "chip",
  "s": [
    [
      "CEO Economy",
      "https://ceoeconomy.com/article/nyse-market-close-2026-12-14"
    ],
    [
      "Yahoo Finance",
      "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212215163.html"
    ]
  ],
  "sh": "Chip slide",
  "t": "US stocks give up early gains as chip makers drag the Nasdaq down 1.2%",
  "tone": "tense",
  "tp": "markets",
  "v": {
    "cap": "Biggest moves among large US shares, Monday",
    "dec": 2,
    "items": [
      {
        "l": "Tesla",
        "v": 3.84
      },
      {
        "l": "W. Digital",
        "v": 3.77
      },
      {
        "l": "Lam",
        "v": -4.21
      },
      {
        "l": "Qualcomm",
        "v": -4.69
      },
      {
        "l": "Intel",
        "v": -5.11
      },
      {
        "hi": 1,
        "l": "Boeing",
        "v": -5.44
      }
    ],
    "k": "dbars",
    "unit": "%"
  },
  "when": "Mon, Dec 14",
  "why": "The reports we read gave no single cause for the late slide. Chip shares are sensitive to AI spending news, and Oracle reported its results right after the close."
}
```

### 11.3 World now

A World now card: the UN Security Council. World cards keep their key forever and raise `rev` when a fact changes; this one draws its own `council` chart, so it carries no `art`.

```json
{
  "b": "The UN Security Council has 15 members. *Five are permanent*: China, France, Russia, the UK and the US. The other ten are elected by the General Assembly for two-year terms.",
  "dt": {
    "d": {
      "h": "How the veto works",
      "p": "The Security Council is the UN body that can impose sanctions or authorise force, and its decisions bind all members. Each of its 15 members has one vote. Procedural matters need nine yes votes. Everything else needs nine yes votes with no no-vote from any of the five permanent members: China, France, Russia, the UK and the US. A permanent member that disagrees but abstains does not block a resolution.",
      "pts": [
        "The veto does not apply to procedural matters, only to substantive decisions.",
        "Since 2022 the General Assembly must meet within 10 working days of any veto to debate it.",
        "Elected members need a two-thirds vote in the General Assembly, or 128 votes, even if unopposed.",
        "More than 50 UN member states have never sat on the Council."
      ]
    },
    "n": {
      "f": [
        [
          "Africa-Asia seats",
          "5"
        ],
        [
          "Latin America",
          "2"
        ],
        [
          "West Europe+",
          "2"
        ],
        [
          "East Europe",
          "1"
        ]
      ],
      "h": "By the numbers",
      "p": "The ten elected seats are split by region, and five are filled every year. On January 1, Austria, Portugal, Trinidad and Tobago, Zimbabwe and Kyrgyzstan replace Denmark, Greece, Pakistan, Panama and Somalia."
    },
    "s": [
      [
        "UN Security Council voting system",
        "https://www.un.org/securitycouncil/content/voting-system"
      ],
      [
        "UN News",
        "https://news.un.org/en/story/2026/06/1167636"
      ],
      [
        "Onmanorama",
        "https://www.onmanorama.com/upsc/current-affairs/2026/07/15/how-are-non-permanent-members-at-unsc-elected.html"
      ]
    ],
    "w": {
      "h": "What to watch",
      "pts": [
        "India has served eight terms, most recently 2021-22, and is running for a 2028-29 seat.",
        "India will face Tajikistan for the single Asia-Pacific seat in the vote due in June 2027.",
        "Pakistan’s term ends on December 31; Bahrain, Colombia, DR Congo, Latvia and Liberia stay through 2027."
      ]
    }
  },
  "facts": [
    [
      "Members",
      "15"
    ],
    [
      "Permanent",
      "5"
    ],
    [
      "Term",
      "2 years"
    ]
  ],
  "fx": "rise/stars/rise",
  "key": "w-unsc",
  "links": [
    {
      "an": 1,
      "r": "With a permanent member at war, the Council can do little on Ukraine.",
      "to": "ukr-xmas-truce"
    },
    {
      "an": 1,
      "r": "Russia’s war split the G20 room too.",
      "to": "g20-putin-video"
    }
  ],
  "mood": "neutral",
  "rev": 1,
  "s": [
    [
      "United Nations",
      "https://un.org/securitycouncil/en/content/current-members"
    ]
  ],
  "sh": "Security Council",
  "t": "Five countries can veto the UN’s biggest decisions",
  "tone": "steady",
  "tp": "world",
  "v": {
    "k": "council",
    "n": 15,
    "p": [
      "US",
      "China",
      "Russia",
      "UK",
      "France"
    ]
  },
  "when": "Big picture · UN",
  "why": "A single veto can block action on a war, which is why the big powers matter in every crisis."
}
```

### 11.4 Lessons

A lesson: who really pays a tariff, tied to the day's India and US deal. One idea, a quiz with one right answer, and a `donut` for parts of one whole.

```json
{
  "b": "A tariff is a tax on imports, paid at the border by the importer. Who bears it in the end depends on *who can switch more easily*: if buyers can find other suppliers, sellers cut prices and absorb it; if not, buyers pay more.",
  "dt": {
    "d": {
      "h": "How it works",
      "p": "Economists call the question of who really pays a tax its incidence. The legal payer is whoever writes the cheque, but prices adjust. A seller with many other buyers, or a buyer with many other sellers, can push the cost onto the other side. A textbook case: a tariff on imported cars may fall largely on foreign carmakers, because buyers can switch to cars made at home.",
      "pts": [
        "Elasticity measures how much quantity changes when price changes; the more elastic side pays less.",
        "A tariff also shields home producers, who can raise their own prices too.",
        "When rival countries face higher tariffs, a lower rate works like a price advantage."
      ]
    },
    "n": {
      "f": [
        [
          "Old price",
          "$10"
        ],
        [
          "New price",
          "$9.40"
        ],
        [
          "Tariff 17%",
          "$1.60"
        ],
        [
          "Buyer pays",
          "$11"
        ]
      ],
      "h": "A worked example",
      "p": "Suppose a $10 shirt faces a 17% tariff. If buyers can switch, the exporter cuts its price to $9.40, the tariff is about $1.60, and the buyer pays $11. The buyer bears $1.00 of it and the seller $0.60."
    },
    "s": [
      [
        "Wikipedia: Tax incidence",
        "https://en.wikipedia.org/wiki/Tax_incidence"
      ],
      [
        "Wikipedia: Tariff",
        "https://en.wikipedia.org/wiki/Tariff"
      ]
    ],
    "w": {
      "h": "Where you’ll see it",
      "pts": [
        "Trade deals, where a small gap in tariff rates decides orders between rival countries.",
        "Fuel taxes, which drivers mostly bear because they cannot easily switch.",
        "Trap: a headline tariff rate is not the price rise; check who can switch."
      ]
    }
  },
  "fx": "unfold/waves/flip",
  "hook": "Today’s deal sets a 17% US tariff on Indian goods. The bill does not land where most people think.",
  "key": "tariff-incidence",
  "lv": 1,
  "mood": "curious",
  "q": {
    "a": 1,
    "o": [
      "The US buyer",
      "The Indian exporter",
      "The US government"
    ],
    "q": "US buyers can easily switch to Vietnamese shirts. Who likely bears more of a tariff on Indian shirts?",
    "w": "When buyers can switch, sellers must cut prices to keep the sale."
  },
  "sh": "Who pays tariffs",
  "t": "Who really pays a tariff: it depends on who can walk away",
  "take": "The side with fewer alternatives pays most of any tax, whoever hands over the money.",
  "tone": "steady",
  "tp": "micro",
  "try": "Think of a product you buy whose price jumped. Could you have switched easily? That tells you who paid.",
  "v": {
    "c": "$1.60",
    "cap": "Who bears a 17% tariff in our worked example",
    "cl": "tariff, worked example",
    "items": [
      {
        "l": "Buyer pays more",
        "v": 1.0
      },
      {
        "l": "Seller gets less",
        "v": 0.6
      }
    ],
    "k": "donut"
  },
  "why": "India’s 17% US rate versus 18% to 20% for rivals matters because US buyers can switch between those countries."
}
```

### 11.5 Poems

A poem: an original in Roman script, attributed "Original for Daily reels", ending on a small way forward.

```json
{
  "art": {
    "m": "moon",
    "s": "poem"
  },
  "b": "Today’s work was left unfinished, but up on the roof the moon was full. The speaker decides: one more step tomorrow, and for today, *this much was enough*.",
  "by": "Original for Daily reels",
  "dt": {
    "d": {
      "h": "Behind the poem",
      "p": "This short poem in Roman Hindustani was written for Daily reels. It sets two words against each other: adhoora, unfinished, and poora, full. The work is half done, but the moon is whole, and noticing it is enough to make peace with the day. The last two lines do not pretend the work is finished; they promise one more step and allow some rest tonight.",
      "pts": [
        "The rhyme pairs poora tha with kaafi tha, ending both halves on a calm note.",
        "The roof, chhat, is where many Indian families go on warm evenings to breathe.",
        "The turn comes with maine socha, I thought, which shifts from worry to a plan."
      ]
    },
    "n": {
      "f": [
        [
          "adhoora",
          "unfinished"
        ],
        [
          "poora",
          "full, whole"
        ],
        [
          "chhat",
          "rooftop"
        ],
        [
          "kaafi",
          "enough"
        ]
      ],
      "h": "Words to know",
      "p": "The pairing of adhoora and poora carries the poem: the same day can be both unfinished and full, depending on where you choose to look."
    },
    "w": {
      "h": "Where you’ll feel it",
      "pts": [
        "Evenings when the to-do list is longer than the day and you feel behind.",
        "Exam season, when every day of study feels unfinished however long you work.",
        "A small habit: end each day by naming one thing you did finish, however small."
      ]
    }
  },
  "fx": "iris/rays/rise",
  "key": "adhoora-poora",
  "lines": [
    "Aaj ka kaam adhoora reh gaya,",
    "par chhat pe chaand poora tha.",
    "Maine socha, kal ek kadam aur,",
    "aaj itna bhi kaafi tha."
  ],
  "lv": 1,
  "mood": "calm",
  "sh": "Half and full",
  "t": "Unfinished work, a full moon",
  "take": "An unfinished day can still be a good day; rest is part of the work.",
  "tone": "hopeful",
  "tp": "poem",
  "try": "Tonight, write down one thing you did today, however small, and one step for tomorrow."
}
```
