"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Heart, Eye, ShoppingBag, ArrowRight, Sparkles, Star } from "lucide-react";
import { NAVY_SIGNATURE_PIECES } from "@/data/products";

export default function CuratedNavyCollection() {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="curated-navy" className="py-28 bg-[#090D18] text-[#FAF9F6] border-t border-[#162138] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#1A2640]">
          <div>
            <div className="flex items-center gap-2.5 text-[#C2A878] text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Nocturne Curations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
              Signature Midnight Living Pieces
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-400 font-light max-w-md leading-relaxed">
            Sculptural dark navy textiles, smoked hardwoods, and monolithic stone designed to create calm, atmospheric residential sanctuaries.
          </p>
        </div>

        {/* 4 Flagship Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {NAVY_SIGNATURE_PIECES.map((piece) => {
            const isHovered = hoveredId === piece.id;
            const displayImg = isHovered && piece.images[1] ? piece.images[1] : piece.images[0];
            const isFav = isInWishlist(piece.id);

            return (
              <div
                key={piece.id}
                onMouseEnter={() => setHoveredId(piece.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative bg-[#0C1222] border border-[#1A2640] hover:border-[#C2A878]/70 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-2xl"
              >
                {/* Media Container */}
                <div className="relative aspect-[4/5] bg-[#0E1528] overflow-hidden">
                  <Link href={`/products/${piece.id}`} className="block w-full h-full relative">
                    <Image
                      src={displayImg}
                      alt={piece.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                    />
                  </Link>

                  {/* Badge */}
                  {piece.badge && (
                    <span className="absolute top-3 left-3 bg-[#070A12]/80 backdrop-blur-md text-[#C2A878] text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 z-10 font-mono border border-[#202E4B]">
                      {piece.badge}
                    </span>
                  )}

                  {/* Quick Action Buttons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                    <button
                      onClick={() => toggleWishlist(piece.id)}
                      className={`p-2.5 rounded-full backdrop-blur-md transition-colors ${
                        isFav
                          ? "bg-rose-950/80 text-rose-400 border border-rose-700/60"
                          : "bg-[#070A12]/70 text-neutral-300 hover:text-white border border-[#202E4B]"
                      }`}
                      aria-label="Wishlist piece"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-rose-400" : ""}`} />
                    </button>
                    <button
                      onClick={() => setQuickViewProduct(piece)}
                      className="p-2.5 rounded-full bg-[#070A12]/70 hover:bg-[#070A12] text-neutral-300 hover:text-white backdrop-blur-md border border-[#202E4B] transition-colors"
                      aria-label="Quick inspect"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quick Add To Bag Hover Bar */}
                  <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-[#070A12] via-[#070A12]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
                    <button
                      onClick={() => addToCart(piece, 1)}
                      className="w-full py-2.5 bg-[#FAF9F6] hover:bg-[#C2A878] text-[#070A12] hover:text-white text-[11px] font-medium tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Curation</span>
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#C2A878] uppercase block">
                      {piece.room}
                    </span>
                    <Link href={`/products/${piece.id}`} className="block">
                      <h3 className="font-serif text-lg text-white font-light mt-1 hover:text-[#C2A878] transition-colors">
                        {piece.name}
                      </h3>
                    </Link>
                    <p className="text-[11px] text-neutral-400 font-light mt-1 line-clamp-1">
                      {piece.subtitle}
                    </p>
                  </div>

                  {/* Price & Rating */}
                  <div className="pt-3 border-t border-[#172238] flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">{formatPrice(piece.price)}</span>
                      {piece.originalPrice && (
                        <span className="text-neutral-500 line-through text-[11px]">
                          {formatPrice(piece.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                      <Star className="w-3 h-3 fill-[#C2A878] text-[#C2A878]" />
                      <span>{piece.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Explorer Action */}
        <div className="mt-16 text-center">
          <button
            onClick={() => {
              const el = document.querySelector("#design-sketches");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] font-medium text-neutral-300 hover:text-[#C2A878] border-b border-[#2C3F66] hover:border-[#C2A878] pb-1.5 transition-colors"
          >
            <span>Review Full Architectural Drawings & Manufacturing Archive</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
