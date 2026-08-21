import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Zap, Timer } from 'lucide-react';
import Magnetic from './Magnetic.jsx';

const LOGO = 'https://customer-assets-v7afamib.emergentagent.net/job_42829ae7-584b-4d23-a829-cf476c0c7ae5/artifacts/zzpbe17t_rott%20drop%20logo.jpg';

const SCRAMBLE_CHARS = '!<>-_\\/[]{}=+*^?#ROTXD';

function ScrambleWord({ text, className, dataText, testId }) {
  const [display, setDisplay] = useState(text);
  const intRef = useRef(null);

  const scramble = () => {
    clearInterval(intRef.current);
    let i = 0;
    intRef.current = setInterval(() => {
      i++;
      setDisplay(
        text
          .split('')
          .map((c, j) => (j < i ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]))
          .join('')
      );
      if (i >= text.length) clearInterval(intRef.current);
    }, 50);
  };

  useEffect(() => () => clearInterval(intRef.current), []);

  return (
    <span
      className={`glitch cursor-default ${className || ''}`}
      data-text={dataText || text}
      onMouseEnter={scramble}
      data-testid={testId}
      data-hover
    >
      {display}
    </span>
  );
}

function Countdown() {
  const [time, setTime] = useState('00:00:00.0');
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const d = end - now;
      const h = String(Math.floor(d / 3600000)).padStart(2, '0');
      const m = String(Math.floor((d % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((d % 60000) / 1000)).padStart(2, '0');
      const ds = Math.floor((d % 1000) / 100);
      setTime(`${h}:${m}:${s}.${ds}`);
    };
    tick();
    const int = setInterval(tick, 100);
    return () => clearInterval(int);
  }, []);

  return (
    <div
      className="inline-flex items-center gap-4 border border-[#9D00FF]/40 bg-[#9D00FF]/5 px-5 py-3.5"
      data-testid="drop-countdown"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9D00FF] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#9D00FF]" />
      </span>
      <span className="font-body font-bold text-[11px] tracking-[0.25em] text-neutral-400 flex items-center gap-2">
        <Timer className="w-3.5 h-3.5 text-[#9D00FF]" /> DROP ROTS IN
      </span>
      <span className="font-display font-extrabold text-lg md:text-xl text-white tabular-nums" data-testid="countdown-timer">
        {time}
      </span>
    </div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { y: 60, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero({ addRot }) {
  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 800], [0, -100]);

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-20" data-testid="hero-section">
      <motion.div
        style={{ y: orbY }}
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-[#9D00FF]/30 blur-[120px] rounded-full pointer-events-none"
      />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#9D00FF]/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-16 md:py-24 relative z-10">
        <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
          <motion.div variants={item} className="flex items-center gap-3 mb-8">
            <span className="flex items-center gap-2 border border-[#9D00FF]/60 text-[#9D00FF] font-body font-semibold text-xs tracking-[0.25em] px-4 py-2">
              <Zap className="w-3.5 h-3.5" /> DROP 004 — LIVE NOW
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-black text-[13vw] sm:text-6xl md:text-7xl xl:text-8xl leading-[0.95] tracking-tight"
            data-testid="hero-heading"
          >
            <ScrambleWord text="WEAR" className="glitch-active" testId="hero-word-wear" />
            <br />
            <span className="text-outline">THE</span>{' '}
            <ScrambleWord text="ROT." className="text-[#9D00FF]" testId="hero-word-rot" />
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-md text-neutral-400 font-body text-lg leading-relaxed"
            data-testid="hero-subtext"
          >
            Streetwear, accessories & decor engineered for the chronically online.
            Limited drops. Zero restocks. <span className="text-white font-semibold">If you snooze, it's gone.</span>
          </motion.p>

          <motion.div variants={item} className="mt-8">
            <Countdown />
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5">
            <Magnetic>
              <a
                href="#drops"
                className="btn-sweep group inline-flex items-center gap-3 bg-[#9D00FF] text-white font-display font-bold text-sm tracking-widest px-8 py-4 shadow-glow transition-colors duration-300"
                data-testid="hero-cta-shop"
              >
                SHOP THE DROP
                <ArrowDownRight className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#about"
                className="btn-sweep btn-sweep-purple inline-flex items-center gap-3 border border-white/25 text-white font-display font-bold text-sm tracking-widest px-8 py-4 transition-colors duration-300"
                data-testid="hero-cta-about"
              >
                THE CULT
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-14 flex gap-10 md:gap-16">
            {[
              ['12K+', 'CULT MEMBERS'],
              ['48H', 'SELLOUT TIME'],
              ['004', 'DROPS RELEASED'],
            ].map(([num, label]) => (
              <div key={label} data-testid={`hero-stat-${label.toLowerCase().replace(/\s/g, '-')}`}>
                <p className="font-display font-extrabold text-2xl md:text-3xl text-white">{num}</p>
                <p className="mt-1 font-body text-[11px] tracking-[0.2em] text-neutral-500">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative h-[380px] md:h-[560px]" data-testid="hero-3d-zone">
            <div className="absolute bottom-5 left-5 font-anton text-white text-xl tracking-wide z-10">
              DROP 004 <span className="text-[#9D00FF]">/ CORRUPTED YOUTH</span>
            </div>
            <div className="absolute top-6 left-6 font-body text-[10px] tracking-[0.35em] text-neutral-500 z-10">
              [ LIVE 3D — MOVE YOUR MOUSE ]
            </div>
          </div>

          {/* draggable logo sticker */}
          <motion.div
            drag
            dragMomentum={false}
            whileDrag={{ scale: 1.15, rotate: 6 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addRot(10)}
            className="absolute -top-10 -right-4 md:-right-10 w-24 h-24 md:w-32 md:h-32 float-slow z-10 cursor-grab active:cursor-grabbing"
            data-testid="hero-logo-sticker"
            data-hover
          >
            <img
              src={LOGO}
              alt="ROTT DROP logo — drag me"
              className="w-full h-full object-cover border-2 border-[#9D00FF] shadow-glow pointer-events-none"
            />
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-body text-[9px] tracking-[0.3em] text-[#9D00FF] font-bold">
              DRAG ME ✕ POKE ME
            </span>
          </motion.div>

          <div className="absolute -bottom-8 -left-8 hidden md:block">
            <svg viewBox="0 0 120 120" className="w-28 h-28 spin-slow">
              <defs>
                <path id="circlePath" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="#000" stroke="#9D00FF" strokeWidth="1.5" />
              <text fill="#9D00FF" fontSize="12.5" fontWeight="700" letterSpacing="3.5" fontFamily="Outfit">
                <textPath href="#circlePath">ROTT DROP • NO RESTOCKS • </textPath>
              </text>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
