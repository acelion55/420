import { fetchCatalogServer } from "@/lib/api";
import { HariomClientExperience } from "@/components/HariomClientExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const catalog = await fetchCatalogServer();

  return (
    <HariomClientExperience
      workSectors={catalog.workSectors}
      materials={catalog.materials}
      teamDisciplines={catalog.teamDisciplines}
      databaseMode={catalog.database.mode}
    />
  );
}
