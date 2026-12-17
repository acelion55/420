"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { MaterialItemRecord, WorkSectorRecord } from "@/lib/types";

interface RoHeaderProps {
  workSectors: WorkSectorRecord[];
  materials: MaterialItemRecord[];
  attachedCount: number;
  onSelectSearchItem: (label: string, targetSectionId: string) => void;
}

interface SubmenuItem {
  title: string;
  detail: string;
  href: string;
  attachLabel?: string;
}

interface NavDropdownConfig {
  id: string;
  label: string;
  href: string;
  side: "left" | "right";
  summary: string;
  items: SubmenuItem[];
}

const NAV_DROPDOWNS: NavDropdownConfig[] = [
  {
    id: "about",
    label: "About",
    href: "#philosophy",
    side: "left",
    summary: "Modern art merged with neo-classical heritage — engineered with nature since 2012.",
    items: [
      {
        title: "Nature & Ecological Vision",
        detail: "Structures engineered for harsh climates without harming ecosystems",
        href: "#philosophy",
      },
      {
        title: "2012 · Manipal University, Jaipur",
        detail: "First major milestone anchoring 300+ projects & ₹200+ Crore value",
        href: "#featured-projects",
      },
      {
        title: "Four Pillars of Permanence",
        detail: "Resilience, cultural heritage, zero-harm staging & turnkey delivery",
        href: "#philosophy",
      },
    ],
  },
  {
    id: "work-types",
    label: "Work Types",
    href: "#work-types",
    side: "left",
    summary: "6 Architectural Styles & 7 Commercial / Hospitality formats built end-to-end.",
    items: [
      {
        title: "Timber, Modular & Parametric",
        detail: "6 architectural styles tuned to climate, span & longevity",
        href: "#work-types",
        attachLabel: "Timber Architecture",
      },
      {
        title: "Fashion Houses & Flagship Stores",
        detail: "High-street retail showrooms, design studios & malls",
        href: "#work-types",
        attachLabel: "Flagship Stores",
      },
      {
        title: "Hospitality & Entertainment Venues",
        detail: "Resorts, heritage retreats & acoustic cultural destinations",
        href: "#work-types",
        attachLabel: "Hospitality Architecture",
      },
    ],
  },
  {
    id: "materials",
    label: "Materials",
    href: "#materials-showcase",
    side: "left",
    summary: "In-house Masonry & Stone supply, Steel & Iron fabrication, and custom estate arches.",
    items: [
      {
        title: "Masonry & Stone Systems",
        detail: "Structural cement, load-bearing blocks & natural stone",
        href: "#materials-showcase",
        attachLabel: "Stone",
      },
      {
        title: "Dusty & Jet Black Iron Fabrication",
        detail: "Forged gates, windows, grills, railings & custom iron products",
        href: "#materials-showcase",
        attachLabel: "Gates",
      },
      {
        title: "Arched Estate & Custom Materials",
        detail: "Hand-dressed keystones, vaulted arches & custom project elements",
        href: "#materials-showcase",
        attachLabel: "Arched Estate Elements",
      },
    ],
  },
  {
    id: "featured",
    label: "Featured Work",
    href: "#featured-projects",
    side: "right",
    summary: "Representative mansions, campuses, and landmark commercial developments.",
    items: [
      {
        title: "Manipal University, Jaipur",
        detail: "Defining 2012 institutional stone colonnade milestone",
        href: "#featured-projects",
      },
      {
        title: "Secure Residential Mansions",
        detail: "Neo-classical courtyard villas & shaded timber residences",
        href: "#featured-projects",
      },
      {
        title: "Commercial Corridors & Malls",
        detail: "Modular multi-level retail hubs and luxury showrooms",
        href: "#featured-projects",
      },
    ],
  },
  {
    id: "team",
    label: "Our Team",
    href: "#team-and-practice",
    side: "right",
    summary: "20+ Architects, 50+ Civil Engineers, 50+ Interior Designers & site specialists.",
    items: [
      {
        title: "20+ Architects & 50+ Designers",
        detail: "Concept geometry, interior spatial craft & 3D visualization",
        href: "#team-and-practice",
      },
      {
        title: "50+ Civil Engineers & Specialists",
        detail: "Landscape architects, material specialists & skilled civil helpers",
        href: "#team-and-practice",
      },
      {
        title: "Start a Consultation Brief",
        detail: "Direct project scope & material discussion with Hariom leads",
        href: "#consultation",
      },
    ],
  },
];

