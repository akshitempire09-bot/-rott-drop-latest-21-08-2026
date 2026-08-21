import FadeIn from '../components/FadeIn';

interface Category {
  name: string;
  count: string;
  img: string;
  span: string;
  tall?: boolean;
}

const categories: Category[] = [
  {
    name: 'Streetwear',
    count: '128 items',
    img: 'https://images.unsplash.com/photo-1764069415093-4e4a80e326e5?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
    span: 'md:col-span-7',
    tall: true,
  },
  {
    name: 'Accessories',
    count: '86 items',
    img: 'https://images.unsplash.com/photo-1552337557-45792b252a2e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200',
    span: 'md:col-span-5',
  },
  {
    name: 'Figures & Decor',
    count: '42 items',
    img: 'https://images.unsplash.com/photo-1769805225495-c272e89c441d?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200',
    span: 'md:col-span-5',
  },
  {
    name: 'Tech Gear',
    count: '54 items',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80',
    span: 'md:col-span-7',
  },
];

const CategoryCard = ({ cat }: { cat: Category }) => (
  <a
    href="#drops"
    data-testid={`category-card-${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
    className={`relative group overflow-hidden rounded-sm border border-white/10 hover:border-[#A855F7]/80 transition-[border-color] duration-300 block ${cat.span} ${
      cat.tall ? 'h-[320px] md:h-[460px]' : 'h-[320px] md:h-[300px]'
    }`}
  >
    <img
      src={cat.img}
      alt={cat.name}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
    <div className="absolute inset-0 bg-[#A855F7]/0 group-hover:bg-[#A855F7]/15 transition-colors duration-300" />

    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between">
      <div>
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D946EF] font-syne">{cat.count}</span>
        <h3 className="font-unbounded font-black uppercase text-white text-2xl sm:text-3xl mt-1 tracking-tight">{cat.name}</h3>
      </div>
      <span className="font-unbounded font-black text-xl text-white/40 group-hover:text-[#D946EF] group-hover:translate-x-1.5 transition-[color,transform] duration-300">→</span>
    </div>
  </a>
);

const CategoriesSection = () => {
  return (
    <section id="categories" className="relative py-24 sm:py-32">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">
        <FadeIn delay={0} y={20}>
          <span className="text-[#A855F7] font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-2 mb-3 font-syne">
            <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
            Categories
          </span>
        </FadeIn>
        <FadeIn delay={0.1} y={26}>
          <h2 className="font-unbounded text-white font-black uppercase tracking-tight leading-none mb-12 sm:mb-16" style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }} data-testid="categories-heading">
            Pick your <span className="hero-heading-purple">poison</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {categories.map((cat, i) => (
            <FadeIn key={cat.name} delay={i * 0.08} y={30} className={`${cat.span} grid`}>
              <CategoryCard cat={cat} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
