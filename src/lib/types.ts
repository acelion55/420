export type WorkCategory = "architectural" | "commercial";
export type MaterialCategory = "masonry" | "steel-iron" | "specialty";

export type InquiryProjectType =
  | "Residential Mansion"
  | "Commercial & Retail"
  | "Hospitality & Entertainment"
  | "Institutional Campus"
  | "Materials & Iron Fabrication";

export interface WorkSectorRecord {
  slug: string;
  title: string;
  category: WorkCategory;
  summary: string;
  climateAdaptation: string;
  structuralFocus: string;
  featuredOrder: number;
}

export interface MaterialItemRecord {
  slug: string;
  name: string;
  category: MaterialCategory;
  categoryLabel: string;
  description: string;
  applications: string[];
  customizable: boolean;
}

export interface TeamGroupRecord {
  role: string;
  countLabel: string;
  description: string;
}

export interface CatalogResponse {
  company: {
    name: string;
    tagline: string;
    established: number;
    firstMilestone: string;
    projectsCompleted: string;
    executionValue: string;
    executionValueAlt: string;
  };
  workSectors: WorkSectorRecord[];
  materials: MaterialItemRecord[];
  teamDisciplines: TeamGroupRecord[];
  database: {
    connected: boolean;
    mode: "mongodb" | "fallback";
    uriConfigured: boolean;
    lastError: string | null;
  };
}

export const COMPANY_MILESTONES = {
  name: "Hariom Constructions",
  tagline: "Building the Future with Nature — Landing Your Imagination on the Earth",
  established: 2012,
  firstMilestone: "Manipal University, Jaipur",
  projectsCompleted: "300+",
  executionValue: "₹200+ Crore",
  executionValueAlt: "Over ₹2 Billion",
} as const;

