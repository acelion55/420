export type DivisionSlug = "materials" | "architects" | "construction";

export interface DivisionMeta {
  slug: DivisionSlug;
  code: string;
  shortNavLabel: string;
  navSubtitle: string;
  companyName: string;
  tagline: string;
  roleSummary: string;
  description: string;
  href: string;
  accentLabel: string;
  themeSurface: "light" | "stone" | "dark";
  heroImage: string;
  activities: string[];
  teamOrProductLabel: string;
  ctaLabel: string;
}

export const GROUP_BRAND = {
  parentName: "Hari Om Group",
  headline: "From Vision to Reality.",
  pillarsLine: "Design. Develop. Supply. Build.",
  subline: "Three divisions. One vision.",
  brandStatement:
    "We believe great architecture begins with understanding nature, respecting heritage and embracing innovation. Through thoughtful planning, material development and precise construction, we transform ambitious ideas into enduring spaces.",
  ecosystemSummary:
    "An integrated architecture, material development and construction ecosystem bringing together creative thinking, technical expertise and on-ground execution.",
  established: "2012",
  projectsCompleted: "300+",
  executionValue: "₹2B+",
  executionValueDetail: "Over ₹2 Billion (₹200+ Crore) project value executed",
  firstMilestone: "Manipal University, Jaipur",
  architectsCount: "20+",
  civilEngineersCount: "50+",
  interiorDesignersCount: "50+",
  dataNote:
    "Figures reflect company-supplied introduction notes (established 2012, 300+ projects, ₹2B+ value, 20+ architects, 50+ civil engineers, 50+ interior designers). Confirm final figures before publication.",
} as const;

export const DIVISIONS: Record<DivisionSlug, DivisionMeta> = {
  materials: {
    slug: "materials",
    code: "Company 01 · Material Division",
    shortNavLabel: "Materials",
    navSubtitle: "Hari Om Construction & Material Suppliers",
    companyName: "Hari Om Construction & Material Suppliers",
    tagline: "Manufacturing | Material Development | Supply | Material Management",
    roleSummary: "Develop & Supply",
    description:
      "Primarily focused on developing, manufacturing, managing, and supplying construction materials to The Dusk — ensuring every construction site receives dependable materials, custom architectural products, and coordinated resources on schedule.",
    href: "/materials",
    accentLabel: "Material Capability",
    themeSurface: "stone",
    heroImage: "/images/materials-craft.jpg",
    activities: [
      "Manufacturing construction materials",
      "Developing architectural and building materials",
      "Material procurement and supply",
      "Material inventory and management",
      "Quality control of materials",
      "Supplying materials to The Dusk",
    ],
    teamOrProductLabel: "Products & Materials",
    ctaLabel: "Explore Materials Division",
  },
  architects: {
    slug: "architects",
    code: "Company 02 · Architecture & Planning Division",
    shortNavLabel: "Architects & Engineers",
    navSubtitle: "Hari Om Construction Architects",
    companyName: "Hari Om Construction Architects",
    tagline: "Architecture | Engineering | Planning | Design",
    roleSummary: "Plan & Design",
    description:
      "Transforms project ideas into architectural and technical plans. Prepares the blueprints, structural drawings, 3D visualizations, and execution roadmaps required by The Dusk to build with clarity and precision.",
    href: "/architects",
    accentLabel: "Design Capability",
    themeSurface: "light",
    heroImage: "/images/team-studio.jpg",
    activities: [
      "Architectural blueprints and drawings",
      "Building planning and layouts",
      "Structural and engineering planning",
      "Interior design",
      "Landscape architecture",
      "Roadmaps and project planning",
      "3D architectural visualization",
      "Technical design and coordination",
    ],
    teamOrProductLabel: "Professional Teams",
    ctaLabel: "Explore Architects & Engineers",
  },
  construction: {
    slug: "construction",
    code: "Company 03 · Execution Division",
    shortNavLabel: "Construction & Labour",
    navSubtitle: "The Dusk · Site Execution",
    companyName: "The Dusk",
    tagline: "Construction | Implementation | Ground Operations",
    roleSummary: "Execute & Build",
    description:
      "Turns the designs, technical plans, and materials supplied by the other two companies into completed physical structures — managing ground operations, machinery, MEP systems, safety compliance, and construction workforce teams.",
    href: "/construction",
    accentLabel: "Execution Capability",
    themeSurface: "dark",
    heroImage: "/images/dusk-construction-site.jpg",
    activities: [
      "Building and construction execution",
      "Site management and supervision",
      "Project management",
      "Structural construction",
      "Plumbing and electrical installations",
      "Fire safety systems",
      "Machinery and equipment operations",
      "Workforce and labour management",
      "Construction quality and safety management",
    ],
    teamOrProductLabel: "On-Ground Teams",
    ctaLabel: "Explore The Dusk Execution",
  },
};

