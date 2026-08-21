import { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import Scene3D from './components/Scene3D.jsx';
import Preloader from './components/Preloader.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import PaintTrail from './components/PaintTrail.jsx';
import RotMeter from './components/RotMeter.jsx';
import CoppedToasts from './components/CoppedToasts.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MarqueeStrip from './components/MarqueeStrip.jsx';
import Products from './components/Products.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [rot, setRot] = useState(0);
  const milestones = useRef(new Set());

  const addRot = useCallback((n) => setRot((r) => Math.min(100, r + n)), []);

  const addToCart = useCallback(() => {
    setCartCount((c) => c + 1);
    addRot(15);
  }, [addRot]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const frac = window.scrollY / max;
      [0.2, 0.4, 0.6, 0.8, 0.98].forEach((m) => {
        if (frac >= m && !milestones.current.has(m)) {
          milestones.current.add(m);
          addRot(7);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [addRot]);

  return (
    <ReactLenis root options={{ lerp: 0.08, smoothWheel: true }}>
      <div className="bg-black min-h-screen relative" data-testid="app-root">
        <div className="noise-overlay" />
        <Scene3D />
        <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
        <CustomCursor />
        <PaintTrail />
        <RotMeter rot={rot} />
        <CoppedToasts />
        <Navbar cartCount={cartCount} />
        <main className="relative z-10">
          <Hero addRot={addRot} />
          <MarqueeStrip
            items={['LIMITED DROPS', 'NO RESTOCKS', 'WEAR THE ROT', 'GEN-Z APPROVED']}
            variant="outline"
          />
          <Products addToCart={addToCart} addRot={addRot} />
          <MarqueeStrip
            items={['CLOTHES', 'ACCESSORIES', 'DECOR', 'CULTURE']}
            variant="filled"
            direction="right"
          />
          <About />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}
