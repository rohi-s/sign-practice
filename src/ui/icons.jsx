// Small line icons (24px grid). Deliberately no hand shapes: a drawn hand could be mistaken for a sign.
const P = (props) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props} />;

export const Icon = {
  today: () => <P><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></P>,
  path: () => <P><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5" /></P>,
  signs: () => <P><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v16H5.5A1.5 1.5 0 0 0 4 20.5z" /><path d="M4 20.5A1.5 1.5 0 0 0 5.5 22H20" /><path d="M9 8h7M9 12h5" /></P>,
  library: () => <P><path d="M4 4h3v16H4zM9.5 4h3v16h-3z" /><path d="m15 5.2 2.9-.8 3.6 15.4-2.9.8z" /></P>,
  progress: () => <P><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></P>,
  settings: () => <P><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></P>,
  play: () => <P><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></P>,
  pause: () => <P><path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor" stroke="none" /></P>,
  replay: () => <P><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></P>,
  check: () => <P><path d="M4 12.5 9.5 18 20 6.5" /></P>,
  circle: () => <P><circle cx="12" cy="12" r="8.5" /></P>,
  checkCircle: () => <P><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="m7.5 12.5 3 3 6-6.5" stroke="var(--on-good, #fff)" /></P>,
  external: () => <P width="14" height="14"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></P>,
  back: () => <P><path d="M15 5l-7 7 7 7" /></P>,
  lock: () => <P width="16" height="16"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></P>,
};
