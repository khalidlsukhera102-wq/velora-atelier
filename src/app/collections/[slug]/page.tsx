import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { ChevronRight, ArrowRight } from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return [{ slug: "autumn-2026" }];
}

export default function CollectionDetailPage({ params }: Props) {
  const collectionPieces = ALL_PRODUCTS.slice(0, 8);

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[440px] flex items-end overflow-hidden border-b border-[#162138] px-6 md:px-12 pb-16">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85"
          alt="The Autumn 2026 Collection"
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
            <Link href="/products" className="hover:text-white transition-colors">Collections</Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-[#C2A878]">Autumn 2026</span>
          </nav>

          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Capsule Curation
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            The Autumn 2026 Collection
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xl leading-relaxed">
            Raw monolithic Roman travertine from historic Tivoli quarries paired with hand-patinated brushed bronze and soft cloud bouclé modular silhouettes.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex items-center justify-between pb-6 border-b border-[#1A2640] mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C2A878]">
            Curated Pieces in this Collection ({collectionPieces.length})
          </span>
          <Link
            href="/products"
            className="text-xs uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>Complete Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {collectionPieces.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
