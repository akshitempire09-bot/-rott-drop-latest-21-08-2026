const InstagramIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

export default function Footer() {
  return (
    <footer id="footer" className="relative border-t border-white/10 pt-16 pb-8 overflow-hidden" data-testid="footer">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <p className="font-body text-neutral-500 text-sm max-w-xs">
            Join the cult. New drops announced first on socials — blink and it's gone.
          </p>
          <div className="flex items-center gap-5">
            {[
              [InstagramIcon, 'instagram'],
              [XIcon, 'twitter'],
              [YoutubeIcon, 'youtube'],
            ].map(([Icon, name]) => (
              <a
                key={name}
                href="#footer"
                aria-label={name}
                className="w-11 h-11 flex items-center justify-center border border-white/15 text-neutral-400 hover:text-white hover:border-[#9D00FF] hover:bg-[#9D00FF] transition-colors duration-300"
                data-testid={`footer-social-${name}`}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <h2
          className="mt-16 font-display font-black text-[16vw] leading-[0.85] text-outline select-none text-center"
          aria-hidden="true"
          data-testid="footer-brand-text"
        >
          ROTT<span className="text-outline-purple">DROP</span>
        </h2>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600 font-body tracking-wider">
          <p>© 2026 ROTT DROP. ALL ROT RESERVED.</p>
          <p>MADE FOR THE CHRONICALLY ONLINE ✕</p>
        </div>
      </div>
    </footer>
  );
}
