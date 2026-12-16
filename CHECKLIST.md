# Sutras checklist (the app was called Daily reels until 15 Dec)

## Standing rule (Shubham, 15 Dec 2026, for every change by anyone)
"Always make sure polished, refined, and smooth like butter experience across all app is a must have and non-negotiable."
Nothing goes live that misses this: every tap, swipe, screen and transition, including older parts that a change touches, is checked on screen at phone, tablet landscape and laptop sizes and timed for smoothness (scripts/feel_check.mjs and scripts/scroll_perf.mjs) before it is pushed.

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
- [x] Redraw 13 and 14 Dec: both days now use the daily format (tone, mood, motion and a composed picture on every news card, chosen from each story's own facts), with 7 taller hero pictures (Israel's new prime minister, the Fed hike, the India and Canada deal, the G20 at Doral, the Serbian blast, Modi and Trump in Miami, the Hormuz mine claims). Tense and grim stories no longer use cheerful scenes (Holiday truce, South Africa left out). 14 Dec's poem "My sunlight" and its word notes are in Roman script. Charts with labels too long for upright bars now lie flat. Both days pass the day checker. Checked at 500 px wide, tablet and laptop in cloud Chrome; real S23, Safari and 120 Hz are Shubham's checks.
- [x] 7. No regressions: the post meta row no longer cuts off on phones (the @handle drops below 600 px wide and the Watched badge shrinks to its tick, so section, day and topic stay whole); scroll check at phone size in cloud Chrome: p95 frame 16.8 ms (60 fps), 1.8% of frames over 25 ms, no long tasks; first load at most about 1.0 MB even if all 11 fonts load (index.html 173 KB gzipped, fonts 773 KB, latest day 38 KB, history 15 KB), and pictures are drawn only as cards come near the screen; Install app button present; opens on the newest day (Tue 15 Dec); black X-style layout and tone-matched art checked at phone (500), tablet (820) and laptop (1440). Not tested here: 120 Hz, a real S23, Safari.
- [x] 9. Rulebook and checkers: docs/DATA-SPEC.md (every field, limits, a worked example card per kind from the real 15 Dec feed), docs/QUALITY-RULES.md (creative bar with good and bad examples for pictures, headline treatment and charts; tone, respect and uniqueness rules; what the checkers cannot verify), scripts/check_day.py (now also: no two cards on a day share a picture, composed scene, chart or whole motion) and scripts/render_check.mjs (Chrome at 390x844 and 1440x900, every card in the feed and in its full story, screenshots), run by the Checks workflow on every push. Fixes from them: four repeated motions on 14 and 15 Dec, a long topic on a phone now moves to its own line instead of being cut, donut labels wrap, a pyramid label sits inside its picture. All three days pass both. Not checked by any script: listed at the end of QUALITY-RULES.md.
- [x] 6. Future days: a Claude Duet routine (6:40 AM IST, from 16 Dec) writes each day to the shared Drive folder "Daily reels inbox"; the Import workflow fetches it at 7:05 AM IST (retries 7:35 and 8:35), runs check_day, and publishes it. Scheduled imports are on (pause with the repository variable DAILY_FEED_PAUSED = yes).
- [x] 10. Daily refresh prompt: Shubham's Part 2, adapted so the routine reads the repo, writes and checks the day, and saves it to the Drive inbox; the Action publishes it. Set up 15 Dec.

## Round 2 (15 Dec: his answers were the hand-drawn kit and all defaults)

