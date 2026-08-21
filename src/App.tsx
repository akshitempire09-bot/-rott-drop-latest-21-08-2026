import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import HeroSection from './sections/HeroSection';
import MarqueeRibbon from './components/MarqueeRibbon';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import { ImageCursorTrail } from '@/components/v1/skiper18';

const CURSOR_TRAIL_IMAGES = [
  '/assets/rott drop face.png',
  '/assets/ROTT DROP.png',
  '/assets/rott drop character.png',
  '/assets/rot drop leaning cahrac.png',
  '/assets/CONTENT CREATORS.png',
  '/assets/product-streetwear.png',
  '/assets/product-accessory.png',
  '/assets/2(1).png',
  '/assets/3(1).png',
  '/assets/4(1).png',
  '/assets/5(1).png',
  '/assets/6(1).png',
  '/assets/7(2).png',
];

function App() {
  const [loading, setLoading] = useState(false);
  const onDone = useCallback(() => setLoading(false), []);

  return (
    <div className="relative min-h-screen" style={{ background: '#0C0C0C', overflowX: 'clip' }}>
      {/* Interactive Cursor Trail (Skiper18) - Disabled per user request */}
      <ImageCursorTrail
        items={CURSOR_TRAIL_IMAGES}
        maxNumberOfImages={7}
        distance={28}
        fadeAnimation={true}
        enabled={false}
        imgClass="w-24 h-24 sm:w-28 sm:h-28"
      />

      {/* Loading screen - Disabled for now */}
      <AnimatePresence>{loading && <Preloader onDone={onDone} />}</AnimatePresence>

      {/* Blurred Urban Graffiti Background Layer across entire site */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-25 bg-cover bg-center bg-no-repeat blur-[3px] scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1611063158871-7dd3ed4a2ac8?crop=entropy&cs=srgb&fm=jpg&q=80&w=1600')`,
          mixBlendMode: 'screen',
        }}
      />

      {/* Page Content Layer */}
      <div className="relative z-10">
        <HeroSection />
        <MarqueeRibbon />
        <MarqueeSection />
        <AboutSection />
      </div>
    </div>
  );
}

export default App;