export const FALLBACK_WORK_SECTORS: WorkSectorRecord[] = [
  {
    slug: "timber-architecture",
    title: "Timber Architecture",
    category: "architectural",
    summary:
      "Long-span seasoned timber trusses, shaded overhangs, and breathable joinery engineered for thermal comfort.",
    climateAdaptation:
      "Passive shading and natural cross-ventilation calibrated to regional heat and monsoon cycles.",
    structuralFocus:
      "Kiln-seasoned structural hardwoods paired with concealed steel flitch plates.",
    featuredOrder: 1,
  },
  {
    slug: "modular-architecture",
    title: "Modular Architecture",
    category: "architectural",
    summary:
      "Precision pre-engineered structural bays that shorten on-site erection timelines while reducing material waste.",
    climateAdaptation:
      "Low-disturbance site assembly preserving surrounding topsoil and root zones.",
    structuralFocus:
      "Repeatable steel-and-stone grid modules engineered for future expansion.",
    featuredOrder: 2,
  },
  {
    slug: "parametric-architecture",
    title: "Parametric Architecture",
    category: "architectural",
    summary:
      "Algorithmically tuned facades, curved canopies, and solar-responsive louvers tailored to site sun paths.",
    climateAdaptation:
      "Geometry derived from local wind direction and peak summer solar angles.",
    structuralFocus:
      "CNC-cut metal ribs and custom-cast stone panels built to millimeter tolerances.",
    featuredOrder: 3,
  },
  {
    slug: "retail-architecture",
    title: "Retail Architecture",
    category: "architectural",
    summary:
      "High-footfall commercial environments designed around clear circulation, natural daylighting, and durable stone finishes.",
    climateAdaptation:
      "High-efficiency envelope glazing and thermal mass walls that reduce daytime cooling loads.",
    structuralFocus:
      "Column-free display spans with integrated MEP and acoustic ceilings.",
    featuredOrder: 4,
  },
  {
    slug: "interior-architecture",
    title: "Interior Architecture",
    category: "architectural",
    summary:
      "Spatial planning, custom millwork, carved stone surfaces, and acoustic detailing unified with the building shell.",
    climateAdaptation:
      "Low-VOC lime plasters, natural stone cooling floors, and daylight-first room orientation.",
    structuralFocus:
      "Full fit-out execution from structural partitions to bespoke iron hardware.",
    featuredOrder: 5,
  },
  {
    slug: "landscape-architecture",
    title: "Landscape Architecture",
    category: "architectural",
    summary:
      "Courtyards, rainwater harvesting swales, and native plantings that anchor structures gently into local terrain.",
    climateAdaptation:
      "Drought-resilient native flora and permeable stone paving to recharge groundwater.",
    structuralFocus:
      "Retaining stone walls, shaded pergolas, and stepped amphitheater grading.",
    featuredOrder: 6,
  },
  {
    slug: "fashion-houses",
    title: "Fashion Houses",
    category: "commercial",
    summary:
      "Atelier-grade workrooms paired with private client salons finished in lime plaster, stone, and blackened steel.",
    climateAdaptation:
      "North-lit studio bays delivering consistent natural color rendering throughout the day.",
    structuralFocus:
      "Quiet acoustic separation between garment production floors and fitting suites.",
    featuredOrder: 7,
  },
  {
    slug: "design-studios",
    title: "Design Studios",
    category: "commercial",
    summary:
      "Open-span collaborative studios built around natural light, raw material palettes, and flexible partition grids.",
    climateAdaptation:
      "High-ceiling clerestory windows exhausting warm air naturally.",
    structuralFocus:
      "Exposed steel and timber structural bays with concealed floor utility channels.",
    featuredOrder: 8,
  },
  {
    slug: "showrooms",
    title: "Showrooms",
    category: "commercial",
    summary:
      "Wide-frontage display halls engineered for unobstructed sightlines, heavy floor loads, and crisp lighting.",
    climateAdaptation:
      "Deep recessed entrance colonnades shielding glass facades from direct glare.",
    structuralFocus:
      "Reinforced slab-on-grade foundations and structural steel portal frames.",
    featuredOrder: 9,
  },
  {
    slug: "flagship-stores",
    title: "Flagship Stores",
    category: "commercial",
    summary:
      "Signature street-facing commercial landmarks uniting classical arch proportions with contemporary facade craft.",
    climateAdaptation:
      "Double-skin perforated stone and iron screens moderating facade heat gain.",
    structuralFocus:
      "Custom facade stone cladding and precision-welded dusty black storefront glazing.",
    featuredOrder: 10,
  },
  {
    slug: "malls",
    title: "Malls",
    category: "commercial",
    summary:
      "Multi-level retail destinations engineered for heavy public circulation, fire-rated cores, and intuitive wayfinding.",
    climateAdaptation:
      "Shaded central atriums and reflective roof assemblies reducing urban heat island load.",
    structuralFocus:
      "Post-tensioned concrete slabs, deep basements, and high-capacity vertical transit cores.",
    featuredOrder: 11,
  },
  {
    slug: "hospitality-architecture",
    title: "Hospitality Architecture",
    category: "commercial",
    summary:
      "Resorts, boutique hotels, and heritage estates designed for quiet guest privacy and enduring material patina.",
    climateAdaptation:
      "Verandahs, courtyards, and thick masonry walls modeled on proven desert and regional vernacular.",
    structuralFocus:
      "Acoustic suite isolation, landscaped pools, and central utility plant rooms.",
    featuredOrder: 12,
  },
  {
    slug: "entertainment-venues",
    title: "Entertainment Venues",
    category: "commercial",
    summary:
      "Auditoriums, cultural halls, and multi-purpose gathering venues engineered for clear sightlines and sound isolation.",
    climateAdaptation:
      "Zoned high-efficiency ventilation scaled dynamically to occupancy.",
    structuralFocus:
      "Long-span roof trusses and isolated acoustic wall assemblies.",
    featuredOrder: 13,
  },
];