export const ORDERED_DIVISIONS: DivisionMeta[] = [
  DIVISIONS.materials,
  DIVISIONS.architects,
  DIVISIONS.construction,
];

export interface MaterialProductSpec {
  id: string;
  name: string;
  category: "Masonry & Base" | "Steel & Iron" | "Site & Paving" | "Custom Architectural";
  summary: string;
  supplyNote: string;
  keyUses: string[];
  image: string;
  darkCard?: boolean;
}

export const MATERIAL_PRODUCTS: MaterialProductSpec[] = [
  {
    id: "cement",
    name: "Cement",
    category: "Masonry & Base",
    summary:
      "Structural and finishing cement grades managed for strength consistency across foundations, columns, slabs, and plasterwork.",
    supplyNote: "Batch-tracked procurement and moisture-controlled site staging.",
    keyUses: ["Structural RCC foundations", "Columns & slab casting", "Plaster & mortar mixes"],
    image: "/images/materials-craft.jpg",
  },
  {
    id: "blocks",
    name: "Blocks",
    category: "Masonry & Base",
    summary:
      "Precision building blocks engineered for dimensional accuracy, faster wall erection, and improved thermal insulation.",
    supplyNote: "Graded lot quality checks before dispatch to The Dusk.",
    keyUses: ["Load-bearing wall courses", "Partition enclosures", "Thermal-buffer facades"],
    image: "/images/materials-craft.jpg",
  },
  {
    id: "stones",
    name: "Stones",
    category: "Masonry & Base",
    summary:
      "Natural and dressed architectural stones supporting timeless neo-classical elevations, colonnades, cladding, and plinths.",
    supplyNote: "Selected for weathering performance across regional climates.",
    keyUses: ["Heritage stone cladding", "Colonnades & plinths", "Courtyard flooring"],
    image: "/images/courtyard-arches.jpg",
  },
  {
    id: "steel-iron",
    name: "Steel & Iron Products",
    category: "Steel & Iron",
    summary:
      "Structural steel members, reinforcement systems, and custom ironwork finished in signature dusty and jet-black architectural coatings.",
    supplyNote: "Mill-spec verification, weld inspection, and anti-corrosion treatment.",
    keyUses: ["Reinforcement & framing", "Canopies & long-span trusses", "Architectural brackets"],
    image: "/images/iron-fabrication.jpg",
    darkCard: true,
  },
  {
    id: "gates",
    name: "Gates",
    category: "Steel & Iron",
    summary:
      "Custom estate and commercial entrance gates forged to pair high perimeter security with classical symmetry and dark iron contrast.",
    supplyNote: "Fabricated to architectural elevation drawings before site handover.",
    keyUses: ["Residential mansion entries", "Institutional campuses", "Commercial driveways"],
    image: "/images/iron-fabrication.jpg",
    darkCard: true,
  },
  {
    id: "windows",
    name: "Windows",
    category: "Steel & Iron",
    summary:
      "Slender iron and steel window frames built to admit deep daylight, resist wind load, and preserve heritage proportions.",
    supplyNote: "Pre-fitted frames coordinated directly with masonry opening sizes.",
    keyUses: ["Arched estate bays", "Double-height atriums", "Studio north-light walls"],
    image: "/images/iron-fabrication.jpg",
    darkCard: true,
  },
  {
    id: "grills",
    name: "Grills",
    category: "Steel & Iron",
    summary:
      "Architectural safety grills, balcony guards, and ornamental railings crafted for durability, clean sightlines, and ventilation.",
    supplyNote: "Custom geometric patterns matching interior & facade rhythms.",
    keyUses: ["Window protection", "Balcony & stair railings", "Ventilated facade screens"],
    image: "/images/iron-fabrication.jpg",
    darkCard: true,
  },
  {
    id: "paving",
    name: "Paving Materials",
    category: "Site & Paving",
    summary:
      "Heavy-duty outdoor paving stones, cobbles, and interlocking surfaces engineered for drainage, foot traffic, and driveway loads.",
    supplyNote: "Coordinated with landscape architects for permeable water runoff.",
    keyUses: ["Courtyards & plazas", "Estate driveways", "Pedestrian walkways"],
    image: "/images/milestone-campus.jpg",
  },
  {
    id: "other-architectural",
    name: "Other Architectural & Construction Products",
    category: "Custom Architectural",
    summary:
      "Arched estate elements, custom keystones, bespoke trim pieces, and project-specific building components developed alongside architects.",
    supplyNote: "Prototype-reviewed and scheduled directly against site milestones.",
    keyUses: ["Arched estate elements", "Custom facade trim", "Specialty project hardware"],
    image: "/images/courtyard-arches.jpg",
  },
];

