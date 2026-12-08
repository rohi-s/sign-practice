# Sign Practice: learning American Sign Language (ISL later)

A browser-first, offline, installable (PWA) app for learning a sign language from zero: lesson path, practice loop, spaced-repetition flashcards, watch-and-choose, fingerspelling drill, progress. Built step by step with the user, in the spirit of their violin app (`~/violin-taal-practice`, GitHub `rohi-s/violin-sheet`): reuse its conventions where they fit. Personal details (city etc.) are in the gitignored `CLAUDE.local.md`.

## Status
- 2026-12-07: first chose **ISL** and M1 was built on ISLRTC videos. Same day the user switched: **ASL first, ISL later**. The ISL pack stays in `src/packs/isl/` (tested, not shown); don't build a language switcher until asked.
- 2026-12-07: **ASL M1 built**: lessons start, culture, greetings, polite, alphabet A–M, alphabet N–Z, introductions, numbers 1–10 (44 signs + 26 letters, 78 ASL Signbank videos verified and shipped), offline videos, letter-by-letter fingerspelling unlock. Not committed yet: waiting for the user's OK on the GitHub repo (name/description/topics, public + MIT code, CC BY-NC-SA videos).
- 2026-12-08: repo created and pushed (`rohi-s/sign-practice`, public, MIT code). **M2 committed**: Mirror round + recordings. **GitHub Pages** live at https://rohi-s.github.io/sign-practice/ via `.github/workflows/pages.yml` (npm ci → test → build → deploy on every push to main).
- 2026-12-08: **M4 (part 1)**: 12 more lessons (questions, family, people, numbers 11–20, time, days, food, wants/likes, feelings, colours, daily life, culture: Deaf history) → 20 lessons, 143 signs + 26 letters. Signbank has no phrase/sentence videos (checked), so phrases still wait for a real source. Quiz choices come from the same lesson first.
- Next milestones: **M3** MediaPipe hand tracking (framing, steadiness, letter match vs the user's OWN saved samples) · **M4 (rest)** numbers 21–100/money/clock time, places/travel, describing words, sentences/negation/space and **phrases/conversations only from a real source** · **M5** polish, Hinglish everywhere.

## The user
- English + Hindi. Plain words. **Reply in plain English in chat** (no Hinglish in replies); Hinglish belongs in the app (every lesson has `whyHinglish`; Settings toggle).
- New to sign language, learning out of curiosity, prefers **self-study**, about **10 min/day, ~5 days/week** → defaults: 2-min rounds × 5, weekly goal 5 of 7 days.
- Every lesson starts with **"Why learn this?"**. Practice over theory; theory is optional **"Extra"**.
- Learns best with a **continuous practice loop** (short rounds, fresh focus each time), not one-off checklists.
- Laptop browser + Android phone. Browser-first; **no desktop app**.
- Goal: real conversation, not just vocabulary. Be honest that conversation needs people; keep pointing to Deaf teachers/community (for ASL from India: mostly online, Deaf-led classes).
- Learns one language fully, then the other: **ASL now, ISL later**, only when asked. Keep code pack-agnostic.

## Content rules (non-negotiable)
- Signs must be correct. Never invent or describe a sign from memory as authoritative. **No generated or AI-made sign images/animations** (user agreed 2026-12-07: real videos for signs; own visuals only for concepts and, later, skeleton replays of the user's own recordings).
- **ASL: every sign/letter video is an ASL Signbank entry** (aslsignbank.com, CC BY-NC-SA 4.0; conditions: re-use/share allowed, cite "(ASL Signbank, 2026)" + full reference, link each video to its entry, published (teal) videos only, non-commercial). Data: `sb: [[glossId, 'exact ID gloss']]` + `match` (an English keyword that must be in the entry's translation equivalents). `npm run verify:asl` checks gloss + match + published video, downloads the unmodified mp4 to `public/media/asl/<id>.mp4`, records size + sha256 in `src/packs/asl/verified.js`, writes `public/media/asl/ATTRIBUTION.md`. Tests compare every shipped file's sha256 and reject unverified refs.
- Signbank has single signs, not phrases ("nice to meet you" etc.): don't assemble phrases from memory; add them only from a real, licensed source.
- **Lifeprint (Dr. Bill Vicars) forbids use in apps** (even free web apps, even embedding): link to lifeprint.com only. ASL-LEX videos are ©; Spread The Sign is personal use only. Don't use them in the app.
- **ISL (dormant)**: ISLRTC YouTube videos `[videoId, exact title]`, `npm run verify:isl` (oEmbed: exists, embeddable, uploader ISLRTC, title matches). Link/embed only, never copy; credit "ISLRTC, DEPwD, MSJE" (FAQ Q23). Dictionary videos show the English word in the left ~40% → quizzes cover left 40% + top 24%. `?noembed` shows a placeholder so no ISLRTC frame is ever committed. Playlists, notes and how to switch back: `src/packs/isl/NOTES.md`.
- App text (`why`, `tips` shown as "Study notes", `extra`, `pack.ui`) is practice guidance, never a description of how a sign is made.
- Camera features (M3, MediaPipe on-device, no video leaves the device) must be honest: never say a sign is "correct ASL". Every camera feature has a no-camera path.
- Encourage learning from Deaf teachers and the Deaf community.

## Architecture
- Pure logic in `src/core/*.js` (no DOM/React), each with `*.test.js` (node:test). Keep explicit `.js` import extensions.
  - `mirror.js` (self-ratings matched/close/notYet in `mirrorLog`, `pickMirrorSigns` by need, `thenAndNow` for recordings) · `dates.js` · `rng.js` · `srs.js` (SM-2-style, 2 cards per sign: `<id>|sign2meaning`, `<id>|meaning2sign`) · `progress.js` (streaks, `weeklyGoal`, `goalWeekStreak`, Monday weeks) · `fingerspell.js` (pace: 2 clean → ×0.88, stumble → ×1.15; per-letter weakness; word pick; timeline) · `practiceLoop.js` (focus candidates weighted by need, never same focus twice in a row) · `session.js` (unlocked signs, due cards, loop context, `unlockedLetters` / `spellableWords`: letter signs unlock lesson by lesson) · `quiz.js` · `readiness.js` · `languagePack.js` (validator incl. `media` paths only from sources with `embedAllowed`; `collectUrls`) · `store.js` (`sl.settings` / `sl.<lang>.<key>`, default language `asl`, backup export/import) · `demo.js` (pack-generic demo state, memory only; assumes path starts intro, culture, greetings, polite, alphabet).
- `src/packs/asl/`: `sources.js` (signbank + link-only nad, wikipedia, lifeprint), `signs.js` (`signs` + `letterSigns` with `letter`), `lessons.js` (+ `comingNext`, `learnMore`, `fingerspellWords`, many A–M only), `verified.js` (generated), `index.js` (refs `{ source, url: entry, media: 'media/asl/<id>.mp4?v=<sha10>', bytes, gloss, verifiedOn }`, `pack.ui` text), `asl.test.js`.
- `src/packs/isl/`: same shape with YouTube refs; also has `pack.ui` and `comingNext`.
- `src/ui/pack.js` picks the active pack (ASL). All pack-specific wording lives in `pack.ui` (rich text: strings, `{ b }`, `{ a, href }` → `RichText` in `parts.jsx`).
- `src/ui/Video.jsx`: `media` refs → HTML5 `<video>` from a Blob (`media.js`: Cache API `sign-practice-media-v1`, `saveAll` for Settings → "Save all videos for offline"); `videoId` refs → YouTube IFrame player (cover in quizzes, `?noembed`). Shared speed bar 0.5/0.75/1 and credit line (source + gloss + entry link, hidden in quizzes). `eventGuard.js` is imported first in `main.jsx` (Firefox cross-origin `window.event` from the YouTube frame breaks React's setState; only matters for ISL).
- Mirror (M2): `rounds/MirrorRound.jsx` (4 signs by need; reference + camera side by side; camera only after "Turn on camera", remembered in `settings.mirrorCamera`; record 5 s after a 3-2-1 count; keep/discard before rating; ratings never claim correctness). `camera.jsx` (`useCamera`, `recordClip` via MediaRecorder webm/mp4, `CameraView` mirrored per `settings.mirrorView`). `recordings.js` (IndexedDB `sign-practice-recordings`/`clips` {lang, signId, at, mime, seconds, size, blob}; memory only in `?demo`; not in JSON backups). `pages/Recordings.jsx` `#/recordings[/<signId>]`: first vs latest beside the reference, play/download/delete. `ClipPlayer.jsx`. Linked from Progress, Settings and sign pages. Mirror is in every loop once signs are met (`loopContext` `mirrorReady` defaults true).
- Lesson page: "Watch the signs" picker when a lesson has no lesson video. SpellRound: words from `spellableWords`, "Check with letter videos" (per letter for ASL). Quiz: letters among letters, words among words.
- Phones: bottom nav, hidden during a practice session (nothing moves under the finger). ≥900px: left sidebar. Videos max 620px wide.
- `vite.config.js` writes `dist/sw.js` from `sw.template.js` with every built file (precached). Media are not precached; the SW keeps the media cache across versions. YouTube is never cached. Vite 8 (rolldown): `manualChunks` must be a function.
- `.gitignore` ignores `*.mp4` except `public/media/asl/*.mp4` (the licensed Signbank copies are committed).
- Light theme tokens chosen for WCAG AA contrast.

## Commands
- `npm test`: core + pack tests (also pass under `TZ=Asia/Kolkata` / `TZ=America/New_York`).
- `npm run verify:asl`: re-check all Signbank entries + links, (re)download changed videos (network; polite, one at a time); commit the updated `verified.js`, media and `ATTRIBUTION.md`. `npm run verify:isl` for the dormant ISL pack.
- `node scripts/signbank.mjs "^word$"`: find Signbank entries (gloss id, ID gloss, keywords, video). `searchGloss("^WEEK[a-z0-9]*$")` searches by ID gloss (variants have lowercase suffixes: `MOTHERwig`, `MOTHERstr`). When a sign has several Signbank variants, include them all as versions (learn the first, recognise the others).
- `npm run build`, then `npm run check:browser`: headless Firefox (`puppeteer-core`, system `/usr/bin/firefox`, WebDriver BiDi) drives the built app: first visit, Hinglish, self-checks, video plays from a blob + 0.5× + credit link, practice round saved, fingerspelling A–M only + speed-up + letter videos, Mirror round with Firefox's fake camera (record, keep, IndexedDB, rating, recordings page), quiz hides gloss, demo isolation, every page, service worker, save all videos, then **stops the server and plays a saved video offline**. Fails on any page error.
- `npm run screenshots`: same + `docs/screenshots/*.png` from demo data (real Signbank frames are fine: CC BY-NC-SA, credited in README).

## Git / GitHub
- Commit as `rohi-s` with the GitHub noreply email (already the global git email).
- Before every commit: check for secrets and personal data. Private details go in gitignored files (`CLAUDE.local.md`, `.env*`, `.claude/settings.local.json`); personal recordings/backups/exports are gitignored.
- **Ask before creating the GitHub repo**. Then commit/push at real milestones, when asked or after checking. Real commits only.
- README screenshots: demo data only, never real progress. Never ISLRTC frames (use `?noembed` if the ISL pack is ever screenshotted).
- License: code MIT; `public/media/asl/` videos CC BY-NC-SA 4.0 (ASL Signbank), stated in README and `ATTRIBUTION.md`.