export const FALLBACK_MATERIALS: MaterialItemRecord[] = [
  {
    slug: "cement",
    name: "Cement",
    category: "masonry",
    categoryLabel: "Masonry & Stone",
    description:
      "Graded structural and masonry cement tested for compressive strength, sulphate resistance, and reliable curing across arid and humid sites.",
    applications: ["Structural foundations", "Reinforced columns", "Lime-cement mortar"],
    customizable: false,
  },
  {
    slug: "blocks",
    name: "Blocks",
    category: "masonry",
    categoryLabel: "Masonry & Stone",
    description:
      "Precision-molded solid concrete and insulating masonry blocks providing uniform coursing, thermal mass, and fast wall erection.",
    applications: ["Load-bearing walls", "Acoustic partitions", "Boundary enclosures"],
    customizable: true,
  },
  {
    slug: "stone",
    name: "Stone",
    category: "masonry",
    categoryLabel: "Masonry & Stone",
    description:
      "Quarried sandstone, granite, and limestone cut to project dimensions for structural plinths, colonnades, and weathered exterior cladding.",
    applications: ["Plinth masonry", "Carved arches", "Courtyard paving"],
    customizable: true,
  },
  {
    slug: "gates",
    name: "Gates",
    category: "steel-iron",
    categoryLabel: "Steel & Iron Fabrication",
    description:
      "Heavy-gauge forged and fabricated estate gates finished in dusty black or matte jet black anti-corrosive coatings.",
    applications: ["Mansion entrances", "Campus perimeters", "Automated driveway portals"],
    customizable: true,
  },
  {
    slug: "windows",
    name: "Windows",
    category: "steel-iron",
    categoryLabel: "Steel & Iron Fabrication",
    description:
      "Slim-profile steel and iron casement frames built to hold double-glazed units while preserving crisp classical sightlines.",
    applications: ["Double-height pavilions", "Heritage restorations", "Commercial facades"],
    customizable: true,
  },
  {
    slug: "grills",
    name: "Grills",
    category: "steel-iron",
    categoryLabel: "Steel & Iron Fabrication",
    description:
      "Protective architectural grills combining geometric security bars with ventilation-friendly spacing for residential and institutional openings.",
    applications: ["Perimeter security", "Courtyard screens", "Ventilation louvers"],
    customizable: true,
  },
  {
    slug: "railings",
    name: "Railings",
    category: "steel-iron",
    categoryLabel: "Steel & Iron Fabrication",
    description:
      "Welded mild-steel and wrought-iron stair balustrades, terrace guards, and atrium handrails engineered for rigidity and clean joins.",
    applications: ["Grand staircases", "Terrace parapets", "Mall & campus atriums"],
    customizable: true,
  },
  {
    slug: "custom-iron-products",
    name: "Custom Iron Products",
    category: "steel-iron",
    categoryLabel: "Steel & Iron Fabrication",
    description:
      "Shop-fabricated iron brackets, structural pergolas, canopy trusses, and hardware built directly from architectural shop drawings.",
    applications: ["Timber-iron connectors", "Facade fins", "Bespoke estate hardware"],
    customizable: true,
  },
  {
    slug: "arched-estate-elements",
    name: "Arched Estate Elements",
    category: "specialty",
    categoryLabel: "Specialty & Estate",
    description:
      "Pre-formed and site-fitted neo-classical stone and reinforced arch profiles crafted for estate colonnades, porticos, and courtyard arcades.",
    applications: ["Mansion porticos", "University walkways", "Hospitality verandas"],
    customizable: true,
  },
  {
    slug: "custom-designed-project-materials",
    name: "Custom-Designed Project Materials",
    category: "specialty",
    categoryLabel: "Specialty & Estate",
    description:
      "Project-specific stone carvings, parametric facade panels, and hybrid stone-iron assemblies engineered exclusively for singular builds.",
    applications: ["Flagship retail facades", "Signature institutional entries", "Estate monuments"],
    customizable: true,
  },
];

export const FALLBACK_TEAM: TeamGroupRecord[] = [
  {
    role: "Architects",
    countLabel: "20+",
    description:
      "Neo-classical, timber, and parametric design leads shaping site-responsive masterplans.",
  },
  {
    role: "Civil Engineers",
    countLabel: "50+",
    description:
      "Structural and site execution engineers managing foundations, concrete quality, and schedule discipline.",
  },
  {
    role: "Interior Designers",
    countLabel: "50+",
    description:
      "Spatial planners and surface specialists aligning interiors with natural light and craft.",
  },
  {
    role: "Specialists & Craft Crew",
    countLabel: "Multidisciplinary",
    description:
      "Landscape Architects, 3D Visualizers, Material Specialists, and Skilled Civil Helpers.",
  },
];
