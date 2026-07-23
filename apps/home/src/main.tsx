import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Authorship signature — printed to the console once on load. Doesn't
// affect the page in any way; it's just a durable, hard-to-miss record of
// who designed and built this site, for the times a screenshot or a
// "console → view source" check is needed.
if (typeof window !== 'undefined') {
  console.log(
    '%cKeshup%c — diseñado y desarrollado por Kesh (keshup0101@gmail.com)',
    'color:#B5461B; font-weight:bold; font-size:14px;',
    'color:#3D2B22; font-size:12px;'
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
