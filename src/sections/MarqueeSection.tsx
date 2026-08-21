import { useState } from 'react';
import FadeIn from '../components/FadeIn';

interface ProductItem {
  name: string;
  category: string;
  price: string;
  img: string;
  badge?: 'HOT' | 'LOW STOCK' | 'SOLD OUT';
}

const row1: ProductItem[] = [
  { name: 'Static Hoodie Ash', category: 'Clothes', price: '$89', badge: 'HOT', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80' },
  { name: 'Visor Shades V2', category: 'Accessories', price: '$65', img: '/assets/product-accessory.png' },
  { name: 'Toonhub Vinyl #01', category: 'Figures', price: '$120', badge: 'LOW STOCK', img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png' },
  { name: 'Pulse ANC Headphones', category: 'Tech', price: '$149', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80' },
  { name: 'Oversized Graphic Tee', category: 'Clothes', price: '$45', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80' },
  { name: 'Cyber Chrono Watch', category: 'Accessories', price: '$110', badge: 'SOLD OUT', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
  { name: 'Toonhub Vinyl #02', category: 'Figures', price: '$120', img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png' },
];

const row2: ProductItem[] = [
  { name: 'RGB Mech Keyboard', category: 'Tech', price: '$135', img: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80' },
  { name: 'Toonhub Vinyl #03', category: 'Figures', price: '$120', badge: 'HOT', img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png' },
  { name: 'Cargo Pants 2.0', category: 'Clothes', price: '$95', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80' },
  { name: 'Holo Runner Sneaks', category: 'Clothes', price: '$160', badge: 'LOW STOCK', img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80' },
  { name: 'Street Hoodie Noir', category: 'Clothes', price: '$99', img: '/assets/product-streetwear.png' },
  { name: 'Ghost Buds', category: 'Tech', price: '$79', img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80' },
  { name: 'XX Chain Pendant', category: 'Accessories', price: '$40', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80' },
];

const badgeStyle: Record<string, string> = {
  HOT: 'bg-[#D946EF] text-black font-extrabold',
  'LOW STOCK': 'bg-yellow-400 text-black font-extrabold',
  'SOLD OUT': 'bg-white/15 text-white/70 font-bold',
};

const ProductCard = ({ product, onAdd }: { product: ProductItem; onAdd: (name: string) => void }) => {
  const soldOut = product.badge === 'SOLD OUT';
  return (
    <div
      className="relative w-[320px] sm:w-[380px] h-[260px] sm:h-[300px] rounded-2xl overflow-hidden flex-shrink-0 group border border-white/10 bg-[#0C0C0C]/80 backdrop-blur-md hover:border-[#A855F7]/70 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
      data-testid={`product-card-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
    >
      <img
        src={product.img}
        alt={product.name}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

      <div className="absolute top-3 left-3 z-10 flex gap-2">
        <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] bg-black/80 backdrop-blur-md border border-white/15 text-white/80 font-syne">
          {product.category}
        </span>
        {product.badge && (
          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] font-syne ${badgeStyle[product.badge]}`}>
            {product.badge}
          </span>
        )}
      </div>

      <span className="absolute top-3 right-3 z-10 font-unbounded font-black text-xs sm:text-sm text-black bg-[#A855F7] px-3 py-1.5 rounded-xl shadow-[0_0_18px_rgba(168,85,247,0.6)]">
        {product.price}
      </span>

      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-white font-black uppercase text-sm sm:text-base tracking-wide font-syne group-hover:text-purple-300 transition-colors">{product.name}</h3>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#A855F7] font-extrabold">ROTT DROP OFFICIAL</span>
        </div>
        <button
          data-testid={`add-to-cart-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          disabled={soldOut}
          onClick={() => !soldOut && onAdd(product.name)}
          className={`font-unbounded text-[10px] font-black uppercase tracking-wider px-4 py-2.5 rounded-full whitespace-nowrap opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ${
            soldOut ? 'bg-white/10 text-white/40 cursor-not-allowed' : 'bg-white text-black hover:bg-[#D946EF] cursor-pointer'
          }`}
        >
          {soldOut ? 'Gone' : '+ Add'}
        </button>
      </div>
    </div>
  );
};

const MarqueeSection = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAdd = (name: string) => {
    setToastMessage(`${name.toUpperCase()} ADDED TO STASH`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <section id="drops" className="relative pt-20 sm:pt-28 pb-20 overflow-hidden bg-[#0C0C0C]/80 backdrop-blur-sm">
      {/* Custom Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0C0C0C] border border-[#A855F7] text-white px-5 py-3 rounded-xl shadow-[0_0_25px_rgba(168,85,247,0.5)] flex items-center gap-3 animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D946EF] animate-ping" />
          <div>
            <p className="font-unbounded font-black text-xs tracking-wider">{toastMessage}</p>
            <p className="text-[10px] text-white/60">Locked in your stash. Checkout before it rots.</p>
          </div>
        </div>
      )}

      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 mb-10 sm:mb-14 flex items-end justify-between gap-6 flex-wrap">
        <div>
          <FadeIn delay={0} y={20}>
            <span className="text-[#A855F7] font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-2 mb-3 font-syne">
              <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
              Featured drops
            </span>
          </FadeIn>
          <FadeIn delay={0.1} y={24}>
            <h2 className="font-unbounded text-white font-black uppercase tracking-tight leading-none text-4xl sm:text-6xl md:text-7xl" data-testid="drops-heading">
              Trending <span className="text-outline-purple">rn</span>
            </h2>
          </FadeIn>
        </div>
        <FadeIn delay={0.15} y={20}>
          <a
            href="#projects"
            data-testid="drops-view-all"
            className="font-unbounded text-[11px] font-black uppercase tracking-wider px-6 py-3 rounded-full border border-white/20 text-white/70 hover:text-black hover:bg-[#A855F7] hover:border-[#A855F7] transition-all duration-200"
          >
            View all →
          </a>
        </FadeIn>
      </div>

      <div className="marquee-pause flex flex-col gap-5">
        <div className="overflow-hidden">
          <div className="marquee-track-scroll gap-5 pr-5" style={{ ['--marquee-duration' as string]: '55s' }}>
            {[...row1, ...row1, ...row1].map((p, i) => (
              <ProductCard key={`r1-${i}`} product={p} onAdd={handleAdd} />
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track-scroll reverse gap-5 pr-5" style={{ ['--marquee-duration' as string]: '60s' }}>
            {[...row2, ...row2, ...row2].map((p, i) => (
              <ProductCard key={`r2-${i}`} product={p} onAdd={handleAdd} />
            ))}
          </div>
        </div>
      </div>

      <p className="text-center mt-8 text-[10px] uppercase tracking-[0.35em] text-white/30 font-syne font-bold">
        Hover to pause · Tap to stash
      </p>
    </section>
  );
};

export default MarqueeSection;
