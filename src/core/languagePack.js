// Language packs: all sign-language content is DATA in a pack, so a second
// sign language (ASL after ISL, or the other way round) is just another pack.
//
// This validator enforces the content rules:
//  - every sign and every fingerspelling letter links to at least one
//    trusted reference, with the date the link was last checked;
//  - our own written descriptions are "study notes" and must name the
//    reference they were checked against;
//  - embedding (vs. linking) is only allowed where the source's licence allows it;
//  - every lesson starts with a "Why learn this?".
//
// Shape (abridged):
// {
//   id: 'isl', name: 'Indian Sign Language', region: 'India',
//   sources: { islrtc: { name, url, license, embedAllowed?: bool, deafLed?: bool } },
//   fingerspelling: { hands: 1|2, letters: { A: { refs: [Ref] }, ... }, words: ['CAT', ...] },
//   signs: [{ id, gloss, meaning: { en, hi? }, category, refs: [Ref], studyNotes?: StudyNotes }],
//   lessons: [{ id, title, track: 'core'|'culture', why, whyHinglish?, signs: [id],
//               watch?: [{ label, ref: Ref }],            // lesson videos (e.g. an ISLRTC course module)
//               extraWatch?: [{ label, ref: Ref }],       // optional videos shown under Extra
//               practice: [focusKind],
//               extra?: [{ title, text, links?: [Ref & { label }] }],  // optional theory
//               readyWhen: [Criterion] }],
// }
// Ref = { source: sourceId, url: 'https://…', verifiedOn: 'YYYY-MM-DD', embed?: bool,
//         videoId?: YouTube id | media?: 'media/<pack>/<file>.mp4' (a licensed copy shipped with the app) }
// StudyNotes = { handshape?, location?, movement?, nonManual?, basedOn: <index into refs> }

import { isDayKey } from './dates.js';
import { CRITERION_TYPES } from './readiness.js';
import { FOCUS } from './practiceLoop.js';

const ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const TRACKS = ['core', 'culture'];

