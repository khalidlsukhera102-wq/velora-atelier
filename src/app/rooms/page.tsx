import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ROOM_LOOKS } from "@/data/products";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

export const metadata = {
  title: "Curated Rooms & Spatial Sanctuaries | VÉLORA Atelier",
  description: "Immerse in holistic architectural rooms where raw earthen stone, smoked timber, and textured wool bouclé converse in sensory balance.",
};

const ROOM_SLUG_MAP: Record<string, string> = {
  "copenhagen-penthouse": "living-room",
  "refectory-dining": "dining",
  "minimalist-villa-suite": "bedroom",
  "executive-studio": "studio",
};

export default function RoomsPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Holistic Residential Spaces
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            Curated Room Sanctuaries
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Experience our furniture not as isolated objects, but as a cohesive spatial choreography. Each room edit is curated by our Copenhagen and Milan atelier architects.
          </p>
        </div>

        {/* Rooms Showcase Cards */}
        <div className="space-y-16">
          {ROOM_LOOKS.map((room, idx) => {
            const targetSlug = ROOM_SLUG_MAP[room.id] || "living-room";
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={room.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#0C1222] border border-[#1A2640] p-6 sm:p-10 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`lg:col-span-7 relative aspect-[16/10] overflow-hidden ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-[#070A12]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase font-mono tracking-widest text-[#C2A878] border border-[#202E4B]">
                    {room.tag}
                  </div>
                </div>

                <div className={`lg:col-span-5 space-y-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                  <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
                    {room.subtitle}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-4xl text-white font-light">
                    {room.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                    {room.description}
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row gap-4">
                    <Link
                      href={`/rooms/${targetSlug}`}
                      className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Explore This Room</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/interior-design"
                      className="border border-[#1A2640] hover:border-[#C2A878] text-neutral-300 hover:text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#C2A878]" />
                      <span>Recreate in Your Space</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