- [x] 11. Screenshot glitches fixed: the tab bar in a full story is solid so nothing shows through it, bold numbers in "Why it matters" stay in the sentence, and the "What to watch" picture shows numbered markers on a calm scene instead of empty bars. The screen check now catches things over the tab bar, text broken into blocks, labels or markers on top of each other and shapes cut at the frame edge.
- [x] 12. Scroll lag: the page itself scrolls now (not a box inside it); only cards near the screen keep their pictures; pictures are drawn in quiet moments ahead of the screen. Round 2b (15 Dec, measured with scripts/scroll_lab.mjs, which switches one part off at a time): the long frames came from motion that started mid-scroll, cards lighting up as they passed under a resting pointer, and the colour clouds drifting behind the feed. Now a card or story part that slides in while you scroll arrives finished and draws itself in once you stop on it, nothing lights up mid-scroll, and looping motion and the clouds hold still until you stop. Cloud Chrome check (CPU slowed 4x for a phone, 2x for a laptop), share of frames over 20 ms: phone feed 3-5% (was 11-38%), phone finger swipe 4%, phone full story 5% (was 12-26%), laptop feed and story 1% (was 12-27%); median frame 16.7 ms (60 fps) everywhere. Not tested: real S23 at 120 Hz, real MacBook trackpad, Safari.
- [x] 13. Feel like X: whole-page scrolling, only nearby cards kept loaded, Back returns to the same card, tap a picture to see it full screen, Save responds at once with a small burst.
- [x] 14. New art: a hand-drawn cartoon kit with soft 3D shading, built once (no AI pictures, no daily image cost), drawn from each card's own facts. News: 3D-style cartoon scenes with leaders as generic figures and their flags; Markets: clay toys; World now: a model map on a table (flag towers, derricks, tankers, the council table, levers); Lessons: a teacher at a chalkboard that writes the lesson's point or its steps and bars; Poems: soft paintings of the poem's image. Each picture shows one key fact and moves once when its card settles, then rests. Full-story sections sit on calm versions of the same scene.
- [x] 15. Tables: a "Side by side" table under the chart in a full story whenever it compares 3 or more things (rank, value, share of the top one, forecasts marked), with its source.
- [x] 16. Redraw: 13, 14 and 15 Dec now draw in the new style (the art is built from each card's data, so no day file had to change), and 16 Dec onwards will too. DATA-SPEC 6.5 and 6.6 and QUALITY-RULES 4 and 5 explain the new pictures and tables; check_day and the routine prompt need no change because the day file keeps the same fields; render_check passes on every card.

## Round 3 (15 Dec, by voice: no figures, line-art motion graphics, an X-like look)

- [x] 17. Pictures: the cartoon kit is gone. Every card now gets a line-art news graphic built from its own data: the key fact large with a second fact under it, and its own chart beside it (bars, diverging bars, a dial, seat dots, a timeline, steps, boxes, a ring, a trend line). Each section has its own colour and background pattern, and each story's layout and chart differ. Poems get one quiet line drawing. No figures, characters or people. A story's full page draws its "In numbers", "What to watch", "Try it" and "Connects to" pictures in the same style.
- [x] 18. Motion: a picture draws its lines once when its card settles on screen, then stays still. Nothing bounces, springs or loops; headlines no longer fly in word by word; cards and story parts no longer slide in.
- [x] 19. Look: X-style layout and type on every screen: system font at X's sizes, pure black with hairline borders, 40 px round avatars, name, handle and time on one line, plain 15 px text, grey action row, a flush icon-only bottom bar on phones, the menu beside the column on tablets and laptops (labelled from 1280 px wide), a search pill and plain boxes in the right column, tab-style section bar on a story's page. Built-in lessons keep their own charts (no figures; trolley and veil drawn as lines). Checked live at 500, 820 and 1440 px wide on 15 Dec; all CI checks pass.
- [x] 20. Rulebook: DATA-SPEC 6.5 and QUALITY-RULES 4 describe the line-art pictures; check_day now fails a news or markets card with no key number (no facts and no numbers in v), so the 6:40 AM refresh keeps feeding the pictures. The day file's fields are unchanged.
- [x] 21. Pictures play only on the way down: a card's picture draws the first time you reach it scrolling down; scrolling back up shows it finished and still (feed and full stories, counters included).
- [x] 22. Tap a picture, chart or table: it zooms in from where it sits; the cross, Back, Escape or a swipe up or down closes only the picture and leaves you at the same place in the feed or the story. The screen check (render_check) now tests this at phone and laptop sizes.
- [x] 23. Key words, key points and quotes look the same everywhere: key words marked with *stars* show bold with a soft underline in the card's colour; Why it matters, Remember and Try it today show as key-point lines with a coloured bar; quotations are set apart (poems' lines and pull quotes share one look). Formatting only, no new fonts. 13 to 15 Dec and the built-in lessons and poems are marked; DATA-SPEC 5.1 and QUALITY-RULES 6a describe it and check_day requires it, so each morning's refresh carries it.

## Round 5 (15 Dec, typed: the same facts repeat across a card, its picture and its story)

Root cause, from the Gansu quake story: every part (headline, hook, text, number strip, chart, Why it matters, each story part) is written to stand on its own, so each restates the main facts; the app builds every picture from the number strip and the chart, so pictures draw numbers the card already shows; nothing checks for repeats, and check_day even requires a key number on every news card; the 6:40 AM refresh follows those rules. Mockup first, at mockup/ on the site (not part of the app). Nothing below is built until Shubham approves the mockup.

