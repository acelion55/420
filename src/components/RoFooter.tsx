"use client";

export function RoFooter() {
  return (
    <footer className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] pt-12 pb-10 text-white">
      {/* Subtle architectural elevation wireframe silhouette (GSAP parallax target .ro-footer-parallax) */}
      <div
        aria-hidden="true"
        className="ro-footer-parallax pointer-events-none mx-auto mb-8 max-w-5xl px-6 opacity-15"
      >
        <svg viewBox="0 0 1200 120" fill="none" className="h-20 w-full">
          <path
            d="M20 110H1180M90 110V52L170 28L250 52V110M310 110V36H520V110M560 110V62C560 32 615 16 670 16C725 16 780 32 780 62V110M840 110V42H1080V110M350 75H480M610 110V68C610 49 638 36 670 36C702 36 730 49 730 68V110"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      </div>

      <div className="ro-container">
        <div className="grid gap-10 border-t border-white/15 pt-10 md:grid-cols-12">
          {/* Center-style Identity Anchor */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center bg-[var(--ro-crimson)] font-display-condensed text-xl font-extrabold text-white">
                HC
              </span>
              <div>
                <p className="font-display-condensed text-2xl font-extrabold uppercase tracking-[0.14em] text-white">
                  Hariom Constructions
                </p>
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-white/65">
                  Established 2012 · Over ₹2 Billion Delivered
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              Building the Future with Nature — Landing Your Imagination on the Earth.
              Resilient residential mansions, institutional campuses, and commercial
              landmarks built in harmony with nature.
            </p>
            <a
              href="#consultation"
              className="mt-6 inline-flex min-h-[42px] items-center justify-center border border-white/40 px-5 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[var(--ro-dark)]"
            >
              Schedule Architectural Call
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)]">
                Navigation
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#philosophy" className="hover:text-white">
                    About &amp; Philosophy
                  </a>
                </li>
                <li>
                  <a href="#featured-projects" className="hover:text-white">
                    Featured Work
                  </a>
                </li>
                <li>
                  <a href="#work-types" className="hover:text-white">
                    Services &amp; Sectors
                  </a>
                </li>
                <li>
                  <a href="#materials-showcase" className="hover:text-white">
                    Products &amp; Materials
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)]">
                Core Work Formats
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                <li>Timber &amp; Modular Builds</li>
                <li>Parametric &amp; Retail</li>
                <li>Hospitality &amp; Malls</li>
                <li>Mansions &amp; Landscapes</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-crimson)]">
                Craft &amp; Team
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                <li>Masonry, Cement &amp; Stone</li>
                <li>Dusty &amp; Jet Black Ironwork</li>
                <li>Arched Estate Elements</li>
                <li>120+ Architects &amp; Engineers</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono-spec text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Hariom Constructions. All rights reserved.</p>
          <p>First Major Milestone: Manipal University, Jaipur · 300+ Projects</p>
        </div>
      </div>
    </footer>
  );
}
