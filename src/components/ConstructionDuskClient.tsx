"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DIVISIONS,
  DUSK_ACTIVITIES,
  DUSK_GROUND_TEAMS,
  type GroundTeamSpec,
} from "@/lib/groupData";
import { TextReveal } from "@/components/TextReveal";

type TeamFilter = "All" | GroundTeamSpec["group"];

const TEAM_FILTERS: TeamFilter[] = [
  "All",
  "Workforce",
  "Supervision & Engineering",
  "MEP & Safety",
];

export function ConstructionDuskClient() {
  const [groupFilter, setGroupFilter] = useState<TeamFilter>("All");

  const visibleTeams =
    groupFilter === "All"
      ? DUSK_GROUND_TEAMS
      : DUSK_GROUND_TEAMS.filter((t) => t.group === groupFilter);

  return (
    <>
      {/* Division 03 Hero — The Dusk */}
      <section className="ro-dark-band relative overflow-hidden bg-[var(--ro-dark)] py-16 text-white lg:py-24">
        <img
          src="/images/dusk-construction-site.jpg"
          alt="The Dusk construction execution and engineering site at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141516] via-[#141516]/82 to-[#141516]/35" />

        <div className="ro-container relative z-10">
          <p className="inline-block border-l-2 border-[var(--ro-crimson)] pl-3 font-mono-spec text-xs uppercase tracking-[0.18em] text-white/90">
            {DIVISIONS.construction.code}
          </p>
          <TextReveal
            as="h1"
            mode="hero"
            text="The Dusk — Construction & On-Ground Execution"
            className="mt-4 max-w-4xl font-display-condensed text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 font-mono-spec text-xs uppercase tracking-[0.16em] text-[var(--ro-crimson)] sm:text-sm">
            {DIVISIONS.construction.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {DIVISIONS.construction.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact?tab=project"
              className="inline-flex min-h-[46px] items-center justify-center bg-[var(--ro-crimson)] px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--ro-crimson-bright)]"
            >
              Discuss Site Execution
            </Link>
            <a
              href="#teams"
              className="inline-flex min-h-[46px] items-center justify-center border border-white/45 px-7 py-3 font-display-condensed text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[var(--ro-dark)]"
            >
              Inspect On-Ground Workforce
            </a>
          </div>
        </div>
      </section>

      {/* 9 Main Execution Activities */}
      <section id="activities" className="bg-[var(--ro-offwhite)] py-14 lg:py-20">
        <div className="ro-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Ground Operations Scope
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Nine Execution & Site Management Capabilities"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl lg:text-5xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-[var(--ro-gray-800)]">
                The Dusk coordinates blueprints from Hari Om Construction Architects and
                materials from Hari Om Construction &amp; Material Suppliers into safe,
                disciplined physical builds.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
              {DUSK_ACTIVITIES.map((activity, idx) => (
                <div
                  key={activity}
                  className="ro-reveal-block border border-[#d9d9d9] bg-white p-5"
                >
                  <p className="font-mono-spec text-xs font-medium text-[var(--ro-crimson)]">
                    0{idx + 1}
                  </p>
                  <p className="mt-2 font-display-condensed text-lg font-bold uppercase tracking-wide text-[var(--ro-dark)]">
                    {activity}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8 On-Ground Teams Filterable Directory */}
      <section id="teams" className="ro-dark-band bg-[var(--ro-dark)] py-14 text-white lg:py-20">
        <div className="ro-container">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                On-Ground Teams &amp; Labour Force
              </p>
              <TextReveal
                as="h2"
                mode="scroll"
                text="Eight Coordinated Site Crews"
                className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {TEAM_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setGroupFilter(filter)}
                  className={`min-h-[40px] px-4 py-2 font-display-condensed text-sm font-bold uppercase tracking-wider transition-colors ${
                    groupFilter === filter
                      ? "bg-[var(--ro-crimson)] text-white"
                      : "border border-white/25 bg-[var(--ro-dark-offset)] text-white/80 hover:border-white hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTeams.map((team) => (
              <article
                key={team.role}
                className="ro-reveal-block flex flex-col justify-between border border-white/15 bg-[var(--ro-dark-offset)] p-6"
              >
                <div>
                  <span className="inline-block bg-[var(--ro-crimson)] px-2.5 py-1 font-mono-spec text-[10px] uppercase tracking-wider text-white">
                    {team.group}
                  </span>
                  <h3 className="mt-3 font-display-condensed text-2xl font-extrabold uppercase tracking-wide text-white">
                    {team.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {team.description}
                  </p>
                </div>
                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/75">
                  {team.responsibilities.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 bg-[var(--ro-crimson)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Parallel Input Coordination Callout */}
      <section className="bg-white py-14 lg:py-20">
        <div className="ro-container">
          <div className="grid items-center gap-8 border border-[#dcdcdc] bg-[var(--ro-offwhite)] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[var(--ro-crimson)]">
                Parallel Coordination Model
              </p>
              <h2 className="mt-2 font-display-condensed text-3xl font-extrabold uppercase tracking-wide text-[var(--ro-dark)] sm:text-4xl">
                Connected Directly to Design &amp; Material Divisions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ro-gray-800)] sm:text-base">
                The material and planning divisions work in parallel coordination with The Dusk —
                blueprints clarify site tolerances while cement, stone, blocks, steel, gates,
                windows, grills, and paving arrive synced to construction milestones.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/materials"
                className="border border-[var(--ro-dark)] bg-white px-5 py-3 font-display-condensed text-sm font-bold uppercase tracking-wider text-[var(--ro-dark)] hover:bg-[var(--ro-dark)] hover:text-white"
              >
                01 · Materials Division
              </Link>
              <Link
                href="/architects"
                className="bg-[var(--ro-crimson)] px-5 py-3 font-display-condensed text-sm font-bold uppercase tracking-wider text-white hover:bg-[var(--ro-crimson-bright)]"
              >
                02 · Architects &amp; Engineers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
