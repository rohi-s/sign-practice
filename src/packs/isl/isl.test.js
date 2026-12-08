import test from 'node:test';
import assert from 'node:assert/strict';
import { isl } from './index.js';
import { validatePack } from '../../core/languagePack.js';

test('the real ISL pack passes every content rule (all references verified)', () => {
  assert.deepEqual(validatePack(isl), []);
});

test('every lesson opens with a Why and a Hinglish Why', () => {
  for (const l of isl.lessons) {
    assert.ok(l.why?.length > 40, `${l.id} why`);
    assert.ok(l.whyHinglish?.length > 40, `${l.id} whyHinglish`);
  }
});

test('every sign has an English and a Hindi meaning, and appears in a lesson', () => {
  const inLessons = new Set(isl.lessons.flatMap((l) => l.signs));
  for (const s of isl.signs) {
    assert.ok(s.meaning.en && s.meaning.hi, s.id);
    assert.ok(inLessons.has(s.id), `${s.id} is not in any lesson`);
  }
});

test('meanings are unique, so meaning -> sign cards are unambiguous', () => {
  const seen = new Map();
  for (const s of isl.signs) {
    const m = s.meaning.en.toLowerCase();
    assert.ok(!seen.has(m), `${s.id} and ${seen.get(m)} share "${m}"`);
    seen.set(m, s.id);
  }
});

test('fingerspelling words are letters only', () => {
  for (const w of isl.fingerspelling.words) assert.match(w, /^[A-Z]+$/);
});
