import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, memoryAdapter, exportAll, importAll, checkBackup, DEFAULTS } from './store.js';

test('missing keys return defaults (copies, not shared objects)', () => {
  const s = createStore(memoryAdapter());
  const a = s.get('cards', 'isl');
  a.x = 1;
  assert.deepEqual(s.get('cards', 'isl'), {});
  assert.deepEqual(s.get('settings'), DEFAULTS.settings);
});

test('per-language data never mixes; settings are shared', () => {
  const s = createStore(memoryAdapter());
  s.set('sessions', [{ start: 1, seconds: 60, kind: 'x' }], 'isl');
  assert.equal(s.get('sessions', 'isl').length, 1);
  assert.equal(s.get('sessions', 'asl').length, 0);
  s.set('settings', { ...DEFAULTS.settings, language: 'isl' });
  assert.equal(s.get('settings').language, 'isl');
});

test('new default fields fill in for old saved objects; bad JSON falls back', () => {
  const ad = memoryAdapter({ 'sl.settings': JSON.stringify({ language: 'isl' }), 'sl.isl.cards': '{oops' });
  const s = createStore(ad);
  assert.equal(s.get('settings').roundSeconds, 120);
  assert.equal(s.get('settings').language, 'isl');
  assert.deepEqual(s.get('cards', 'isl'), {});
});

test('unknown keys are refused', () => {
  assert.throws(() => createStore(memoryAdapter()).get('passwords'));
});

test('export -> import round-trips and leaves other apps alone', () => {
  const a = memoryAdapter({ 'other-app': 'keep' });
  const s = createStore(a);
  s.set('cards', { 'x|sign2meaning': { id: 'x|sign2meaning' } }, 'isl');
  const backup = JSON.parse(JSON.stringify(exportAll(a, 0)));
  assert.deepEqual(checkBackup(backup), []);
  const b = memoryAdapter({ 'sl.isl.sessions': '[1]', 'other-app': 'keep' });
  importAll(b, backup);
  assert.deepEqual(createStore(b).get('cards', 'isl'), { 'x|sign2meaning': { id: 'x|sign2meaning' } });
  assert.deepEqual(createStore(b).get('sessions', 'isl'), []);
  assert.equal(b.getItem('other-app'), 'keep');
});

test('bad backups are refused with a plain reason', () => {
  assert.match(checkBackup({ app: 'violin' })[0], /not a backup from this app/);
  assert.match(checkBackup({ app: 'sign-language', schema: 99, data: {} })[0], /newer version/);
  assert.throws(() => importAll(memoryAdapter(), { app: 'x' }));
});