export const MATERIAL_WORKFLOW_STEPS = [
  {
    title: "Develop & Specify",
    detail: "Review architectural drawings from Hari Om Construction Architects to define material specs, finishes, and structural grades.",
  },
  {
    title: "Manufacture & Procure",
    detail: "Produce core materials and custom architectural iron/stone items while managing dependable external procurement channels.",
  },
  {
    title: "Quality Control",
    detail: "Inspect dimensions, strength grades, surface finishes, and weather resistance before materials leave storage.",
  },
  {
    title: "Inventory & Supply to The Dusk",
    detail: "Coordinate phased dispatches and inventory tracking so site execution runs continuously without shortages or excess waste.",
  },
];

export interface ProfessionalTeamSpec {
  role: string;
  countNote: string;
  focus: string;
  deliverables: string[];
}

export const ARCHITECT_TEAMS: ProfessionalTeamSpec[] = [
  {
    role: "Architects",
    countNote: "20+ noted",
    focus: "Lead concept formation, neo-classical & modern art integration, spatial layouts, and blueprint packages.",
    deliverables: ["Architectural blueprints", "Site master plans", "Facade & elevation drawings"],
  },
  {
    role: "Civil Engineers",
    countNote: "50+ noted",
    focus: "Translate architectural concepts into safe, buildable structural frameworks tuned to soil and climate conditions.",
    deliverables: ["Structural calculations", "Foundation & framing plans", "Technical coordination"],
  },
  {
    role: "Interior Designers",
    countNote: "50+ noted",
    focus: "Shape functional and aesthetic interiors across mansions, retail flagships, studios, and hospitality venues.",
    deliverables: ["Interior layouts", "Lighting & finish schedules", "Custom millwork details"],
  },
  {
    role: "Landscape Architects",
    countNote: "Specialist team",
    focus: "Integrate outdoor courtyards, water channels, paving, and native plantings directly into the built environment.",
    deliverables: ["Landscape planning", "Outdoor paving layouts", "Site drainage concepts"],
  },
  {
    role: "3D Visualizers",
    countNote: "Specialist team",
    focus: "Produce realistic architectural renders and walkthrough views so clients verify proportions before ground execution.",
    deliverables: ["Exterior & interior renders", "Material lighting previews", "Stakeholder presentations"],
  },
  {
    role: "Material Specialists",
    countNote: "Specialist team",
    focus: "Bridge design intent with Hari Om Construction & Material Suppliers for stone, masonry, steel, and custom craft.",
    deliverables: ["Finish specifications", "Custom product briefs", "Weather-durability checks"],
  },
];

export interface ArchitecturalSpecialization {
  slug: string;
  title: string;
  work: string;
  detail: string;
  image: string;
}

