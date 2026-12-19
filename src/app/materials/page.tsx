import type { Metadata } from "next";
import { MotionShell } from "@/components/MotionShell";
import { MaterialsCatalogClient } from "@/components/MaterialsCatalogClient";

export const metadata: Metadata = {
  title: "Hari Om Construction & Material Suppliers | Hari Om Group",
  description:
    "Manufacturing, material development, procurement, inventory management, quality control, and supply of cement, blocks, stones, steel & iron, gates, windows, grills, and paving.",
};

export default function MaterialsPage() {
  return (
    <MotionShell>
      <MaterialsCatalogClient />
    </MotionShell>
  );
}
