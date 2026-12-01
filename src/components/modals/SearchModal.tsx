"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";

const TRENDING_SEARCHES = [
  "Travertine coffee table",
  "Bouclé modular sofa",
  "Solid smoked oak dining",
  "Alabaster pendant lighting",
  "Belgian linen bed",
  "Terracotta sideboard",
];

export default function SearchModal() {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    filteredProducts,
    addToCart,
    setQuickViewProduct,
  } = useStore();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-start">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      {/* Search Header Container */}
      <div className="relative w-full bg-[#FAF9F6] shadow-2xl z-10 animate-fade-in border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between pb-6 border-b border-neutral-300">
            <div className="flex items-center gap-4 flex-1">
              <Search className="w-6 h-6 text-neutral-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by material, form, or room (e.g. travertine, bouclé, dining)..."
                className="w-full bg-transparent text-xl md:text-2xl font-serif text-neutral-900 placeholder-neutral-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-xs uppercase tracking-wider text-neutral-400 hover:text-black"
                >
                  Clear
                </button>
              )}
            </div>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="p-2 ml-4 text-neutral-500 hover:text-black transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Suggestions when empty */}
          {!searchQuery.trim() ? (
            <div className="pt-6 space-y-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                Trending Atelier Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="text-xs font-normal bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-3.5 py-1.5 transition-colors border border-neutral-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="pt-6 max-h-[60vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-neutral-500">
                  Found {filteredProducts.length} curated {filteredProducts.length === 1 ? "result" : "results"} for &ldquo;{searchQuery}&rdquo;
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-neutral-500">
                  <p className="font-serif text-lg">No matching pieces found.</p>
                  <p className="text-xs mt-1">Try searching for &quot;sofa&quot;, &quot;table&quot;, or &quot;lighting&quot;.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="group border border-neutral-200/80 bg-white p-3 hover:shadow-lg transition-all"
                    >
                      <Link
                        href={`/products/${product.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="block"
                      >
                        <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden mb-3">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="300px"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {product.badge && (
                            <span className="absolute top-2 left-2 text-[9px] bg-black text-white px-2 py-0.5 font-medium tracking-widest uppercase">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      </Link>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                          {product.room}
                        </span>
                        <Link
                          href={`/products/${product.id}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="block"
                        >
                          <h4 className="font-serif text-base text-neutral-900 group-hover:text-[#967A53] transition-colors truncate">
                            {product.name}
                          </h4>
                        </Link>
                        <p className="font-mono text-xs font-medium text-neutral-800">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            setQuickViewProduct(product);
                            setIsSearchOpen(false);
                          }}
                          className="text-[11px] uppercase tracking-wider text-neutral-600 hover:text-black"
                        >
                          Quick View
                        </button>
                        <button
                          onClick={() => {
                            addToCart(product);
                            setIsSearchOpen(false);
                          }}
                          className="text-[11px] uppercase tracking-wider font-semibold text-[#1A1817] hover:text-[#C2A878] flex items-center gap-1"
                        >
                          <span>Add</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
