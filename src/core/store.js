// Local storage with a version number and a backup format.
// All data stays on the device. Recordings (video) live in IndexedDB
// (src/ui/recordings.js); this store holds small JSON state.
//
// The adapter is anything with getItem/setItem/removeItem/keys (localStorage
// wrapped, or the in-memory one below for tests).

export const PREFIX = 'sl.';
export const SCHEMA_VERSION = 1;
export const KEYS = ['settings', 'cards', 'sessions', 'fingerspell', 'quizLog', 'selfChecks', 'lessonState', 'mirrorLog', 'library'];

export const DEFAULTS = Object.freeze({
  settings: { language: 'asl', theme: 'system', roundSeconds: 120, sessionRounds: 5, weeklyTarget: 5, hinglish: false, mirrorView: true },
  cards: {},
  sessions: [],
  fingerspell: { msPerLetter: 1000, streak: 0, letterStats: {} },
  quizLog: [],
  selfChecks: {},
  lessonState: { current: null, started: [], done: [] },
  mirrorLog: [],
  library: [],
});

export function memoryAdapter(initial = {}) {
  const m = new Map(Object.entries(initial));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
    keys: () => [...m.keys()],
  };
}

export function localStorageAdapter(ls = globalThis.localStorage) {
  return {
    getItem: (k) => ls.getItem(k),
    setItem: (k, v) => ls.setItem(k, v),
    removeItem: (k) => ls.removeItem(k),
    keys: () => Array.from({ length: ls.length }, (_, i) => ls.key(i)),
  };
}

// Per-language data is namespaced, so ISL and ASL progress never mix.
// settings are shared across languages.
function storageKey(key, language) {
  if (key === 'settings') return `${PREFIX}settings`;
  return `${PREFIX}${language || '_'}.${key}`;
}

function clone(v) {
  return JSON.parse(JSON.stringify(v));
}

export function createStore(adapter) {
  function get(key, language) {
    if (!KEYS.includes(key)) throw new Error(`Unknown key: ${key}`);
    const raw = adapter.getItem(storageKey(key, language));
    if (raw == null) return clone(DEFAULTS[key]);
    try {
      const v = JSON.parse(raw);
      // Fill in fields added in later versions.
      return DEFAULTS[key] && !Array.isArray(DEFAULTS[key]) && typeof v === 'object' && !Array.isArray(v)
        ? { ...clone(DEFAULTS[key]), ...v }
        : v;
    } catch {
      return clone(DEFAULTS[key]);
    }
  }
  function set(key, value, language) {
    if (!KEYS.includes(key)) throw new Error(`Unknown key: ${key}`);
    adapter.setItem(storageKey(key, language), JSON.stringify(value));
  }
  return { get, set };
}

/** Everything under our prefix, as one JSON backup object. */
export function exportAll(adapter, now = Date.now()) {
  const data = {};
  for (const k of adapter.keys()) if (k && k.startsWith(PREFIX)) data[k] = JSON.parse(adapter.getItem(k));
  return { app: 'sign-language', schema: SCHEMA_VERSION, exportedAt: new Date(now).toISOString(), data };
}

/** Check a backup before importing it. Returns a list of problems (empty = ok). */
export function checkBackup(backup) {
  const errors = [];
  if (!backup || backup.app !== 'sign-language') errors.push('This is not a backup from this app.');
  else if (typeof backup.schema !== 'number' || backup.schema > SCHEMA_VERSION)
    errors.push('This backup is from a newer version of the app. Update the app first.');
  else if (!backup.data || typeof backup.data !== 'object') errors.push('The backup has no data.');
  else for (const k of Object.keys(backup.data)) if (!k.startsWith(PREFIX)) errors.push(`Unexpected entry: ${k}`);
  return errors;
}

/** Replace local data with a backup (after checkBackup says ok). */
export function importAll(adapter, backup) {
  const errors = checkBackup(backup);
  if (errors.length) throw new Error(errors.join(' '));
  for (const k of adapter.keys()) if (k && k.startsWith(PREFIX)) adapter.removeItem(k);
  for (const [k, v] of Object.entries(backup.data)) adapter.setItem(k, JSON.stringify(v));
}
