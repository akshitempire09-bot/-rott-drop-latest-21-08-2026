const items = ['ROTT DROP', 'NEW COLLECTION', 'GEN-Z AESTHETIC', 'NO RESTOCKS', 'WEAR THE CHAOS', 'DROP 004'];

const Strip = ({ direction, solid }: { direction: 'left' | 'right'; solid: boolean }) => (
  <div
    className={`flex overflow-hidden py-3 sm:py-4 border-y ${
      solid ? 'bg-[#9333EA] border-[#9333EA]' : 'bg-black border-white/10'
    }`}
  >
    <div className={`flex shrink-0 items-center gap-8 pr-8 ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}>
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-8 shrink-0">
          <span
            className={`font-unbounded font-black uppercase text-lg sm:text-2xl tracking-tight whitespace-nowrap ${
              solid ? 'text-black' : 'text-stroke-purple'
            }`}
          >
            {t}
          </span>
          <span className={`font-unbounded font-black text-lg ${solid ? 'text-black/60' : 'text-[#9333EA]'}`}>×_×</span>
        </span>
      ))}
    </div>
  </div>
);

const MarqueeSection = () => (
  <section data-testid="marquee-section" className="relative z-20 -rotate-1 scale-[1.02] my-8">
    <Strip direction="left" solid />
    <Strip direction="right" solid={false} />
  </section>
);

export default MarqueeSection;
