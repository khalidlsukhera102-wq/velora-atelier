import { Product, RoomLook } from "@/types";
import { SOFAS_COLLECTION } from "./sofas";
import { LOUNGE_CHAIRS_COLLECTION } from "./lounge-chairs";
import { COFFEE_TABLES_COLLECTION } from "./coffee-tables";
import { SIDEBOARDS_COLLECTION } from "./sideboards";
import { RUGS_COLLECTION } from "./rugs";
import { DINING_TABLES_COLLECTION } from "./dining-tables";
import { DINING_CHAIRS_COLLECTION } from "./dining-chairs";
import { STOOLS_COLLECTION } from "./stools";
import { CREDENZAS_COLLECTION } from "./credenzas";
import { TABLEWARE_COLLECTION } from "./tableware";
import { BEDS_COLLECTION } from "./beds";
import { NIGHTSTANDS_COLLECTION } from "./nightstands";
import { CHANDELIERS_COLLECTION } from "./chandeliers";
import { LAMPS_COLLECTION } from "./lamps";
import { BEDDING_COLLECTION } from "./bedding";

// Export individual collections
export {
  SOFAS_COLLECTION,
  LOUNGE_CHAIRS_COLLECTION,
  COFFEE_TABLES_COLLECTION,
  SIDEBOARDS_COLLECTION,
  RUGS_COLLECTION,
  DINING_TABLES_COLLECTION,
  DINING_CHAIRS_COLLECTION,
  STOOLS_COLLECTION,
  CREDENZAS_COLLECTION,
  TABLEWARE_COLLECTION,
  BEDS_COLLECTION,
  NIGHTSTANDS_COLLECTION,
  CHANDELIERS_COLLECTION,
  LAMPS_COLLECTION,
  BEDDING_COLLECTION,
};

// Aliases for convenience
export const SOFAS = SOFAS_COLLECTION;
export const LOUNGE_CHAIRS = LOUNGE_CHAIRS_COLLECTION;
export const COFFEE_TABLES = COFFEE_TABLES_COLLECTION;
export const SIDEBOARDS = SIDEBOARDS_COLLECTION;
export const RUGS = RUGS_COLLECTION;
export const DINING_TABLES = DINING_TABLES_COLLECTION;
export const DINING_CHAIRS = DINING_CHAIRS_COLLECTION;
export const STOOLS = STOOLS_COLLECTION;
export const CREDENZAS = CREDENZAS_COLLECTION;
export const TABLEWARE = TABLEWARE_COLLECTION;
export const BEDS = BEDS_COLLECTION;
export const NIGHTSTANDS = NIGHTSTANDS_COLLECTION;
export const CHANDELIERS = CHANDELIERS_COLLECTION;
export const LAMPS = LAMPS_COLLECTION;
export const BEDDING = BEDDING_COLLECTION;

// Core curated catalog (245 unique pieces across 15 categories)
export const PRODUCTS: Product[] = [
  ...SOFAS_COLLECTION,
  ...LOUNGE_CHAIRS_COLLECTION,
  ...COFFEE_TABLES_COLLECTION,
  ...SIDEBOARDS_COLLECTION,
  ...RUGS_COLLECTION,
  ...DINING_TABLES_COLLECTION,
  ...DINING_CHAIRS_COLLECTION,
  ...STOOLS_COLLECTION,
  ...CREDENZAS_COLLECTION,
  ...TABLEWARE_COLLECTION,
  ...BEDS_COLLECTION,
  ...NIGHTSTANDS_COLLECTION,
  ...CHANDELIERS_COLLECTION,
  ...LAMPS_COLLECTION,
  ...BEDDING_COLLECTION,
];

export const ROOM_LOOKS: (Omit<RoomLook, "products"> & { productIds: string[] })[] = [
  {
    id: "copenhagen-penthouse",
    name: "The Copenhagen Penthouse",
    subtitle: "Living Sanctuary",
    description: "Honed raw Roman travertine paired with brushed bronze and soft cloud bouclé.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    tag: "Milano 2026 Architectural Edit",
    productIds: ["vel-sof-01", "vel-ct-01", "vel-ch-01", "vel-sb-01", "vel-rug-01"],
  },
  {
    id: "refectory-dining",
    name: "The Roman Refectory",
    subtitle: "Dining Refectory",
    description: "Old-growth French white oak dining with butterfly keys and ebonized seating.",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=85",
    tag: "Generational Joinery",
    productIds: ["vel-dt-01", "vel-dc-01", "vel-crd-01", "vel-tab-01", "vel-chn-01"],
  },
  {
    id: "minimalist-villa-suite",
    name: "The Serene Villa Suite",
    subtitle: "Master Suite",
    description: "Cantilevered solid walnut beds wrapped in washed Belgian flax linens.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85",
    tag: "Nocturne Silence",
    productIds: ["vel-bed-01", "vel-nst-01", "vel-lin-01", "vel-lmp-01"],
  },
  {
    id: "executive-studio",
    name: "The Architect's Studio",
    subtitle: "Library & Studio",
    description: "Low-slung cantilever seating, tactile stone lamps, and minimalist wool weaves.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    tag: "Spatial Discipline",
    productIds: ["vel-ch-02", "vel-lmp-02", "vel-sb-02", "vel-rug-02"],
  },
];