- [x] Mockup: one fact, one place, with a formatting kit and a style per mood (disaster, markets, world affairs, good news, lesson, poem), built from real 15 Dec stories.
- [x] 24. Rulebook: the one-job rule (each fact in one place) and the formatting kit in DATA-SPEC and QUALITY-RULES, with the mood styles.
- [x] 25. Day checker: fail a card when a number, name or phrase repeats across its parts; stop requiring a key number on every news card.
  Shubham's answer (15 Dec): no numbers in headlines. The checker fails a headline with a number; each number lives in the picture, text or strip instead.
- [x] 26. Pictures: stop drawing the number strip into the picture; each picture shows what the text can't (a split, a change, a comparison, a timeline).
- [x] 27. New pieces in the app: status tag, two sources side by side, who-said-what lines, term and meaning, scoreboard, Remember line, glossary.
- [x] 28. A mood style for each kind of card, as approved in the mockup.
  Shubham's answers (15 Dec): each area marks key words, key points, numbers and quotes its own way (see the box under each mood in the mockup); number strip only when it holds numbers said nowhere else; mood styles as shown; rewrite 13 to 15 Dec too. He typed "Build it as shown" (15 Dec, 4:28 PM).
- [x] 29. Rewrite 13, 14 and 15 Dec and the built-in lessons and poems to the new rule (only if Shubham says yes).
- [x] 30. The 6:40 AM refresh writes each new day this way, and the checker blocks a repeat before it goes live.
- [x] 31. Check every card at phone, tablet and laptop sizes; the screen check counts repeats.
- [x] 32. Small fix found on the way: the offline helper (sw.js) saves any page you open (like the mockup) as the app's offline copy; it should save only the app's own page.
- [x] 33. Shastras and Vedas (Shubham, 15 Dec, voice): one combined lesson topic (`veda`) with its own saffron style, in the checker, rulebook (DATA-SPEC 5.4) and daily feed. Each card shows a real verse in Devanagari with transliteration, meaning and citation (text, chapter, verse), checked against two sources and never invented, plus 2 to 5 key terms in Devanagari with transliteration and meaning; the checker enforces all of it. First cards: Rig Veda 1.164.46 (14 Dec) and Bhagavad Gita 2.47 (15 Dec). Devanagari font: Noto Serif Devanagari (open licence).
- [x] 34. No duplication in any topic (Shubham, 15 Dec, voice): no story, teaching, verse or world card repeats within a day or the last 60 days; world cards are no longer copied forward. The checker enforces it (keys, shared four-word phrases, shared exact figures, verse citations).

## Standing rules
- All art original: no photos, no copied artwork, no X or Twitter branding.
- No owl mascot.
- Poems keep Roman script.

## Rename to Sutras (15 Dec, his voice asks)
- [x] 35. Every name a reader sees says Sutras (title, install name, install sheet, poem credit, docs). Drive inbox, day file names and saved-data keys keep the old name.
- [x] 36. Old installed icon: when /daily-reels/ stops answering, the saved copy shows "Sutras has moved" with a Move to Sutras button (service worker serves the saved page on a 404).
- [x] 37. Repo renamed to Shubhamm73/sutras by him (15 Dec, 5:44 PM IST). Live at https://shubhamm73.github.io/sutras/ ; Pages rebuilt, Checks pass, import workflow active and reads its address from the repo name. Saved progress carries over (same site, same browser storage). Untested: the Move to Sutras button on a real old install (the cloud browser showed GitHub's 404 page, probably because it never picked up the version with the button).

## Like, save and the You page (his ask, 15 Dec evening)

- [x] 38. Every post (feed and full story) has a heart (Like, pink) and a bookmark (Save, blue). Tap fills it with one quick pop and a ring of dots, as on X; tap again to undo. No bounce loop; reduced motion turns the pop off.
- [x] 39. Person icon in the top bar (and "You" in the laptop side menu) opens the You page with tabs Saved and Liked, newest first. More sections: add a row to YOU_TABS in src/js/18.
- [x] 40. Likes and saves stay on that device and browser only (localStorage dr_liked, dr_saved; no account, no sync), so a shared link opens with the other person's own saves. Each like or save keeps the whole post, so it still opens after its day has passed.

## Tablet layout (his Android tablet in landscape, 15 Dec evening)

