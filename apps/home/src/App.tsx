import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { router } from './routes/router';
import PageLoader from './components/ui/PageLoader';
import Cursor from './components/ui/Cursor';
import Watermark from './components/ui/Watermark';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLeaving(true), 900);
    const done = setTimeout(() => setLoading(false), 1200);
    return () => {
      clearTimeout(t);
      clearTimeout(done);
    };
  }, []);

  return (
    <LanguageProvider>
      <Cursor />
      <Watermark />
      <RouterProvider router={router} />
      {loading && <PageLoader leaving={leaving} />}
    </LanguageProvider>
  );
}
