import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

const links = [
  { name: 'The Drop', href: '#products' },
  { name: 'About', href: '#about' },
  { name: 'Community', href: '#footer' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      data-testid="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'bg-black/70 backdrop-blur-xl border-[#9333EA]/40' : 'bg-transparent border-transparent'
      }`}
    >
      <nav className="flex items-center justify-between px-5 sm:px-10 py-3">
        <a href="#" data-testid="navbar-logo" className="flex items-center gap-3 group">
          <img
            src="/assets/rott drop logo.jpg"
            alt="Rott Drop logo"
            className="w-11 h-11 object-cover border border-[#9333EA]/50 group-hover:border-[#A855F7] transition-colors"
          />
          <span className="font-unbounded font-black text-sm tracking-widest uppercase hidden sm:block">
            ROTT<span className="text-[#A855F7]">DROP</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.name}>
              <a
                href={l.href}
                data-testid={`navbar-link-${l.name.toLowerCase().replace(' ', '-')}`}
                className="px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70 hover:text-white hover:bg-[#9333EA]/20 transition-colors"
              >
                {l.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#products"
            data-testid="navbar-cta"
            className="hidden sm:flex items-center gap-2 bg-[#9333EA] text-white text-xs font-bold uppercase tracking-widest px-6 py-3 border border-[#9333EA] hover:bg-[#A855F7] hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] transition-colors"
          >
            <ShoppingBag size={14} /> Shop the Drop
          </a>
          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2 border border-white/20 hover:border-[#A855F7] transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div data-testid="navbar-mobile-menu" className="md:hidden bg-black/95 backdrop-blur-xl border-t border-[#9333EA]/30 px-5 py-6 flex flex-col gap-2">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-unbounded text-lg font-bold uppercase text-white/80 hover:text-[#A855F7] py-2 transition-colors"
            >
              {l.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