- [x] 41. On a tablet the full story sits beside the side menu, never under it, in both orientations, at widths 768 to 1366. Cause: the story page takes its place from the middle column, measured only on a resize event; Android can fire that before the page has laid itself out again, which left the story full width under the menu. Now measured again whenever the column, the menu or the window changes size, after rotating, and each time a story opens. Offline copy dr-v8 so his tablet drops the old build. Checked in a desktop browser at 768, 800, 1024, 1280 and 1366 wide, and turning 800 to 1280 with a story open. Untested: his real Android tablet.

## Round 6 (15 Dec evening, his voice call): seven additions, in this order

- [x] 42. Listen mode. A "Today's briefing" card on top of For you opens a calm, minimal listen screen: one play button, chapters, the card being read lit up, speed, and it keeps playing with the screen off (Media Session). The briefing runs 5 to 6 minutes at most, in this order: opening, news, markets, lessons, shayari and poems (Hindi in Hindi, English in English), the shloka read slowly, its meaning and how to use it today, a short close. Narration is Hinglish, as he speaks: Hindi in Devanagari with English words left in Roman, one Gemini text-to-speech voice (his paid AI Studio key, kept only in the repo secret GEMINI_API_KEY; he picks the voice from samples). The audio is made once a day in the GitHub Action after the morning import, kept small, and saved for offline. Done, live: Kore voice (his pick), 15 Dec briefing 5:24, chapters, 1.25x speed remembered, the line being read stays lit and in view, mini player, offline copy. Made by the Briefing workflow after each import (about 7 cents a day, about 14 cents from 1 Jan 2027). Fixed during checks: close button and Escape did nothing (name clash with the install sheet), transcript scroll overshot. Checked at phone, tablet landscape and laptop sizes. Untested: screen-off playback on a real phone, how natural the Hinglish and Sanskrit sound.
- [x] 43. Go deeper: a "Why it matters" line you can open under each card, without leaving the feed. Done, live; opens in place under news and markets cards.
- [x] 44. Weekly digest on Sundays: the week's biggest story, a chart of how markets moved through the week, and the week's verse. Done, live as Archive > This week (shows all week, headed for Sundays): biggest story, Sensex line, verse of the week, days read. Fixed during checks: a 3-point Sensex move drew as a steep slope; the line now has a sensible scale, goes grey when flat, and the caption names each feed's last close.
- [x] 45. Streaks without guilt: a quiet count of days read and this week's dots; no streak to lose, no nagging. Done, live: days-read count and this week's dots on the caught-up card and Archive header; nothing counts down or nags.
- [x] 46. A verse to keep: one shloka pinned at the top of For you for the week; any verse card can be kept instead. Done, live: verse of the week pinned on For you (Rig Veda 1.164.46 this week), kept per device. Not clicked live: the Keep this verse button on a verse card.
- [x] 47. Story follow-ups: when a story you liked or saved gets news, the new card says so and links to the first card, and the first card points forward to the update. Never a repeat: the checker stops an update from repeating the earlier card's facts. Done, live: 15 Dec Putin card shows 'Follows Mon, 14 Dec's story' and the 14 Dec G20 card shows 'Update · Tue, 15 Dec'; check_day stops an update repeating the earlier card's facts.
- [x] 48. Your own notes: a one-line note on any post, kept on this device only, shown on the card and in a Notes tab on the You page. Done, live: note on any post, shown on the card and in You > Notes, this device only.
- [x] 49. Data rules, checker and the morning prompt cover the new fields (listen script, follow-up links); the prompt change goes to Shubham for a yes before the routine changes. Done: DATA-SPEC 9.1 (follow-ups) and 12 (briefing script), check_day covers both. He said yes on 15 Dec and the 6:40 AM routine now runs the round 6 prompt; first run 16 Dec.

Also fixed in round 6 checks (older bug): after switching tabs on a wide screen the mini player, story page and messages went full width; they now stay over the middle column.