export const ARCHITECTURAL_SPECIALIZATIONS: ArchitecturalSpecialization[] = [
  {
    slug: "timber-architecture",
    title: "Timber Architecture",
    work: "Timber-based architectural structures",
    detail: "Seasoned structural timber spans, shaded eaves, and warm natural joinery crafted for longevity and passive comfort.",
    image: "/images/hero-estate.jpg",
  },
  {
    slug: "modular-architecture",
    title: "Modular Architecture",
    work: "Modular building solutions",
    detail: "Repeatable, precision-planned structural grids that accelerate assembly timelines and simplify future expansion.",
    image: "/images/team-studio.jpg",
  },
  {
    slug: "parametric-architecture",
    title: "Parametric Architecture",
    work: "Computational and geometry-driven design",
    detail: "Algorithmically shaped roofs, acoustic canopies, and sun-path louvers driven by performance and form.",
    image: "/images/milestone-campus.jpg",
  },
  {
    slug: "retail-architecture",
    title: "Retail Architecture",
    work: "Retail spaces and commercial environments",
    detail: "High-visibility storefronts, clear circulation loops, and flexible column-free display floors.",
    image: "/images/commercial-flagship-atrium.jpg",
  },
  {
    slug: "interior-architecture",
    title: "Interior Architecture",
    work: "Functional and aesthetic interiors",
    detail: "Cohesive spatial proportions blending natural stone, dark ironwork, warm timber, and daylight.",
    image: "/images/courtyard-arches.jpg",
  },
  {
    slug: "hospitality-architecture",
    title: "Hospitality Architecture",
    work: "Hotels and hospitality environments",
    detail: "Inviting arrivals, serene courtyards, and durable guest environments expressing regional character.",
    image: "/images/courtyard-arches.jpg",
  },
  {
    slug: "entertainment-architecture",
    title: "Entertainment Architecture",
    work: "Entertainment venues and spaces",
    detail: "Large-span assembly halls, acoustic interiors, and seamless crowd flow engineering.",
    image: "/images/commercial-flagship-atrium.jpg",
  },
];

export const COMMERCIAL_SPACES = [
  {
    title: "Fashion Houses",
    category: "Retail & Fashion",
    summary: "Signature architectural environments balancing brand staging, daylight, and bespoke material finishes.",
    image: "/images/commercial-flagship-atrium.jpg",
  },
  {
    title: "Design Studios",
    category: "Creative Workspace",
    summary: "Open north-lit studio volumes engineered for collaborative teams and material displays.",
    image: "/images/team-studio.jpg",
  },
  {
    title: "Flagship Stores",
    category: "Retail Flagships",
    summary: "Landmark high-street commercial architecture built around double-height presence and stone-iron detailing.",
    image: "/images/commercial-flagship-atrium.jpg",
  },
  {
    title: "Showrooms",
    category: "Commercial Display",
    summary: "Expansive, glare-controlled exhibition bays highlighting automobiles, furniture, textiles, or architecture.",
    image: "/images/iron-fabrication.jpg",
  },
  {
    title: "Shopping Malls",
    category: "Multi-Level Retail",
    summary: "Integrated vertical circulation, atrium daylighting, fire safety systems, and high-traffic stone flooring.",
    image: "/images/milestone-campus.jpg",
  },
  {
    title: "Entertainment Venues",
    category: "Hospitality & Culture",
    summary: "Acoustically engineered venues, event spaces, and cultural hubs built for lasting public use.",
    image: "/images/courtyard-arches.jpg",
  },
];

export interface ClimateSolution {
  title: string;
  description: string;
  strategies: string[];
  image: string;
}

export const CLIMATE_SOLUTIONS: ClimateSolution[] = [
  {
    title: "Hot & Dry Climates",
    description: "Architecture designed for arid and desert environments.",
    strategies: ["Deep stone colonnades & shade", "High thermal-mass masonry", "Courtyard micro-cooling"],
    image: "/images/courtyard-arches.jpg",
  },
  {
    title: "Warm & Humid Climates",
    description: "Designs that consider ventilation, shade and humidity.",
    strategies: ["Cross-ventilation corridors", "Breathable screens & louvers", "Raised damp-resistant plinths"],
    image: "/images/hero-estate.jpg",
  },
  {
    title: "Cold & Snowy Climates",
    description: "Architecture adapted to colder conditions and snow.",
    strategies: ["Steep snow-shedding roof lines", "Insulated timber-stone envelopes", "Passive winter solar gain"],
    image: "/images/cold-climate-residence.jpg",
  },
  {
    title: "Rainy & Monsoon Climates",
    description: "Design considerations for rainfall, drainage and moisture.",
    strategies: ["Deep cantilevered eaves", "Stormwater courtyard drainage", "Weatherproof stone & iron finishes"],
    image: "/images/climate-monsoon-courtyard.jpg",
  },
];

