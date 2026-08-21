import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LOGO = 'https://customer-assets-v7afamib.emergentagent.net/job_42829ae7-584b-4d23-a829-cf476c0c7ae5/artifacts/zzpbe17t_rott%20drop%20logo.jpg';

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const int = setInterval(() => {
      setCount((c) => {
        const next = c + Math.floor(Math.random() * 5) + 2;
        if (next >= 100) {
          clearInterval(int);
          setTimeout(onDone, 500);
          return 100;
        }
        return next;
      });
    }, 40);
    return () => clearInterval(int);
  }, [onDone]);

  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[300] bg-black flex items-center justify-center"
      data-testid="preloader"
    >
      <div className="absolute top-8 left-8 font-body text-xs tracking-[0.4em] text-neutral-500">
        INITIALIZING ROT<span className="animate-pulse">...</span>
      </div>

      <img src={LOGO} alt="ROTT DROP" className="w-32 h-32 md:w-44 md:h-44 object-cover animate-flicker" />

      <div className="absolute bottom-8 right-8 font-display font-black text-7xl md:text-9xl text-white leading-none">
        {count}<span className="text-[#9D00FF]">%</span>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-white/10">
        <div className="h-full bg-[#9D00FF] shadow-glow transition-[width] duration-100" style={{ width: `${count}%` }} />
      </div>
    </motion.div>
  );
}
