import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import StaggeredMenu from '../components/StaggeredMenu';

const FACE_URL = '/assets/CONTENT CREATORS.png';

const menuItems = [
  { label: 'Clothes', ariaLabel: 'Browse Gen Z Clothes & Apparel', link: '#clothes' },
  { label: 'Accessories', ariaLabel: 'Browse Gen Z Accessories', link: '#accessories' },
  { label: 'Figures', ariaLabel: 'Browse 3D Figures & Collectibles', link: '#figures' },
  { label: 'Electronics', ariaLabel: 'Browse Electronic Items & Tech Gear', link: '#electronics' },
];

const socialItems = [
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'TikTok', link: 'https://tiktok.com' },
  { label: 'Discord', link: 'https://discord.gg' },
  { label: 'Twitter / X', link: 'https://twitter.com' },
];

const HeroSection = () => {
  return (
    <section data-testid="hero-section" className="min-h-screen relative flex flex-col justify-center pt-24 pb-10 px-5 sm:px-10" style={{ overflowX: 'clip' }}>
      {/* Staggered Menu Component */}
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#fff"
        openMenuButtonColor="#fff"
        changeMenuColorOnOpen={true}
        colors={['#7B2FBE', '#D946EF', '#A855F7']}
        accentColor="#D946EF"
        logoUrl="/assets/ROTT DROP.png"
        isFixed={true}
      />

      {/* Ambient purple glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(147,51,234,0.35) 0%, rgba(147,51,234,0.12) 45%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Stacked giant type + mascot */}
      <div className="relative z-10 flex flex-col items-center">
        <FadeIn delay={0.2} y={40} className="relative z-[5] pointer-events-none">
          <h1
            className="heading-chrome font-black uppercase leading-[0.88] tracking-tighter text-center animate-flicker pb-2"
            style={{ fontSize: 'clamp(4.5rem, 17vw, 15rem)' }}
          >
            ROTT
          </h1>
        </FadeIn>

        {/* Mascot face */}
        <FadeIn delay={0.5} y={30} className="relative z-10 -my-[22vw] sm:-my-[19vw] md:-my-[17vw] lg:-my-[15vw] xl:-my-[14vw]">
          <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
            <div className="animate-float">
              <img
                src={FACE_URL}
                alt="Rott Drop blindfolded mascot"
                data-testid="hero-mascot"
                className="object-contain w-[60vw] sm:w-[46vw] md:w-[38vw] lg:w-[34vw] max-w-[500px] drop-shadow-[0_30px_60px_rgba(147,51,234,0.45)]"
                loading="eager"
              />
            </div>
          </Magnet>
        </FadeIn>

        <FadeIn delay={0.35} y={40} className="relative z-[5] pointer-events-none -mt-3 sm:-mt-6">
          <h1
            className="heading-drip font-black uppercase leading-[0.92] tracking-tighter text-center pb-4 sm:pb-6 px-2"
            style={{ fontSize: 'clamp(4.5rem, 17vw, 15rem)' }}
          >
            DROP
          </h1>
        </FadeIn>
      </div>

      {/* Tagline + CTAs */}
      <FadeIn delay={0.7} y={30} className="relative z-20 flex flex-col items-center gap-7 mt-10">
        <p className="text-white/70 font-medium text-center max-w-md text-sm sm:text-base tracking-wide">
          Limited streetwear, chaotic accessories & decor built for the internet generation.
          <span className="text-[#C084FC] font-bold"> Blink and it's gone.</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#clothes"
            data-testid="hero-cta-shop"
            className="bg-[#9333EA] text-white font-bold tracking-[0.2em] uppercase text-xs sm:text-sm px-8 py-4 border border-[#9333EA] hover:bg-[#A855F7] hover:shadow-[0_0_25px_rgba(147,51,234,0.6)] transition-colors"
          >
            Shop the Drop
          </a>
          <a
            href="#about"
            data-testid="hero-cta-story"
            className="bg-transparent text-white font-bold tracking-[0.2em] uppercase text-xs sm:text-sm px-8 py-4 border border-white/25 hover:border-white transition-colors"
          >
            Our Story
          </a>
        </div>
      </FadeIn>

      {/* Rotating sticker badge */}
      <div className="hidden lg:block absolute right-14 bottom-24 z-20 pointer-events-none">
        <div className="relative w-32 h-32 animate-spin-slow">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
            </defs>
            <text fill="#A855F7" fontSize="10" fontWeight="bold" letterSpacing="2.5">
              <textPath href="#circlePath">GEN-Z APPROVED ★ NO RESTOCKS ★</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-unbounded font-black text-white text-lg">×_×</span>
        </div>
      </div>

      {/* Side vertical text */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
        <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/40" style={{ writingMode: 'vertical-rl' }}>
          EST. 2025 — WEAR THE CHAOS
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