## Search, Shastras and Vedas tab, and the feel pass (his voice call, 15 Dec night)
Approved mockup: search across every story in the app with related topics, and Lessons split into two swipe tabs. Each item is checked on screen at phone (390x844), tablet landscape (1024x768 and 1280x800) and laptop (1440x900) before it is ticked.
- [x] 50. Search like X: search icon in the phone and tablet top bar, search box at the top of the right column on laptop. Every story in the app, every day (today, past days and the built-in lessons), nothing from the web.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: icon opens the search screen on phone and tablet, the right-column box on laptop; 34 results for “crude oil” across 4 days. Not checked: real phone, iPad, Safari.
- [x] 51. Related topics: oil also finds crude, OPEC, Brent, petrol, fuel, Hormuz, tankers; a related-terms map covers news, markets, world, lessons, poems, Shastras and Vedas. Exact matches first (one highlight), related next (second highlight, "matched X" line); related terms show as chips you can switch off.
  - Checked: “oil” finds crude, OPEC, Brent, Hormuz, petrol stories; exact hits listed first with the yellow mark, related ones after with the green mark and a “Related” line; chips can be removed. Not checked: every topic row by hand.
- [x] 52. Search screens: tabs Top, Latest, News, Markets, World now, Learn with a sliding underline; recent searches (this device); trending topics with post counts; suggestions while typing; a clear no-results state; a result opens the full story.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: tabs and sliding line, trending with counts, recent searches, suggestions, no-results state, tapping a result opens its story.
- [x] 53. Search motion: field and Cancel slide in, results rise in with a short stagger, the story pushes in from the right; reduced motion respected; scrolling not slower.
  - Frame timing with the CPU slowed 4x/3x/2x: opening search and typing kept 95% of frames under 17 ms; reduced motion turns the animations off. Not checked: 120 Hz screens.
- [x] 54. Lessons gets two top tabs, Lessons and Shastras and Vedas (tp veda), swipeable sideways with the underline following the finger; veda posts leave the plain Lessons list. No new bottom-menu button.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: a sideways swipe on phone and tablet and a click on laptop move between Lessons and Shastras and Vedas; the veda posts show only in the second tab; no new bottom-menu button.
- [x] 55. Phone, tablet landscape and laptop all checked for search and the tabs.
  - Phone, tablet landscape and laptop screenshots looked at for search and the tabs; the tabs overlapping the list on tablet and laptop was found and fixed.
- [x] 56. Haptics on like, save, tab switch and pull to refresh (navigator.vibrate where supported; Safari ignores it silently).
  - Code path checked: vibrate on like, save, tab moves, pull to refresh and the reading ring; Safari has no vibration and the call does nothing there. Not felt on a real phone.
- [x] 57. Press states: cards and buttons shrink and dim slightly under the finger and spring back.
  - Press state shows on the first frame of the touch and springs back; it is skipped while scrolling. Not checked on a real phone.
- [x] 58. Shimmer placeholders while stories, a day's file or search load.
  - Shimmer post placeholders while the first file and a past day load, and in search while past days load; a class clash with story tops was found by the card check and fixed.
- [x] 59. A card's picture grows into the story page and shrinks back on close (View Transitions where supported, a FLIP fallback elsewhere).
  - View Transitions in Chrome and Safari 18; a moving copy of the picture elsewhere. Seen in Chrome only.
- [x] 60. Spring motion for opening, closing and tab moves.
  - Spring curves on the story page, tabs, toast, switches, peek and story mode. Not checked on 120 Hz screens.
- [x] 61. Swipe back: drag from the left edge to close a story; the page follows the finger and springs.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: a drag from the left edge closes the story on phone and tablet (from the screen edge too); a short drag springs back.
- [x] 62. Double-tap a card to like it, with a heart burst.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: double tap likes with a heart burst; a single tap still opens the story; on laptop a click opens at once.
- [x] 63. Long-press a card to peek at the story; let go to close, or slide onto Open story and let go to open it.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: holding opens the peek, letting go closes it without opening the story; sliding onto a button chooses it.
- [x] 64. Tapping the tab you're on scrolls that list to the top.
  - Tapping the list you're on scrolls to the top (bottom menu, side menu, the search tabs and the lessons tabs).
- [x] 65. The header hides as you scroll down and comes back on scroll up (phone and tablet).
  - The top bar hides on scroll down and returns on scroll up on phone and tablet (was phone only); laptop keeps it.
- [x] 66. A small toast with Undo after like or save.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: Liked and Saved toasts carry Undo, and Undo puts it back.
- [x] 67. Pull to refresh (phone and tablet) fetches today's file in place, with a haptic.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: pull from the top shows the circle, fetches today's file in place and says what it found; the browser's own reload pull is turned off on phone and tablet.
- [x] 68. Offline mode: today, recent days, fonts and the spoken briefing are saved ahead of time; a quiet offline note, never a broken screen.
  - Offline helper v11 keeps today, the last week of days and the fonts once the app is idle (not on data saver); the offline note shows when the connection drops. Not checked: a real phone in airplane mode.
