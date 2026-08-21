import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import Magnetic from './Magnetic.jsx';

const LOGO = 'https://customer-assets-v7afamib.emergentagent.net/job_42829ae7-584b-4d23-a829-cf476c0c7ae5/artifacts/zzpbe17t_rott%20drop%20logo.jpg';

const links = [
  { label: 'DROPS', href: '#drops' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#footer' },
];

export default function Navbar({ cartCount }) {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3" data-testid="navbar-logo">
          <img src={LOGO} alt="ROTT DROP" className="w-10 h-10 md:w-12 md:h-12 object-cover" />
          <span className="font-display font-800 font-extrabold text-sm md:text-base tracking-widest">
            ROTT<span className="text-[#9D00FF]">DROP</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-body font-semibold text-sm tracking-[0.2em] text-neutral-400 hover:text-[#9D00FF] transition-colors duration-200"
              data-testid={`navbar-link-${l.label.toLowerCase()}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="relative" data-testid="navbar-cart">
            <ShoppingBag className="w-6 h-6 text-white" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                className="absolute -top-2 -right-2 w-5 h-5 bg-[#9D00FF] text-white text-[11px] font-bold flex items-center justify-center rounded-full"
                data-testid="cart-count-badge"
              >
                {cartCount}
              </motion.span>
            )}
          </div>
          <Magnetic strength={0.25}>
            <a
              href="#drops"
              className="btn-sweep hidden sm:inline-block bg-[#9D00FF] text-white font-display font-bold text-xs tracking-widest px-6 py-3 transition-colors duration-300"
              data-testid="navbar-cta-shop-drops"
            >
              SHOP DROPS
            </a>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}
