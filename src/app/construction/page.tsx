import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { ConstructionDuskClient } from "@/components/ConstructionDuskClient";

export const metadata: Metadata = {
  title: "The Dusk | Construction & On-Ground Labour | Hari Om Group",
  description:
    "The Dusk handles building execution, site management, machinery, plumbing, electrical, fire safety, health & safety, and skilled construction labour.",
};

export default function ConstructionPage() {
  return (
    <MotionShell>
      <ConstructionDuskClient />
    </MotionShell>
  );
}
