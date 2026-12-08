import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { asl } from './index.js';
import { verified } from './verified.js';
import { validatePack } from '../../core/languagePack.js';

test('the real ASL pack passes every content rule (all references verified)', () => {
  assert.deepEqual(validatePack(asl), []);
});

test('every lesson opens with a Why and a Hinglish Why', () => {
  for (const l of asl.lessons) {
    assert.ok(l.why?.length > 40, `${l.id} why`);
    assert.ok(l.whyHinglish?.length > 40, `${l.id} whyHinglish`);
  }
});

test('every sign has an English and a Hindi meaning, and appears in a lesson', () => {
  const inLessons = new Set(asl.lessons.flatMap((l) => l.signs));
  for (const s of asl.signs) {
    assert.ok(s.meaning.en && s.meaning.hi, s.id);
    assert.ok(inLessons.has(s.id), `${s.id} is not in any lesson`);
  }
});

test('meanings are unique, so meaning -> sign cards are unambiguous', () => {
  const seen = new Map();
  for (const s of asl.signs) {
    const m = s.meaning.en.toLowerCase();
    assert.ok(!seen.has(m), `${s.id} and ${seen.get(m)} share "${m}"`);
    seen.set(m, s.id);
  }
});

test('all 26 letters, one hand, each linked to its own Signbank entry', () => {
  const L = Object.keys(asl.fingerspelling.letters);
  assert.equal(L.join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert.equal(asl.fingerspelling.hands, 1);
  for (const l of L) assert.equal(asl.fingerspelling.letters[l].refs[0].gloss, `LETTER-${l}`);
});

test('fingerspelling words are letters only', () => {
  for (const w of asl.fingerspelling.words) assert.match(w, /^[A-Z]+$/);
});

test('the first alphabet lesson has enough A–M words for the drill', () => {
  const am = asl.fingerspelling.words.filter((w) => /^[A-M]+$/.test(w));
  assert.ok(am.length >= 15, `only ${am.length} A–M words`);
});

test('every shipped video is the exact file that was verified (and nothing else is shipped)', () => {
  const dir = new URL('../../../public/media/asl/', import.meta.url);
  const files = readdirSync(dir).filter((f) => f.endsWith('.mp4'));
  const used = new Set(asl.signs.flatMap((s) => s.refs.map((r) => r.media.split('?')[0].replace('media/asl/', ''))));
  assert.deepEqual(files.sort(), [...used].sort());
  for (const f of files) {
    const id = f.replace('.mp4', '');
    const sha = createHash('sha256').update(readFileSync(new URL(f, dir))).digest('hex');
    assert.equal(sha, verified.entries[id]?.sha256, `${f} differs from the verified copy`);
  }
});