function isHttps(url) {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

function checkRefs(refs, where, sources, errors) {
  if (!Array.isArray(refs) || refs.length === 0) {
    errors.push(`${where}: needs at least one reference (no unsourced signs)`);
    return;
  }
  refs.forEach((r, i) => {
    const at = `${where} ref[${i}]`;
    const src = sources[r.source];
    if (!src) errors.push(`${at}: unknown source "${r.source}"`);
    if (!isHttps(r.url)) errors.push(`${at}: url must be https`);
    if (!isDayKey(r.verifiedOn)) errors.push(`${at}: verifiedOn must be a YYYY-MM-DD date (when the link was last checked)`);
    if (r.embed && !src?.embedAllowed) errors.push(`${at}: embedding not allowed for source "${r.source}" — link to it instead`);
    if (r.media !== undefined) {
      if (!/^media\/[a-z0-9/_-]+\.(mp4|webm)(\?v=[a-z0-9]+)?$/i.test(r.media)) errors.push(`${at}: media must be a file under media/ (got "${r.media}")`);
      if (!src?.embedAllowed) errors.push(`${at}: source "${r.source}" does not allow copies — link to it instead`);
    }
  });
}

/** @returns {string[]} list of problems; empty means the pack is valid */
export function validatePack(pack) {
  const errors = [];
  if (!pack || typeof pack !== 'object') return ['pack must be an object'];
  if (!ID_RE.test(pack.id || '')) errors.push('pack.id must be a short lowercase id');
  if (!pack.name) errors.push('pack.name is required');

  const sources = pack.sources || {};
  for (const [id, s] of Object.entries(sources)) {
    if (!s.name) errors.push(`source ${id}: name is required`);
    if (!isHttps(s.url)) errors.push(`source ${id}: url must be https`);
    if (!s.license) errors.push(`source ${id}: license is required (e.g. "link-only", "CC BY 4.0")`);
  }

  const fs = pack.fingerspelling;
  if (fs) {
    if (![1, 2].includes(fs.hands)) errors.push('fingerspelling.hands must be 1 or 2');
    for (const [letter, l] of Object.entries(fs.letters || {})) checkRefs(l.refs, `letter ${letter}`, sources, errors);
  }

  const signIds = new Set();
  for (const s of pack.signs || []) {
    const where = `sign ${s.id ?? '(no id)'}`;
    if (!ID_RE.test(s.id || '')) errors.push(`${where}: id must be lowercase letters, digits, dashes`);
    if (signIds.has(s.id)) errors.push(`${where}: duplicate id`);
    signIds.add(s.id);
    if (!s.gloss) errors.push(`${where}: gloss is required`);
    if (!s.meaning?.en) errors.push(`${where}: meaning.en is required`);
    checkRefs(s.refs, where, sources, errors);
    if (s.studyNotes) {
      const b = s.studyNotes.basedOn;
      if (!Number.isInteger(b) || !s.refs?.[b])
        errors.push(`${where}: studyNotes.basedOn must point to the reference the notes were checked against`);
    }
  }

  const lessonIds = new Set();
  for (const l of pack.lessons || []) {
    const where = `lesson ${l.id ?? '(no id)'}`;
    if (!ID_RE.test(l.id || '')) errors.push(`${where}: bad id`);
    if (lessonIds.has(l.id)) errors.push(`${where}: duplicate id`);
    lessonIds.add(l.id);
    if (!l.title) errors.push(`${where}: title is required`);
    if (!l.why || !String(l.why).trim()) errors.push(`${where}: every lesson starts with a "Why learn this?"`);
    if (l.track && !TRACKS.includes(l.track)) errors.push(`${where}: track must be ${TRACKS.join(' or ')}`);
    for (const id of l.signs || []) if (!signIds.has(id)) errors.push(`${where}: unknown sign "${id}"`);
    for (const key of ['watch', 'extraWatch'])
      (l[key] || []).forEach((w, i) => {
        if (!w.label) errors.push(`${where} ${key}[${i}]: label is required`);
        checkRefs([w.ref].filter(Boolean), `${where} ${key}[${i}]`, sources, errors);
      });
    (l.extra || []).forEach((x, i) => {
      if (!x.title) errors.push(`${where} extra[${i}]: title is required`);
      if (x.links?.length) checkRefs(x.links, `${where} extra[${i}]`, sources, errors);
    });
    for (const k of l.practice || []) if (!(k in FOCUS)) errors.push(`${where}: unknown practice kind "${k}"`);
    for (const c of l.readyWhen || []) {
      if (!CRITERION_TYPES.includes(c.type)) errors.push(`${where}: unknown readiness check "${c.type}"`);
      if (c.type === 'known') for (const id of c.signs || []) if (!signIds.has(id)) errors.push(`${where}: readiness names unknown sign "${id}"`);
      if (c.type === 'selfCheck' && (!c.id || !c.text)) errors.push(`${where}: selfCheck needs id and text`);
    }
  }
  (pack.resources || []).forEach((r, i) => {
    const where = `resource ${r.id ?? i}`;
    if (!r.id || !r.title) errors.push(`${where}: id and title are required`);
    if (pack.resourceGroups && !pack.resourceGroups[r.group]) errors.push(`${where}: unknown group "${r.group}"`);
    if (!['youtube', 'link'].includes(r.kind)) errors.push(`${where}: kind must be youtube or link`);
    checkRefs([r.ref].filter(Boolean), where, sources, errors);
    for (const id of r.lessons || []) if (!lessonIds.has(id)) errors.push(`${where}: unknown lesson "${id}"`);
  });
  return errors;
}

/** Every URL in a pack with where it's used — input for the link checker script. */
export function collectUrls(pack) {
  const out = new Map();
  const add = (url, where) => {
    if (!out.has(url)) out.set(url, []);
    out.get(url).push(where);
  };
  for (const [id, s] of Object.entries(pack.sources || {})) add(s.url, `source ${id}`);
  for (const [letter, l] of Object.entries(pack.fingerspelling?.letters || {})) for (const r of l.refs || []) add(r.url, `letter ${letter}`);
  for (const s of pack.signs || []) for (const r of s.refs || []) add(r.url, `sign ${s.id}`);
  for (const l of pack.lessons || []) {
    for (const w of [...(l.watch || []), ...(l.extraWatch || [])]) if (w.ref) add(w.ref.url, `lesson ${l.id}`);
    for (const x of l.extra || []) for (const r of x.links || []) add(r.url, `lesson ${l.id} extra`);
  }
  for (const r of pack.resources || []) add(r.url, `resource ${r.id}`);
  return [...out].map(([url, usedBy]) => ({ url, usedBy }));
}

/** Signs a lesson unlocks, in order (lessons up to and including `lessonId`). */
export function signsUpTo(pack, lessonId) {
  const out = [];
  for (const l of pack.lessons || []) {
    for (const id of l.signs || []) if (!out.includes(id)) out.push(id);
    if (l.id === lessonId) break;
  }
  return out;
}
