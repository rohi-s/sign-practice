import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePack, collectUrls, signsUpTo } from './languagePack.js';

// A made-up fixture: NOT real signs. URLs are example.org placeholders.
const ref = (path) => ({ source: 'dict', url: `https://example.org/${path}`, verifiedOn: '2026-12-07' });
function pack() {
  return {
    id: 'test',
    name: 'Test Sign Language',
    sources: {
      dict: { name: 'Example Dictionary', url: 'https://example.org/', license: 'link-only' },
      open: { name: 'Open Clips', url: 'https://example.org/open', license: 'CC BY 4.0', embedAllowed: true },
    },
    fingerspelling: { hands: 2, letters: { A: { refs: [ref('a')] } }, words: ['AA'] },
    signs: [
      { id: 'sign-one', gloss: 'ONE', meaning: { en: 'one' }, refs: [ref('one')] },
      { id: 'sign-two', gloss: 'TWO', meaning: { en: 'two' }, refs: [ref('two')], studyNotes: { handshape: 'note', basedOn: 0 } },
    ],
    lessons: [
      { id: 'l1', title: 'First', track: 'core', why: 'Because.', signs: ['sign-one'], practice: ['learnNew', 'review'], readyWhen: [{ type: 'known', signs: ['sign-one'] }] },
      { id: 'l2', title: 'Second', why: 'Also because.', signs: ['sign-two', 'sign-one'], readyWhen: [{ type: 'selfCheck', id: 'x', text: 'I can do it' }] },
    ],
  };
}

test('a well-formed pack has no problems', () => {
  assert.deepEqual(validatePack(pack()), []);
});

test('a sign with no reference is rejected', () => {
  const p = pack();
  p.signs[0].refs = [];
  assert.match(validatePack(p).join('\n'), /sign sign-one: needs at least one reference/);
});

test('references need https, a known source and a check date', () => {
  const p = pack();
  p.signs[0].refs = [{ source: 'nope', url: 'http://example.org/x' }];
  const e = validatePack(p).join('\n');
  assert.match(e, /unknown source "nope"/);
  assert.match(e, /url must be https/);
  assert.match(e, /verifiedOn/);
});

test('embedding only where the licence allows it', () => {
  const p = pack();
  p.signs[0].refs = [{ ...ref('one'), embed: true }];
  assert.match(validatePack(p).join('\n'), /embedding not allowed/);
  p.signs[0].refs = [{ ...ref('one'), source: 'open', embed: true }];
  assert.deepEqual(validatePack(p), []);
});

test('shipped video files: only under media/, and only from sources that allow copies', () => {
  const p = pack();
  p.signs[0].refs = [{ ...ref('one'), source: 'open', embed: true, media: 'media/test/1.mp4?v=abc123' }];
  assert.deepEqual(validatePack(p), []);
  p.signs[0].refs = [{ ...ref('one'), source: 'open', embed: true, media: '../secret/1.mp4' }];
  assert.match(validatePack(p).join('\n'), /media must be a file under media/);
  p.signs[0].refs = [{ ...ref('one'), media: 'media/test/1.mp4' }];
  assert.match(validatePack(p).join('\n'), /does not allow copies/);
});

test('study notes must point at the reference they were checked against', () => {
  const p = pack();
  p.signs[1].studyNotes.basedOn = 3;
  assert.match(validatePack(p).join('\n'), /studyNotes.basedOn/);
});

test('every lesson needs a "Why learn this?" and known signs/kinds/checks', () => {
  const p = pack();
  p.lessons[0].why = '  ';
  p.lessons[0].signs.push('ghost');
  p.lessons[0].practice.push('juggling');
  p.lessons[1].readyWhen.push({ type: 'vibes' });
  const e = validatePack(p).join('\n');
  assert.match(e, /Why learn this/);
  assert.match(e, /unknown sign "ghost"/);
  assert.match(e, /unknown practice kind "juggling"/);
  assert.match(e, /unknown readiness check "vibes"/);
});

test('fingerspelling letters need references too; hands must be 1 or 2', () => {
  const p = pack();
  p.fingerspelling.hands = 3;
  p.fingerspelling.letters.B = { refs: [] };
  const e = validatePack(p).join('\n');
  assert.match(e, /hands must be 1 or 2/);
  assert.match(e, /letter B: needs at least one reference/);
});

test('collectUrls lists each URL once with where it is used', () => {
  const urls = collectUrls(pack());
  assert.equal(urls.length, 5);
  assert.deepEqual(urls.find((u) => u.url === 'https://example.org/one').usedBy, ['sign sign-one']);
});

test('signsUpTo returns unlocked signs in lesson order without duplicates', () => {
  assert.deepEqual(signsUpTo(pack(), 'l1'), ['sign-one']);
  assert.deepEqual(signsUpTo(pack(), 'l2'), ['sign-one', 'sign-two']);
});

test('lesson videos and Extra links follow the same source rules', () => {
  const p = pack();
  p.lessons[0].watch = [{ label: 'Module', ref: ref('module') }];
  p.lessons[0].extra = [{ title: 'Theory', text: 'Optional.', links: [{ ...ref('pdf'), label: 'Chapter' }] }];
  assert.deepEqual(validatePack(p), []);
  assert.equal(collectUrls(p).length, 7);
  p.lessons[0].watch = [{ label: '', ref: { source: 'dict', url: 'https://example.org/x' } }];
  p.lessons[0].extra = [{ title: 'T', links: [{ source: 'dict', url: 'ftp://x', verifiedOn: '2026-12-07' }] }];
  const e = validatePack(p).join('\n');
  assert.match(e, /watch\[0\]: label is required/);
  assert.match(e, /watch\[0\] ref\[0\]: verifiedOn/);
  assert.match(e, /extra\[0\] ref\[0\]: url must be https/);
});
