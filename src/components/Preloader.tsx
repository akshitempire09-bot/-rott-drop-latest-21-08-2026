import { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CrowdCanvas } from '@/components/v1/skiper39';

interface PreloaderProps {
  onDone: () => void;
}

interface LogoFrame {
  id: string;
  name: string;
  src: string;
}

const LOGO_FRAMES: LogoFrame[] = [
  {
    id: 'embroidery',
    name: 'EMBROIDERED PATCH',
    src: '/assets/6(1).png',
  },
  {
    id: 'chrome',
    name: '3D LIQUID CHROME',
    src: '/assets/4(1).png',
  },
  {
    id: 'holographic',
    name: 'HOLOGRAPHIC STICKER',
    src: '/assets/2(1).png',
  },
  {
    id: 'risograph',
    name: 'RISOGRAPH PRINT',
    src: '/assets/3(1).png',
  },
  {
    id: 'sketch',
    name: 'CHARCOAL SKETCH',
    src: '/assets/5(1).png',
  },
  {
    id: 'neon',
    name: 'GLASS NEON TUBE',
    src: '/assets/7(2).png',
  },
];

const FINAL_LOGO = '/assets/ROTT DROP.png';
const CYCLE_DURATION = 2300; // Duration of rapid stop-motion flip (ms)
const FRAME_INTERVAL = 110;  // ms per frame (~9 FPS stop-motion look)

export default function Preloader({ onDone }: PreloaderProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [phase, setPhase] = useState<'cycling' | 'locking' | 'flying' | 'done'>('cycling');
  const [isImagesReady, setIsImagesReady] = useState(false);
  const [targetCoords, setTargetCoords] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  // 1. GPU Pre-decode all images in parallel so there is 100% zero flicker on any frame
  useEffect(() => {
    const allSources = [...LOGO_FRAMES.map((f) => f.src), FINAL_LOGO];
    const decodePromises = allSources.map((src) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = src;
        if ('decode' in img && typeof img.decode === 'function') {
          img
            .decode()
            .then(() => resolve())
            .catch(() => resolve());
        } else {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        }
      });
    });

    Promise.all(decodePromises).then(() => {
      setIsImagesReady(true);
    });
  }, []);

  // 2. Stop-motion frame cycling (only starts once images are decoded)
  useEffect(() => {
    if (!isImagesReady) return;

    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % LOGO_FRAMES.length);
    }, FRAME_INTERVAL);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setPhase('locking');

      // Short lock/settle on the final logo before flying
      setTimeout(() => {
        // Measure target header logo holder in the navbar
        const targetEl =
          document.getElementById('header-logo-img') ||
          document.getElementById('header-logo-target');

        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            setTargetCoords({
              x: rect.left,
              y: rect.top,
              width: rect.width,
              height: rect.height,
            });
          } else {
            const isMobile = window.innerWidth < 640;
            setTargetCoords({
              x: isMobile ? 24 : 32,
              y: isMobile ? 24 : 32,
              width: isMobile ? 40 : 48,
              height: isMobile ? 40 : 48,
            });
          }
        } else {
          const isMobile = window.innerWidth < 640;
          setTargetCoords({
            x: isMobile ? 24 : 32,
            y: isMobile ? 24 : 32,
            width: isMobile ? 40 : 48,
            height: isMobile ? 40 : 48,
          });
        }

        setPhase('flying');
      }, 350);
    }, CYCLE_DURATION);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [isImagesReady]);

  // Viewport center sizing
  const centerSize = useMemo(() => {
    if (typeof window === 'undefined') return 240;
    return window.innerWidth < 640 ? 180 : 260;
  }, []);

  const startX = typeof window !== 'undefined' ? (window.innerWidth - centerSize) / 2 : 100;
  const startY = typeof window !== 'undefined' ? (window.innerHeight - centerSize) / 2 : 100;

  return (
    <div className="fixed inset-0 z-[300] pointer-events-none" data-testid="preloader">
      {/* ── Purple Backdrop Curtain with Skiper39 CrowdCanvas (Curtain Reveal Wipe Up) ── */}
      <motion.div
        className="absolute inset-0 bg-[#2E1065] pointer-events-auto overflow-hidden"
        initial={{ opacity: 1, y: 0 }}
        animate={
          phase === 'flying'
            ? { opacity: 0, y: '-100%' }
            : { opacity: 1, y: 0 }
        }
        transition={{
          duration: 0.85,
          ease: [0.76, 0, 0.24, 1],
          delay: 0.08,
        }}
        onAnimationComplete={() => {
          if (phase === 'flying') {
            setPhase('done');
            onDoneRef.current();
          }
        }}
      >
        {/* Skiper39 Animated Crowd Canvas */}
        <div className="absolute inset-0 z-0">
          <CrowdCanvas
            src="/assets/all-peeps.png"
            rows={15}
            cols={7}
            backgroundColor="#3B0764"
            crowdCount={48}
            speed={1.0}
          />
        </div>

        {/* Ambient radial glow overlay for center logo depth */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(147, 51, 234, 0.35) 0%, rgba(20, 5, 40, 0.6) 75%, rgba(10, 2, 20, 0.85) 100%)',
            backdropFilter: 'blur(1.5px)',
          }}
        />
      </motion.div>

      {/* ── Zero-Flicker Pre-Rendered Image Stack & Smooth Flying to Header Logo Target ── */}
      <AnimatePresence>
        {phase !== 'done' && (
          <motion.div
            className="fixed z-[350] pointer-events-none flex items-center justify-center"
            initial={{
              top: startY,
              left: startX,
              width: centerSize,
              height: centerSize,
              opacity: 1,
            }}
            animate={
              phase === 'flying' && targetCoords
                ? {
                    top: targetCoords.y,
                    left: targetCoords.x,
                    width: targetCoords.width,
                    height: targetCoords.height,
                    opacity: [1, 1, 0.98],
                  }
                : {
                    top: startY,
                    left: startX,
                    width: centerSize,
                    height: centerSize,
                    opacity: 1,
                  }
            }
            transition={{
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{
              willChange: 'transform, top, left, width, height',
            }}
          >
            {/* STACKED CONTAINER: All images remain permanently mounted in GPU memory */}
            <div className="w-full h-full relative flex items-center justify-center">
              {/* 1. The 6 Mix-Art Frames (toggled by pure opacity, NO DOM remounting) */}
              {LOGO_FRAMES.map((frame, i) => {
                const isActive = phase === 'cycling' && frameIndex === i;
                return (
                  <img
                    key={frame.id}
                    src={frame.src}
                    alt={frame.name}
                    loading="eager"
                    decoding="sync"
                    className="absolute inset-0 w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(168,85,247,0.4)] select-none pointer-events-none"
                    style={{
                      opacity: isActive ? 1 : 0,
                      visibility: isActive ? 'visible' : 'hidden',
                      willChange: 'opacity',
                    }}
                    draggable={false}
                  />
                );
              })}

              {/* 2. The Final Lock/Flight Brand Logo */}
              <img
                src={FINAL_LOGO}
                alt="ROTT DROP"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 w-full h-full object-contain rounded-xl filter drop-shadow-[0_0_20px_rgba(168,85,247,0.7)] select-none pointer-events-none"
                style={{
                  opacity: phase === 'locking' || phase === 'flying' ? 1 : 0,
                  visibility: phase === 'locking' || phase === 'flying' ? 'visible' : 'hidden',
                  willChange: 'opacity',
                }}
                draggable={false}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
