"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    freeShippingProgress,
    freeShippingThreshold,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl flex flex-col z-10 animate-fade-in">
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl tracking-wider uppercase text-neutral-900 font-light">
              Your Curation Bag
            </h3>
            <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-500">
              {cart.length} {cart.length === 1 ? "Piece" : "Pieces"} Selected
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-neutral-500 hover:text-black transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Milestone */}
        <div className="px-6 py-4 bg-neutral-100 border-b border-neutral-200">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium text-neutral-800">
              {remainingForFreeShipping === 0 ? (
                <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C2A878]" />
                  Complimentary White Glove Delivery Unlocked
                </span>
              ) : (
                <span>
                  Add <span className="font-semibold text-neutral-900">{formatPrice(remainingForFreeShipping)}</span> for Complimentary White Glove Delivery
                </span>
              )}
            </span>
            <span className="text-neutral-500 font-mono text-[11px]">
              {freeShippingProgress}%
            </span>
          </div>
          <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#C2A878] h-full transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto flex items-center justify-center text-neutral-400">
                <Sparkles className="w-6 h-6 text-[#C2A878]" />
              </div>
              <p className="font-serif text-xl text-neutral-800 font-light">
                Your curation bag is empty
              </p>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
                Explore our architectural pieces handcrafted in travertine, solid oak, and Italian bouclé.
              </p>
              <Link
                href="/products"
                onClick={() => setIsCartOpen(false)}
                className="mt-4 inline-block bg-[#1A1817] text-[#FAF9F6] text-xs uppercase tracking-[0.2em] px-6 py-3 hover:bg-[#C2A878] transition-colors"
              >
                Explore Curations
              </Link>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedFinish || "default"}-${idx}`}
                className="flex gap-4 pb-6 border-b border-neutral-200/80 last:border-0"
              >
                <Link
                  href={`/products/${item.product.id}`}
                  onClick={() => setIsCartOpen(false)}
                  className="relative w-24 h-28 bg-neutral-100 shrink-0 overflow-hidden block"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <Link
                        href={`/products/${item.product.id}`}
                        onClick={() => setIsCartOpen(false)}
                        className="hover:text-[#C2A878] transition-colors"
                      >
                        <h4 className="font-serif text-base text-neutral-900 hover:text-[#C2A878] font-medium leading-tight">
                          {item.product.name}
                        </h4>
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-neutral-400 hover:text-rose-600 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {item.selectedFinish && (
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Finish: {item.selectedFinish}
                      </p>
                    )}
                    <p className="text-xs font-mono font-medium text-neutral-900 mt-1">
                      {formatPrice(item.product.price)}
                    </p>
                  </div>

                  {/* Quantity Changer */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-neutral-300 bg-white">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-1.5 text-neutral-500 hover:text-black hover:bg-neutral-100"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-mono font-semibold text-neutral-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-1.5 text-neutral-500 hover:text-black hover:bg-neutral-100"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-xs font-mono font-semibold text-neutral-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-neutral-200 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="font-mono text-sm text-neutral-900 font-semibold">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-500 text-[11px]">
                <span>White Glove Shipping</span>
                <span>
                  {remainingForFreeShipping === 0
                    ? "Complimentary"
                    : "Calculated at checkout"}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-500 text-[11px]">
                <span>Taxes & Duties</span>
                <span>Included</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-[#1A1817] text-[#FAF9F6] py-3.5 px-6 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C2A878] transition-colors flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-400 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C2A878]" />
              <span>Complimentary in-room assembly & packaging removal</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
