import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import FadeIn from '../components/FadeIn';

interface FeedPost {
  handle: string;
  caption: string;
  likes: string;
  tag: string;
  img: string;
}

const posts: FeedPost[] = [
  {
    handle: '@neon.riot',
    caption: 'Drop 001 hoodie hits different under neon. Copped in 30 seconds flat.',
    likes: '12.4K',
    tag: '#ROTTDROP',
    img: 'https://images.unsplash.com/photo-1721637686340-de9f8cebda5a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400',
  },
  {
    handle: '@voidwalker.exe',
    caption: 'The XX pendant + visor combo is straight up a cheat code for fit checks.',
    likes: '9.8K',
    tag: '#WEARTHECHAOS',
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    handle: '@pixel.princess',
    caption: 'My Toonhub vinyl shelf is complete. Decor game: untouchable.',
    likes: '15.1K',
    tag: '#NORESTOCKS',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=80',
  },
];

const FeedCard = ({
  post,
  index,
  range,
  targetScale,
  progress,
}: {
  post: FeedPost;
  index: number;
  range: [number, number];
  targetScale: number;
  progress: MotionValue<number>;
}) => {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="h-[80vh] flex items-start justify-center" style={{ position: 'sticky', top: 0 }}>
      <motion.div
        style={{ scale, top: `calc(7rem + ${index * 26}px)` }}
        className="sticky w-full max-w-5xl mx-auto rounded-sm border border-white/15 bg-[#0A0A0A] overflow-hidden origin-top shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
        data-testid={`feed-card-${index}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-[260px] md:h-[440px] overflow-hidden">
            <img src={post.img} alt={post.handle} loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] bg-black/80 backdrop-blur-md border border-[#A855F7]/40 text-[#D946EF] font-syne">
              {post.tag}
            </span>
          </div>
          <div className="p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full bg-[#A855F7]/20 border border-[#A855F7]/50 flex items-center justify-center font-unbounded font-black text-[#D946EF] text-sm">
                  {post.handle[1].toUpperCase()}
                </div>
                <div>
                  <div className="font-unbounded font-black text-white text-sm uppercase">{post.handle}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/35 font-syne">Verified cult member</div>
                </div>
              </div>
              <p className="text-white/70 text-lg sm:text-xl leading-relaxed font-medium">"{post.caption}"</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-unbounded font-black text-[#A855F7] text-lg">♥ {post.likes}</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-syne">Rott Drop Feed</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const CommunitySection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  return (
    <section ref={containerRef} id="feed" className="relative px-5 sm:px-8 py-24 sm:py-32">
      <div className="max-w-[1500px] mx-auto mb-4">
        <FadeIn delay={0} y={20}>
          <span className="text-[#A855F7] font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-2 mb-3 font-syne">
            <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
            Community
          </span>
        </FadeIn>
        <FadeIn delay={0.1} y={26}>
          <h2 className="font-unbounded text-white font-black uppercase tracking-tight leading-none" style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }} data-testid="feed-heading">
            The <span className="text-outline-purple">feed</span> don't lie
          </h2>
        </FadeIn>
      </div>

      {posts.map((post, i) => {
        const targetScale = 1 - (posts.length - 1 - i) * 0.04;
        return (
          <FeedCard
            key={post.handle}
            post={post}
            index={i}
            range={[i / posts.length, (i + 1) / posts.length]}
            targetScale={targetScale}
            progress={scrollYProgress}
          />
        );
      })}
    </section>
  );
};

export default CommunitySection;
