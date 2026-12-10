import { useEffect, useState } from 'react';
import { useRoute } from './router.js';
import { useApp } from './store.jsx';
import { Icon } from './icons.jsx';
import Today from './pages/Today.jsx';
import Path from './pages/Path.jsx';
import Lesson from './pages/Lesson.jsx';
import Signs, { SignPage } from './pages/Signs.jsx';
import Progress from './pages/Progress.jsx';
import Settings from './pages/Settings.jsx';
import Practice from './pages/Practice.jsx';
import Recordings from './pages/Recordings.jsx';
import Library from './pages/Library.jsx';

const NAV = [
  ['today', '#/', 'Today', Icon.today],
  ['path', '#/path', 'Path', Icon.path],
  ['signs', '#/signs', 'Signs', Icon.signs],
  ['library', '#/library', 'Library', Icon.library],
  ['progress', '#/progress', 'Progress', Icon.progress],
  ['settings', '#/settings', 'Settings', Icon.settings],
];
const SECTION = { lesson: 'path', sign: 'signs', practice: 'today', recordings: 'progress' };

function useOnline() {
  const [on, setOn] = useState(navigator.onLine);
  useEffect(() => {
    const f = () => setOn(navigator.onLine);
    window.addEventListener('online', f);
    window.addEventListener('offline', f);
    return () => {
      window.removeEventListener('online', f);
      window.removeEventListener('offline', f);
    };
  }, []);
  return on;
}

export default function App() {
  const { name, arg } = useRoute();
  const { demo } = useApp();
  const online = useOnline();
  const active = SECTION[name] || name;
  let page;
  switch (name) {
    case 'path': page = <Path />; break;
    case 'lesson': page = <Lesson key={arg} id={arg} />; break;
    case 'signs': page = <Signs />; break;
    case 'sign': page = <SignPage key={arg} id={arg} />; break;
    case 'progress': page = <Progress />; break;
    case 'settings': page = <Settings />; break;
    case 'library': page = <Library />; break;
    case 'recordings': page = <Recordings key={arg || 'all'} signId={arg} />; break;
    case 'practice': page = <Practice key={arg || 'loop'} forced={arg} />; break;
    default: page = <Today />;
  }
  return (
    <div className={`app ${name === 'practice' ? 'in-session' : ''}`}>
      <nav className="nav" aria-label="Main">
        <div className="brand">
          <img src="icon.svg" alt="" width="28" height="28" />
          <span>Sign Practice</span>
        </div>
        {NAV.map(([key, href, label, I]) => (
          <a key={key} href={href} className={active === key ? 'on' : ''} aria-current={active === key ? 'page' : undefined}>
            <I />
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <main>
        {demo && <div className="banner">Demo data. Nothing you do here is saved.</div>}
        {!online && <div className="banner">You're offline. Lessons, practice and saved videos work.</div>}
        {page}
      </main>
    </div>
  );
}
