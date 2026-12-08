import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createStore, localStorageAdapter, memoryAdapter, KEYS } from '../core/store.js';
import { makeDemoState } from '../core/demo.js';
import { pack } from './pack.js';

const Ctx = createContext(null);

/** `?demo` in the URL = demo data in memory only; real progress is never touched. */
export function isDemoMode() {
  return new URLSearchParams(window.location.search).has('demo');
}

export function StoreProvider({ children }) {
  const demo = useMemo(isDemoMode, []);
  const { store, adapter } = useMemo(() => {
    if (!demo) {
      const adapter = localStorageAdapter();
      return { adapter, store: createStore(adapter) };
    }
    const adapter = memoryAdapter();
    const store = createStore(adapter);
    const d = makeDemoState(pack, Date.now());
    for (const k of KEYS) store.set(k, d[k], pack.id);
    return { adapter, store };
  }, [demo]);

  const load = useCallback(() => Object.fromEntries(KEYS.map((k) => [k, store.get(k, pack.id)])), [store]);
  const [state, setState] = useState(load);

  const update = useCallback(
    (key, fn) =>
      setState((prev) => {
        const value = typeof fn === 'function' ? fn(prev[key]) : fn;
        store.set(key, value, pack.id);
        return { ...prev, [key]: value };
      }),
    [store],
  );

  const reload = useCallback(() => setState(load()), [load]);

  // Theme: "system" follows the device; light/dark override it.
  useEffect(() => {
    const t = state.settings.theme;
    const el = document.documentElement;
    if (t === 'light' || t === 'dark') el.dataset.theme = t;
    else delete el.dataset.theme;
  }, [state.settings.theme]);

  const value = useMemo(() => ({ state, update, reload, demo, adapter }), [state, update, reload, demo, adapter]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  return useContext(Ctx);
}
