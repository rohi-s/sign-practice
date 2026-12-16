#!/usr/bin/env node
// Headless Firefox check of the BUILT app (run `npm run build` first):
// walks a new learner through the first steps, checks the practice loop,
// and fails on any page error. With --screenshots it also saves README
// screenshots from DEMO data (never real progress) into docs/screenshots/.
//
//   npm run check:browser            # behaviour check
//   npm run screenshots              # + screenshots

import { preview } from 'vite';
import puppeteer from 'puppeteer-core';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SHOTS = process.argv.includes('--screenshots');
const FIREFOX = process.env.FIREFOX || '/usr/bin/firefox';
const PORT = 4179;
const BASE = `http://localhost:${PORT}/`;

let serverClosed = false;
const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'silent' });
const profile = mkdtempSync(join(tmpdir(), 'sl-ff-'));
const browser = await puppeteer.launch({
  browser: 'firefox',
  executablePath: FIREFOX,
  headless: true,
  userDataDir: profile,
  extraPrefsFirefox: {
    'media.autoplay.default': 0,
    'media.volume_scale': '0.0',
    // A fake camera (test pattern), allowed without a prompt: for the Mirror round.
    'media.navigator.streams.fake': true,
    'media.navigator.permission.disabled': true,
  },
});

const errors = [];
let step = '';
const log = (m) => console.log(`  ✓ ${m}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function newPage(width = 390, height = 844) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  // Messages from YouTube's own player script (its cookies, its frame messaging) are not ours.
  const fromYouTube = (msg) => /youtube|__Secure-YEC|ytimg|googlevideo/i.test(msg);
  page.on('pageerror', (e) => !fromYouTube(e.message) && errors.push(`[${step}] page error: ${e.message}\n      at ${(e.stack || "").split("\n").slice(0, 4).join("\n      at ")}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !fromYouTube(m.text()) && !/doubleclick|google\.com/i.test(m.text())) errors.push(`[${step}] console: ${m.text()}`);
  });
  return page;
}

async function text(page) {
  return page.evaluate(() => document.querySelector('main')?.innerText || '');
}
async function expectText(page, needle, timeout = 5000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if ((await text(page)).includes(needle)) return;
    await sleep(100);
  }
  throw new Error(`[${step}] expected to see "${needle}". Page says:\n${(await text(page)).slice(0, 600)}`);
}
async function click(page, label) {
  const ok = await page.evaluate((label) => {
    const els = [...document.querySelectorAll('button, a')].filter((e) => e.innerText.trim().includes(label) && !e.disabled);
    if (!els.length) return false;
    els[0].click();
    return true;
  }, label);
  if (!ok) throw new Error(`[${step}] no button/link "${label}"`);
  await sleep(150);
}
async function go(page, hash, search = '') {
  await page.goto(`${BASE}${search}${hash}`, { waitUntil: 'load' });
  await sleep(250);
}

