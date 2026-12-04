"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { X, Heart, ShoppingBag, Check, ShieldCheck, Sparkles, Plus, Minus } from "lucide-react";

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const currentFinish = selectedFinish || quickViewProduct.finishes[0]?.name;
  const isWishlisted = isInWishlist(quickViewProduct.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => {
          setQuickViewProduct(null);
          setActiveImageIndex(0);
          setSelectedFinish("");
          setQuantity(1);
        }}
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={quickViewProduct.name}
        className="relative w-full max-w-4xl bg-[#FAF9F6] shadow-2xl z-10 max-h-[90vh] overflow-y-auto overflow-x-hidden animate-fade-in border border-neutral-200"
      >
        <button
          onClick={() => {
            setQuickViewProduct(null);
            setActiveImageIndex(0);
            setSelectedFinish("");
            setQuantity(1);
          }}
          className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full text-neutral-600 hover:text-black shadow-sm"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Images Area */}
          <div className="p-6 md:p-8 bg-neutral-100 flex flex-col justify-between">
            <div className="relative aspect-[4/3] md:aspect-square overflow-hidden bg-neutral-200/50 mb-4">
              <Image
                src={quickViewProduct.images[activeImageIndex] || quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover transition-all duration-500"
              />
              {quickViewProduct.badge && (
                <span className="absolute top-3 left-3 bg-[#1A1817] text-[#FAF9F6] text-[9px] uppercase tracking-[0.2em] px-2.5 py-1">
                  {quickViewProduct.badge}
                </span>
              )}
            </div>

            {/* Thumbnail selector */}
            {quickViewProduct.images.length > 1 && (
              <div className="flex gap-2">
                {quickViewProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-16 border-2 overflow-hidden transition-all ${
                      activeImageIndex === idx
                        ? "border-[#1A1817]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`View ${idx + 1}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Area */}
          <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-between space-y-6 min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] text-neutral-400 uppercase tracking-widest pr-8">
                <span>{quickViewProduct.room}</span>
                <span className="font-mono text-neutral-500">{quickViewProduct.dimensions}</span>
              </div>

              <h2 className="font-serif text-2xl md:text-3xl text-neutral-900 mt-2 font-normal">
                {quickViewProduct.name}
              </h2>
              <p className="text-xs text-neutral-500 font-light mt-1">
                {quickViewProduct.subtitle}
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-2xl font-medium text-neutral-900">
                  {formatPrice(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="font-mono text-base text-neutral-400 line-through">
                    {formatPrice(quickViewProduct.originalPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-600 font-light mt-4 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Finish swatch selector */}
              {quickViewProduct.finishes && quickViewProduct.finishes.length > 0 && (
                <div className="mt-6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500 uppercase tracking-wider text-[11px]">
                      Selected Finish:
                    </span>
                    <span className="font-medium text-neutral-900">
                      {currentFinish}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {quickViewProduct.finishes.map((f) => (
                      <button
                        key={f.name}
                        onClick={() => setSelectedFinish(f.name)}
                        className={`group relative p-0.5 rounded-full border transition-all ${
                          currentFinish === f.name
                            ? "border-neutral-900 scale-105"
                            : "border-transparent hover:border-neutral-400"
                        }`}
                        title={f.name}
                      >
                        <span
                          className="w-7 h-7 rounded-full block border border-neutral-300"
                          style={{ backgroundColor: f.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Materials */}
              <div className="mt-6 pt-4 border-t border-neutral-200">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                  Master Materials
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickViewProduct.materials.map((m, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-neutral-100 text-neutral-700 px-2 py-0.5"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-neutral-200">
              <div className="flex flex-wrap lg:flex-nowrap gap-2 sm:gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-neutral-300 bg-white shrink-0">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 sm:p-2.5 text-neutral-500 hover:text-black"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2.5 sm:px-3 text-xs font-mono font-semibold text-neutral-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2 sm:p-2.5 text-neutral-500 hover:text-black"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to bag */}
                <button
                  onClick={() => {
                    addToCart(quickViewProduct, quantity, currentFinish);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 min-w-[145px] bg-[#1A1817] text-[#FAF9F6] py-3 px-4 sm:px-6 text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-medium hover:bg-[#C2A878] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Add to Bag</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3 border transition-colors shrink-0 ${
                    isWishlisted
                      ? "border-rose-300 bg-rose-50 text-rose-600"
                      : "border-neutral-300 text-neutral-700 hover:border-black"
                  }`}
                  aria-label="Save to Wishlist"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted ? "fill-rose-600 text-rose-600" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-neutral-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C2A878]" />
                <span>Includes White Glove Delivery and 10-Year Craft Covenant</span>
              </div>

              <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                <Link
                  href={`/products/${quickViewProduct.id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="text-[11px] uppercase tracking-[0.2em] font-medium text-neutral-900 hover:text-[#C2A878] transition-colors underline underline-offset-4"
                >
                  View Full Product Details & Dimensions →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
