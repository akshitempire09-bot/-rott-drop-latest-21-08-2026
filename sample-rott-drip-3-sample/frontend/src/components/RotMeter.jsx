import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, Copy, Check, X } from 'lucide-react';

export default function RotMeter({ rot }) {
  const [unlocked, setUnlocked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (rot >= 100 && !unlocked) {
      setUnlocked(true);
      setShowModal(true);
    }
  }, [rot, unlocked]);

  const copyCode = () => {
    navigator.clipboard.writeText('ROTGOD-100').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      {/* vertical meter — desktop */}
      <div
        className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-[60] flex-col items-center gap-3"
        data-testid="rot-meter"
        data-hover
      >
        <Skull className={`w-5 h-5 ${rot >= 100 ? 'text-[#9D00FF] animate-pulse' : 'text-neutral-500'}`} />
        <div className="relative w-2 h-44 bg-white/10 overflow-hidden">
          <motion.div
            className="absolute bottom-0 inset-x-0 bg-[#9D00FF] shadow-glow-sm"
            animate={{ height: `${rot}%` }}
            transition={{ type: 'spring', stiffness: 80, damping: 18 }}
          />
        </div>
        <p className="font-display font-bold text-[10px] text-white [writing-mode:vertical-rl] rotate-180 tracking-[0.25em]">
          ROT LVL <span className="text-[#9D00FF]" data-testid="rot-level-value">{rot}%</span>
        </p>
        <div className="group relative">
          <span className="text-neutral-600 text-[10px] font-body border border-white/15 w-4 h-4 flex items-center justify-center rounded-full">?</span>
          <div className="absolute left-6 bottom-0 w-52 bg-[#0A0A0A] border border-[#9D00FF]/40 p-3 text-[11px] font-body text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Scroll, hover the drops, cop items & poke the logo to raise your ROT level. <span className="text-[#9D00FF] font-semibold">100% unlocks a secret.</span>
          </div>
        </div>
      </div>

      {/* mobile bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-[60] h-1.5 bg-white/10" data-testid="rot-meter-mobile">
        <motion.div className="h-full bg-[#9D00FF]" animate={{ width: `${rot}%` }} />
      </div>

      {/* secret unlock modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
            data-testid="rot-secret-modal"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -3 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className="relative max-w-md w-full border-2 border-[#9D00FF] bg-[#0A0A0A] p-10 shadow-glow-lg text-center"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors duration-200"
                data-testid="rot-modal-close"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <Skull className="w-12 h-12 text-[#9D00FF] mx-auto mb-5 animate-flicker" />
              <p className="font-body font-bold text-xs tracking-[0.35em] text-[#9D00FF]">100% ROTTED</p>
              <h3 className="mt-3 font-display font-black text-3xl text-white glitch glitch-active" data-text="YOU'RE ONE OF US.">
                YOU'RE ONE OF US.
              </h3>
              <p className="mt-4 text-neutral-400 font-body text-sm leading-relaxed">
                You maxed the ROT meter. Take <span className="text-white font-bold">15% OFF</span> your first cop — keep it secret, keep it rotten.
              </p>
              <button
                onClick={copyCode}
                className="mt-7 w-full flex items-center justify-center gap-3 border border-dashed border-[#9D00FF] bg-[#9D00FF]/10 text-[#9D00FF] font-display font-bold text-lg tracking-[0.2em] py-4 hover:bg-[#9D00FF] hover:text-white transition-colors duration-300"
                data-testid="rot-secret-code"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                {copied ? 'COPIED!' : 'ROTGOD-100'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
