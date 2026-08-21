import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target.closest('a, button, [data-hover]');
      setHovering(!!target);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <div className="hidden lg:block" data-testid="custom-cursor">
      <motion.div
        className="fixed top-0 left-0 z-[200] pointer-events-none rounded-full bg-[#9D00FF]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 12 : 8, height: hovering ? 12 : 8 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[199] pointer-events-none rounded-full border border-[#9D00FF]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 56 : 36,
          height: hovering ? 56 : 36,
          opacity: hovering ? 1 : 0.6,
        }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
