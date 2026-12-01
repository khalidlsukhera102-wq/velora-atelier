import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { Sparkles, ArrowRight, ChevronRight } from "lucide-react";

export const metadata = {
  title: "New Arrivals 2026 | VÉLORA Atelier",
  description: "The 2026 Milano Architectural Edit: monolithic Roman travertine, smoked oak joinery, and midnight navy bouclé sectionals.",
};

export default function NewArrivalsPage() {
  const newProducts = ALL_PRODUCTS.filter(
    (p) => p.badge === "NEW" || p.badge === "ARCHITECTURAL EDIT" || p.isFeatured
  );

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[420px] flex items-end overflow-hidden border-b border-[#162138] px-6 md:px-12 pb-16">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85"
          alt="New Arrivals 2026"
          fill
          priority
          sizes="100vw"
          className="object-cover filter brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/60 to-transparent" />

        <div className="relative z-10 max-w-4xl space-y-4">
          <nav className="flex items-center gap-2 text-xs text-neutral-400 font-mono mb-2">
            <Link href="/" className="hover:text-white transition-colors">Atelier</Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-[#C2A878]">New Arrivals 2026</span>
          </nav>

          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Milano & Copenhagen Design Salon
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            The 2026 Architectural Edit
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xl leading-relaxed">
            Freshly unsealed monolithic stone slabs, cantilevered smoked ash chairs, and nocturnal modular bouclé shapes sculpted for atmospheric modern interiors.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex items-center justify-between pb-6 border-b border-[#1A2640] mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C2A878]">
            Showing {newProducts.length} Debut Pieces
          </span>
          <Link
            href="/products"
            className="text-xs uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>View Complete Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
