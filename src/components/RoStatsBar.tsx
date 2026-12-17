"use client";

interface StatSpec {
  target: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

const STATS: StatSpec[] = [
  {
    target: 2012,
    suffix: "",
    label: "Established",
    sublabel: "First Milestone: Manipal University, Jaipur",
  },
  {
    target: 300,
    suffix: "+",
    label: "Projects Completed",
    sublabel: "Residential mansions to commercial landmarks",
  },
  {
    target: 200,
    prefix: "₹",
    suffix: "+ Cr",
    label: "Over ₹2 Billion Executed",
    sublabel: "Sustained execution across climates & regions",
  },
  {
    target: 120,
    suffix: "+",
    label: "In-House Core Team",
    sublabel: "20+ Architects · 50+ Engineers · 50+ Designers",
  },
];

export function RoStatsBar() {
  return (
    <section
      aria-label="Hariom Constructions key track record metrics"
      className="border-b-2 border-[var(--ro-gray-300)] bg-[var(--ro-offwhite)] py-9 text-[var(--ro-dark)]"
    >
      <div className="ro-container">
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-[#d8d8d8]">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col justify-between ${
                idx === 0 ? "md:pr-6" : idx === STATS.length - 1 ? "md:pl-8" : "md:px-8"
              }`}
            >
              <div className="flex items-baseline gap-1 font-display-condensed text-4xl font-extrabold uppercase tracking-wide text-[var(--ro-crimson)] sm:text-5xl">
                {stat.prefix ? <span>{stat.prefix}</span> : null}
                <span
                  className="ro-stat-number font-mono-spec"
                  data-target={stat.target}
                >
                  {stat.target}
                </span>
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </div>
              <p className="mt-2 font-display-condensed text-lg font-bold uppercase tracking-wider text-[var(--ro-dark)]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-snug text-[var(--ro-gray-800)]">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
