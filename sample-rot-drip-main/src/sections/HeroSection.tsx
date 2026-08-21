import { useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';

const FACE_URL = '/assets/rott drop face.png';

const getNextFriday = () => {
  const now = new Date();
  const d = new Date(now);
  d.setDate(now.getDate() + ((5 - now.getDay() + 7) % 7 || 7));
  d.setHours(20, 0, 0, 0);
  return d;
};

const useCountdown = () => {
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = getNextFriday().getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return left;
};

const pad = (n: number) => String(n).padStart(2, '0');

const CircularBadge = () => (
  <div className="absolute -top-6 -right-2 sm:-top-8 sm:right-0 w-28 h-28 sm:w-36 sm:h-36 spin-slow pointer-events-none z-20">
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
      </defs>
      <text className="font-unbounded" fill="#A855F7" fontSize="8.2" fontWeight="900" letterSpacing="1.5">
        <textPath href="#circlePath">• ROTT DROP • NO RESTOCKS • EVER </textPath>
      </text>
    </svg>
  </div>
);

const HeroSection = () => {
  const t = useCountdown();

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-10">
      {/* Giant outline marquee behind everything */}
      <div className="absolute inset-0 flex flex-col justify-center gap-2 pointer-events-none select-none opacity-90">
        <div className="marquee-track" style={{ ['--marquee-duration' as string]: '60s' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-anton uppercase text-outline whitespace-nowrap pr-10 leading-none" style={{ fontSize: 'clamp(8rem, 22vw, 22rem)' }}>
              ROTT DROP ✕ ROTT DROP ✕
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1500px] mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left: copy */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <FadeIn delay={0.1} y={24}>
            <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 rounded-full border border-[#A855F7]/50 bg-[#A855F7]/10 backdrop-blur-md" data-testid="hero-drop-badge">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-fuchsia-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-fuchsia-400" />
              </span>
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-purple-300 font-syne">Drop 002 — Live Now</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} y={30}>
            <h1 className="font-unbounded font-black uppercase leading-[0.92] tracking-tight glitch-flicker" data-testid="hero-heading">
              <span className="block text-white" style={{ fontSize: 'clamp(2.8rem, 7.5vw, 7rem)' }}>Wear the</span>
              <span className="block hero-heading-purple" style={{ fontSize: 'clamp(3.2rem, 9vw, 8.5rem)' }}>CHAOS.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.35} y={24}>
            <p className="mt-6 max-w-md text-white/60 text-base sm:text-lg leading-relaxed">
              Limited streetwear, cursed accessories & decor built for the internet generation.
              When it drops, it's gone. <span className="text-[#D946EF] font-bold">No restocks. Ever.</span>
            </p>
          </FadeIn>

          <FadeIn delay={0.45} y={24}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#drops"
                data-testid="hero-shop-button"
                className="font-unbounded text-xs font-black uppercase tracking-wider px-8 py-4 rounded-full bg-[#A855F7] text-black shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:bg-[#D946EF] hover:scale-105 hover:shadow-[0_0_45px_rgba(217,70,239,0.7)] transition-[background-color,transform,box-shadow] duration-200"
              >
                Shop the drop
              </a>
              <a
                href="#about"
                data-testid="hero-cult-button"
                className="font-unbounded text-xs font-black uppercase tracking-wider px-8 py-4 rounded-full border border-white/25 text-white hover:border-[#D946EF] hover:text-[#D946EF] hover:scale-105 transition-[border-color,color,transform] duration-200"
              >
                Join the cult →
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.55} y={20}>
            <div className="mt-10 inline-flex items-center gap-5 px-5 py-3 rounded-sm border border-white/10 bg-white/[0.03] backdrop-blur-md" data-testid="hero-countdown">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/40 font-syne">Next drop in</span>
              <div className="flex items-center gap-2 font-unbounded font-black text-lg sm:text-xl text-white">
                <span>{pad(t.d)}<span className="text-[10px] text-[#A855F7] ml-0.5">D</span></span>
                <span className="text-white/20">:</span>
                <span>{pad(t.h)}<span className="text-[10px] text-[#A855F7] ml-0.5">H</span></span>
                <span className="text-white/20">:</span>
                <span>{pad(t.m)}<span className="text-[10px] text-[#A855F7] ml-0.5">M</span></span>
                <span className="text-white/20">:</span>
                <span className="text-[#D946EF]">{pad(t.s)}<span className="text-[10px] ml-0.5">S</span></span>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right: mascot */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
          <FadeIn delay={0.4} y={30} className="relative">
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] rounded-full pointer-events-none -z-10"
              style={{
                background: 'radial-gradient(circle, rgba(168,85,247,0.55) 0%, rgba(147,51,234,0.32) 40%, transparent 72%)',
                filter: 'blur(55px)',
              }}
            />
            <CircularBadge />
            <Magnet padding={140} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
              <img
                src={FACE_URL}
                alt="ROTT DROP mascot"
                className="object-contain w-[280px] sm:w-[360px] md:w-[420px] lg:w-[480px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)]"
                loading="eager"
                data-testid="hero-mascot"
              />
            </Magnet>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
