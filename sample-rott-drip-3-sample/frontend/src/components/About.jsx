import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Skull, Sparkles, Timer } from 'lucide-react';

const ABOUT_IMG = 'https://images.unsplash.com/photo-1756451182421-d2a1961638c9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHw0fHxzdHJlZXR3ZWFyJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMGRhcmt8ZW58MHx8fHwxNzg1OTI3ODgxfDA&ixlib=rb-4.1.0&q=85';
const LOGO = 'https://customer-assets-v7afamib.emergentagent.net/job_42829ae7-584b-4d23-a829-cf476c0c7ae5/artifacts/zzpbe17t_rott%20drop%20logo.jpg';

const values = [
  { icon: Skull, title: 'ANTI-BASIC', text: 'If it looks like everything else at the mall, we burn the sample.' },
  { icon: Timer, title: 'DROP CULTURE', text: 'Every collection is numbered, limited, and gone in 48 hours.' },
  { icon: Sparkles, title: 'PREMIUM ROT', text: 'Heavyweight fabrics, metal hardware, gallery-grade decor.' },
];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const stickerY = useTransform(scrollYProgress, [0, 1], [40, -80]);

  return (
    <section id="about" ref={ref} className="relative py-24 md:py-36 overflow-hidden" data-testid="about-section">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#9D00FF]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* images */}
        <div className="lg:col-span-5 relative order-2 lg:order-1">
          <motion.div style={{ y: imgY }} className="relative border border-white/10" data-testid="about-image">
            <img src={ABOUT_IMG} alt="ROTT DROP culture" className="w-full h-[460px] md:h-[560px] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </motion.div>
          <motion.img
            style={{ y: stickerY }}
            src={LOGO}
            alt="ROTT DROP logo sticker"
            className="absolute -bottom-6 -right-4 md:-right-10 w-32 h-32 md:w-44 md:h-44 object-cover border-2 border-[#9D00FF] shadow-glow rotate-6"
          />
        </div>

        {/* copy */}
        <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body font-bold text-xs tracking-[0.35em] text-[#9D00FF] mb-4">// THE CULT</p>
            <h2 className="font-display font-black text-4xl md:text-6xl leading-[1.02]" data-testid="about-heading">
              BORN IN THE{' '}
              <span className="glitch text-[#9D00FF]" data-text="GROUP CHAT.">GROUP CHAT.</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-neutral-400 font-body leading-relaxed max-w-xl" data-testid="about-text">
              ROTT DROP started as three friends screen-printing hoodies in a garage at 3AM.
              Now it's a <span className="text-[#9D00FF] font-semibold">cult of 12,000+</span> who
              refuse to dress like an algorithm. We make{' '}
              <span className="text-white font-semibold">clothes, accessories and decor</span> for
              people whose personality is <span className="text-[#9D00FF] font-semibold">chronically online</span> —
              and proud of it.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border border-white/10 bg-[#0A0A0A] p-6 hover:border-[#9D00FF]/60 transition-colors duration-300"
                data-testid={`about-value-${i}`}
              >
                <v.icon className="w-6 h-6 text-[#9D00FF] mb-4" />
                <h3 className="font-display font-bold text-sm tracking-wide text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-neutral-500 font-body leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