export const NAVY_SIGNATURE_PIECES: Product[] = [
  {
    id: "vel-nocturne-01",
    name: "Nuit Curved Modular Sectional",
    subtitle: "Midnight Italian Bouclé & Steam-Bent Beech",
    price: 3650,
    originalPrice: 3950,
    category: "living",
    subCategory: "sofas",
    room: "Living Sanctuary",
    badge: "SIGNATURE",
    rating: 5.0,
    reviewsCount: 22,
    images: [
      "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=1200&q=90",
      "https://images.unsplash.com/photo-1759722665629-29df6ee4f9a5?auto=format&fit=crop&w=1200&q=90",
    ],
    materials: [
      "Nocturne Navy Bouclé (90% Wool, 10% Cotton)",
      "FSC European Beech Subframe",
      "Sinuous Spring Suspension"
    ],
    dimensions: "W 310cm × D 175cm × H 70cm (Seat H 40cm)",
    finishes: [
      { name: "Nocturne Midnight Bouclé", hex: "#0E1726" },
      { name: "Obsidian Deep Navy", hex: "#070A12" },
    ],
    description: "An homage to cosmic dusk. Two asymmetrical sweeping arcs wrapped in custom-dyed midnight navy bouclé with hand-tailored seams and a recessed champagne bronze shadow plinth.",
    details: [
      "Proprietary deep midnight navy bouclé weave exclusive to VÉLORA",
      "Concealed champagne bronze recessed plinth base",
      "Reversible deep cushions with multi-density zoned support",
      "Delivered with certificate of authenticity signed by the lead artisan"
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "vel-nocturne-02",
    name: "Calvi Monolithic Travertine Coffee Table",
    subtitle: "Roman Honed Unfilled Travertine Monolith",
    price: 2290,
    originalPrice: 2550,
    category: "living",
    subCategory: "coffee-tables",
    room: "Living Sanctuary",
    badge: "BESTSELLER",
    rating: 4.9,
    reviewsCount: 34,
    images: [
      "https://images.unsplash.com/photo-1758565811033-84d1365000c6?auto=format&fit=crop&w=1200&q=90",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=90",
    ],
    materials: ["100% Solid Roman Travertine Stone"],
    dimensions: "W 140cm × D 80cm × H 35cm",
    finishes: [
      { name: "Roman Warm Honed Travertine", hex: "#DCD4C4" },
      { name: "Nero Dark Veined Travertine", hex: "#232426" },
    ],
    description: "Carved from monolithic stone slabs in historic Tivoli quarries. The Calvi plinth features hand-relieved eased corners and an unsealed breathable matte texture highlighting ancient volcanic mineral striations.",
    details: [
      "Weight: 92 kg of solid unadulterated Roman stone",
      "Hand-chamfered 6mm eased corners",
      "Treated with VOC-free breathable matte stone protector",
      "Numbered certificate of quarry authenticity"
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "vel-nocturne-03",
    name: "Sylvan Navy & Brass Lounge Chair",
    subtitle: "Low-Slung Ergonomic Velvet & Smoked Ash",
    price: 1480,
    category: "living",
    subCategory: "lounge-chairs",
    room: "Living Sanctuary",
    badge: "NEW",
    rating: 4.9,
    reviewsCount: 16,
    images: [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1200&q=90",
      "https://images.unsplash.com/photo-1601366533287-5ee4c763ae4e?auto=format&fit=crop&w=1200&q=90",
    ],
    materials: ["Deep Navy Italian Velvet", "Smoked European Ash", "Brushed Champagne Brass"],
    dimensions: "W 88cm × D 92cm × H 76cm",
    finishes: [
      { name: "Nocturne Navy Velvet", hex: "#121C30" },
      { name: "Raw Ecru Bouclé", hex: "#EAE6DD" },
    ],
    description: "A master study in cantilever balance. Sculpted smoked ash arms frame a deeply padded recline finished in midnight navy upholstery with delicate brushed brass floor glides.",
    details: [
      "108° ergonomic recline engineered for reading and contemplation",
      "High-resilience down-wrapped foam core",
      "Artisan hand-waxed wood arms",
      "Removable dry-cleanable seat cushion"
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "vel-nocturne-04",
    name: "Aurelius Smoked Oak Refectory Table",
    subtitle: "Solid French White Oak & Hand-Cut Tenons",
    price: 2850,
    originalPrice: 3200,
    category: "dining",
    subCategory: "dining-tables",
    room: "Dining Sanctuary",
    badge: "LIMITED",
    rating: 5.0,
    reviewsCount: 12,
    images: [
      "https://images.unsplash.com/photo-1758977404096-20d813c73329?auto=format&fit=crop&w=1200&q=90",
      "https://images.unsplash.com/photo-1776313756912-8456579ea487?auto=format&fit=crop&w=1200&q=90",
    ],
    materials: ["Solid French White Oak", "Butterfly Key Joinery", "Organic Linseed Oil"],
    dimensions: "W 260cm × D 105cm × H 75cm",
    finishes: [
      { name: "Smoked Dark Charcoal Oak", hex: "#1E1E1E" },
      { name: "Natural Bleached Oak", hex: "#D6CEBF" },
    ],
    description: "An architectural monolith for the dining refectory. Heavy 50mm solid oak planks are locked with exposed dark walnut butterfly keys and finished with organic hot-pressed linseed oil.",
    details: [
      "Accommodates 8 to 10 dinner guests comfortably",
      "Exposed butterfly mortise joinery on table surface",
      "Weighted trestle plinth base with zero leg obstruction",
      "Complimentary annual oil replenishment kit included"
    ],
    inStock: true,
    isFeatured: true,
  },
];

// Unified catalog with all pieces
export const ALL_PRODUCTS: Product[] = [...PRODUCTS, ...NAVY_SIGNATURE_PIECES];

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getAllProducts(): Product[] {
  return ALL_PRODUCTS;
}

export function getProductsByCategory(category: string): Product[] {
  return ALL_PRODUCTS.filter((p) => p.category === category);
}

export function getProductsBySubCategory(subCategory: string): Product[] {
  return ALL_PRODUCTS.filter((p) => p.subCategory === subCategory);
}
