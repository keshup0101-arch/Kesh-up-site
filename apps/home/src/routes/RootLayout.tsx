import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/**
 * RootLayout — the sketchbook itself.
 * Navbar (top binding) + the active page + Footer (signature page).
 * Each route change replays the `page-enter` fade+slide (no white flash; body
 * bg is #F5EDE1).
 */
export default function RootLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const animKey = useRef(0);

  useEffect(() => {
    const node = mainRef.current;
    if (!node) return;
    node.classList.remove('page-enter');
    void node.offsetWidth; // force reflow so the animation restarts
    node.classList.add('page-enter');
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main ref={mainRef} className="flex-1" key={animKey.current}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
