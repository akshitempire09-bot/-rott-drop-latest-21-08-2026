import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import ProductsSection from './sections/ProductsSection';
import AboutSection from './sections/AboutSection';
import Footer from './components/Footer';
import DotGrid from './components/DotGrid';

function App() {
  return (
    <div className="relative min-h-screen bg-[#050505]" style={{ overflowX: 'clip' }}>
      <div className="noise-overlay" />

      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <DotGrid
          dotSize={3}
          gap={26}
          baseColor="#3B0764"
          activeColor="#A855F7"
          proximity={160}
          shockRadius={280}
          shockStrength={6}
          returnDuration={1.5}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <MarqueeSection />
        <ProductsSection />
        <AboutSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
