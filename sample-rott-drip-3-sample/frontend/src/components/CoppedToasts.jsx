import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame } from 'lucide-react';

const drops = [
  ['@zoe.exe', 'CORRUPTED HOODIE'],
  ['@notkevin', 'X-EYES ART TOY'],
  ['@yung.miso', 'CHROME CHAIN SET'],
  ['@glitchgrl', 'NEON ROT SIGN'],
  ['@404sadboy', 'STATIC OVERSIZED TEE'],
  ['@broke.btw', 'CORRUPTED HOODIE'],
  ['@wormfood_', 'CHROME CHAIN SET'],
];

export default function CoppedToasts() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let i = 0;
    let hideTimer;
    const show = () => {
      setToast({ ...{ user: drops[i % drops.length][0], item: drops[i % drops.length][1] }, mins: Math.floor(Math.random() * 9) + 1 });
      i++;
      hideTimer = setTimeout(() => setToast(null), 4200);
    };
    const first = setTimeout(show, 6000);
    const int = setInterval(show, 11000);
    return () => {
      clearTimeout(first);
      clearTimeout(hideTimer);
      clearInterval(int);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-5 md:left-16 z-[70] pointer-events-none" data-testid="copped-toasts">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ x: -80, opacity: 0, rotate: -4 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="flex items-center gap-3 bg-[#0A0A0A]/95 border border-[#9D00FF]/50 backdrop-blur-md px-4 py-3 shadow-glow-sm"
          >
            <span className="w-8 h-8 bg-[#9D00FF] flex items-center justify-center">
              <Flame className="w-4 h-4 text-white" />
            </span>
            <div className="font-body text-xs">
              <p className="text-white font-bold">{toast.user} just copped</p>
              <p className="text-neutral-400">
                <span className="text-[#9D00FF] font-semibold">{toast.item}</span> · {toast.mins}m ago
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
