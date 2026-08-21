const socials = ['Instagram', 'TikTok', 'Discord', 'X'];

const Footer = () => (
  <footer id="footer" data-testid="main-footer" className="relative border-t border-[#9333EA]/30 bg-black pt-16 pb-8 px-5 sm:px-10 overflow-hidden">
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 max-w-[1500px] mx-auto mb-14">
      <div className="flex items-center gap-4">
        <img src="/assets/rott drop logo.jpg" alt="Rott Drop logo" className="w-14 h-14 object-cover border border-[#9333EA]/50" />
        <p className="text-white/50 text-sm max-w-xs">Limited drops for the internet generation. No restocks. Ever.</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {socials.map((s) => (
          <li key={s}>
            <a
              href="#"
              data-testid={`footer-social-${s.toLowerCase()}`}
              className="block px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] border border-white/15 text-white/60 hover:border-[#9333EA] hover:text-white transition-colors"
            >
              {s}
            </a>
          </li>
        ))}
      </ul>
    </div>

    <h2
      className="font-unbounded font-black uppercase text-center leading-none tracking-tighter text-stroke-purple select-none opacity-60"
      style={{ fontSize: 'clamp(4rem, 15vw, 14rem)' }}
    >
      ROTT DROP
    </h2>

    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-[1500px] mx-auto mt-10 pt-6 border-t border-white/10">
      <span className="text-white/40 text-xs uppercase tracking-widest">© 2026 Rott Drop. Wear the chaos.</span>
      <span className="font-unbounded font-black text-[#A855F7] text-sm">×_×</span>
    </div>
  </footer>
);

export default Footer;