export interface GroundTeamSpec {
  role: string;
  group: "Workforce" | "Supervision & Engineering" | "MEP & Safety";
  description: string;
  responsibilities: string[];
}

export const DUSK_GROUND_TEAMS: GroundTeamSpec[] = [
  {
    role: "Labourers & Construction Workers",
    group: "Workforce",
    description: "Skilled and general ground workforce executing masonry, concrete pouring, finishing, and material handling.",
    responsibilities: ["Brick, block & stone masonry", "Concreting & curing", "Site finishing & staging"],
  },
  {
    role: "Site Managers",
    group: "Supervision & Engineering",
    description: "Day-to-day site leads coordinating daily work schedules, material deliveries from Hari Om Suppliers, and milestones.",
    responsibilities: ["Daily progress tracking", "Schedule coordination", "Vendor & delivery intake"],
  },
  {
    role: "Civil Engineers",
    group: "Supervision & Engineering",
    description: "On-ground technical engineers translating Hari Om Architects' blueprints into accurate structural builds.",
    responsibilities: ["Blueprint verification", "Leveling & structural checks", "Quality compliance sign-offs"],
  },
  {
    role: "Machinery Operators",
    group: "Workforce",
    description: "Trained operators running excavation, lifting, compaction, and heavy concrete equipment safely on site.",
    responsibilities: ["Excavation & earthwork", "Crane & hoist lifting", "Equipment maintenance checks"],
  },
  {
    role: "Plumbing Teams",
    group: "MEP & Safety",
    description: "Installers handling water supply networks, stormwater drainage, sanitary fixtures, and pressure testing.",
    responsibilities: ["Potable water & drainage lines", "Courtyard rainwater routing", "Fixture & pressure testing"],
  },
  {
    role: "Electrical Teams",
    group: "MEP & Safety",
    description: "Specialists executing power distribution, architectural lighting circuits, grounding, and backup readiness.",
    responsibilities: ["Conduit & wiring layout", "Distribution panel installation", "Architectural lighting fit-out"],
  },
  {
    role: "Fire Safety Teams",
    group: "MEP & Safety",
    description: "Dedicated crews installing fire detection, hydrants, sprinklers, and compliant emergency egress infrastructure.",
    responsibilities: ["Hydrant & sprinkler systems", "Alarm & detection wiring", "Safety compliance testing"],
  },
  {
    role: "Health & Safety Teams",
    group: "MEP & Safety",
    description: "Safety officers enforcing protective gear, scaffold checks, hazard prevention, and worker wellbeing across shifts.",
    responsibilities: ["PPE & scaffold inspections", "Toolbox safety briefings", "Site incident prevention"],
  },
];

export const DUSK_ACTIVITIES = [
  "Building and construction execution",
  "Site management and supervision",
  "Project management",
  "Structural construction",
  "Plumbing and electrical installations",
  "Fire safety systems",
  "Machinery and equipment operations",
  "Workforce and labour management",
  "Construction quality and safety management",
];

export const LIFECYCLE_STAGES = [
  {
    stage: "01",
    title: "Project Vision & Requirements",
    owner: "Client Concept",
    summary: "Aligning project ambition, site geography, architectural heritage, climate conditions, and operational scale.",
    href: "/contact",
  },
  {
    stage: "02",
    title: "Hari Om Construction Architects",
    owner: "Blueprints · Architecture · Engineering · Planning",
    summary: "Decides and plans what needs to be built — architectural drawings, structural engineering, interiors, landscape & 3D renders.",
    href: "/architects",
  },
  {
    stage: "03",
    title: "Hari Om Construction & Material Suppliers",
    owner: "Manufacturing · Material Development · Supply",
    summary: "Develops and supplies what is needed — cement, blocks, stone, steel/iron fabrication, gates, windows, grills, and paving.",
    href: "/materials",
  },
  {
    stage: "04",
    title: "The Dusk",
    owner: "Construction · Site Management · Execution",
    summary: "Brings blueprints and materials together on the ground — workforce, machinery, MEP, fire safety, and quality control.",
    href: "/construction",
  },
];

