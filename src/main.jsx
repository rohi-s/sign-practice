import './ui/eventGuard.js'; // must run before React handles any update
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { StoreProvider } from './ui/store.jsx';
import App from './ui/App.jsx';
import './app.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
