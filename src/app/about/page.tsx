import type { Metadata } from "next";
import Link from "next/link";
import { MotionShell } from "@/components/MotionShell";
import { TextReveal } from "@/components/TextReveal";
import {
  COMPLETE_SERVICES,
  GROUP_BRAND,
  LIFECYCLE_STAGES,
  ORDERED_DIVISIONS,
  PHILOSOPHY_PILLARS,
} from "@/lib/groupData";

export const metadata: Metadata = {
  title: "About Hari Om Group | Vision, Journey & Three Divisions",
  description:
    "Established in 2012 with first major milestone at Manipal University, Jaipur. Three independent divisions working together: Hari Om Construction & Material Suppliers, Hari Om Construction Architects, and The Dusk.",
};

export default function AboutPage() {
  return (
    <MotionShell>
      {/* Hero */}
      <section className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] py-16 text-white lg:py-24">
        <img
          src="/images/milestone-campus.jpg"
          alt="Manipal University Jaipur stone colonnade milestone"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141516] via-[#141516]/85 to-[#141516]/45" />

        <div className="ro-container relative z-10">
          <p className="inline-block border-l-2 border-[var(--ro-crimson)] pl-3 font-mono-spec text-xs uppercase tracking-[0.18em] text-white/90">
            About the Group · Est. {GROUP_BRAND.established}
          </p>
          <TextReveal
            as="h1"
            mode="hero"
            text="Hari Om Group — From Vision to Reality"
            className="mt-4 max-w-4xl font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {GROUP_BRAND.brandStatement}
          </p>
        </div>
      </section>

      {/* Achievements Strip */}
      <section className="border-b-2 border-[var(--ro-gray-300)] bg-[var(--ro-offwhite)] py-10">
        <div className="ro-container">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-[#d4d4d4]">
            {[
              { value: "2012", label: "Year of Establishment", note: "First milestone: Manipal University, Jaipur" },
              { value: "300+", label: "Projects Completed", note: "Residential, commercial & institutional" },
              { value: "₹2B+", label: "Project Value Executed", note: "Supplied in company introduction notes" },
              { value: "120+", label: "Core Professionals Noted", note: "20+ Architects · 50+ Engineers · 50+ Designers" },
            ].map((stat, idx) => (
              <div key={stat.label} className={idx === 0 ? "md:pr-6" : idx === 3 ? "md:pl-8" : "md:px-8"}>
                <p className="font-display-condensed text-4xl font-extrabold uppercase text-[var(--ro-crimson)] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[var(--ro-gray-800)]">{stat.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-[#d8d8d8] pt-4 font-mono-spec text-[11px] text-[var(--ro-gray-800)]">
            {GROUP_BRAND.dataNote}
          </p>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="border-b border-[#e2e2e2] pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Design Philosophy &amp; Brand Identity
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Four Guiding Principles Behind Every Structure"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="ro-reveal-block border border-[#dcdcdc] bg-[var(--ro-offwhite)] p-6"
              >
                <p className="font-mono-spec text-xs font-medium text-[var(--ro-crimson)]">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 font-display-condensed text-2xl font-bold uppercase text-[var(--ro-dark)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Three Companies Working Together */}
      <section className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <div className="border-b border-white/15 pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Integrated Project Delivery Ecosystem
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Three Companies. One Connected Workflow."
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
            />
            <p className="mt-2 max-w-2xl text-sm text-white/75">
              Material supply and architectural planning operate as parallel inputs supporting
              The Dusk — not a slow, siloed handoff chain.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-4">
            {LIFECYCLE_STAGES.map((item) => (
              <Link
                key={item.stage}
                href={item.href}
                className="group border border-white/15 bg-[var(--ro-dark-offset)] p-6 transition-colors hover:border-[var(--ro-crimson)]"
              >
                <p className="font-mono-spec text-xs text-[var(--ro-crimson)]">
                  Stage {item.stage}
                </p>
                <h3 className="mt-2 font-display-condensed text-2xl font-bold uppercase text-white group-hover:text-[var(--ro-crimson)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono-spec text-[11px] uppercase text-white/60">
                  {item.owner}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ORDERED_DIVISIONS.map((div) => (
              <Link
                key={div.slug}
                href={div.href}
                className="flex flex-col justify-between border border-white/20 bg-white/5 p-6 transition-colors hover:border-[var(--ro-crimson)] hover:bg-white/10"
              >
                <div>
                  <p className="font-mono-spec text-[11px] uppercase text-[var(--ro-crimson)]">
                    {div.code}
                  </p>
                  <p className="mt-2 font-display-condensed text-2xl font-extrabold uppercase text-white">
                    {div.companyName}
                  </p>
                  <p className="mt-2 text-sm text-white/75">{div.description}</p>
                </div>
                <span className="mt-4 font-display-condensed text-sm font-bold uppercase tracking-wider text-white underline underline-offset-4">
                  {div.ctaLabel}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Business Services Table */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="border-b border-[#d4d4d4] pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Complete Business Services
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Full Group Capabilities Matrix"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="mt-8 overflow-x-auto border border-[#d8d8d8] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[var(--ro-dark)] font-display-condensed text-base uppercase tracking-wider text-white">
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Services</th>
                  <th className="px-5 py-4">Primary Division</th>
                  <th className="px-5 py-4 text-right">Explore</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e4e4]">
                {COMPLETE_SERVICES.map((row) => (
                  <tr key={row.category} className="hover:bg-[var(--ro-offwhite)]">
                    <td className="px-5 py-4 font-display-condensed text-lg font-bold uppercase text-[var(--ro-dark)]">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 text-[var(--ro-gray-800)]">{row.services}</td>
                    <td className="px-5 py-4 font-mono-spec text-xs text-[var(--ro-dark)]">
                      {row.division}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={row.href}
                        className="font-display-condensed text-xs font-bold uppercase tracking-wider text-[var(--ro-crimson)] hover:underline"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </MotionShell>
  );
}
