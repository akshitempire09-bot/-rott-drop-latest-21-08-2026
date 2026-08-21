import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const CHARACTER_URL = '/assets/rot drop leaning cahrac.png';

const stats = [
  { value: '10K+', label: 'Drops Shipped' },
  { value: '48HR', label: 'Drop Cycle' },
  { value: '100%', label: 'Authentic' },
];

const AboutSection = () => {
  return (
    <section id="about" data-testid="about-section" className="relative px-5 sm:px-10 py-24 sm:py-36 max-w-[1500px] mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-8 items-center">
        {/* Left: manifesto */}
        <div>
          <FadeIn delay={0.1} y={30}>
            <span className="text-[#A855F7] font-bold uppercase tracking-[0.35em] text-xs flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-[#A855F7] animate-pulse" /> The Manifesto
            </span>
          </FadeIn>

          <FadeIn delay={0.2} y={40}>
            <h2 className="font-unbounded font-black uppercase leading-[1.02] tracking-tight mb-8" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)' }}>
              <span className="text-white">Not a brand.</span>
              <br />
              <span className="heading-drip">A mood.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.3} y={30}>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-lg mb-5">
              ROTT DROP is the ultimate Gen-Z culture destination. We curate limited-edition
              <span className="text-[#C084FC] font-bold"> streetwear</span>, chaotic
              <span className="text-[#C084FC] font-bold"> accessories</span> and
              <span className="text-[#C084FC] font-bold"> decor</span> that turns your room into a statement.
            </p>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mb-10">
              Every drop is capped, numbered and gone in 48 hours. No restocks, no re-runs, no apologies.
              If you know, you know.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} y={30} className="grid grid-cols-3 gap-3 max-w-md mb-10">
            {stats.map((s) => (
              <div key={s.label} data-testid={`about-stat-${s.label.toLowerCase().replace(' ', '-')}`} className="border border-white/10 bg-[#0A0A0A] hover:border-[#9333EA]/60 transition-colors px-3 py-5 text-center">
                <div className="font-unbounded font-black text-xl sm:text-2xl text-[#A855F7] mb-1">{s.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{s.label}</div>
              </div>
            ))}
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <a
              href="#products"
              data-testid="about-cta"
              className="inline-block bg-transparent text-white font-bold tracking-[0.2em] uppercase text-xs sm:text-sm px-8 py-4 border border-[#9333EA] hover:bg-[#9333EA] hover:shadow-[0_0_25px_rgba(147,51,234,0.5)] transition-colors"
            >
              Join the Chaos →
            </a>
          </FadeIn>
        </div>

        {/* Right: character in brutalist frame */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative flex justify-center"
        >
          <div className="relative border border-[#9333EA]/40 bg-gradient-to-b from-[#1A0B2E] to-[#0A0A0A] px-6 pt-10 w-full max-w-lg overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#A855F7] to-transparent" />
            <span className="absolute top-5 left-5 font-unbounded font-black text-6xl text-white/5 select-none">×_×</span>
            <span className="absolute top-4 right-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#A855F7]/70">EST. 2025</span>
            <div
              className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[80%] h-[55%] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle at bottom, rgba(147,51,234,0.4) 0%, transparent 70%)', filter: 'blur(40px)' }}
            />
            <img
              src={CHARACTER_URL}
              alt="Rott Drop character wearing the brand tee"
              data-testid="about-character"
              className="relative z-10 w-full h-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.9)]"
              loading="lazy"
            />
            <div className="relative z-10 flex items-center justify-between border-t border-white/10 py-4 -mx-6 px-6 bg-black/60 backdrop-blur-md">
              <span className="font-syne font-bold text-sm uppercase text-white">The Rott Kid</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7]">Official Mascot</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
