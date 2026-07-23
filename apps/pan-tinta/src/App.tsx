import { LightProvider } from '@/light/TimeContext';
import Atmosphere from '@/components/Atmosphere';
import SunDial from '@/components/SunDial';
import AmbientAudio from '@/components/AmbientAudio';
import InkCursor from '@/components/InkCursor';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Corkboard from '@/components/Corkboard';
import Closing from '@/components/Closing';

export default function App() {
  return (
    <LightProvider>
      {/* Global atmosphere layers (colour wash, sunlight shaft, grain, vignette) */}
      <Atmosphere />

      {/* Themed ink-drop cursor, replacing the native pointer */}
      <InkCursor />

      <main className="relative z-10">
        <Hero />
        <Menu />
        <Gallery />
        <Corkboard />
        <Closing />
      </main>

      {/* Discreet ambient controls */}
      <SunDial />
      <AmbientAudio />
    </LightProvider>
  );
}
