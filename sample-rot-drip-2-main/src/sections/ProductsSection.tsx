import { useState } from 'react';
import { Plus } from 'lucide-react';
import FadeIn from '../components/FadeIn';

type Category = 'Clothes' | 'Accessories' | 'Decor';

interface Product {
  name: string;
  category: Category;
  price: string;
  img: string;
  span: string;
  tall?: boolean;
}

const products: Product[] = [
  { name: 'Urban Decay Hoodie', category: 'Clothes', price: '$85', img: '/assets/product-streetwear.png', span: 'md:col-span-7', tall: true },
  { name: 'Cyber Shade Glasses', category: 'Accessories', price: '$45', img: '/assets/product-accessory.png', span: 'md:col-span-5', tall: true },
  { name: 'Neon Pulse Heart Sign', category: 'Decor', price: '$60', img: 'https://images.unsplash.com/photo-1545920281-8f9385c1b875?auto=format&fit=crop&w=900&q=80', span: 'md:col-span-4' },
  { name: 'Oversized Chaos Tee', category: 'Clothes', price: '$45', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80', span: 'md:col-span-4' },
  { name: 'Holo Runner Sneakers', category: 'Accessories', price: '$160', img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80', span: 'md:col-span-4' },
  { name: 'Midnight Cargo Pants', category: 'Clothes', price: '$95', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80', span: 'md:col-span-5' },
  { name: 'Chain Link Pendant', category: 'Accessories', price: '$40', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80', span: 'md:col-span-3' },
  { name: 'LED Vibe Room Sign', category: 'Decor', price: '$55', img: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=900&q=80', span: 'md:col-span-4' },
];

const filters: Array<'All' | Category> = ['All', 'Clothes', 'Accessories', 'Decor'];

const ProductCard = ({ p, i }: { p: Product; i: number }) => (
  <FadeIn delay={0.05 * i} y={30} className={`col-span-1 ${p.span}`}>
    <div
      data-testid={`product-card-${i}`}
      className="group relative flex flex-col h-full bg-[#0A0A0A] border border-white/10 hover:border-[#9333EA]/70 transition-colors cursor-pointer"
    >
      <div className={`relative overflow-hidden ${p.tall ? 'h-[380px] sm:h-[460px]' : 'h-[280px] sm:h-[320px]'}`}>
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-[#9333EA]/50 text-[#C084FC] text-[10px] font-bold uppercase tracking-[0.25em] px-3 py-1.5">
          {p.category}
        </span>
        <button
          data-testid={`product-add-btn-${i}`}
          className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#9333EA] text-white text-[11px] font-bold uppercase tracking-widest px-4 py-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,transform] duration-300 hover:bg-[#A855F7]"
        >
          <Plus size={13} /> Add to bag
        </button>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-3.5 mt-auto">
        <h3 className="font-syne font-bold text-sm sm:text-base text-white group-hover:text-[#C084FC] transition-colors uppercase">
          {p.name}
        </h3>
        <span className="font-unbounded font-black text-sm text-[#A855F7] shrink-0 pl-3">{p.price}</span>
      </div>
    </div>
  </FadeIn>
);

const ProductsSection = () => {
  const [active, setActive] = useState<'All' | Category>('All');
  const visible = products.filter((p) => active === 'All' || p.category === active);

  return (
    <section id="products" data-testid="products-section" className="relative px-5 sm:px-10 py-24 sm:py-32 max-w-[1500px] mx-auto">
      <FadeIn delay={0} y={40} className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-[#A855F7] font-bold uppercase tracking-[0.35em] text-xs flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-[#A855F7] animate-pulse" /> Featured Drops
          </span>
          <h2 className="font-unbounded font-black uppercase leading-[0.9] tracking-tight text-white" style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)' }}>
            The <span className="text-stroke-purple">Drop</span> 004
          </h2>
        </div>
        <div className="flex flex-wrap gap-2" data-testid="product-filters">
          {filters.map((f) => (
            <button
              key={f}
              data-testid={`filter-btn-${f.toLowerCase()}`}
              onClick={() => setActive(f)}
              className={`px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] border transition-colors ${
                active === f
                  ? 'bg-[#9333EA] border-[#9333EA] text-white'
                  : 'bg-transparent border-white/20 text-white/60 hover:border-[#9333EA]/60 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {visible.map((p, i) => (
          <ProductCard key={p.name} p={p} i={i} />
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;
