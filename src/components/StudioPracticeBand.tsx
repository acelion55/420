"use client";

import Image from "next/image";
import type { TeamGroupRecord } from "@/lib/types";
import { TextReveal } from "@/components/TextReveal";

interface StudioPracticeBandProps {
  disciplines: TeamGroupRecord[];
}

export function StudioPracticeBand({ disciplines }: StudioPracticeBandProps) {
  return (
    <section
      id="practice"
      className="dark-band border-b border-[var(--gal-border-dark)] bg-[var(--gal-dusty)] py-14 text-[var(--gal-bone)] sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div data-text-reveal className="lg:col-span-5">
            <p className="font-mono-spec text-xs text-[#BEB9AF]">
              Practice &amp; Execution · Since 2012
            </p>
            <TextReveal
              as="h2"
              text="A studio that feels architecture and executes on site."
              className="font-display mt-2 text-3xl font-semibold leading-[1.05] text-[var(--gal-bone)] sm:text-4xl lg:text-5xl"
            />
            <TextReveal
              as="p"
              splitBy="block"
              text="From our first major milestone at Manipal University, Jaipur to over 300 completed projects exceeding ₹200 Crore in execution value, our architects, engineers, and site teams operate under one roof."
              className="mt-4 text-sm leading-relaxed text-[#D4D0C7] sm:text-base"
            />

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--gal-border-dark)] pt-6">
              <div>
                <dt className="text-[11px] text-[#BEB9AF]">Established</dt>
                <dd className="font-mono-spec mt-1 text-2xl font-medium">2012</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#BEB9AF]">Completed</dt>
                <dd
                  data-count="300"
                  data-suffix="+"
                  className="font-mono-spec mt-1 text-2xl font-medium"
                >
                  300+
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#BEB9AF]">Executed Value</dt>
                <dd className="font-mono-spec mt-1 text-2xl font-medium">
                  ₹<span data-count="200" data-from="40" data-suffix="+">200+</span> Cr
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden bg-[var(--gal-jet)]">
              <Image
                src="/images/team-studio.jpg"
                alt="Hariom Constructions architects and civil engineers reviewing drawings and stone samples"
                width={1200}
                height={675}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[var(--gal-border-dark)] pt-6 sm:grid-cols-2">
              {disciplines.map((group) => (
                <div key={group.role}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[var(--gal-bone)]">
                      {group.role}
                    </h3>
                    <span className="font-mono-spec text-sm text-[#BEB9AF]">
                      {group.countLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CFCBC2]">
                    {group.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
