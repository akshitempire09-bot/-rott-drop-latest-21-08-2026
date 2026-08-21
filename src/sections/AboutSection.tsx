import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeIn from '../components/FadeIn';

gsap.registerPlugin(ScrollTrigger);

/* ── Asset URLs ─────────────────────────────────────────── */
const MASCOT_IMAGES = [
  '/assets/rott drop character.png',   // Beat 1 — crossed arms
  '/assets/1st.png',                    // Beat 2 — hands up
  '/assets/2nd.png',                    // Beat 3 — smirk
  '/assets/3rd.png',                    // Beat 4 — jumping
  '/assets/rot drop leaning cahrac copy.png', // Beat 5 — relaxed
];

const GRAFFITI_BG =
  'https://images.unsplash.com/photo-1611063158871-7dd3ed4a2ac8?crop=entropy&cs=srgb&fm=jpg&q=80&w=1600';

const STICKER_ASSETS = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: '3D Moon',
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D Smiley',
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: '3D Lego',
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D Cursor',
  },
];

/* ── Scroll Beat Data ───────────────────────────────────── */
interface Beat {
  line1: string;
  line2: string;
  glowColor: string;
  glowOpacity: number;
}

const BEATS: Beat[] = [
  {
    line1: '2025. scrolling. looking for merch that didn\'t feel corporate.',
    line2: 'nothing hits.',
    glowColor: 'rgba(147, 51, 234, 0.4)',
    glowOpacity: 0.3,
  },
  {
    line1: 'everything out there was either boring or trying too hard.',
    line2: 'why does no one get it?',
    glowColor: 'rgba(168, 85, 247, 0.5)',
    glowOpacity: 0.4,
  },
  {
    line1: 'so instead of waiting for someone else to...',
    line2: 'i just made it myself.',
    glowColor: 'rgba(192, 132, 252, 0.55)',
    glowOpacity: 0.5,
  },
  {
    line1: 'drop 001. sold out in 6 hours.',
    line2: 'told you.',
    glowColor: 'rgba(232, 121, 249, 0.65)',
    glowOpacity: 0.7,
  },
  {
    line1: 'streetwear. cyberpunk gear. collectibles. no restocks. ever.',
    line2: 'welcome to the chaos.',
    glowColor: 'rgba(236, 72, 153, 0.5)',
    glowOpacity: 0.45,
  },
];

/* ── Sticker positions (percentage-based, per-sticker) ─── */
const STICKER_CONFIGS = [
  { startX: -10, startY: -20, speed: 1.2, size: 'w-[90px] sm:w-[120px] md:w-[150px]', pos: 'top-[8%] left-[5%]' },
  { startX: 15, startY: 30, speed: 1.0, size: 'w-[80px] sm:w-[100px] md:w-[130px]', pos: 'bottom-[12%] left-[8%]' },
  { startX: 10, startY: -25, speed: 1.15, size: 'w-[85px] sm:w-[115px] md:w-[145px]', pos: 'top-[10%] right-[6%]' },
  { startX: -12, startY: 20, speed: 1.05, size: 'w-[75px] sm:w-[100px] md:w-[130px]', pos: 'bottom-[15%] right-[7%]' },
];

/* ══════════════════════════════════════════════════════════
   MOBILE FALLBACK COMPONENT
   ══════════════════════════════════════════════════════════ */
