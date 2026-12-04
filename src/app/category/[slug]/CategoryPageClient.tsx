"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import ProductCard from "@/components/ui/ProductCard";
import {
  ChevronRight,
  SlidersHorizontal,
  ArrowUpDown,
  Sparkles,
  ShieldCheck,
  Compass,
  ArrowRight,
} from "lucide-react";

interface CategoryPageClientProps {
  slug: string;
  definition: {
    title: string;
    subtitle: string;
    description: string;
    heroImage: string;
  };
  products: Product[];
}

const SISTER_CATEGORIES = [
  { slug: "sofas", label: "Sofas & Modular" },
  { slug: "lounge-chairs", label: "Lounge Chairs" },
  { slug: "coffee-tables", label: "Travertine Tables" },
  { slug: "sideboards", label: "Sideboards & Consoles" },
  { slug: "dining-tables", label: "Dining Tables" },
  { slug: "dining-chairs", label: "Dining Chairs" },
  { slug: "beds", label: "Linen Beds" },
  { slug: "chandeliers", label: "Chandeliers" },
  { slug: "lamps", label: "Sculptural Lamps" },
  { slug: "rugs", label: "Wool Rugs" },
];

export default function CategoryPageClient({
  slug,
  definition,
  products,
}: CategoryPageClientProps) {
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");

  // Collect unique materials for this collection
  const availableMaterials = useMemo(() => {
    const mats = new Set<string>();
    products.forEach((p) => {
      p.materials.forEach((m) => {
        if (m.toLowerCase().includes("travertine")) mats.add("Travertine");
        if (m.toLowerCase().includes("oak") || m.toLowerCase().includes("ash") || m.toLowerCase().includes("beech") || m.toLowerCase().includes("walnut")) mats.add("Solid Hardwood");
        if (m.toLowerCase().includes("bouclé") || m.toLowerCase().includes("velvet") || m.toLowerCase().includes("linen")) mats.add("Textile & Bouclé");
        if (m.toLowerCase().includes("brass") || m.toLowerCase().includes("bronze")) mats.add("Brass & Bronze");
      });
    });
    return Array.from(mats);
  }, [products]);

  // Filter & Sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    if (selectedMaterial !== "all") {
      result = result.filter((p) =>
        p.materials.some((m) => {
          if (selectedMaterial === "Travertine") return m.toLowerCase().includes("travertine");
          if (selectedMaterial === "Solid Hardwood") return /oak|ash|beech|walnut/i.test(m);
          if (selectedMaterial === "Textile & Bouclé") return /bouclé|velvet|linen/i.test(m);
          if (selectedMaterial === "Brass & Bronze") return /brass|bronze/i.test(m);
          return true;
        })
      );
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, inStockOnly, selectedMaterial, sortBy]);

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen w-full overflow-x-clip">
      {/* Category Hero Banner */}
      <section className="relative w-full min-h-[340px] sm:min-h-[380px] md:min-h-[440px] lg:aspect-[21/9] flex items-end overflow-hidden border-b border-[#162138]">
        <Image
          src={definition.heroImage}
          alt={definition.title}
          fill
          priority
          sizes="100vw"
          className="object-cover filter brightness-[0.75]"
        />

        {/* Gradient Scrims for Readability & Luxury Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/60 to-transparent" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#070A12]/30 to-[#070A12]/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-12 sm:pb-16 w-full">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-4 font-mono tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">
              Atelier
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <Link href="/products" className="hover:text-white transition-colors">
              Catalogue
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-[#C2A878] capitalize">{definition.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
                {definition.subtitle}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-none">
                {definition.title}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xl leading-relaxed pt-2">
                {definition.description}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-[#090D18]/80 backdrop-blur-md border border-[#1A2640] px-5 py-3">
              <span className="font-mono text-2xl font-light text-white">
                {filteredProducts.length}
              </span>
              <div className="border-l border-[#202E4B] pl-4 text-[10px] uppercase tracking-widest text-neutral-400">
                <span>Handcrafted</span>
                <span className="block text-[#C2A878]">Creations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sibling Category Navigation Strip */}
      <div className="border-b border-[#141C30] bg-[#090D18]/90 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex items-center gap-2 whitespace-nowrap">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-neutral-500 mr-2 shrink-0">
            Navigate:
          </span>
          {SISTER_CATEGORIES.map((cat) => {
            const isActive = slug === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className={`text-xs uppercase tracking-wider py-1.5 px-3.5 transition-all shrink-0 ${
                  isActive
                    ? "bg-[#C2A878] text-[#070A12] font-semibold"
                    : "text-neutral-400 hover:text-white hover:bg-[#121A2E]"
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Controls & Filter Bar */}
      <div className="border-b border-[#141C30] bg-[#070A12] sticky top-[73px] z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Material Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono mr-1">
              Material:
            </span>
            <button
              onClick={() => setSelectedMaterial("all")}
              className={`text-xs px-3 py-1 transition-colors ${
                selectedMaterial === "all"
                  ? "bg-[#1A2640] text-white font-medium border border-[#C2A878]/60"
                  : "text-neutral-400 hover:text-white border border-[#162138]"
              }`}
            >
              All Minerals
            </button>
            {availableMaterials.map((mat) => (
              <button
                key={mat}
                onClick={() => setSelectedMaterial(mat)}
                className={`text-xs px-3 py-1 transition-colors ${
                  selectedMaterial === mat
                    ? "bg-[#1A2640] text-white font-medium border border-[#C2A878]/60"
                    : "text-neutral-400 hover:text-white border border-[#162138]"
                }`}
              >
                {mat}
              </button>
            ))}
          </div>

          {/* Right Actions: In Stock Toggle & Sorting */}
          <div className="flex items-center gap-4 text-xs">
            {/* In stock toggle */}
            <label className="flex items-center gap-2 cursor-pointer text-neutral-300 select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#C2A878] rounded-none cursor-pointer"
              />
              <span className="text-[11px] uppercase tracking-wider">In Stock Ready</span>
            </label>

            {/* Sort selector */}
            <div className="flex items-center gap-2 border border-[#1A2640] bg-[#0C1222] px-3 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#C2A878]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-white text-xs uppercase tracking-wider focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-[#090D18]">Featured Edit</option>
                <option value="price-asc" className="bg-[#090D18]">Price: Low to High</option>
                <option value="price-desc" className="bg-[#090D18]">Price: High to Low</option>
                <option value="rating" className="bg-[#090D18]">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <Sparkles className="w-8 h-8 text-[#C2A878] mx-auto" />
            <h3 className="font-serif text-2xl text-white">No Pieces Match This Filter</h3>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto">
              Try adjusting your material filters or view all pieces in this collection.
            </p>
            <button
              onClick={() => {
                setSelectedMaterial("all");
                setInStockOnly(false);
              }}
              className="mt-4 bg-[#FAF9F6] text-[#070A12] text-xs uppercase tracking-[0.2em] px-6 py-3 font-semibold hover:bg-[#C2A878] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Bespoke Atelier Inquiries Section */}
        <div className="mt-20 p-8 sm:p-12 bg-[#090D18] border border-[#1A2640] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
              Bespoke Dimensioning & Finish Labs
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
              Architectural Commissions & Trade Portfolios
            </h3>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Every table, sectional, and stone monolith can be dimensionally customized for residential projects and commercial hospitality spaces.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/interior-design"
              className="bg-[#FAF9F6] hover:bg-[#C2A878] text-[#070A12] hover:text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 text-center"
            >
              <span>Consult Atelier Architect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/trade"
              className="border border-[#1A2640] hover:border-[#C2A878] text-neutral-300 hover:text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 text-center"
            >
              <span>Trade Program</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
