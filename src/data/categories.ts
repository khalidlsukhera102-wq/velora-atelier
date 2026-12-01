export const CATEGORY_DEFINITIONS: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    heroImage: string;
    parentCategory?: string;
  }
> = {
  sofas: {
    title: "Sofas & Modular Seating",
    subtitle: "Organic Sculptures for Spatial Stillness",
    description: "Deep-seated catenary silhouettes, textured Northern Italian bouclés, and FSC-certified kiln-dried beech frames sculpted for generational living.",
    heroImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=85",
  },
  "lounge-chairs": {
    title: "Lounge Chairs & Armchairs",
    subtitle: "Cantilevered Ergonomics & Raw Textures",
    description: "Architectural contemplation seats balancing smoked ash arms, unlacquered brass glides, and enveloping down-wrapped cushions.",
    heroImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=85",
  },
  "coffee-tables": {
    title: "Travertine & Monolithic Tables",
    subtitle: "Quarried Roman Minerals & Old-Growth Hardwoods",
    description: "Solid travertine plinths from Tivoli and carved solid oak low tables showcasing porous mineral striations and hand-relieved eased edges.",
    heroImage: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1600&q=85",
  },
  sideboards: {
    title: "Sideboards & Consoles",
    subtitle: "Monolithic Storage with Architectural Rhythm",
    description: "Low-slung solid timber sideboards, monolithic travertine consoles, and sculpted credenzas featuring continuous grain matching, soft-touch pneumatic reveals, and brushed bronze plinths across 16 architectural editions.",
    heroImage: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=85",
  },
  rugs: {
    title: "Textured Wool Rugs",
    subtitle: "High-Pile New Zealand Wool & Earthen Dyes",
    description: "Hand-knotted and hand-tufted textural underfoot landscapes inspired by coastal Nordic topography and brutalist geometries.",
    heroImage: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=85",
  },
  "dining-tables": {
    title: "Solid Wood Dining Tables",
    subtitle: "Monumental Centers of Gathering",
    description: "Old-growth French white oak and smoked walnut dining monoliths secured with hand-cut butterfly mortise keys and organic linseed oil.",
    heroImage: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=85",
  },
  "dining-chairs": {
    title: "Upholstered Dining Chairs",
    subtitle: "Ergonomic Refinement for Long Evenings",
    description: "Steam-bent curved crest rails, hand-laced paper cord, and tactile linen upholstery designed for elevated hospitality.",
    heroImage: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1600&q=85",
  },
  stools: {
    title: "Bar & Counter Stools",
    subtitle: "Minimalist Vertical Proportions",
    description: "Sculptural counter seating combining slender steel armatures with hand-turned oak seats and solid brass footrails.",
    heroImage: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1600&q=85",
  },
  credenzas: {
    title: "Display Cabinets & Credenzas",
    subtitle: "Quiet Horizontality & Fluted Glass",
    description: "Heirloom cabinetry framed in ebonized oak with fluted reeded glass doors and warm integrated concealed LED wash lighting.",
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
  },
  tableware: {
    title: "Ceramics & Tableware",
    subtitle: "Kiln-Fired Tactility for the Refectory",
    description: "Hand-thrown stoneware, matte reactive glazed plates, and hand-forged blackened iron cutlery crafted by Japanese and Iberian artisans.",
    heroImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
  },
  beds: {
    title: "Linen Platform Beds",
    subtitle: "Enveloping Architecture for Deep Rest",
    description: "Cantilevered solid American walnut and French linen upholstered floating bed frames with integrated acoustic headboards.",
    heroImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85",
  },
  nightstands: {
    title: "Nightstands & Dressers",
    subtitle: "Sensory Bedside Compositions",
    description: "Solid travertine night plinths and dovetail walnut dressers designed with soft-closing hidden Blum runners and concealed cable portals.",
    heroImage: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1600&q=85",
  },
  chandeliers: {
    title: "Architectural Chandeliers",
    subtitle: "Suspended Luminous Sculptures",
    description: "Mouth-blown opaline glass orbs, Spanish alabaster discs, and hand-patinated raw brass stems engineered for dramatic spatial poise.",
    heroImage: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1600&q=85",
  },
  lamps: {
    title: "Sculptural Floor & Table Lamps",
    subtitle: "Ambient Warmth & Atmospheric Shadows",
    description: "Carved raw travertine columns, parchment shades, and brass dimmers casting warm 2400K illumination across textured walls.",
    heroImage: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1600&q=85",
  },
  bedding: {
    title: "Organic Bed Linens",
    subtitle: "Stone-Washed Belgian Flax & Pure Percale",
    description: "Pure European flax woven in Kortrijk, stonewashed with volcanic pumice for buttery tactile softness and natural breathability.",
    heroImage: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1600&q=85",
  },
  living: {
    title: "Living Room Sanctuary",
    subtitle: "Atmospheric Spaces for Stillness and Welcome",
    description: "Curved modular sectionals, monolithic travertine plinths, and warm architectural lighting harmonized into a sanctuary of calm.",
    heroImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=85",
  },
  dining: {
    title: "Dining Sanctuary & Refectory",
    subtitle: "The Sacred Space of Communion",
    description: "Generational solid French oak tables, ergonomic dining seating, and warm alabaster lighting designed for unforgettable shared meals.",
    heroImage: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=85",
  },
  bedroom: {
    title: "Bedroom Suite & Sanctuary",
    subtitle: "Quiet Geometry and Tactile Serenity",
    description: "Low-slung platform beds wrapped in Belgian flax linens, solid stone bedside plinths, and diffuse indirect illumination.",
    heroImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85",
  },
  lighting: {
    title: "Architectural Lighting",
    subtitle: "Sculpting Volume with Light and Shadow",
    description: "Mouth-blown opaline glass, unlacquered solid brass, and Italian travertine luminaires engineered for atmospheric warmth.",
    heroImage: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1600&q=85",
  },
  outdoor: {
    title: "Terrace & Outdoor Living",
    subtitle: "Open-Air Architectural Discipline",
    description: "Weatherproof Grade-A Burmese teak, powder-coated aerospace aluminum, and porous outdoor travertine for coastal sanctuaries.",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
  },
  decor: {
    title: "Sculptural Objects & Accents",
    subtitle: "Small-Scale Monumentality",
    description: "Kiln-cast bronze vessels, raw alabaster bookends, and hand-chiseled marble bowls that elevate every architectural surface.",
    heroImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
  },
};
