"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import type { MaterialCategory, MaterialItemRecord } from "@/lib/types";
import { TextReveal } from "@/components/TextReveal";

interface MaterialCraftSpreadProps {
  materials: MaterialItemRecord[];
  selectedMaterials: string[];
  onToggleMaterial: (name: string) => void;
}

const MATERIAL_CATEGORIES: { value: MaterialCategory | "all"; label: string }[] = [
  { value: "all", label: "All Materials (10)" },
  { value: "masonry", label: "Masonry & Stone" },
  { value: "steel-iron", label: "Steel & Iron Fabrication" },
  { value: "specialty", label: "Specialty & Estate" },
];

export function MaterialCraftSpread({
  materials,
  selectedMaterials,
  onToggleMaterial,
}: MaterialCraftSpreadProps) {
  const [category, setCategory] = useState<MaterialCategory | "all">("all");

  const visibleMaterials =
    category === "all"
      ? materials
      : materials.filter((m) => m.category === category);

  return (
    <section
      id="materials"
      className="border-b border-[var(--gal-border)] bg-[var(--gal-white)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Studio Lotus style narrative & dual material plates */}
          <div className="lg:col-span-5">
            <div data-text-reveal>
              <p className="font-mono-spec text-xs text-[var(--gal-muted)]">
                Philosophy &amp; Material Craft
              </p>
              <TextReveal
                as="h2"
                text="Modern art joined with neo-classical heritage."
                className="font-display mt-2 text-3xl font-semibold leading-[1.06] text-[var(--gal-jet)] sm:text-4xl"
              />
              <TextReveal
                as="p"
                splitBy="block"
                text="Every creature inspires how we engineer durability. From quarried stone and masonry blocks to custom dusty and jet black iron fabrication, our materials are crafted to endure varied climates."
                className="mt-4 text-sm leading-relaxed text-[var(--gal-dusty)] sm:text-base"
              />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="overflow-hidden bg-[var(--gal-stone)]">
                <Image
                  src="/images/materials-craft.jpg"
                  alt="Sandstone masonry blocks and seasoned timber joinery"
                  width={700}
                  height={560}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden bg-[var(--gal-stone)]">
                <Image
                  src="/images/iron-fabrication.jpg"
                  alt="Dusty and jet black forged steel and wrought iron estate joinery"
                  width={700}
                  height={560}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right structured material catalog */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2 border-b border-[var(--gal-border)] pb-4">
              {MATERIAL_CATEGORIES.map((tab) => {
                const active = category === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setCategory(tab.value)}
                    aria-pressed={active}
                    className={`min-h-[40px] border px-3.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--gal-jet)] bg-[var(--gal-jet)] text-[var(--gal-bone)]"
                        : "border-[var(--gal-border)] bg-[var(--gal-bone)] text-[var(--gal-dusty)] hover:border-[var(--gal-jet)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[var(--gal-border)]">
              {visibleMaterials.map((item) => {
                const isSelected = selectedMaterials.includes(item.name);
                return (
                  <motion.div
                    key={item.slug}
                    layout
                    className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="max-w-xl">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <h3 className="font-display text-2xl font-semibold text-[var(--gal-jet)]">
                          {item.name}
                        </h3>
                        <span className="font-mono-spec text-[11px] text-[var(--gal-muted)]">
                          {item.categoryLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--gal-dusty)]">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleMaterial(item.name)}
                      aria-pressed={isSelected}
                      className={`min-h-[40px] shrink-0 border px-4 text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-[var(--gal-moss)] bg-[var(--gal-moss)] text-[var(--gal-bone)]"
                          : "border-[var(--gal-jet)] bg-transparent text-[var(--gal-jet)] hover:bg-[var(--gal-stone)]"
                      }`}
                    >
                      {isSelected ? "Spec Attached" : "Attach Spec"}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
