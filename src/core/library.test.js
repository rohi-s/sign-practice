import test from 'node:test';
import assert from 'node:assert/strict';
import { youTubeId, makeItem, addItem, removeItem, updateItem, forLesson } from './library.js';

test('youTubeId understands the usual YouTube link shapes', () => {
  for (const u of [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtube.com/watch?v=dQw4w9WgXcQ&t=30s',
    'https://m.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtu.be/dQw4w9WgXcQ?si=abc',
    'https://www.youtube.com/shorts/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  ])
    assert.equal(youTubeId(u), 'dQw4w9WgXcQ', u);
  assert.equal(youTubeId('https://www.youtube.com/@ASLConnect'), null);
  assert.equal(youTubeId('https://example.org/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(youTubeId('https://www.youtube.com/watch?v=short'), null);
  assert.equal(youTubeId('not a url'), null);
});

test('makeItem tidies input, rejects non-web links', () => {
  const { item } = makeItem({ url: ' youtu.be/dQw4w9WgXcQ ', note: ' nice ', lesson: 'family' }, 1000);
  assert.equal(item.url, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(item.videoId, 'dQw4w9WgXcQ');
  assert.equal(item.title, 'YouTube video');
  assert.equal(item.note, 'nice');
  assert.equal(item.lesson, 'family');
  assert.equal(makeItem({ url: 'https://www.lifeprint.com/asl101/lessons/lesson01.htm' }).item.title, 'lifeprint.com');
  assert.ok(makeItem({ url: 'javascript:alert(1)' }).error);
  assert.ok(makeItem({ url: 'ftp://x.org/a' }).error);
  assert.ok(makeItem({ url: 'hello' }).error);
  assert.ok(makeItem({ url: '' }).error);
});

test('add, update, remove; the same video twice is updated, not duplicated', () => {
  const a = makeItem({ url: 'https://youtu.be/dQw4w9WgXcQ', title: 'First' }, 1).item;
  const b = makeItem({ url: 'https://example.org/page' }, 2).item;
  let list = addItem(addItem([], a), b);
  assert.deepEqual(list.map((x) => x.url), ['https://example.org/page', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ']);
  const again = makeItem({ url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5', title: 'Renamed' }, 3).item;
  list = addItem(list, again);
  assert.equal(list.length, 2);
  assert.equal(list[0].title, 'Renamed');
  assert.equal(list[0].id, a.id, 'keeps its id');
  list = updateItem(list, a.id, { note: 'watch at 0.5×', id: 'hack' });
  assert.equal(list.find((x) => x.id === a.id).note, 'watch at 0.5×');
  list = removeItem(list, a.id);
  assert.deepEqual(list.map((x) => x.id), [b.id]);
});

test('forLesson finds personal and curated items for a lesson', () => {
  const items = [{ id: '1', lesson: 'family' }, { id: '2', lessons: ['family', 'people'] }, { id: '3', lesson: null }];
  assert.deepEqual(forLesson(items, 'family').map((x) => x.id), ['1', '2']);
  assert.deepEqual(forLesson(items, 'people').map((x) => x.id), ['2']);
});