const MobileAbout = () => {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 overflow-hidden">
      {/* Section title */}
      <FadeIn delay={0.1} y={30}>
        <h2
          className="hero-heading-purple font-black uppercase tracking-tight leading-none text-center mb-16"
          style={{ fontSize: 'clamp(2rem, 7vw, 3.5rem)' }}
        >
          ABOUT ROTT DROP
        </h2>
      </FadeIn>

      {/* Render each beat as a simple block */}
      {BEATS.map((beat, i) => (
        <FadeIn key={i} delay={0.1 + i * 0.05} y={40}>
          <div className="relative flex flex-col items-center mb-16 last:mb-8">
            {/* Mascot */}
            <div className="relative w-[220px] h-[280px] mb-6">
              <img
                src={MASCOT_IMAGES[i]}
                alt={`ROTT DROP mascot — beat ${i + 1}`}
                className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(147,51,234,0.35)]"
              />
            </div>

            {/* Caption */}
            <div className="text-center max-w-sm">
              <p
                className="text-[#E2E8F0] font-medium leading-relaxed mb-2"
                style={{ fontSize: 'clamp(0.9rem, 3vw, 1.1rem)' }}
              >
                {beat.line1}
              </p>
              <p
                className="hero-heading-purple font-black uppercase tracking-wide"
                style={{ fontSize: 'clamp(1rem, 3.5vw, 1.3rem)' }}
              >
                {beat.line2}
              </p>
            </div>

            {/* CTA on last beat */}
            {i === 4 && (
              <a
                href="#clothes"
                className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-widest text-white
                  bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600
                  border border-fuchsia-400/50 shadow-[0_0_25px_rgba(217,70,239,0.5)]
                  hover:scale-105 hover:shadow-[0_0_35px_rgba(217,70,239,0.75)]
                  transition-all duration-300 cursor-pointer"
              >
                EXPLORE DROPS ⚡
              </a>
            )}
          </div>
        </FadeIn>
      ))}
    </section>
  );
};

/* ══════════════════════════════════════════════════════════
   DESKTOP PARALLAX COMPONENT
   ══════════════════════════════════════════════════════════ */