export const COMPLETE_SERVICES = [
  {
    category: "Architecture",
    services: "Architectural design, blueprints, planning, timber, modular and parametric architecture",
    division: "Hari Om Construction Architects",
    href: "/architects",
  },
  {
    category: "Engineering",
    services: "Civil engineering, structural planning and technical drawings",
    division: "Hari Om Construction Architects",
    href: "/architects",
  },
  {
    category: "Interior Design",
    services: "Residential, commercial, retail and hospitality interiors",
    division: "Hari Om Construction Architects",
    href: "/architects",
  },
  {
    category: "Landscape",
    services: "Landscape planning and outdoor spaces",
    division: "Hari Om Construction Architects",
    href: "/architects",
  },
  {
    category: "Construction",
    services: "Project execution, site management and construction",
    division: "The Dusk",
    href: "/construction",
  },
  {
    category: "Visualization",
    services: "3D renders and architectural visualization",
    division: "Hari Om Construction Architects",
    href: "/architects",
  },
  {
    category: "Material Manufacturing",
    services: "Cement products, blocks, stones and other materials",
    division: "Hari Om Construction & Material Suppliers",
    href: "/materials",
  },
  {
    category: "Material Supply",
    services: "Steel, iron, gates, windows, grills and paving products",
    division: "Hari Om Construction & Material Suppliers",
    href: "/materials",
  },
  {
    category: "Commercial Spaces",
    services: "Fashion houses, flagship stores, showrooms, malls and entertainment venues",
    division: "All Three Divisions",
    href: "/projects",
  },
];

export const PROJECT_PORTFOLIO_CATEGORIES = [
  {
    slug: "residential",
    category: "Residential",
    title: "Private Mansions & Estates",
    summary: "Secure, timeless residences combining stone masonry, timber spans, arched estate openings, and custom dark ironwork.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/hero-estate.jpg",
  },
  {
    slug: "institutional",
    category: "Institutional",
    title: "Manipal University, Jaipur (First Major Milestone)",
    summary: "First major institutional milestone cited in company history notes — durable stone colonnades and large-scale campus execution.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/milestone-campus.jpg",
  },
  {
    slug: "commercial",
    category: "Commercial",
    title: "Design Studios & Workspaces",
    summary: "Ambitious commercial workplaces designed for daylight clarity, thermal efficiency, and modular adaptability.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/team-studio.jpg",
  },
  {
    slug: "retail",
    category: "Retail",
    title: "Shopping Malls & Showrooms",
    summary: "Column-free retail environments, multi-level atrium flows, high-traffic stone paving, and full fire-safety readiness.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/commercial-flagship-atrium.jpg",
  },
  {
    slug: "fashion-flagship",
    category: "Fashion & Flagship Stores",
    title: "Fashion Houses & Flagship Stores",
    summary: "Sculptural facades, bespoke interiors, and custom metallic/stone materiality engineered for iconic retail presence.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/commercial-flagship-atrium.jpg",
  },
  {
    slug: "hospitality",
    category: "Hospitality",
    title: "Hotels & Heritage Retreats",
    summary: "Hospitality architecture grounded in regional heritage, shaded courtyard water features, and lasting finishes.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/courtyard-arches.jpg",
  },
  {
    slug: "entertainment",
    category: "Entertainment",
    title: "Entertainment Venues & Event Spaces",
    summary: "High-capacity venues combining structural spans, acoustic design, and coordinated electrical, plumbing, and safety teams.",
    divisions: ["Architects", "Materials", "The Dusk"],
    image: "/images/dusk-construction-site.jpg",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    title: "Nature-Inspired Architecture",
    description:
      "Takes inspiration from nature and geographical conditions to create buildings that respond to diverse environments and challenging weather.",
  },
  {
    title: "Timeless Architecture",
    description:
      "Combines modern art with classical and neo-classical architectural influences so every structure feels enduring rather than temporary.",
  },
  {
    title: "Heritage & Modernity",
    description:
      "Preserves cultural identity and architectural heritage while progressing toward modern, sustainable development.",
  },
  {
    title: "Climate-Responsive Design",
    description:
      "Designs structures specifically around the thermal, wind, humidity, snow, or monsoon realities of the site where they will stand.",
  },
];
