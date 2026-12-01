import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ROOM_LOOKS } from "@/data/products";
import { ArrowRight, Sparkles, BookOpen } from "lucide-react";

export const metadata = {
  title: "Inspiration & Spatial Architecture | VÉLORA Atelier",
  description: "Visual lookbooks, architectural residences, and sensory materials curated by VÉLORA Atelier.",
};

export default function InspirationPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Visual Manifesto
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            Spatial Inspiration & Lookbooks
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            An ongoing documentation of architectural spaces, private residences, and natural materials that inspire the VÉLORA design studio.
          </p>
        </div>

        {/* Featured Editorial Lookbook */}
        <div className="relative aspect-[16/9] min-h-[440px] overflow-hidden border border-[#1A2640] flex items-end p-8 sm:p-12">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
            alt="The Copenhagen Penthouse"
            fill
            sizes="100vw"
            className="object-cover filter brightness-[0.7] hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/50 to-transparent" />

          <div className="relative z-10 max-w-xl space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
              Flagship Residence Tour
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-light">
              The Copenhagen Penthouse
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              Explore an expansive brutalist apartment warmed by natural oak joinery, Roman travertine, and soft indirect wash lighting.
            </p>
            <Link
              href="/inspiration/copenhagen-penthouse"
              className="inline-flex items-center gap-2 bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors mt-2"
            >
              <span>Explore Residence Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Other Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/journal/quiet-luxury" className="group bg-[#0C1222] border border-[#1A2640] p-6 space-y-4">
            <div className="relative aspect-[4/3] bg-[#0E1528] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80"
                alt="Quiet Luxury"
                fill
                sizes="400px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <span className="text-[10px] font-mono uppercase text-[#C2A878]">Editorial Story</span>
            <h3 className="font-serif text-xl text-white group-hover:text-[#C2A878] transition-colors">
              Issue 07: The Art of Quiet Luxury
            </h3>
            <p className="text-xs text-neutral-400 font-light line-clamp-2">
              Why tactile materials and honest craftsmanship outperform fleeting decorative excess.
            </p>
          </Link>

          <Link href="/journal/tivoli-travertine" className="group bg-[#0C1222] border border-[#1A2640] p-6 space-y-4">
            <div className="relative aspect-[4/3] bg-[#0E1528] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80"
                alt="Tivoli Quarries"
                fill
                sizes="400px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <span className="text-[10px] font-mono uppercase text-[#C2A878]">Craft Film</span>
            <h3 className="font-serif text-xl text-white group-hover:text-[#C2A878] transition-colors">
              Materiality: The Roman Quarries of Tivoli
            </h3>
            <p className="text-xs text-neutral-400 font-light line-clamp-2">
              Inside the ancient Italian quarries that have provided imperial Roman stone for over two millennia.
            </p>
          </Link>

          <Link href="/collections/autumn-2026" className="group bg-[#0C1222] border border-[#1A2640] p-6 space-y-4">
            <div className="relative aspect-[4/3] bg-[#0E1528] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                alt="Autumn 2026 Collection"
                fill
                sizes="400px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <span className="text-[10px] font-mono uppercase text-[#C2A878]">Seasonal Edit</span>
            <h3 className="font-serif text-xl text-white group-hover:text-[#C2A878] transition-colors">
              The Autumn 2026 Collection
            </h3>
            <p className="text-xs text-neutral-400 font-light line-clamp-2">
              Raw monolithic travertine paired with brushed bronze and soft cloud bouclé.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
