import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plus, Check, Flame } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'CORRUPTED HOODIE',
    category: 'CLOTHES',
    price: 89,
    tag: 'HOT DROP',
    img: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxzdHJlZXR3ZWFyJTIwaG9vZGllJTIwZmFzaGlvbnxlbnwwfHx8fDE3ODU5Mjc4ODF8MA&ixlib=rb-4.1.0&q=85',
    span: 'md:col-span-5 md:row-span-2',
    h: 'h-[560px] md:h-full',
  },
  {
    id: 2,
    name: 'STATIC OVERSIZED TEE',
    category: 'CLOTHES',
    price: 45,
    tag: null,
    img: 'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwaG9vZGllJTIwZmFzaGlvbnxlbnwwfHx8fDE3ODU5Mjc4ODF8MA&ixlib=rb-4.1.0&q=85',
    span: 'md:col-span-4',
    h: 'h-[320px]',
  },
  {
    id: 3,
    name: 'CHROME CHAIN SET',
    category: 'ACCESSORIES',
    price: 59,
    tag: 'LOW STOCK',
    img: 'https://images.unsplash.com/photo-1778516632056-0cc12d59bd4e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwzfHxzdHJlZXR3ZWFyJTIwYWNjZXNzb3JpZXMlMjBjaGFpbiUyMHN1bmdsYXNzZXN8ZW58MHx8fHwxNzg1OTI3ODgxfDA&ixlib=rb-4.1.0&q=85',
    span: 'md:col-span-3',
    h: 'h-[320px]',
  },
  {
    id: 4,
    name: 'X-EYES ART TOY',
    category: 'DECOR',
    price: 120,
    tag: 'COLLECTOR',
    img: 'https://images.unsplash.com/photo-1650468785085-1f5edf7fdb25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwyfHxzdHJlZXR3ZWFyJTIwYXJ0JTIwdG95JTIwa2F3c3xlbnwwfHx8fDE3ODU5Mjc4OTN8MA&ixlib=rb-4.1.0&q=85',
    span: 'md:col-span-4',
    h: 'h-[380px]',
  },
  {
    id: 5,
    name: 'NEON ROT SIGN',
    category: 'DECOR',
    price: 150,
    tag: null,
    img: 'https://images.unsplash.com/photo-1644770510895-b61702eaafc3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxuZW9uJTIwc2lnbiUyMGRlY29yJTIwZGFya3xlbnwwfHx8fDE3ODU5Mjc4OTN8MA&ixlib=rb-4.1.0&q=85',
    span: 'md:col-span-3',
    h: 'h-[380px]',
  },
];

function ProductCard({ p, addToCart, addRot, index }) {
  const [added, setAdded] = useState(false);
  const cardRef = useRef(null);
  const hovered = useRef(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const shineX = useTransform(mx, [0, 1], ['-40%', '140%']);

  const onMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onEnter = () => {
    if (!hovered.current) {
      hovered.current = true;
      addRot(2);
    }
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const handleAdd = () => {
    addToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`group relative bg-[#101010] border border-white/10 overflow-hidden hover:border-[#9D00FF]/70 hover:shadow-glow transition-[border-color,box-shadow] duration-500 ${p.span}`}
      data-testid={`product-card-${p.id}`}
    >
      <div className={`relative overflow-hidden ${p.h}`}>
        <img src={p.img} alt={p.name} className="product-img w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

        {/* moving shine */}
        <motion.div
          style={{ left: shineX }}
          className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] opacity-0 group-hover:opacity-100 pointer-events-none"
        />

        {p.tag && (
          <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#9D00FF] text-white font-body font-bold text-[10px] tracking-[0.2em] px-3 py-1.5">
            <Flame className="w-3 h-3" /> {p.tag}
          </span>
        )}

        <div className="absolute bottom-0 inset-x-0 p-5 md:p-6" style={{ transform: 'translateZ(30px)' }}>
          <p className="font-body text-[10px] tracking-[0.3em] text-[#9D00FF] font-bold mb-1.5">{p.category}</p>
          <div className="flex items-end justify-between gap-3">
            <div>
              <h3 className="font-display font-bold text-base md:text-lg text-white leading-tight" data-testid={`product-name-${p.id}`}>
                {p.name}
              </h3>
              <p className="mt-1.5 font-body font-bold text-xl text-white" data-testid={`product-price-${p.id}`}>
                ${p.price}
              </p>
            </div>
            <button
              onClick={handleAdd}
              className={`shrink-0 w-12 h-12 flex items-center justify-center font-bold border transition-colors duration-300 ${
                added
                  ? 'bg-white text-black border-white'
                  : 'bg-[#9D00FF] text-white border-[#9D00FF] hover:bg-white hover:text-black hover:border-white'
              }`}
              aria-label={`Add ${p.name} to cart`}
              data-testid={`add-to-cart-${p.id}`}
            >
              {added ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products({ addToCart, addRot }) {
  return (
    <section id="drops" className="relative py-24 md:py-32" data-testid="products-section">
      <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-[#9D00FF]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20"
        >
          <div>
            <p className="font-body font-bold text-xs tracking-[0.35em] text-[#9D00FF] mb-4">// DROP 004</p>
            <h2 className="font-display font-black text-4xl md:text-6xl leading-none" data-testid="products-heading">
              THE <span className="glitch text-[#9D00FF]" data-text="DROPS">DROPS</span>
            </h2>
          </div>
          <p className="max-w-sm text-neutral-400 font-body leading-relaxed">
            Five pieces. Zero restocks. When the timer hits zero, they rot forever.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 md:auto-rows-[minmax(320px,auto)]">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} addToCart={addToCart} addRot={addRot} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
