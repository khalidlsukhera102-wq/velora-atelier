"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { ALL_PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { X, ShoppingBag, Trash2, Heart, ArrowRight } from "lucide-react";

export default function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistProducts = ALL_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsWishlistOpen(false)}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl flex flex-col z-10 animate-fade-in">
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#C2A878] fill-[#C2A878]" />
            <h3 className="font-serif text-xl tracking-wider uppercase text-neutral-900 font-light">
              Private Wishlist
            </h3>
          </div>
          <button
            onClick={() => setIsWishlistOpen(false)}
            className="p-2 text-neutral-500 hover:text-black transition-colors"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto flex items-center justify-center text-neutral-400">
                <Heart className="w-6 h-6 stroke-[1.5]" />
              </div>
              <p className="font-serif text-xl text-neutral-800 font-light">
                Your wishlist is empty
              </p>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
                Save pieces as you explore our architectural collections and design journals.
              </p>
              <Link
                href="/products"
                onClick={() => setIsWishlistOpen(false)}
                className="mt-4 inline-block bg-[#1A1817] text-[#FAF9F6] text-xs uppercase tracking-[0.2em] px-6 py-3 hover:bg-[#C2A878] transition-colors"
              >
                Browse Curations
              </Link>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-6 border-b border-neutral-200/80 last:border-0"
              >
                <Link
                  href={`/products/${product.id}`}
                  onClick={() => setIsWishlistOpen(false)}
                  className="relative w-24 h-28 bg-neutral-100 shrink-0 overflow-hidden block"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <Link
                        href={`/products/${product.id}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="hover:text-[#C2A878] transition-colors"
                      >
                        <h4 className="font-serif text-base text-neutral-900 hover:text-[#C2A878] font-medium leading-tight">
                          {product.name}
                        </h4>
                      </Link>
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="text-neutral-400 hover:text-rose-600 transition-colors p-1"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5 line-clamp-1">
                      {product.subtitle}
                    </p>
                    <p className="text-xs font-mono font-medium text-neutral-900 mt-1">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        addToCart(product);
                      }}
                      className="w-full bg-[#1A1817] text-[#FAF9F6] py-2 px-3 text-[11px] uppercase tracking-[0.15em] font-medium hover:bg-[#C2A878] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistProducts.length > 0 && (
          <div className="p-6 bg-white border-t border-neutral-200">
            <button
              onClick={() => {
                wishlistProducts.forEach((p) => addToCart(p));
                setIsWishlistOpen(false);
              }}
              className="w-full border border-neutral-900 text-neutral-900 py-3 px-6 text-xs uppercase tracking-[0.2em] font-medium hover:bg-neutral-900 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <span>Add All to Bag</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
