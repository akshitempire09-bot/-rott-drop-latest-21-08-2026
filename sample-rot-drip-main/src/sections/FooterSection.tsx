import { useState } from 'react';
import { toast } from 'sonner';

const FooterSection = () => {
  const [email, setEmail] = useState('');

  const join = () => {
    if (!email.includes('@')) {
      toast.error('THAT EMAIL IS SUS', { description: 'Drop a real one so we can spam you (respectfully).' });
      return;
    }
    toast.success('YOU\'RE IN THE CULT', { description: 'First dibs on every drop. No cap.' });
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* CTA block */}
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center">
        <h2 className="font-unbounded font-black uppercase tracking-tight leading-[0.95] mb-6" data-testid="footer-cta-heading">
          <span className="block text-white" style={{ fontSize: 'clamp(2rem, 5.5vw, 4.5rem)' }}>Don't miss</span>
          <span className="block hero-heading-purple" style={{ fontSize: 'clamp(2.4rem, 6.5vw, 5.5rem)' }}>the next drop.</span>
        </h2>
        <p className="text-white/50 max-w-md mx-auto mb-10">Get pinged the second a drop goes live. Cult members get 10 minutes of early access.</p>

        <div className="flex items-center justify-center gap-3 max-w-md mx-auto flex-wrap sm:flex-nowrap">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && join()}
            placeholder="your@email.com"
            data-testid="footer-email-input"
            className="flex-1 min-w-[220px] bg-white/[0.04] border border-white/15 rounded-full px-6 py-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#A855F7] transition-[border-color] duration-200"
          />
          <button
            onClick={join}
            data-testid="footer-join-button"
            className="font-unbounded text-xs font-black uppercase tracking-wider px-8 py-4 rounded-full bg-[#A855F7] text-black hover:bg-[#D946EF] hover:scale-105 shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-[background-color,transform] duration-200"
          >
            Join
          </button>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="overflow-hidden select-none pointer-events-none -mb-4 sm:-mb-8">
        <div className="font-anton uppercase text-center whitespace-nowrap leading-[0.8] text-outline-purple glitch-flicker" style={{ fontSize: 'clamp(5rem, 16vw, 16rem)' }}>
          ROTT DROP
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/60 backdrop-blur-md">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-6 flex items-center justify-between gap-4 flex-wrap">
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-syne">© 2026 ROTT DROP — Wear the chaos</span>
          <div className="flex items-center gap-6">
            {['Instagram', 'TikTok', 'Discord', 'X'].map((s) => (
              <a
                key={s}
                href="#top"
                data-testid={`footer-social-${s.toLowerCase()}`}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-[#D946EF] transition-colors duration-200 font-syne"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
