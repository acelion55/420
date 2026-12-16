import {
  COMPANY_MILESTONES,
  FALLBACK_MATERIALS,
  FALLBACK_TEAM,
  FALLBACK_WORK_SECTORS,
  type CatalogResponse,
} from "@/lib/types";

export function getPublicApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
}

function getServerApiBaseUrl(): string {
  return (
    process.env.API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://127.0.0.1:5000"
  );
}

export async function fetchCatalogServer(): Promise<CatalogResponse> {
  const baseUrl = getServerApiBaseUrl();
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    const response = await fetch(`${baseUrl}/api/catalog`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (response.ok) {
      return (await response.json()) as CatalogResponse;
    }
  } catch {
    // Fall back cleanly if the backend server is not yet started during SSR/build
  }

  return {
    company: COMPANY_MILESTONES,
    workSectors: FALLBACK_WORK_SECTORS,
    materials: FALLBACK_MATERIALS,
    teamDisciplines: FALLBACK_TEAM,
    database: {
      connected: false,
      mode: "fallback",
      uriConfigured: false,
      lastError: "Backend API unreachable from SSR; displaying cached catalog",
    },
  };
}
