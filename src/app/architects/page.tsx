import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { ArchitectsShowcaseClient } from "@/components/ArchitectsShowcaseClient";

export const metadata: Metadata = {
  title: "Hari Om Construction Architects | Architects & Engineers | Hari Om Group",
  description:
    "Architecture, engineering, planning, blueprints, interiors, landscape, 3D visualization, and climate-responsive design delivered by 20+ Architects, 50+ Civil Engineers, and 50+ Interior Designers.",
};

export default function ArchitectsPage() {
  return (
    <MotionShell>
      <ArchitectsShowcaseClient />
    </MotionShell>
  );
}
