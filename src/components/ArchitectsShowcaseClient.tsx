"use client";

import Link from "next/link";
import {
  ARCHITECTURAL_SPECIALIZATIONS,
  ARCHITECT_TEAMS,
  CLIMATE_SOLUTIONS,
  COMMERCIAL_SPACES,
  DIVISIONS,
  GROUP_BRAND,
} from "@/lib/groupData";
import { TextReveal } from "@/components/TextReveal";

export function ArchitectsShowcaseClient() {
  return (
    <>
      {/* Division 02 Hero */}
      <section className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] py-16 text-white lg:py-24">
        <img
          src="/images/team-studio.jpg"
          alt="Hari Om Construction Architects design studio and engineers"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141516] via-[#141516]/85 to-[#141516]/45" />

        <div className="ro-container relative z-10">
          <p className="inline-block border-l-2 border-[var(--ro-crimson)] pl-3 font-mono-spec text-xs uppercase tracking-[0.18em] text-white/90">
            {DIVISIONS.architects.code}
          </p>
          <TextReveal
            as="h1"
            mode="hero"
            text={DIVISIONS.architects.companyName}
            className="mt-4 max-w-4xl font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 font-mono-spec text-xs uppercase tracking-[0.16em] text-[var(--ro-crimson)] sm:text-sm">
            {DIVISIONS.architects.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {DIVISIONS.architects.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact?tab=project"
              className="inline-flex min-h-[46px] items-center justify-center bg-[var(--ro-crimson)] px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson-bright)]"
            >
              Consult Architects &amp; Engineers
            </Link>
            <a
              href="#teams"
              className="inline-flex min-h-[46px] items-center justify-center border border-white/45 px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[var(--ro-dark)]"
            >
              Meet Professional Teams
            </a>
          </div>
        </div>
      </section>

      {/* Main Planning Activities */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="border-b border-[#d4d4d4] pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Main Planning &amp; Design Activities
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="From Project Ideas to Technical Blueprints"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.architects.activities.map((activity, idx) => (
              <div
                key={activity}
                className="ro-reveal-block border border-[#d8d8d8] bg-white p-5"
              >
                <p className="font-mono-spec text-xs text-[var(--ro-crimson)]">
                  0{idx + 1}
                </p>
                <p className="mt-2 font-display-condensed text-xl font-bold uppercase tracking-wide text-[var(--ro-dark)]">
                  {activity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Professional Teams */}
      <section id="teams" className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e2e2e2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Professional Teams
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Architects, Civil Engineers & Specialist Designers"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--ro-gray-800)]">
              {GROUP_BRAND.dataNote}
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHITECT_TEAMS.map((team) => (
              <article
                key={team.role}
                className="ro-reveal-block flex flex-col justify-between border border-[#dcdcdc] bg-[var(--ro-offwhite)] p-6"
              >
                <div>
                  <span className="inline-block bg-[var(--ro-dark)] px-2.5 py-1 font-mono-spec text-[11px] uppercase tracking-wider text-white">
                    {team.countNote}
                  </span>
                  <h3 className="mt-4 font-display-condensed text-2xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)]">
                    {team.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                    {team.focus}
                  </p>
                </div>
                <ul className="mt-5 space-y-1.5 border-t border-[#d8d8d8] pt-4 text-xs text-[var(--ro-dark)]">
                  {team.deliverables.map((del) => (
                    <li key={del} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 bg-[var(--ro-crimson)]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Specializations */}
      <section id="specializations" className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <div className="border-b border-white/15 pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Architectural Specializations
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Seven Core Architectural Disciplines"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHITECTURAL_SPECIALIZATIONS.map((spec) => (
              <article
                key={spec.slug}
                className="group relative flex min-h-[290px] flex-col justify-end overflow-hidden border border-white/15 bg-[var(--ro-dark-offset)] p-6"
              >
                <img
                  src={spec.image}
                  alt={spec.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141516] via-[#141516]/80 to-[#141516]/25" />
                <div className="relative z-10">
                  <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[var(--ro-crimson)]">
                    {spec.work}
                  </p>
                  <h3 className="mt-1 font-display-condensed text-2xl font-extrabold uppercase tracking-wide text-white">
                    {spec.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{spec.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Commercial Spaces */}
      <section className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="border-b border-[#d4d4d4] pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Specialized Commercial Spaces
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Fashion Houses, Studios, Flagships, Malls & Venues"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_SPACES.map((space) => (
              <article
                key={space.title}
                className="overflow-hidden border border-[#d8d8d8] bg-white"
              >
                <div className="h-44 overflow-hidden bg-[var(--ro-dark)]">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono-spec text-[10px] uppercase tracking-wider text-[var(--ro-crimson)]">
                    {space.category}
                  </p>
                  <h3 className="mt-1 font-display-condensed text-2xl font-bold uppercase text-[var(--ro-dark)]">
                    {space.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                    {space.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Weather & Climate-Based Architectural Solutions */}
      <section id="climate" className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="border-b border-[#e2e2e2] pb-6">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
              Design Approach Categories · Climate-Responsive Architecture
            </p>
            <TextReveal
              as="h2"
              mode="scroll"
              text="Weather & Climate-Based Architectural Solutions"
              className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
            />
            <p className="mt-2 max-w-2xl text-sm text-[var(--ro-gray-800)]">
              Design categories grounded in Hari Om Group&apos;s philosophy of learning from nature
              and geographical conditions rather than rigid one-size-fits-all templates.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLIMATE_SOLUTIONS.map((climate) => (
              <article
                key={climate.title}
                className="flex flex-col border border-[#dcdcdc] bg-[var(--ro-offwhite)]"
              >
                <div className="h-44 overflow-hidden bg-[var(--ro-dark)]">
                  <img
                    src={climate.image}
                    alt={climate.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display-condensed text-xl font-extrabold uppercase text-[var(--ro-dark)]">
                    {climate.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ro-gray-800)]">
                    {climate.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[var(--ro-dark)]">
                    {climate.strategies.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 bg-[var(--ro-crimson)]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Switch to sibling divisions */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e2e2] pt-8">
            <p className="text-sm text-[var(--ro-gray-800)]">
              Explore the other two independent divisions in the Hari Om Group ecosystem:
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/materials"
                className="border border-[var(--ro-dark)] px-5 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-dark)] hover:bg-[var(--ro-dark)] hover:text-white"
              >
                01 · Materials Division
              </Link>
              <Link
                href="/construction"
                className="bg-[var(--ro-crimson)] px-5 py-2.5 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson-bright)]"
              >
                03 · The Dusk Construction
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
