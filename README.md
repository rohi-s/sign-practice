# Sign Practice: learn American Sign Language

A personal, browser-based app for learning **American Sign Language (ASL)** from zero. It has a lesson path with a short, clear video for every sign, and a short daily practice loop with flashcards, a "watch and choose" quiz and a fingerspelling drill. It works offline, installs on your phone, and keeps all your data on your own device.

**Try it: https://rohi-s.github.io/sign-practice/** (on a phone, use the browser's "Install app" or "Add to Home screen"). Add `?demo` to explore with demo data.

<p>
  <img src="docs/screenshots/phone-today.png" width="240" alt="Today screen: practise button, weekly goal, current lesson">
  <img src="docs/screenshots/phone-lesson.png" width="240" alt="Greetings lesson: pick a sign and watch its video at 0.5×">
  <img src="docs/screenshots/phone-spell-dark.png" width="240" alt="Fingerspelling drill in dark mode">
</p>

> Screenshots use demo data. Sign videos in them: ASL Signbank (2026), CC BY-NC-SA 4.0 (see [Where the signs come from](#where-the-signs-come-from)).

## What's in it

- **Lesson path** of 27 lessons and about 240 signs, in order of everyday usefulness: how a sign works, greetings, polite words and "please repeat", the alphabet (A–M, then N–Z), introducing yourself, numbers 1–100, questions, family, people, time and days of the week, food and drink, wants and likes, feelings, colours, daily life, money and shopping, telling the time, places, getting around, describing things, and can/can't and saying no, plus a culture track (Deaf culture and etiquette, Deaf history and community). More lessons are on the way.
  - Every lesson opens with **"Why learn this?"**, with an optional Hinglish version.
  - Then you watch each sign (at 0.5×, 0.75× or full speed) and read some short study notes.
  - Theory is kept apart under an optional **Extra** section.
  - Each lesson ends with a **"Ready to move on when…"** checklist, which is a guide rather than a gate.
- **Practice loop**: about 10 minutes, in short rounds. Each round has one focus, and the next round always switches to a different one.
  - **Flashcards** with spaced repetition, in both directions: sign → meaning, and meaning → sign (sign it yourself, then check against the video).
  - **Learn new signs**: watch at slow speed, copy the sign three times, then add it to your cards.
  - **Watch and choose**: see a sign, pick its meaning. It uses every published version of a sign, so you learn to recognise each one.
  - **Mirror**: copy each sign beside its video, in a real mirror or on your own camera (shown mirrored), then rate yourself honestly: the app never pretends to judge your signing. Signs you rate "not yet" come back more often.
  - **Fingerspelling**: the app paces the letters and you spell along. It only uses words made of letters you have learned. Two clean words in a row make it faster, the letters you trip on come up more often, and each letter's video is one tap away.
- **Your recordings**: in a Mirror round you can record a 5-second clip of yourself. Clips stay on your device (never uploaded), and for each sign the app plays your first try beside your latest, next to the reference video, so you can see your progress.
- **Library**: more to learn from, in one place, by topic and on each lesson page:
  - short phrase clips from Gallaudet University's ASL Connect and stories told in ASL by ASLized! (a Deaf-led nonprofit), played with YouTube's own player and checked like everything else (the video exists, can be embedded, comes from the right channel and has the expected title);
  - free full courses that open on their own sites: Lifeprint (Dr. Bill Vicars), Sign Language 101, Oklahoma School for the Deaf. Some of these don't allow use inside apps, so they are only linked;
  - **My library**: save any video or page you find. It stays on your device (and in your backup file), never in this public code, and shows up on the lesson you pick.
- **Progress**: a weekly goal (5 of 7 days by default, so rest days don't break anything), practice time, signs known, fingerspelling speed, and each lesson's checklist.
- **A dictionary** of every sign in the app, with all its published versions.
- **Light and dark themes**, a phone-first layout, and an installable PWA that **works fully offline**, videos included (Settings → Save all videos for offline).

<p>
  <img src="docs/screenshots/phone-quiz.png" width="240" alt="Watch and choose: what does this sign mean?">
  <img src="docs/screenshots/phone-library.png" width="240" alt="Library: free full courses and phrase clips, by topic">
  <img src="docs/screenshots/phone-mirror-dark.png" width="240" alt="Mirror round: the sign's video, with your camera (or a real mirror) beside it">
  <img src="docs/screenshots/desktop-path-dark.png" width="49%" alt="Lesson path (dark theme)">
</p>

## Where the signs come from

The signs must be correct, so the app follows a few strict rules:

- **Every sign video comes from [ASL Signbank](https://aslsignbank.com/)**, a research dictionary of ASL developed and maintained by researchers at the University of Connecticut and Gallaudet University.
  > Hochgesang, J. A., Crasborn, O., & Lillo-Martin, D. (2017–2026). ASL Signbank. https://aslsignbank.com. https://doi.org/10.6084/m9.figshare.9741788
  - Its [conditions of use](https://aslsignbank.com/about/conditions/) allow re-using and sharing its videos under **CC BY-NC-SA 4.0**, with a citation and a link to each entry. Only published videos are used.
  - The app ships **unmodified copies** in `public/media/asl/` so they play offline and smoothly in slow motion. Every video in the app names ASL Signbank and links to its dictionary entry. [`public/media/asl/ATTRIBUTION.md`](public/media/asl/ATTRIBUTION.md) lists every file with its entry.
- **Every reference is checked before it ships.** `npm run verify:asl` asks ASL Signbank about each sign and confirms four things:
  - the entry exists and its ID gloss is exactly the one in the app's data;
  - its English keywords include the meaning the app teaches (so a wrong number can't show the wrong sign);
  - it has a published video;
  - the saved copy is identical to the published one (its checksum is stored, and the tests compare it).

  It also confirms that every other link still opens. The check date is stored with each reference, and the tests fail if any reference is unchecked.
- **No sign is described from memory, and no sign is ever AI-generated or animated.** The app's own text (study notes and tips) is guidance about *how to practise*, not a description of how a sign is made.
- Phrases such as "nice to meet you" are not taught yet: the dictionary has single signs, and phrases will come from a real source rather than being put together from memory.

The app is a practice companion. The best way to learn ASL is from Deaf teachers and the Deaf community. For a full free course by a Deaf teacher, see [Lifeprint's ASL University](https://www.lifeprint.com/) (linked only: its materials are not used in this app, as its author asks).

## Privacy

There are no accounts and nothing is sent to a server. Progress is saved in your browser's local storage, and videos in its cache. The camera is used only in Mirror rounds, only after you turn it on; your recordings are kept in the browser's own database on your device and never leave it. **Settings → Your data** saves a backup file of your progress, which you can restore on another device (recordings are not included: download the ones you want to keep).

## Run it

You need Node 22 or newer.

```bash
npm install
npm run dev            # dev server
npm test               # logic tests + each pack's content rules (and the video checksums)
npm run build          # production build (with the offline service worker)
npm run check:browser  # headless Firefox walk-through of the built app, including offline
npm run screenshots    # same, plus README screenshots from demo data
npm run verify:asl     # re-check every sign and link with ASL Signbank, update the check dates
```

Add `?demo` to the URL to try the app with demo data, which is held in memory only and never saved.

## How it's built

- **React + Vite**, with plain CSS and a service worker for offline use.
- **`src/core/`**: pure logic with no DOM, each module with a Node test beside it:
  - spaced repetition
  - the practice loop
  - fingerspelling pacing
  - streaks and the weekly goal
  - readiness checks
  - storage and backups
  - the language-pack validator
- **`src/packs/asl/`**: all ASL content as data (signs, lessons, sources, check dates). A sign language is just a pack: an Indian Sign Language pack (`src/packs/isl/`, built on ISLRTC's videos) is in the code, tested, for later.
- **`src/ui/`**: the screens.
- **`scripts/`**:
  - `verify-asl.mjs`: the ASL checker; it also downloads the videos.
  - `signbank.mjs`: looks up signs in ASL Signbank by English keyword.
  - `browser-check.mjs`: the headless Firefox check.
  - `verify-isl.mjs`, `youtube-list.mjs`: the same for the ISL pack.

### Adding a sign

1. Look it up: `node scripts/signbank.mjs "^word$"` lists matching entries with their gloss id, ID gloss and English keywords.
2. Watch the entry on aslsignbank.com, then add it to `src/packs/asl/signs.js` with the gloss id, the **exact** ID gloss and an English keyword from the entry (`match`), and put it in a lesson in `lessons.js`.
3. Run `npm run verify:asl` (checks it and downloads the video), then `npm test`.

## License

The code is under the MIT license (see `LICENSE`).

The sign videos in `public/media/asl/` are **not** under the MIT license: they are from ASL Signbank and licensed **CC BY-NC-SA 4.0** (non-commercial, share alike, with attribution). See [`public/media/asl/ATTRIBUTION.md`](public/media/asl/ATTRIBUTION.md).