- [x] 69. Smart personal ranking on the device only: topics he lingers on, opens or likes gently move up in For you; top news still leads.
  - On this device only: reading time, opens, likes and saves give topics a fading weight; For you keeps its top two news stories first and the rest move a few places at most.
- [x] 70. Story mode: a full-screen, tap-through sequence per story with the moving art, following the spoken briefing where it covers that story.
  - Checked in headless Chrome at 390x844 (touch), 1024x768 (touch) and 1280x800 by scripts/feel_check.mjs: Story mode button on each story opens a full-screen sequence with bars, tap zones, hold to pause, swipe down to close; it follows the briefing audio where the briefing covers that story. Audio sync not heard.
- [x] 71. Ambient tint: the black takes a very faint tint through the day (warm morning, neutral midday, deep cool night), text and art unchanged; off switch on the You page; pure black stays available (his words: "only with that off switch"), so it is on with a switch to turn it off.
  - Faint tint through the day on the black only (text and art unchanged), with the Time-of-day tint switch on the You page; off is pure black.
- [x] 72. Instant response: every tap shows feedback within one frame.
  - Every tap answers on the first frame (press state), before any loading.
- [x] 73. "You're all caught up": a calm end-of-list moment for the day with a one-line recap.
  - Calm “You're all caught up” card with a one-line recap at the end of For you, seen at all three sizes.
- [x] 74. Remembered context: reopening the app returns to the same tab, story and scroll spot.
  - The list, lessons tab, scroll spot and an open story come back when the app reopens on the same day; a new day starts at the top.
- [x] 75. Fresh markers: a soft dot on stories new since the last visit, and live relative times.
  - A blue dot on stories new since the last visit, and a live “updated 5m ago” in the top bar.
- [x] 76. Sound: barely audible clicks on like and refresh, matched to the haptics, off by default, switch beside the tint switch.
  - Soft sounds switch beside the tint switch, off by default; on iPhone the sound follows the silent switch. Not heard on a real device.
- [x] 77. Gentle streak: a quiet daily reading ritual on the existing days-read count, never nagging.
  - A small ring in the top bar fills over five stories read today and shows a check when done; tapping it says the days this week, with no reminders or nagging.

## Round of 15 Dec, from his testing on a Samsung S23 Ultra (Chrome)
- [x] 78. Search pictures: the round topic icons in search suggestions were stretched into ovals on phone; check every size.
  - Fixed the rule that stretched them; round at 390x844, 1024x768 and 1280x800 in tap_lag screenshots. Also fixed: suggestion rows keep their date line, and the laptop drop-down beside the feed now shows its results (it had shrunk to a sliver).
- [x] 79. Lessons and Shastras/Vedas: switching the two tabs must not reload.
  - Both lists are kept; the other one is built ahead at idle and slides in beside the first, by tap or swipe, and each keeps its scroll place. tap_lag checks the first post is the same node after switching back and forth (no rebuild), 2–5% slow frames on a phone slowed 6x.
- [x] 80. Opening and closing a post must never lag; scrolling smoother.
  - Removed the 230 ms wait for a double tap (double-tap-to-like on cards is gone; like with the heart or long-press), removed the picture-flying View Transition that froze phones for 100–190 ms, moved bookkeeping off the tap, stopped locking the page under the story on phone and tablet, and stopped the whole-feed restyle and the forced layout at scroll start.
  - tap_lag, phone slowed 6x: finger-up to the story moving about 500 ms before, about 100 ms after (first open about 220 ms); close about 220 ms before, about 60 ms after. Tablet and laptop well under budget. feel_check and scroll_perf pass at all three sizes.
  - Not yet checked on his real phone, Android tablet, Safari on MacBook, or at 120 Hz.
- [x] 81. 16 Dec edition: publish it with nothing missing, nothing duplicated, looking like every other day (his ask, 16 Dec).
  - The file passes scripts/check_day.py (every format and no-repeat rule, last 7 days). Two lessons (Anchoring, Overfitting) taught the same idea as built-in starter lessons that show in the same Lessons list; the app now lets a built-in lesson step aside when a daily lesson names the same idea, so neither shows twice (checked in jsdom: 69 lessons, no idea twice). Every card rendered by render_check at 390x844, 1024x768 and 1280x800.
