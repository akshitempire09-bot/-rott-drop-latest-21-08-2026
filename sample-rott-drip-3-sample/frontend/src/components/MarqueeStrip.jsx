import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

const Row = ({ items, filled }) => (
  <div className="flex shrink-0 items-center">
    {items.map((text, i) => (
      <span key={i} className="flex items-center">
        <span
          className={`font-display font-black text-3xl md:text-5xl tracking-tight px-6 whitespace-nowrap ${
            filled ? 'text-black' : 'text-outline'
          }`}
        >
          {text}
        </span>
        <span className={`text-2xl md:text-4xl ${filled ? 'text-white' : 'text-[#9D00FF]'}`}>✕</span>
      </span>
    ))}
  </div>
);

export default function MarqueeStrip({ items, variant = 'outline', direction = 'left' }) {
  const filled = variant === 'filled';
  const anim = direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-2500, 2500], [-10, 10]);
  const skewX = useSpring(skewRaw, { stiffness: 150, damping: 20 });

  return (
    <div
      className={`py-5 border-y border-white/10 overflow-hidden ${filled ? 'bg-[#9D00FF]' : 'bg-black'}`}
      data-testid={`marquee-${variant}`}
    >
      <motion.div style={{ skewX }} className={`flex w-max ${anim}`}>
        {[0, 1, 2, 3].map((n) => (
          <Row key={n} items={items} filled={filled} />
        ))}
      </motion.div>
    </div>
  );
}
