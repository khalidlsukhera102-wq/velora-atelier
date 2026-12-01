import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ROOM_LOOKS, ALL_PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { ChevronRight, ArrowRight, Compass, Sparkles, Layers } from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

const ROOM_SLUG_CONFIG: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    tag: string;
    categoryMatch: string;
  }
> = {
  "living-room": {
    title: "Living Room Sanctuary",
    subtitle: "Organic Sculptures & Enveloping Calm",
    description: "Honed raw Roman travertine paired with brushed bronze and soft cloud bouclé modular seating.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    tag: "Milano 2026 Architectural Edit",
    categoryMatch: "living",
  },
  dining: {
    title: "Dining Refectory",
    subtitle: "Sacred Tables of Gathering & Hospitality",
    description: "Old-growth French white oak dining with butterfly keys, ebonized seating, and mouth-blown lighting.",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=85",
    tag: "Generational Joinery",
    categoryMatch: "dining",
  },
  bedroom: {
    title: "Serene Master Suite",
    subtitle: "Quiet Geometry for Deep Stillness",
    description: "Cantilevered solid walnut beds wrapped in washed Belgian flax linens and diffuse stone lighting.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85",
    tag: "Nocturne Silence",
    categoryMatch: "bedroom",
  },
  outdoor: {
    title: "Mediterranean Terrace",
    subtitle: "Open-Air Coastal Sanctuary",
    description: "Porous unsealed travertine slabs, weathered teak seating, and organic earthen planters.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    tag: "Open-Air Horizon",
    categoryMatch: "outdoor",
  },
  studio: {
    title: "Executive Studio & Library",
    subtitle: "Spatial Discipline & Contemplation",
    description: "Low-slung cantilever armchairs, monolithic stone plinths, and minimalist wool weaves.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    tag: "Spatial Discipline",
    categoryMatch: "living",
  },
};

export async function generateStaticParams() {
  return Object.keys(ROOM_SLUG_CONFIG).map((slug) => ({ slug }));
}

export default function RoomDetailPage({ params }: Props) {
  const slug = params.slug.toLowerCase();
  const config = ROOM_SLUG_CONFIG[slug] || {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: "Architectural Sanctuary",
    description: "Harmoniously composed living spaces crafted from raw earthen materials.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    tag: "Curated Space",
    categoryMatch: "living",
  };

  // Find products matching this room
  const products = ALL_PRODUCTS.filter((p) => {
    if (slug === "living-room" && p.category === "living") return true;
    if (slug === "dining" && p.category === "dining") return true;
    if (slug === "bedroom" && p.category === "bedroom") return true;
    if (slug === "outdoor" && (p.category === "outdoor" || p.category === "decor")) return true;
    if (slug === "studio" && (p.category === "living" || p.category === "lighting")) return true;
    return p.category === config.categoryMatch;
  });

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Hero Showcase */}
      <section className="relative aspect-[21/9] min-h-[380px] md:min-h-[460px] flex items-end overflow-hidden border-b border-[#162138]">
        <Image
          src={config.image}
          alt={config.title}
          fill
          priority
          sizes="100vw"
          className="object-cover filter brightness-[0.75]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-12 w-full">
          <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-4 font-mono">
            <Link href="/" className="hover:text-white transition-colors">Atelier</Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <Link href="/rooms" className="hover:text-white transition-colors">Rooms</Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-[#C2A878]">{config.title}</span>
          </nav>

          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block mb-2">
            {config.tag}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light">
            {config.title}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xl mt-3 leading-relaxed">
            {config.description}
          </p>
        </div>
      </section>

      {/* Pieces in this room */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-6 border-b border-[#1A2640]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block mb-1">
              Curated Specifications
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-light">
              Pieces In This Room Look ({products.length})
            </h2>
          </div>
          <Link
            href="/interior-design"
            className="mt-4 sm:mt-0 text-xs uppercase tracking-[0.2em] text-[#C2A878] hover:text-white transition-colors flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Customize This Layout with an Architect →</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
