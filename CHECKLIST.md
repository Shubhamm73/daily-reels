# Daily reels checklist

Agreed with Shubham on 15 Dec 2026 (all defaults). Worked one item at a time, in this order.
Each item is checked on screen at phone, tablet and laptop sizes before it is ticked.
Testing limits: cloud Chrome only, 60 Hz. Real Samsung S23 Ultra, real Safari and 120 Hz are checked by Shubham.

## Done
- [x] 0. Split index.html into `src/` with a build step (`node tools/build.mjs`); output stays one index.html.
- [x] 8. Missing day: when today's file isn't out, show the newest day and say clearly which day it is.
- [x] 15 Dec feed: a real feed for 15 Dec (data files only).
- [x] 6a. New day-data format: written up in docs/DATA-SPEC.md (format 2). Every card carries its own tone, mood, art, prop and motion; lettering (`ty`), composed pictures (`art.s = kit`) and hero cards are filled in by items 1 and 3.
- [x] 1. Fonts: 9 free fonts stored in fonts/ (no Google Fonts call), 11 lettering styles chosen per card by topic and tone (`ty` in DATA-SPEC section 5), headlines animate word by word and stay still with reduce-motion. Checked at phone, tablet and laptop sizes in cloud Chrome; real S23, Safari and 120 Hz are Shubham's checks.
- [x] 2. Art quality: backdrops now match each scene; labels, chips and the market ticker fit their space; crops never cut a word; lesson boards keep every word of the title; the fear-gauge dial points at the real value; gold piles are drawn to scale; figures stay on one line with their arrow; about 70 more flags drawn (an unknown flag draws nothing instead of a grey box); the hike-odds dial shows 83% instead of NaN; charts sit centred on wide screens. Checked at phone, tablet and laptop sizes in cloud Chrome; real S23, Safari and 120 Hz are Shubham's checks. Wrong-subject pictures (Gansu quake, South Sudan, Somali Airlines, Bird and cloud) and repeated lesson icons move to item 3.
- [x] 3. Unique art: a kit of original parts (skies, places, landmarks, buildings, vehicles, people in poses, objects, about 70 flags) that the day file composes into a picture drawn from each story's own facts (`art.s = kit`, DATA-SPEC 6.2 to 6.4). 11 composed pictures for 15 Dec, including the Gansu quake, South Sudan, Somali Airlines, the Saudi empty seat, Oracle, Sensex and Planet X2; taller hero frames for the top 4 stories (India and US deal, Putin at the G20, the Christmas truce, the Gansu quake); every lesson has its own icon and a cream note that fits its own advice; the tone's falling rain no longer draws over kit pictures. Checked at 500 px wide (the narrowest the test browser allows), tablet and laptop sizes in cloud Chrome; real S23, Safari and 120 Hz are Shubham's checks. 13 and 14 Dec are redrawn in their own step below.
- [x] 4. Data visuals: each chart is now picked by what the numbers mean, not for variety (stat, steps or amounts, each with its own set of chart shapes and honesty rules: no stacking parts that don't add up, no areas or 3D for plain amounts, estimates and forecasts always dashed). New period chart for dates and years (Christmas truce windows, Somali Airlines grounded 1991 to 2026). Small changes are drawn on a fixed scale so a 0.04% move looks small (India flat). Under every chart on the full story, "Show the exact figures" opens a table with the caption, every number and the source. Fixed charts that lost their colours to a doubled style. Checked at 500 px wide, tablet and laptop in cloud Chrome; real S23, Safari and 120 Hz are Shubham's checks. 13 and 14 Dec charts are reviewed in the redraw step.
- [x] 5. Motion: every looping animation now plays a few times and rests, and only on the card in focus (or the part of a full story on screen); the feed behind an open story holds still; the sombre tone no longer rains forever; tappable controls give a light press. With reduce motion on, everything lands in place at once, counters show the final number and scrolling jumps. No sound or vibration anywhere. Checked at 500 px wide, tablet and laptop in cloud Chrome; reduce motion, real S23, Safari and 120 Hz are Shubham's checks.

## To do (in this order)
- [ ] 6. Future days: daily refresh writes the new fields; refresh runs as a Claude Duet routine writing to Drive, and a GitHub Action copies the day into the repo; updated refresh prompt.
- [ ] 7. No regressions: 60 fps scroll (120 where supported), no cut-off text, tone-matched art, black X-style layout, install button, opens on the newest day; first load under about 1.5 MB with art loaded as you scroll.
- [ ] Redraw 13 and 14 Dec with the new art so the Archive matches (also put the 14 Dec poem "My sunlight" into Roman script).

## After items 1 to 8 are done (Shubham's refresh handover, 15 Dec, 7:33 AM IST)
- [ ] 9. Rulebook and checker in the repo (his Part 1): docs/DATA-SPEC.md (every field, allowed values, limits, a full worked example card per kind), docs/QUALITY-RULES.md (creative bar, tone, respect and uniqueness rules), scripts/check_day.py (exits non-zero with a problem list), scripts/render_check (headless load at 390x844 and 1440x900, console errors, cut-off text, blank pictures, screenshots of every card). Run both on every existing day and fix what they catch. From then on, any change to what the app can draw updates all four in the same commit. Report the commit and what the checker can't verify.
- [ ] 10. Daily refresh prompt (his Part 2): reads the docs fresh every run and publishes only a day that passes check_day.py. Adapted to the Drive plus GitHub Action route (the routine can't push to GitHub); the Action runs check_day.py and refuses to commit a failing day. All his safety rules kept. The routine itself is set up from the channel.

## Standing rules
- All art original: no photos, no copied artwork, no X or Twitter branding.
- No owl mascot.
- Poems keep Roman script.
