#!/usr/bin/env node
// Check every reference in the ASL pack before it ships, and record the date.
//
//  - ASL Signbank entries: for each [glossId, ID gloss] we ask Signbank for the
//    entry and check that (1) the ID gloss is exactly the one in our data,
//    (2) the sign's English "translation equivalents" include our keyword
//    (`match`), and (3) a published video exists. So an id typo can't
//    silently show the wrong sign.
//  - The video is saved, unmodified, to public/media/asl/<glossId>.mp4 so the
//    app works offline (CC BY-NC-SA 4.0; Signbank's conditions allow re-use
//    and sharing with citation and a link to the entry). An existing copy is
//    re-downloaded if its size no longer matches Signbank's.
//  - Other links (NAD, Wikipedia, Lifeprint, Signbank pages): must answer 200.
//
// Writes src/packs/asl/verified.js and public/media/asl/ATTRIBUTION.md.
// Exits 1 if anything failed.   npm run verify:asl
//   --links-only   keep the Signbank entry results already in verified.js; re-check links and YouTube resources
//
// YouTube resources: oEmbed answers 200 only if the video exists AND its owner
// allows embedding; the channel name and exact title must match our data, and
// videos we describe as Creative Commons must say so on their YouTube page.

import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { signs, letterSigns } from '../src/packs/asl/signs.js';
import { lessons, learnMore } from '../src/packs/asl/lessons.js';
import { resources } from '../src/packs/asl/resources.js';
import { sources, SIGNBANK_REFERENCE } from '../src/packs/asl/sources.js';
import { glossRow, sleep, UA } from './signbank.mjs';

const TODAY = new Date().toISOString().slice(0, 10);
const MEDIA_DIR = new URL('../public/media/asl/', import.meta.url);
const OUT = new URL('../src/packs/asl/verified.js', import.meta.url);
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, ' ').trim();

const entries = new Map(); // glossId -> { gloss, match, usedBy }
for (const s of [...signs, ...letterSigns])
  for (const [id, gloss] of s.sb) {
    if (entries.has(id)) throw new Error(`gloss ${id} used twice (${entries.get(id).usedBy} and ${s.id})`);
    entries.set(id, { gloss, match: s.match, usedBy: s.id });
  }

const links = new Set();
for (const l of lessons) for (const x of l.extra || []) for (const r of x.links || []) links.add(r.url);
for (const r of learnMore) links.add(r.url);
for (const r of resources) if (r.kind === 'link') links.add(r.url);
const videos = resources.filter((r) => r.kind === 'youtube');
for (const s of Object.values(sources)) {
  links.add(s.url);
  if (s.terms) links.add(s.terms);
}

async function retry(fn, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= tries) throw e;
      await sleep(1500 * i);
    }
  }
}

async function download(url, file) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`video HTTP ${res.status}`);
  const type = res.headers.get('content-type') || '';
  if (!type.startsWith('video/')) throw new Error(`video served as "${type}"`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(file, buf);
  return buf;
}

async function remoteSize(url) {
  const res = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`video HTTP ${res.status}`);
  return Number(res.headers.get('content-length'));
}

