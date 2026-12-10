import { useEffect, useState } from 'react';

// Hash routes: #/, #/path, #/lesson/<id>, #/practice[/<focus>], #/signs, #/sign/<id>, #/progress, #/settings, #/recordings[/<signId>], #/library
function parse() {
  const parts = (window.location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
  return { name: parts[0] || 'today', arg: parts[1] ? decodeURIComponent(parts[1]) : null };
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function go(path) {
  window.location.hash = path;
}
