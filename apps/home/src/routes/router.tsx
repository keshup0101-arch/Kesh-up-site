import { createRoutesFromElements, createBrowserRouter, Route } from 'react-router-dom';
import RootLayout from './RootLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Portfolio from '../pages/Portfolio';
import Contact from '../pages/Contact';
import PlaceholderPage from '../pages/PlaceholderPage';

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/sobre-mi" element={<About />} />
      <Route
        path="/servicios"
        element={<Services />}
      />
      <Route
        path="/portfolio"
        element={<Portfolio />}
      />
      <Route
        path="/portfolio/:slug"
        element={<PlaceholderPage pageKey="project" keshPose="escribiendo-2" />}
      />
      <Route
        path="/contacto"
        element={<Contact />}
      />
      <Route
        path="*"
        element={<PlaceholderPage pageKey="notFound" keshPose="neutral" />}
      />
    </Route>,
  ),
);
