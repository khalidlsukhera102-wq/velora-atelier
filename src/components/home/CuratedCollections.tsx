"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const COLLECTIONS = [
  {
    id: "living",
    title: "Living Room Sanctuaries",
    subtitle: "Organic bouclé, monolithic travertine & enveloping modular forms.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85",
    link: "/category/living",
    count: "38 Pieces",
    span: "col-span-12 md:col-span-7",
  },
  {
    id: "dining",
    title: "Dining Refectories",
    subtitle: "French white oak, butterfly joinery & ebonized ash seating.",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=85",
    link: "/category/dining",
    count: "24 Pieces",
    span: "col-span-12 md:col-span-5",
  },
  {
    id: "bedroom",
    title: "Serene Bedroom Suites",
    subtitle: "Belgian washed flax, cantilevered walnut beds & quiet geometry.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85",
    link: "/category/bedroom",
    count: "19 Pieces",
    span: "col-span-12 md:col-span-5",
  },
  {
    id: "lighting",
    title: "Sculptural Lighting & Accents",
    subtitle: "Unlacquered brass, Spanish alabaster & kiln-fired ceramic objects.",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85",
    link: "/category/lighting",
    count: "27 Pieces",
    span: "col-span-12 md:col-span-7",
  },
];

export default function CuratedCollections() {
  return (
    <section id="curated-collections" className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-neutral-200">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C2A878] block mb-2">
            Curated Spaces
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 font-light tracking-tight">
            Architectural Collections
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-xs md:text-sm text-neutral-500 font-light max-w-md leading-relaxed">
          Each collection is conceived as a cohesive spatial dialogue between raw earthen minerals and refined craftsmanship.
        </p>
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-12 gap-6 md:gap-8">
        {COLLECTIONS.map((col) => (
          <div key={col.id} className={`${col.span} group relative`}>
            <Link href={col.link} className="block overflow-hidden bg-neutral-100 relative aspect-[16/11]">
              <Image
                src={col.image}
                alt={col.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 group-hover:from-black/90 transition-colors" />

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-300 font-medium bg-black/40 px-3 py-1 backdrop-blur-xs">
                    {col.count}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#C2A878] group-hover:text-white backdrop-blur-md flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl md:text-3xl font-light text-white group-hover:translate-x-1 transition-transform duration-300">
                    {col.title}
                  </h3>
                  <p className="text-xs text-neutral-300 font-light mt-1.5 line-clamp-2 max-w-md">
                    {col.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
