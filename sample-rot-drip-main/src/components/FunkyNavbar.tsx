import { useState } from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Price', href: '#price' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const FunkyNavbar = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-3xl pointer-events-auto">
      <nav
        className="relative flex items-center justify-between px-3 py-2 sm:px-5 sm:py-2.5
          rounded-full bg-[#0C0C0C]/80 backdrop-blur-2xl
          border border-purple-500/30
          shadow-[0_8px_32px_rgba(120,40,200,0.35),0_0_20px_rgba(168,85,247,0.2)]
          transition-all duration-300"
      >
        {/* Left: Brand Badge */}
        <a href="#" className="flex items-center gap-2.5 group cursor-pointer">
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-pink-500 p-[1.5px] shadow-[0_0_12px_rgba(192,132,252,0.6)]">
            <div className="w-full h-full bg-[#0C0C0C] rounded-full flex items-center justify-center group-hover:scale-95 transition-transform duration-200">
              <span className="font-black text-[10px] sm:text-xs tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                RD
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[11px] sm:text-xs uppercase tracking-widest text-white group-hover:text-purple-300 transition-colors">
              ROTT DROP
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-purple-400/80 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              3D Creator
            </span>
          </div>
        </a>

        {/* Center: Funky Nav Links with Gliding Animated Pill */}
        <ul className="flex items-center gap-1 sm:gap-1.5 relative">
          {navItems.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isActive = activeIndex === index;
            return (
              <li
                key={item.name}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setActiveIndex(index)}
                className="relative"
              >
                <a
                  href={item.href}
                  className={`relative z-10 flex items-center px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
                    isHovered || isActive ? 'text-white' : 'text-[#D7E2EA]/70'
                  }`}
                >
                  {item.name}
                </a>

                {/* Gliding Neon Pill Background */}
                {isHovered && (
                  <motion.div
                    layoutId="funky-nav-hover"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600/70 via-fuchsia-600/60 to-pink-600/70 shadow-[0_0_18px_rgba(217,70,239,0.5)]"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  />
                )}

                {/* Active Indicator Line */}
                {isActive && !isHovered && (
                  <motion.div
                    layoutId="funky-nav-active"
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-purple-400 to-pink-400 shadow-[0_0_8px_#d946ef]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right: Funky CTA Button */}
        <a
          href="#contact"
          className="relative group overflow-hidden rounded-full p-[1.5px] cursor-pointer hidden md:block"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 animate-pulse" />
          <span className="relative block px-4 py-1.5 rounded-full bg-[#0C0C0C] text-[11px] font-extrabold uppercase tracking-widest text-white group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
            Let&apos;s Talk ⚡
          </span>
        </a>
      </nav>
    </header>
  );
};

export default FunkyNavbar;
