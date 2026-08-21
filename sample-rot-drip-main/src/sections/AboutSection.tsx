import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const LEANING_CHARACTER_URL = '/assets/rot drop leaning cahrac copy.png';
const GRAFFITI_URL =
  'https://images.unsplash.com/photo-1611063158871-7dd3ed4a2ac8?crop=entropy&cs=srgb&fm=jpg&q=80&w=1600';

const stats = [
  { value: '50K+', label: 'Cult members' },
  { value: '120+', label: 'Drops sold out' },
  { value: '24H', label: 'Avg sellout time' },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 sm:py-36 overflow-hidden">
      {/* graffiti texture blended into black */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{ backgroundImage: `url(${GRAFFITI_URL})`, backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'screen' }}
      />

      {/* floating decor */}
      <motion.img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
        alt=""
        className="w-[90px] sm:w-[140px] absolute top-[8%] left-[3%] pointer-events-none drop-shadow-[0_10px_25px_rgba(168,85,247,0.3)]"
        animate={{ y: [0, -18, 0], rotate: [-4, 6, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
        alt=""
        className="w-[80px] sm:w-[120px] absolute bottom-[6%] left-[6%] pointer-events-none drop-shadow-[0_10px_25px_rgba(168,85,247,0.3)]"
        animate={{ y: [0, 20, 0], rotate: [5, -8, 5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      <div className="relative z-10 max-w-[1500px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-6">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.05} y={20}>
            <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-white/50 font-syne">Est. for the terminally online</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} y={28}>
            <h2 className="font-unbounded font-black uppercase tracking-tight leading-[0.95]" data-testid="about-heading">
              <span className="block text-white" style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)' }}>Not a store.</span>
              <span className="block hero-heading-purple" style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)' }}>A subculture.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.25} y={24}>
            <p className="mt-7 max-w-xl text-white/60 text-base sm:text-lg leading-relaxed">
              ROTT DROP is where internet culture gets physical. We curate limited-run streetwear,
              cursed accessories and decor that never gets a second print. Every piece is a flex —
              once the timer hits zero, it's <span className="text-white font-bold">gone for good</span>.
            </p>
          </FadeIn>

          <FadeIn delay={0.35} y={24}>
            <div className="mt-10 grid grid-cols-3 max-w-xl border border-white/10 divide-x divide-white/10" data-testid="about-stats">
              {stats.map((s) => (
                <div key={s.label} className="px-4 sm:px-6 py-5 group hover:bg-[#A855F7]/10 transition-colors duration-300">
                  <div className="font-unbounded font-black text-xl sm:text-3xl text-[#A855F7] group-hover:text-[#D946EF] transition-colors duration-300">{s.value}</div>
                  <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mt-1 font-syne">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.45} y={20}>
            <a
              href="#feed"
              data-testid="about-cta"
              className="inline-block mt-10 font-unbounded text-xs font-black uppercase tracking-wider px-8 py-4 rounded-full border border-[#A855F7]/60 text-[#D946EF] hover:bg-[#A855F7] hover:text-black hover:scale-105 shadow-[0_0_25px_rgba(168,85,247,0.25)] transition-[background-color,color,transform] duration-200"
            >
              See the feed →
            </a>
          </FadeIn>
        </div>

        {/* Right character */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full pointer-events-none -z-10"
              style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)', filter: 'blur(50px)' }}
            />
            <motion.img
              src={LEANING_CHARACTER_URL}
              alt="ROTT DROP character"
              className="w-[320px] sm:w-[420px] lg:w-[500px] h-auto object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.95)]"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              data-testid="about-character"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
