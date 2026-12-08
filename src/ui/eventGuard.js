// Firefox can expose a cross-origin event (a message from the YouTube player
// frame) as `window.event`, even inside timers. React reads `window.event.type`
// to decide how urgent each state update is, and touching a cross-origin event
// throws "Permission denied to access property type". Found with a headless
// Firefox check (2026-12-07). Fix: report such events as "no current event".
const desc = Object.getOwnPropertyDescriptor(window, 'event');
if (desc?.get && desc.configurable) {
  Object.defineProperty(window, 'event', {
    configurable: true,
    enumerable: desc.enumerable,
    get() {
      const e = desc.get.call(window);
      try {
        void e?.type;
        return e;
      } catch {
        return undefined;
      }
    },
    set: desc.set,
  });
}
