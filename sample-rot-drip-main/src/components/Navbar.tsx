import { useEffect, useState } from 'react';
import { toast } from 'sonner';

const links = [
  { label: 'Drops', href: '#drops' },
  { label: 'Categories', href: '#categories' },
  { label: 'About', href: '#about' },
  { label: 'The Feed', href: '#feed' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        data-testid="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${
          scrolled ? 'bg-black/70 backdrop-blur-xl border-white/10' : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-[1500px] mx-auto flex items-center justify-between px-5 sm:px-8 py-3.5">
          <a href="#top" data-testid="navbar-logo" className="flex items-center gap-3">
            <img
              src="/assets/rott drop logo.jpg"
              alt="ROTT DROP logo"
              className="w-10 h-10 object-cover rounded-sm border border-white/15"
            />
            <span className="font-unbounded font-black uppercase text-sm tracking-wider hidden sm:block">
              ROTT<span className="text-[#A855F7]">DROP</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-testid={`navbar-link-${l.label.toLowerCase().replace(/\s/g, '-')}`}
                className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-[#D946EF] transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              data-testid="navbar-cart-button"
              onClick={() => toast('CART IS EMPTY', { description: 'Go grab something before it sells out.' })}
              className="font-unbounded text-[11px] font-black uppercase tracking-wider px-5 py-2.5 rounded-full border border-white/25 text-white hover:bg-[#A855F7] hover:text-black hover:border-[#A855F7] hover:scale-105 transition-[background-color,color,border-color,transform] duration-200"
            >
              Cart · 0
            </button>
            <button
              data-testid="navbar-mobile-toggle"
              onClick={() => setOpen(!open)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span className={`w-6 h-0.5 bg-white transition-transform duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-6 h-0.5 bg-white transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
              <span className={`w-6 h-0.5 bg-white transition-transform duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        data-testid="mobile-menu"
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-start justify-center px-10 gap-6 md:hidden transition-[opacity] duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {links.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-unbounded font-black uppercase text-4xl text-white hover:text-[#A855F7] transition-colors duration-200"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;
