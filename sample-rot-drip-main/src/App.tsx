import { useEffect } from 'react';
import Lenis from 'lenis';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import MarqueeRibbon from './components/MarqueeRibbon';
import DotGrid from './components/DotGrid';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import CategoriesSection from './sections/CategoriesSection';
import CommunitySection from './sections/CommunitySection';
import FooterSection from './sections/FooterSection';

function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: '#050505', overflowX: 'clip' }}>
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <DotGrid
          dotSize={4}
          gap={26}
          baseColor="#3B1A5C"
          activeColor="#D946EF"
          proximity={160}
          shockRadius={280}
          shockStrength={6}
          returnDuration={1.5}
        />
      </div>

      <div className="grain-overlay" />
      <CustomCursor />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: { background: '#0A0A0A', border: '1px solid rgba(168,85,247,0.4)', color: '#fff', borderRadius: '2px' },
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <MarqueeRibbon items={['Free shipping over $75', 'New drop every Friday', 'No restocks. Ever.', 'Wear the chaos']} duration="30s" />
        <MarqueeSection />
        <MarqueeRibbon
          items={['Not a store. A subculture.', 'Limited runs only', 'If you know, you know']}
          reverse
          variant="dark"
          duration="34s"
        />
        <AboutSection />
        <CategoriesSection />
        <MarqueeRibbon items={['The feed don\'t lie', '50K+ cult members', 'Tag #ROTTDROP to get featured']} duration="30s" />
        <CommunitySection />
        <FooterSection />
      </div>
    </div>
  );
}

export default App;
