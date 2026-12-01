"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Heart, Eye, ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  // If product has a second image, use it on hover
  const displayImage =
    isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <div
      className="group relative flex flex-col bg-white border border-neutral-200/70 hover:border-neutral-400 transition-all duration-500 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-[#F5F3EF] overflow-hidden">
        <Link href={`/products/${product.id}`} className="block w-full h-full relative">
          <Image
            src={displayImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#1A1817] text-[#FAF9F6] text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 z-10 font-medium">
            {product.badge}
          </span>
        )}

        {/* Floating Action Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 transition-opacity duration-300">
          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className={`p-2.5 rounded-full backdrop-blur-md shadow-sm transition-all ${
              isWishlisted
                ? "bg-rose-50 text-rose-600 border border-rose-200"
                : "bg-white/85 text-neutral-700 hover:bg-white hover:text-black border border-neutral-200/50"
            }`}
            aria-label="Toggle wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? "fill-rose-600 text-rose-600" : ""
              }`}
            />
          </button>

          {/* Quick View */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setQuickViewProduct(product);
            }}
            className="p-2.5 rounded-full bg-white/85 hover:bg-white text-neutral-700 hover:text-black backdrop-blur-md shadow-sm border border-neutral-200/50 transition-all opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0"
            aria-label="Quick preview piece"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Overlay on desktop hover */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-[#1A1817] text-[#FAF9F6] text-[11px] uppercase tracking-[0.2em] py-2.5 px-4 font-medium hover:bg-[#C2A878] transition-colors flex items-center justify-center gap-2 shadow-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Room & finishes indicator */}
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-neutral-400 mb-1">
            <span>{product.room}</span>
            {product.finishes && product.finishes.length > 1 && (
              <span className="text-neutral-500">
                {product.finishes.length} Finishes
              </span>
            )}
          </div>

          <Link href={`/products/${product.id}`} className="block">
            <h3 className="font-serif text-lg text-neutral-900 group-hover:text-[#967A53] transition-colors font-medium leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-neutral-500 font-light mt-0.5 line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        {/* Price & Finish Swatches */}
        <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm font-semibold text-neutral-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-xs text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Color swatches preview */}
          {product.finishes && product.finishes.length > 0 && (
            <div className="flex -space-x-1">
              {product.finishes.slice(0, 3).map((f) => (
                <span
                  key={f.name}
                  className="w-3.5 h-3.5 rounded-full border border-white shadow-xs inline-block"
                  style={{ backgroundColor: f.hex }}
                  title={f.name}
                />
              ))}
              {product.finishes.length > 3 && (
                <span className="text-[9px] text-neutral-400 pl-2">
                  +{product.finishes.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
