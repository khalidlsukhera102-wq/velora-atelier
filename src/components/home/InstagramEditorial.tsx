"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, ArrowUpRight } from "lucide-react";

const EDITORIAL_POSTS = [
  {
    id: "post-1",
    location: "Villa Bellevue · Lake Geneva",
    handle: "@studio_arcadia",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    tag: "Alba Curved Modular Sofa",
  },
  {
    id: "post-2",
    location: "Brutalist Penthouse · Copenhagen",
    handle: "@nordic_spaces",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
    tag: "Calvi Travertine Table",
  },
  {
    id: "post-3",
    location: "Haussmann Apartment · Paris VII",
    handle: "@atelier_de_lumiere",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80",
    tag: "Sorrento Dining Table",
  },
  {
    id: "post-4",
    location: "Casa Olivo · Mallorca",
    handle: "@mediterranean_living",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
    tag: "Paloma Lounge Armchair",
  },
  {
    id: "post-5",
    location: "SoHo Loft · New York",
    handle: "@tribeca_curator",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    tag: "Elysian Linen Bed",
  },
];

export default function InstagramEditorial() {
  return (
    <section className="py-20 bg-[#FAF9F6] border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-10 flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C2A878] block mb-2">
            The Living Gallery
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 font-light">
            Residences Across the Globe
          </h2>
        </div>
        <Link
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-neutral-800 hover:text-[#C2A878] transition-colors"
        >
          <Instagram className="w-4 h-4" />
          <span>Follow @VeloraAtelier</span>
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 px-4 md:px-8">
        {EDITORIAL_POSTS.map((post) => (
          <div key={post.id} className="group relative aspect-square overflow-hidden bg-neutral-200">
            <Image
              src={post.image}
              alt={post.location}
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
              <div className="flex justify-end">
                <ArrowUpRight className="w-4 h-4 text-[#C2A878]" />
              </div>
              <div>
                <p className="text-[10px] text-neutral-300 uppercase tracking-widest">{post.handle}</p>
                <p className="text-xs font-serif font-light">{post.location}</p>
                <span className="inline-block text-[9px] bg-white/20 backdrop-blur-xs px-2 py-0.5 mt-2">
                  Featured: {post.tag}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