export function RoHeader({
  workSectors,
  materials,
  attachedCount,
  onSelectSearchItem,
}: RoHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredMenuId, setHoveredMenuId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setHoveredMenuId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const leftNavItems = NAV_DROPDOWNS.filter((item) => item.side === "left");
  const rightNavItems = NAV_DROPDOWNS.filter((item) => item.side === "right");
  const activeMenu = hoveredMenuId
    ? NAV_DROPDOWNS.find((item) => item.id === hoveredMenuId) ?? null
    : null;

  const isSolidSurface = isScrolled || searchOpen || activeMenu !== null;

  const normalized = query.trim().toLowerCase();
  const matchingSectors = normalized
    ? workSectors.filter(
        (s) =>
          s.title.toLowerCase().includes(normalized) ||
          s.summary.toLowerCase().includes(normalized)
      )
    : workSectors.slice(0, 4);

  const matchingMaterials = normalized
    ? materials.filter(
        (m) =>
          m.name.toLowerCase().includes(normalized) ||
          m.categoryLabel.toLowerCase().includes(normalized) ||
          m.description.toLowerCase().includes(normalized)
      )
    : materials.slice(0, 4);

  const renderDesktopLink = (item: NavDropdownConfig) => {
    const isActive = hoveredMenuId === item.id;
    return (
      <a
        key={item.id}
        href={item.href}
        onMouseEnter={() => {
          setHoveredMenuId(item.id);
          setSearchOpen(false);
        }}
        onFocus={() => setHoveredMenuId(item.id)}
        onClick={() => setHoveredMenuId(null)}
        className={`group relative flex h-20 items-center px-2 font-display-condensed text-base font-bold uppercase tracking-wider transition-colors duration-200 ${
          isActive
            ? "text-[var(--ro-crimson)]"
            : isSolidSurface
            ? "text-[var(--ro-dark)] hover:text-[var(--ro-crimson)]"
            : "text-white hover:text-white"
        }`}
      >
        <span className="relative z-10 flex items-center gap-1.5">
          <span>{item.label}</span>
          <svg
            viewBox="0 0 12 12"
            fill="none"
            className={`h-2.5 w-2.5 transition-transform duration-200 ${
              isActive ? "rotate-180 text-[var(--ro-crimson)]" : "opacity-65 group-hover:translate-y-0.5"
            }`}
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M2 4.5L6 8.5L10 4.5" />
          </svg>
        </span>

        {/* Animated bottom crimson sweep underline on hover */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-1 bottom-0 h-[3px] origin-left bg-[var(--ro-crimson)] transition-transform duration-300 ease-out ${
            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </a>
    );
  };

  return (
    <>
      <header
        onMouseLeave={() => setHoveredMenuId(null)}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      >
        {/* Top Crimson Announcement Strip — matches r-o.com top strip */}
        <div className="bg-[var(--ro-crimson)] text-white">
          <div className="ro-container flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
            <p className="font-medium tracking-wide">
              <span className="font-mono-spec uppercase tracking-wider text-white/85">
                EST. 2012 · MANIPAL UNIVERSITY, JAIPUR
              </span>
              <span className="mx-2 hidden text-white/50 sm:inline">|</span>
              <span className="hidden sm:inline">
                Building the Future with Nature — Landing Your Imagination on the Earth
              </span>
            </p>
            <a
              href="#consultation"
              className="shrink-0 font-display-condensed text-xs font-bold uppercase tracking-wider underline-offset-4 transition-opacity hover:underline hover:opacity-85"
            >
              Request Consultation
            </a>
          </div>
        </div>

        {/* Main 3-part Centered-Logo Bar */}
        <div
          className={`transition-all duration-300 ${
            isSolidSurface
              ? "border-b border-[#e2e2e2] bg-white text-[var(--ro-dark)] shadow-sm"
              : "bg-gradient-to-b from-[#141516]/85 via-[#141516]/55 to-transparent text-white"
          }`}
        >
          <div className="ro-container flex h-20 items-center justify-between gap-4">
            {/* Left Navigation with hover mega-dropdown & underline sweep */}
            <nav aria-label="Primary left navigation" className="hidden items-center gap-6 lg:flex">
              {leftNavItems.map(renderDesktopLink)}
            </nav>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-current/25 transition-colors hover:border-[var(--ro-crimson)] hover:text-[var(--ro-crimson)] lg:hidden"
            >
              <span className="flex w-5 flex-col gap-1.5">
                <span className="block h-0.5 w-full bg-current" />
                <span className="block h-0.5 w-full bg-current" />
                <span className="block h-0.5 w-3.5 bg-current" />
              </span>
            </button>

            {/* Center Architectural Crest & Wordmark */}
            <a
              href="#hero"
              onMouseEnter={() => setHoveredMenuId(null)}
              className="group flex items-center gap-3 text-left focus-visible:outline-offset-4"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-[var(--ro-crimson)] bg-[var(--ro-crimson)] text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--ro-dark)] group-hover:border-[var(--ro-dark)]">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path
                    d="M7 30V15.5C7 9.7 11.9 5 18 5C24.1 5 29 9.7 29 15.5V30"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M12.5 30V16.5C12.5 13.5 14.9 11 18 11C21.1 11 23.5 13.5 23.5 16.5V30"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path d="M4 30H32" stroke="currentColor" strokeWidth="2.4" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display-condensed text-xl font-extrabold uppercase tracking-[0.14em] transition-colors group-hover:text-[var(--ro-crimson)] sm:text-2xl">
                  HARIOM
                </span>
                <span
                  className={`font-mono-spec text-[10px] uppercase tracking-[0.22em] ${
                    isSolidSurface ? "text-[var(--ro-gray-800)]" : "text-white/80"
                  }`}
                >
                  CONSTRUCTIONS
                </span>
              </span>
            </a>

            {/* Right Navigation & Interactive Actions */}
            <div className="flex items-center gap-5">
              <nav aria-label="Primary right navigation" className="hidden items-center gap-6 lg:flex">
                {rightNavItems.map(renderDesktopLink)}
              </nav>

              <a
                href="#consultation"
                onMouseEnter={() => setHoveredMenuId(null)}
                className="hidden items-center gap-2 bg-[var(--ro-crimson)] px-4 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--ro-crimson-bright)] sm:inline-flex"
              >
                <span>Brief</span>
                {attachedCount > 0 ? (
                  <span className="bg-[var(--ro-dark)] px-1.5 py-0.5 font-mono-spec text-[11px] text-white">
                    {attachedCount}
                  </span>
                ) : null}
              </a>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setHoveredMenuId(null);
                }}
                aria-expanded={searchOpen}
                aria-label="Search work sectors and construction materials"
                className={`inline-flex h-10 w-10 items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 ${
                  isSolidSurface
                    ? "border-[#d4d4d4] text-[var(--ro-dark)] hover:border-[var(--ro-crimson)] hover:text-[var(--ro-crimson)]"
                    : "border-white/30 text-white hover:border-white hover:bg-white hover:text-[var(--ro-dark)]"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  {searchOpen ? (
                    <path d="M6 6L18 18M18 6L6 18" />
                  ) : (
                    <>
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20L16.2 16.2" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Desktop Hover Mega-Submenu Drawer — modeled on r-o.com hover dropdown behavior */}
          <AnimatePresence>
            {activeMenu && !searchOpen ? (
              <motion.div
                key={activeMenu.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="hidden border-t border-[#e5e5e5] bg-[var(--ro-offwhite)] text-[var(--ro-dark)] shadow-md lg:block"
              >
                <div className="ro-container py-6">
                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ro-crimson)]">
                        {activeMenu.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                        {activeMenu.summary}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
                      {activeMenu.items.map((sub) => (
                        <a
                          key={sub.title}
                          href={sub.href}
                          onClick={() => {
                            if (sub.attachLabel) {
                              onSelectSearchItem(sub.attachLabel, sub.href.replace("#", ""));
                            }
                            setHoveredMenuId(null);
                          }}
                          className="group flex flex-col justify-between border border-[#dddddd] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ro-crimson)] hover:shadow-sm"
                        >
                          <div>
                            <p className="font-display-condensed text-base font-bold uppercase tracking-wide text-[var(--ro-dark)] transition-colors group-hover:text-[var(--ro-crimson)]">
                              {sub.title}
                            </p>
                            <p className="mt-1 text-xs leading-snug text-[var(--ro-gray-800)]">
                              {sub.detail}
                            </p>
                          </div>
                          <span className="mt-3 inline-flex items-center font-mono-spec text-[10px] font-medium uppercase tracking-wider text-[var(--ro-crimson)] opacity-80 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                            Explore Section
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Slide-Down Search Panel — cloned from r-o.com global.js [data-search-panel] */}
          <AnimatePresence>
            {searchOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-[#e5e5e5] bg-[var(--ro-offwhite)] text-[var(--ro-dark)]"
              >
                <div className="ro-container py-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <label htmlFor="ro-catalog-search" className="sr-only">
                      Search architectural styles, commercial spaces, and materials
                    </label>
                    <input
                      id="ro-catalog-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search timber architecture, flagship stores, iron gates, arched estate elements..."
                      className="w-full border border-[var(--ro-gray-300)] bg-white px-4 py-3 text-sm text-[var(--ro-dark)] placeholder:text-[var(--ro-gray-800)]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      className="shrink-0 bg-[var(--ro-dark)] px-5 py-3 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson)]"
                    >
                      Close Search
                    </button>
                  </div>

                  <div className="mt-5 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="font-mono-spec text-xs font-medium uppercase tracking-wider text-[var(--ro-crimson)]">
                        Work Sectors &amp; Spaces ({matchingSectors.length})
                      </p>
                      <div className="mt-2.5 grid gap-2">
                        {matchingSectors.map((sector) => (
                          <button
                            key={sector.slug}
                            type="button"
                            onClick={() => {
                              onSelectSearchItem(sector.title, "materials-showcase");
                              setSearchOpen(false);
                            }}
                            className="flex items-center justify-between border border-[#e0e0e0] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[var(--ro-crimson)]"
                          >
                            <span className="font-display-condensed text-base font-bold uppercase text-[var(--ro-dark)]">
                              {sector.title}
                            </span>
                            <span className="font-mono-spec text-xs uppercase text-[var(--ro-gray-800)]">
                              {sector.category}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono-spec text-xs font-medium uppercase tracking-wider text-[var(--ro-crimson)]">
                        Products &amp; Materials ({matchingMaterials.length})
                      </p>
                      <div className="mt-2.5 grid gap-2">
                        {matchingMaterials.map((item) => (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() => {
                              onSelectSearchItem(item.name, "materials-showcase");
                              setSearchOpen(false);
                            }}
                            className="flex items-center justify-between border border-[#e0e0e0] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[var(--ro-crimson)]"
                          >
                            <span className="font-display-condensed text-base font-bold uppercase text-[var(--ro-dark)]">
                              {item.name}
                            </span>
                            <span className="font-mono-spec text-xs uppercase text-[var(--ro-gray-800)]">
                              {item.categoryLabel}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ro-dark)] p-6 text-white lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-display-condensed text-xl font-extrabold uppercase tracking-[0.14em]">
                  Hariom Constructions
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="border border-white/30 px-3 py-1.5 font-mono-spec text-xs uppercase"
                >
                  Close
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-5">
                {[
                  { label: "Philosophy & Heritage", href: "#philosophy" },
                  { label: "Work Types & Sectors", href: "#work-types" },
                  { label: "Featured Structures", href: "#featured-projects" },
                  { label: "Materials & Fabrication", href: "#materials-showcase" },
                  { label: "Our Team (120+)", href: "#team-and-practice" },
                  { label: "Initiate Consultation", href: "#consultation" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display-condensed text-3xl font-bold uppercase tracking-wider text-white transition-colors hover:text-[var(--ro-crimson)]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <p className="font-mono-spec text-xs text-white/70">
              Established 2012 · First Milestone: Manipal University, Jaipur · 300+ Projects
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