async function checkEntry(id, { gloss, match }) {
  const row = await retry(() => glossRow(id));
  if (row.gloss !== gloss) return { ok: false, why: `ID gloss is "${row.gloss}", expected "${gloss}"` };
  if (!row.translations.map(norm).includes(norm(match)))
    return { ok: false, why: `"${match}" is not among its English keywords [${row.translations.join(', ')}]` };
  if (!row.video) return { ok: false, why: 'no published video' };
  const file = new URL(`${id}.mp4`, MEDIA_DIR);
  const size = await retry(() => remoteSize(row.video));
  let buf;
  if (existsSync(file) && statSync(file).size === size) buf = readFileSync(file);
  else buf = await retry(() => download(row.video, file));
  if (buf.length !== size) return { ok: false, why: `downloaded ${buf.length} bytes, Signbank says ${size}` };
  return { ok: true, gloss: row.gloss, video: row.video, bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex') };
}

// Wikipedia rate-limits scripts that fetch article pages; its REST API is the
// supported way for programs to ask whether an article exists.
function checkUrl(url) {
  const m = url.match(/^https:\/\/en\.wikipedia\.org\/wiki\/([^#?]+)$/);
  return m ? { url: `https://en.wikipedia.org/api/rest_v1/page/summary/${m[1]}`, ua: 'link-checker/1.0 (personal, low volume)' } : { url, ua: UA };
}

async function checkVideo(r) {
  const watch = `https://www.youtube.com/watch?v=${r.videoId}`;
  const res = await retry(() => fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(watch)}&format=json`, { headers: { 'User-Agent': UA } }));
  if (res.status === 401) return { ok: false, why: 'embedding disabled by the owner' };
  if (!res.ok) return { ok: false, why: `HTTP ${res.status} (missing or private)` };
  const j = await res.json();
  if (j.title !== r.title) return { ok: false, why: `title is "${j.title}", expected "${r.title}"` };
  if (j.author_name !== r.author) return { ok: false, why: `uploaded by "${j.author_name}", expected "${r.author}"` };
  if (r.cc) {
    const page = await (await fetch(watch, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' } })).text();
    if (!page.includes('Creative Commons Attribution license')) return { ok: false, why: 'no longer marked Creative Commons on YouTube' };
  }
  return { ok: true };
}

async function checkLink(link) {
  const { url, ua } = checkUrl(link);
  // Busy sites (e.g. Wikipedia) may answer 429/503: wait as asked, then try again.
  for (let attempt = 1; ; attempt++) {
    const res = await retry(() => fetch(url, { headers: { 'User-Agent': ua }, redirect: 'follow' }));
    await res.arrayBuffer().catch(() => {});
    if (res.ok) return { ok: true };
    if (![429, 503].includes(res.status) || attempt >= 4) return { ok: false, why: `HTTP ${res.status}` };
    const wait = Number(res.headers.get('retry-after')) || 5 * attempt;
    await sleep(Math.min(wait, 60) * 1000);
  }
}

mkdirSync(MEDIA_DIR, { recursive: true });
const LINKS_ONLY = process.argv.includes('--links-only');
const result = { checkedOn: TODAY, entries: {}, videos: {}, links: {} };
const failures = [];

let previous = { entries: {} };
if (LINKS_ONLY) {
  previous = (await import(`${OUT.href}?t=${Date.now()}`)).verified;
  result.checkedOn = previous.checkedOn;
}
console.log(LINKS_ONLY ? 'Keeping the entry checks from verified.js…' : `Checking ${entries.size} ASL Signbank entries (one at a time, politely)…`);
for (const [id, e] of entries) {
  if (LINKS_ONLY) {
    const prev = previous.entries[id];
    if (prev && prev.gloss === e.gloss) result.entries[id] = prev;
    else failures.push(`entry ${id} ${e.gloss} (${e.usedBy}): not checked yet (run without --links-only)`);
    continue;
  }
  let r;
  try {
    r = await checkEntry(id, e);
  } catch (err) {
    r = { ok: false, why: err.message };
  }
  if (r.ok) {
    result.entries[id] = { gloss: r.gloss, bytes: r.bytes, sha256: r.sha256, verifiedOn: TODAY };
    process.stdout.write('.');
  } else {
    failures.push(`entry ${id} ${e.gloss} (${e.usedBy}): ${r.why}`);
    process.stdout.write('x');
  }
  await sleep(250);
}
console.log(`\nChecking ${videos.length} YouTube resources…`);
for (const r of videos) {
  let v;
  try {
    v = await checkVideo(r);
  } catch (err) {
    v = { ok: false, why: err.message };
  }
  if (v.ok) result.videos[r.videoId] = { title: r.title, author: r.author, verifiedOn: TODAY };
  else failures.push(`video ${r.id} (${r.videoId}): ${v.why}`);
  await sleep(500);
}
console.log(`Checking ${links.size} links…`);
for (const url of links) {
  let r;
  try {
    r = await checkLink(url);
  } catch (err) {
    r = { ok: false, why: err.message };
  }
  if (r.ok) result.links[url] = { verifiedOn: TODAY };
  else failures.push(`link ${url}: ${r.why}`);
  await sleep(1000);
}

const sorted = { ...result, entries: Object.fromEntries(Object.entries(result.entries).sort((a, b) => a[0] - b[0])) };
writeFileSync(
  OUT,
  `// Generated by scripts/verify-asl.mjs — do not edit by hand.\n// Each entry was fetched and checked on the date shown; sha256 is of the\n// unmodified video in public/media/asl/.\nexport const verified = ${JSON.stringify(sorted, null, 1)};\n`,
);

const rows = [...entries]
  .filter(([id]) => result.entries[id])
  .map(([id, e]) => `| \`${id}.mp4\` | ${e.gloss} | https://aslsignbank.com/dictionary/gloss/${id}.html |`);
writeFileSync(
  new URL('ATTRIBUTION.md', MEDIA_DIR),
  `# ASL sign videos: source and license

These videos are **unmodified copies** from **ASL Signbank** (ASL Signbank, 2026):

> ${SIGNBANK_REFERENCE}

ASL Signbank is developed and maintained by researchers at the University of Connecticut and Gallaudet University.
The videos are licensed **CC BY-NC-SA 4.0** (https://creativecommons.org/licenses/by-nc-sa/4.0/), as stated in
Signbank's conditions of use (https://aslsignbank.com/about/conditions/). They are **not** covered by this
repository's MIT license. Non-commercial use only; share alike; please cite ASL Signbank as above.

Each file is named after its Signbank gloss id and links back to its entry. Generated by \`npm run verify:asl\`
(last checked ${TODAY}).

| File | ID gloss | Signbank entry |
|---|---|---|
${rows.join('\n')}
`,
);

if (failures.length) {
  console.error(`\n${failures.length} problem(s):\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
console.log(`All ${entries.size} entries, ${videos.length} videos and ${links.size} links OK. Wrote src/packs/asl/verified.js`);