const DesktopAbout = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mascotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stickerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const progressDotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeBeat, setActiveBeat] = useState(0);

  const setMascotRef = useCallback((el: HTMLDivElement | null, i: number) => {
    mascotRefs.current[i] = el;
  }, []);

  const setStickerRef = useCallback((el: HTMLDivElement | null, i: number) => {
    stickerRefs.current[i] = el;
  }, []);

  const setCaptionRef = useCallback((el: HTMLDivElement | null, i: number) => {
    captionRefs.current[i] = el;
  }, []);

  const setProgressDotRef = useCallback((el: HTMLDivElement | null, i: number) => {
    progressDotRefs.current[i] = el;
  }, []);

  useEffect(() => {
    // Preload all mascot images
    MASCOT_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      /* ── Master timeline scrubbed to scroll ── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const beat = Math.min(4, Math.floor(p * 5));
            setActiveBeat(beat);
          },
        },
      });

      /* ── Background parallax (30% speed → moves 70% less) ── */
      if (bgRef.current) {
        tl.to(
          bgRef.current,
          { yPercent: -15, ease: 'none', duration: 1 },
          0
        );
      }

      /* ── Glow color & opacity transitions ── */
      if (glowRef.current) {
        BEATS.forEach((beat, i) => {
          const startPos = i * 0.2;
          tl.to(
            glowRef.current,
            {
              background: `radial-gradient(circle at 50% 50%, ${beat.glowColor} 0%, transparent 70%)`,
              opacity: beat.glowOpacity,
              duration: 0.2,
              ease: 'power1.inOut',
            },
            startPos
          );
        });
      }

      /* ── Mascot crossfade + settle animation ── */
      mascotRefs.current.forEach((el, i) => {
        if (!el) return;
        const startPos = i * 0.2;
        const endPos = (i + 1) * 0.2;

        // Fade in
        tl.fromTo(
          el,
          {
            opacity: 0,
            scale: 1.0,
            rotate: -2,
          },
          {
            opacity: 1,
            scale: 1.05,
            rotate: 2,
            duration: 0.08,
            ease: 'power2.out',
          },
          startPos
        );

        // Settle
        tl.to(
          el,
          {
            scale: 1.02,
            rotate: 0,
            duration: 0.04,
            ease: 'power1.inOut',
          },
          startPos + 0.08
        );

        // Fade out (except the last beat)
        if (i < 4) {
          tl.to(
            el,
            {
              opacity: 0,
              duration: 0.06,
              ease: 'power2.in',
            },
            endPos - 0.06
          );
        }
      });

      /* ── Mascot layer mid-ground parallax (60% speed) ── */
      const mascotContainer = document.querySelector('.about-mascot-container');
      if (mascotContainer) {
        tl.to(
          mascotContainer,
          { yPercent: -8, ease: 'none', duration: 1 },
          0
        );
      }

      /* ── Sticker layer parallax (100-120% speed) ── */
      stickerRefs.current.forEach((el, i) => {
        if (!el) return;
        const config = STICKER_CONFIGS[i];
        tl.fromTo(
          el,
          { y: config.startY * 3, x: config.startX, rotate: -10 + i * 5 },
          {
            y: config.startY * 3 * -config.speed,
            x: config.startX * -0.5,
            rotate: 10 - i * 5,
            ease: 'none',
            duration: 1,
          },
          0
        );
      });

      /* ── Caption fade in/out per beat ── */
      captionRefs.current.forEach((el, i) => {
        if (!el) return;
        const startPos = i * 0.2;
        const endPos = (i + 1) * 0.2;

        // Fade in + slide up
        tl.fromTo(
          el,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
          startPos + 0.02
        );

        // Hold visible

        // Fade out (except last)
        if (i < 4) {
          tl.to(
            el,
            { opacity: 0, y: -20, duration: 0.05, ease: 'power2.in' },
            endPos - 0.05
          );
        }
      });

      /* ── CTA button reveal on beat 5 ── */
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.85, pointerEvents: 'none' as const },
          {
            opacity: 1,
            scale: 1,
            pointerEvents: 'auto' as const,
            duration: 0.08,
            ease: 'back.out(1.7)',
          },
          0.84
        );
      }

      /* ── Progress dots ── */
      progressDotRefs.current.forEach((el, i) => {
        if (!el) return;
        const startPos = i * 0.2;
        tl.to(
          el,
          {
            background: 'linear-gradient(135deg, #A855F7, #EC4899)',
            scale: 1.3,
            boxShadow: '0 0 12px rgba(168,85,247,0.6)',
            duration: 0.05,
            ease: 'power2.out',
          },
          startPos + 0.01
        );

        // Shrink back (not the last one, keep last active)
        if (i < 4) {
          tl.to(
            el,
            {
              scale: 1,
              boxShadow: '0 0 0px rgba(168,85,247,0)',
              duration: 0.05,
            },
            startPos + 0.18
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative"
      style={{ height: '500vh' }}
    >
      {/* ── Sticky viewport ── */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {/* ── Layer 0: Background texture (parallax 30%) ── */}
        <div
          ref={bgRef}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('${GRAFFITI_BG}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18,
            mixBlendMode: 'screen',
            filter: 'blur(2px)',
            transform: 'scale(1.2)',
          }}
        />

        {/* ── Layer 1: Glow / Vignette behind mascot ── */}
        <div
          ref={glowRef}
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${BEATS[0].glowColor} 0%, transparent 70%)`,
            opacity: BEATS[0].glowOpacity,
            transition: 'background 0.3s ease',
          }}
        />

        {/* ── Dark vignette edges ── */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(12,12,12,0.85) 100%)',
          }}
        />

        {/* ── Layer 2: Mascot (parallax 60%) ── */}
        <div className="about-mascot-container absolute inset-0 z-10 flex items-center justify-center">
          {MASCOT_IMAGES.map((src, i) => (
            <div
              key={i}
              ref={(el) => setMascotRef(el, i)}
              className="absolute"
              style={{
                opacity: i === 0 ? 1 : 0,
                willChange: 'transform, opacity',
              }}
            >
              <img
                src={src}
                alt={`ROTT DROP mascot — pose ${i + 1}`}
                className="h-[55vh] sm:h-[60vh] md:h-[65vh] w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
                loading="eager"
              />
            </div>
          ))}
        </div>

        {/* ── Layer 3: Sticker / accent badges (parallax 100-120%) ── */}
        {STICKER_ASSETS.map((sticker, i) => (
          <div
            key={i}
            ref={(el) => setStickerRef(el, i)}
            className={`absolute ${STICKER_CONFIGS[i].pos} ${STICKER_CONFIGS[i].size} z-20 pointer-events-none`}
            style={{ willChange: 'transform' }}
          >
            <img
              src={sticker.src}
              alt={sticker.alt}
              className="w-full h-auto drop-shadow-[0_10px_25px_rgba(168,85,247,0.3)] opacity-70"
            />
          </div>
        ))}

        {/* ── Layer 4: Caption / copy overlay ── */}
        <div className="absolute inset-0 z-30 flex items-end justify-center pb-[10vh] sm:pb-[12vh] pointer-events-none">
          {BEATS.map((beat, i) => (
            <div
              key={i}
              ref={(el) => setCaptionRef(el, i)}
              className="absolute text-center max-w-lg px-6"
              style={{
                opacity: i === 0 ? 1 : 0,
                willChange: 'transform, opacity',
              }}
            >
              <p
                className="text-[#E2E8F0]/90 font-medium leading-relaxed mb-3"
                style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)' }}
              >
                {beat.line1}
              </p>
              <p
                className="font-black uppercase tracking-wide about-beat-accent"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
              >
                {beat.line2}
              </p>
            </div>
          ))}

          {/* CTA — becomes interactive at beat 5 */}
          <a
            ref={ctaRef}
            href="#clothes"
            className="absolute bottom-[3vh] sm:bottom-[4vh] inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-widest text-white
              bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600
              border border-fuchsia-400/50 shadow-[0_0_25px_rgba(217,70,239,0.5)]
              hover:scale-105 hover:shadow-[0_0_35px_rgba(217,70,239,0.75)]
              transition-all duration-300 cursor-pointer z-50"
            style={{ opacity: 0, pointerEvents: 'none' }}
          >
            EXPLORE DROPS ⚡
          </a>
        </div>

        {/* ── Progress indicator (5 dots) ── */}
        <div className="absolute left-6 sm:left-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3">
          {BEATS.map((_, i) => (
            <div key={i} className="relative flex items-center gap-2">
              <div
                ref={(el) => setProgressDotRef(el, i)}
                className="w-3 h-3 rounded-full border border-white/30 transition-all duration-300"
                style={{
                  background: i === 0
                    ? 'linear-gradient(135deg, #A855F7, #EC4899)'
                    : 'rgba(255,255,255,0.1)',
                }}
              />
              {/* Beat number label */}
              <span
                className={`text-[10px] font-bold uppercase tracking-widest transition-opacity duration-300 ${
                  activeBeat === i ? 'opacity-70 text-purple-300' : 'opacity-0'
                }`}
              >
                0{i + 1}
              </span>
            </div>
          ))}
          {/* Connecting line behind dots */}
          <div
            className="absolute left-[5px] top-[6px] w-[2px] h-[calc(100%-12px)] -z-10"
            style={{
              background: 'linear-gradient(to bottom, rgba(168,85,247,0.3), rgba(236,72,153,0.3))',
            }}
          />
        </div>

        {/* ── Section title (subtle, top-center) ── */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/20 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-purple-300">
              Our Story
            </span>
          </div>
        </div>

        {/* ── Vertical side text (desktop only) ── */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/20"
            style={{ writingMode: 'vertical-rl' }}
          >
            SCROLL — ABOUT ROTT DROP
          </span>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT — Responsive Switch
   ══════════════════════════════════════════════════════════ */
const AboutSection = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile ? <MobileAbout /> : <DesktopAbout />;
};

export default AboutSection;
