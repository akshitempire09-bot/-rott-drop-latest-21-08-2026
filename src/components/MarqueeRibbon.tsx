import React from 'react';

const topItems = [
  { text: 'NO RESTOCKS', icon: '⚡' },
  { text: 'WEAR THE CHAOS', icon: '🔥' },
  { text: 'DROP 004', icon: '💀' },
  { text: 'ROTT DROP', icon: '✦' },
  { text: 'LIMITED ONLY', icon: '⚡' },
  { text: 'GEN-Z APPROVED', icon: '🔥' },
  { text: 'STREET CULTURE', icon: '💀' },
  { text: 'BUILT DIFFERENT', icon: '✦' },
];

const bottomItems = [
  { text: 'WEAR THE ROT', icon: '✕' },
  { text: 'NEW COLLECTION', icon: '◈' },
  { text: 'BLINK & ITS GONE', icon: '✕' },
  { text: 'NO RULES', icon: '◈' },
  { text: 'CHAOS CULTURE', icon: '✕' },
  { text: 'DROP SEASON', icon: '◈' },
  { text: 'UNDERGROUND', icon: '✕' },
  { text: 'STAY ROTTEN', icon: '◈' },
];

interface RowItem { text: string; icon: string }

const TopRow: React.FC<{ items: RowItem[] }> = ({ items }) => (
  <div className="flex shrink-0 items-center">
    {items.map((item, i) => (
      <span key={i} className="flex items-center whitespace-nowrap">
        <span className="marquee-top-text px-5 py-0.5 text-xl sm:text-2xl md:text-3xl font-black tracking-tighter uppercase" style={{ fontFamily: "'Unbounded', sans-serif" }}>
          {item.text}
        </span>
        <span className="marquee-top-sep mx-1 text-lg sm:text-xl font-black select-none">
          {item.icon}
        </span>
      </span>
    ))}
  </div>
);

const BottomRow: React.FC<{ items: RowItem[] }> = ({ items }) => (
  <div className="flex shrink-0 items-center">
    {items.map((item, i) => (
      <span key={i} className="flex items-center whitespace-nowrap">
        <span className="marquee-bot-text px-5 py-0.5 text-xl sm:text-2xl md:text-3xl font-black tracking-tighter uppercase" style={{ fontFamily: "'Unbounded', sans-serif" }}>
          {item.text}
        </span>
        <span className="marquee-bot-sep mx-1 text-lg sm:text-xl font-black select-none">
          {item.icon}
        </span>
      </span>
    ))}
  </div>
);

export const MarqueeRibbon: React.FC = () => {
  return (
    <div className="marquee-wrapper relative z-20">
      {/* Ambient glow layer */}
      <div className="marquee-ambient" />

      {/* Top strip — angled, solid vivid purple, black text */}
      <div className="marquee-strip-top">
        <div className="marquee-track animate-marquee-left">
          <TopRow items={topItems} />
          <TopRow items={topItems} />
          <TopRow items={topItems} />
          <TopRow items={topItems} />
        </div>
      </div>

      {/* Middle divider line with glow */}
      <div className="marquee-divider" />

      {/* Bottom strip — dark, outlined purple stroke text, reverse scroll */}
      <div className="marquee-strip-bot">
        <div className="marquee-track animate-marquee-right">
          <BottomRow items={bottomItems} />
          <BottomRow items={bottomItems} />
          <BottomRow items={bottomItems} />
          <BottomRow items={bottomItems} />
        </div>
      </div>

      {/* Left & Right fade edges */}
      <div className="marquee-fade-left" />
      <div className="marquee-fade-right" />
    </div>
  );
};

export default MarqueeRibbon;
