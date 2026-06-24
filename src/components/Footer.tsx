/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Menu', href: '#menu' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Location', href: '#location' },
  ];

  return (
    <footer id="site-footer" className="bg-[#1F1410] text-[#FDF9F2] pt-16 pb-8 border-t border-[#D4A24E]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-white/5">
          {/* Left Column: Branding & Wordmark */}
          <div className="md:col-span-5 text-center md:text-left space-y-3">
            <h3 className="text-2xl font-serif font-bold text-[#C85A3F] tracking-tight">
              The Nubian Cook
            </h3>
            <p className="text-sm italic text-gray-300 font-serif leading-relaxed max-w-sm mx-auto md:mx-0">
              &ldquo;Home-made meals, delivered with love.&rdquo;
            </p>
            <p className="text-xs text-gray-400 font-sans leading-relaxed max-w-xs mx-auto md:mx-0">
              100% healthy, freshly prepared dishes and stellar delivery catering services across Port Harcourt, Rivers State.
            </p>
          </div>

          {/* Center Column: Quick Navigation Links separated by thin gold lines */}
          <div className="md:col-span-4 text-center">
            <h4 className="text-[10px] uppercase font-sans font-bold tracking-widest text-[#D4A24E] mb-4">
              Quick Navigation
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-sans">
              {quickLinks.map((link, idx) => (
                <div key={link.label} className="flex items-center">
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#C85A3F] transition-colors uppercase tracking-wider text-xs font-semibold"
                  >
                    {link.label}
                  </a>
                  {idx < quickLinks.length - 1 && (
                    <span className="w-px h-3 bg-[#D4A24E]/30 mx-3 self-center"></span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Social Connection */}
          <div className="md:col-span-3 text-center md:text-right space-y-4">
            <h4 className="text-[10px] uppercase font-sans font-bold tracking-widest text-[#D4A24E] font-bold">
              Connect With Us
            </h4>
            <div className="flex items-center justify-center md:justify-end gap-3.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#C85A3F] hover:text-white hover:border-[#C85A3F] transition-all"
                aria-label="Instagram Link"
              >
                <i className="fa-brands fa-instagram text-base"></i>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#C85A3F] hover:text-white hover:border-[#C85A3F] transition-all"
                aria-label="Facebook Link"
              >
                <i className="fa-brands fa-facebook-f text-sm"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#C85A3F] hover:text-white hover:border-[#C85A3F] transition-all"
                aria-label="X Twitter Link"
              >
                <i className="fa-brands fa-x-twitter text-sm"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar with designed with care notice */}
        <div className="pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-sans">
          <p>© 2026 The Nubian Cook. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-gray-600">
            <span>Designed with care</span>
            <span className="w-1 h-1 bg-[#D4A24E] rounded-full"></span>
            <span>no emojis, just flavour.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
