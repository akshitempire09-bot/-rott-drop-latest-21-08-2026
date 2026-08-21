interface MarqueeRibbonProps {
  items: string[];
  reverse?: boolean;
  variant?: 'purple' | 'dark' | 'ghost';
  duration?: string;
  className?: string;
}

const MarqueeRibbon = ({ items, reverse, variant = 'purple', duration = '28s', className = '' }: MarqueeRibbonProps) => {
  const doubled = [...items, ...items, ...items, ...items];
  const base =
    variant === 'purple'
      ? 'bg-[#A855F7] text-black'
      : variant === 'dark'
      ? 'bg-[#0A0A0A] text-white border-y border-white/10'
      : 'bg-transparent text-white/10';

  return (
    <div className={`overflow-hidden py-3 ${base} ${className}`} data-testid="marquee-ribbon">
      <div
        className={`marquee-track ${reverse ? 'reverse' : ''} items-center gap-8`}
        style={{ ['--marquee-duration' as string]: duration }}
      >
        {doubled.map((text, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-unbounded font-black uppercase text-sm sm:text-base tracking-wide">{text}</span>
            <span className="font-anton text-lg">✕</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeRibbon;
