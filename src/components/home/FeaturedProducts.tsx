"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { ArrowRight } from "lucide-react";

const CATEGORY_TABS = [
  { id: "all", label: "All Curations" },
  { id: "living", label: "Living Room" },
  { id: "dining", label: "Dining Sanctuary" },
  { id: "bedroom", label: "Bedroom Suite" },
  { id: "lighting", label: "Sculptural Lighting" },
];

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="featured-curations" className="py-24 bg-[#F5F3EF]/60 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C2A878] block mb-2">
              Signature Pieces
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 font-light tracking-tight">
              Curated Masterworks
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2 sm:gap-4 border-b md:border-b-0 border-neutral-200 pb-3 md:pb-0">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs uppercase tracking-[0.18em] py-2 px-3 transition-all ${
                  activeTab === tab.id
                    ? "bg-[#1A1817] text-[#FAF9F6] font-medium shadow-xs"
                    : "text-neutral-600 hover:text-black hover:bg-neutral-200/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom catalogue link */}
        <div className="mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-neutral-900 border-b border-neutral-900 pb-1.5 hover:text-[#C2A878] hover:border-[#C2A878] transition-colors"
          >
            <span>Explore Complete Architectural Catalogue (140+ Pieces)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