try {
  console.log('Behaviour (new learner, phone size):');
  const page = await newPage();

  step = 'first visit';
  await go(page, '#/');
  await expectText(page, 'Welcome! Start with the first lesson');
  log('Today shows the welcome for a first visit');

  step = 'start lesson';
  await click(page, 'Open “Start here”');
  await expectText(page, 'Why learn this?');
  await expectText(page, 'Every sign is built from the same few parts');
  await click(page, 'Hinglish');
  await expectText(page, 'Har sign kuch basic parts se banta hai');
  log('Lesson opens with "Why learn this?", and the Hinglish switch works');
  await click(page, 'I can name the five parts of a sign');
  await expectText(page, '1/2');
  log('Self-check ticks update the "ready" count');

  step = 'greetings videos';
  await go(page, '#/lesson/greetings');
  await expectText(page, 'Watch the signs');
  await page.waitForSelector('video.video-file', { timeout: 15000 });
  const playing = async () =>
    page.evaluate(async () => {
      const v = document.querySelector('video.video-file');
      const t0 = v.currentTime;
      await new Promise((r) => setTimeout(r, 700));
      return { advanced: v.currentTime !== t0, rate: v.playbackRate, w: v.videoWidth, src: v.src.slice(0, 5) };
    });
  let pv = await playing();
  if (!pv.advanced || pv.w < 300 || pv.src !== 'blob:') throw new Error(`video not playing: ${JSON.stringify(pv)}`);
  await expectText(page, 'Video: ASL Signbank (2026) · “HELLO”');
  const entry = await page.$eval('.video-credit a', (a) => a.href);
  if (entry !== 'https://aslsignbank.com/dictionary/gloss/482.html') throw new Error(`credit link is ${entry}`);
  log('Sign video plays from the app (blob), credited to ASL Signbank with a link to its entry');
  await click(page, '0.5×');
  pv = await playing();
  if (pv.rate !== 0.5 || !pv.advanced) throw new Error(`slow motion failed: ${JSON.stringify(pv)}`);
  await click(page, 'bye');
  await expectText(page, '“BYE-BYE”');
  log('0.5× slow motion works; picking another sign switches the video');
  if (await page.$('iframe')) throw new Error('ASL pages should not load any third-party frame');
  await click(page, 'Start this lesson');
  await expectText(page, 'Practise now');
  log('Starting "Greetings" unlocks its signs');

  step = 'practice loop';
  await go(page, '#/');
  await expectText(page, 'Practise · about 10 min');
  await click(page, 'Practise · about 10 min');
  await click(page, 'Start');
  await expectText(page, 'Learn new signs');
  await expectText(page, 'New sign 1 of 3');
  for (let i = 0; i < 3; i++) {
    await sleep(600); // like a learner: a moment per sign (rounds under a second aren't logged)
    await click(page, "I've practised it");
  }
  await expectText(page, 'Next round');
  log('Round 1 = "Learn new signs" (the only thing possible); 3 signs learned');
  const saved = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('sl.asl.cards') || '{}')).length);
  if (saved !== 6) throw new Error(`expected 6 cards saved (3 signs × 2 directions), got ${saved}`);
  log('6 flashcards saved to localStorage (3 signs × 2 directions)');
  const sessions = await page.evaluate(() => JSON.parse(localStorage.getItem('sl.asl.sessions') || '[]'));
  if (sessions.length !== 1 || sessions[0].kind !== 'learnNew') throw new Error(`session log wrong: ${JSON.stringify(sessions)}`);
  log('Practice time logged for the round');

  step = 'fingerspelling';
  await go(page, '#/lesson/alphabet-1');
  await click(page, 'Start this lesson');
  await go(page, '#/practice/fingerspell');
  await click(page, 'Start');
  await expectText(page, 'Fingerspell this word when the letters light up');
  const ms0 = await page.evaluate(() => JSON.parse(localStorage.getItem('sl.asl.fingerspell') || '{"msPerLetter":1000}').msPerLetter);
  const words = [];
  for (let i = 0; i < 2; i++) {
    words.push(await page.$eval('.spell-word', (e) => e.innerText.replace(/\s/g, '')));
    await click(page, 'Start');
    await expectText(page, 'How did it go?', 15000);
    await click(page, 'Kept up cleanly');
  }
  if (!words.every((w) => /^[A-M]+$/.test(w))) throw new Error(`after A–M only, words should use A–M: ${words}`);
  log(`Drill only uses unlocked letters (A–M): ${words.join(', ')}`);
  const ms1 = await page.evaluate(() => JSON.parse(localStorage.getItem('sl.asl.fingerspell')).msPerLetter);
  if (!(ms1 < ms0)) throw new Error(`fingerspelling should speed up after 2 clean words (${ms0} → ${ms1})`);
  log(`Fingerspelling speeds up after two clean words (${ms0} → ${ms1} ms per letter)`);
  await click(page, 'Check with letter videos');
  await page.waitForSelector('.letter-check video.video-file', { timeout: 15000 });
  await expectText(page, '“LETTER-');
  log('Letter videos to check against, one per letter of the word');

  step = 'mirror round';
  await go(page, '#/practice/mirror');
  await click(page, 'Start');
  await expectText(page, 'Turn on camera');
  log('Mirror round starts with the camera off (mirror / no-camera path)');
  await click(page, 'Turn on camera');
  await page.waitForFunction(() => document.querySelector('video.cam')?.videoWidth > 0, { timeout: 10000 });
  log('Camera turns on only when asked, shown mirrored beside the sign video');
  await click(page, 'Record 5 s');
  await expectText(page, 'Recording', 8000);
  await sleep(1500);
  await click(page, 'Stop');
  await expectText(page, 'Keep recording', 8000);
  const disabled = await page.$$eval('.grade', (b) => b.every((x) => x.disabled));
  if (!disabled) throw new Error('ratings should wait until the recording is kept or discarded');
  await click(page, 'Keep recording');
  await expectText(page, 'Saved on this device (1)');
  const clipCount = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const r = indexedDB.open('sign-practice-recordings');
        r.onsuccess = () => {
          const q = r.result.transaction('clips').objectStore('clips').getAll();
          q.onsuccess = () => resolve(q.result.map((c) => ({ size: c.blob?.size, lang: c.lang, sign: c.signId })));
        };
      }),
  );
  if (clipCount.length !== 1 || !(clipCount[0].size > 1000) || clipCount[0].lang !== 'asl') throw new Error(`recording not saved: ${JSON.stringify(clipCount)}`);
  log(`Recording saved on the device only (IndexedDB, ${Math.round(clipCount[0].size / 1024)} KB)`);
  await click(page, 'Matched the video');
  const mlog = await page.evaluate(() => JSON.parse(localStorage.getItem('sl.asl.mirrorLog') || '[]'));
  if (mlog.length !== 1 || mlog[0].rating !== 'matched') throw new Error(`mirror rating not saved: ${JSON.stringify(mlog)}`);
  log('Self-rating saved; the next sign comes up');

  step = 'recordings page';
  await go(page, `#/recordings/${clipCount[0].sign}`);
  await expectText(page, 'Your recording');
  await page.waitForFunction(() => [...document.querySelectorAll('.clip video')].some((v) => v.videoWidth > 0), { timeout: 10000 });
  await expectText(page, 'All recordings (1)');
  log('Your recordings: the clip plays beside the sign video');

  step = 'library';
  await go(page, '#/library');
  await expectText(page, 'Phrases in use');
  await expectText(page, 'Lifeprint ASL University: all lessons');
  await page.type('.add-form input[type=url]', 'https://youtu.be/KemiAldibrs');
  await page.select('.add-form select', 'family');
  await page.type('.add-form input[type=text]', 'compare with my family signs');
  await click(page, 'Save to my library');
  await expectText(page, 'Saved: Relationship Status in ASL', 10000);
  const lib = await page.evaluate(() => JSON.parse(localStorage.getItem('sl.asl.library') || '[]'));
  if (lib.length !== 1 || lib[0].videoId !== 'KemiAldibrs' || lib[0].author !== 'ASL Connect' || lib[0].lesson !== 'family') throw new Error(`library item wrong: ${JSON.stringify(lib)}`);
  log('Saving a YouTube link fills in its title and channel; kept on this device only');
  await go(page, '#/lesson/family');
  await expectText(page, 'More to watch');
  await expectText(page, 'compare with my family signs');
  await expectText(page, 'Goldilocks and the Three Bears');
  await click(page, 'Play');
  await page.waitForSelector('iframe[src*="youtube-nocookie.com/embed/"]', { timeout: 20000 });
  log('Lesson page shows curated and saved resources; a clip plays in YouTube’s own player');

  step = 'watch and choose (demo data)';
  const demo = await newPage();
  await go(demo, '#/practice/watchChoose', '?demo');
  await click(demo, 'Start');
  await expectText(demo, 'What does this sign mean?');
  await demo.waitForSelector('video.video-file', { timeout: 15000 });
  const credit = await demo.$eval('.video-credit', (e) => e.innerText);
  if (credit.includes('“') || (await demo.$('.video-credit a'))) throw new Error(`quiz credit gives the answer away: ${credit}`);
  log('Quiz video shows no gloss or entry link until you choose');
  await click(demo, await demo.$$eval('.choice', (b) => b[0].innerText));
  await expectText(demo, 'Next');
  await expectText(demo, '“');
  log('Answering reveals the gloss and gives feedback');
  const real = await demo.evaluate(() => localStorage.getItem('sl.asl.quizLog'));
  if (real) throw new Error('demo mode wrote to real storage!');
  log('Demo mode never touches saved progress');

  step = 'pages render';
  for (const [hash, needle] of [['#/path', "Can, can't and saying no"], ['#/lesson/numbers-11-20', 'Numbers 11–20'], ['#/lesson/money', 'Signbank has no sign for the rupee'], ['#/sign/fast', 'Version 4'], ['#/sign/thursday', 'Version 3'], ['#/signs', 'thank you'], ['#/sign/deaf', 'Version 3'], ['#/progress', 'Weekly goal'], ['#/settings', 'Sources and credits'], ['#/recordings', 'Your recordings'], ['#/library', 'Free full courses']]) {
    await go(demo, hash, '?demo');
    await expectText(demo, needle);
  }
  log('Path, Signs, Sign, Progress, Settings, Recordings and Library render');

  step = 'service worker';
  await go(page, '#/');
  const sw = await page.evaluate(async () => {
    const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(() => r(null), 8000))]);
    return reg ? reg.active?.scriptURL || 'registered' : null;
  });
  if (!sw) throw new Error('service worker did not register');
  const cached = await page.evaluate(async () => {
    const key = (await caches.keys()).find((k) => k.startsWith('sign-practice-') && !k.includes('media'));
    return (await (await caches.open(key)).keys()).length;
  });
  log(`Service worker active, ${cached} app files cached for offline`);

  step = 'save videos offline';
  await go(page, '#/settings');
  await expectText(page, 'Videos offline');
  await click(page, 'Save all videos for offline');
  await expectText(page, 'All videos are saved on this device.', 60000);
  const media = await page.evaluate(async () => (await (await caches.open('sign-practice-media-v1')).keys()).length);
  const total = await page.$eval('main', (m) => m.innerText.match(/(\d+) of (\d+) saved/));
  if (!total || total[1] !== total[2] || Number(total[2]) !== media) throw new Error(`offline save incomplete: ${total} / cache ${media}`);
  log(`All ${media} sign videos saved for offline`);

  if (SHOTS) {
    console.log('Screenshots (demo data):');
    const dir = new URL('../docs/screenshots/', import.meta.url).pathname;
    mkdirSync(dir, { recursive: true });
    const shoot = async (p, name, hash, prep) => {
      step = `shot ${name}`;
      await go(p, hash, '?demo'); // demo data; ASL Signbank videos (CC BY-NC-SA) are credited in the README
      await p.waitForSelector('video.video-file', { timeout: 3000 }).catch(() => {});
      if (name.endsWith('-dark')) await p.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
      if (prep) await prep(p);
      await sleep(1200);
      await p.screenshot({ path: `${dir}${name}.png` });
      log(name);
    };
    const phone = await newPage(390, 844);
    await shoot(phone, 'phone-today', '#/');
    await shoot(phone, 'phone-lesson', '#/lesson/greetings');
    await shoot(phone, 'phone-quiz', '#/practice/watchChoose', (p) => click(p, 'Start'));
    await shoot(phone, 'phone-spell-dark', '#/practice/fingerspell', (p) => click(p, 'Start'));
    await shoot(phone, 'phone-library', '#/library', (p) => p.evaluate(() => (document.documentElement.dataset.theme = 'light')).then(() => p.evaluate(() => document.querySelectorAll('.card')[2]?.scrollIntoView())));
    await shoot(phone, 'phone-mirror-dark', '#/practice/mirror', (p) => click(p, 'Start'));
    const wide = await newPage(1280, 800);
    await shoot(wide, 'desktop-today', '#/');
    await shoot(wide, 'desktop-path-dark', '#/path');
    await shoot(wide, 'desktop-progress', '#/progress');
    step = 'shot light';
    await go(wide, '#/lesson/polite', '?demo');
    await wide.waitForSelector('video.video-file', { timeout: 5000 }).catch(() => {});
    await wide.evaluate(() => (document.documentElement.dataset.theme = 'light'));
    await sleep(1200);
    await wide.screenshot({ path: `${dir}desktop-lesson-light.png` });
    log('desktop-lesson-light');
  }

  step = 'offline';
  await server.close();
  serverClosed = true;
  await go(page, '#/lesson/numbers-1-10');
  await expectText(page, 'Watch the signs');
  await page.waitForSelector('video.video-file', { timeout: 10000 });
  const off = await page.evaluate(async () => {
    const v = document.querySelector('video.video-file');
    const t0 = v.currentTime;
    await new Promise((r) => setTimeout(r, 700));
    return v.currentTime !== t0 && v.videoWidth > 300;
  });
  if (!off) throw new Error('saved video did not play with the server stopped');
  log('With the server stopped (offline), the app opens and saved sign videos play');

  if (errors.length) throw new Error(`Errors seen:\n  ${errors.join('\n  ')}`);
  console.log('All browser checks passed.');
} catch (e) {
  console.error(`\n✗ ${e.message}`);
  if (errors.length) console.error(errors.join('\n'));
  process.exitCode = 1;
} finally {
  await browser.close();
  if (!serverClosed) await server.close();
  rmSync(profile, { recursive: true, force: true });
}
