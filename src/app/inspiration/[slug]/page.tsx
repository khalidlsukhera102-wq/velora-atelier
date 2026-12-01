import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { ChevronRight, Compass, ArrowRight } from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return [{ slug: "copenhagen-penthouse" }];
}

export default function InspirationDetailPage({ params }: Props) {
  const featuredPieces = ALL_PRODUCTS.slice(0, 4);

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[500px] flex items-end overflow-hidden border-b border-[#162138] px-6 md:px-12 pb-16">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
          alt="The Copenhagen Penthouse"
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
            <Link href="/inspiration" className="hover:text-white transition-colors">Inspiration</Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-[#C2A878]">The Copenhagen Penthouse</span>
          </nav>

          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Residential Architecture Tour
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            The Copenhagen Penthouse
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xl leading-relaxed">
            Overlooking the historic Nyhavn canal, this 340-square-meter private residence was conceived as a monolithic sanctuary. Brutalist poured concrete walls are counterbalanced by solid smoked French oak, unsealed Tivoli travertine plinths, and warm bouclé textiles.
          </p>
        </div>
      </section>

      {/* Narrative & Photo Essay */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] bg-[#0E1528] overflow-hidden border border-[#1A2640]">
            <Image
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85"
              alt="Living Room Detail"
              fill
              sizes="500px"
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878]">Spatial Concept</span>
            <h3 className="font-serif text-2xl text-white">The Enveloping Living Sanctuary</h3>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              At the center of the reception salon sits the Alba Curved Modular Sofa in warm ecru bouclé, paired with the Calvi Travertine plinth table. Natural daylight is diffused through raw linen drapery, creating a sanctuary of quiet reflection.
            </p>
          </div>
        </div>

        {/* Featured Pieces in this Residence */}
        <div className="pt-12 border-t border-[#162138]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-2xl text-white font-light">
              Pieces Specified for this Residence
            </h3>
            <Link
              href="/products"
              className="text-xs uppercase tracking-widest text-[#C2A878] hover:text-white"
            >
              Shop All Pieces →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPieces.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
