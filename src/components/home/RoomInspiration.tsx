"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROOM_LOOKS, PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { ArrowRight, ShoppingBag, Eye, Sparkles } from "lucide-react";

export default function RoomInspiration() {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const { addToCart, setQuickViewProduct } = useStore();

  const currentRoom = ROOM_LOOKS[activeRoomIndex];
  const roomProducts = PRODUCTS.filter((p) =>
    currentRoom.productIds.includes(p.id)
  );

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-neutral-200">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C2A878] block mb-2">
            Curated Living Spaces
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 font-light tracking-tight">
            Shop By Room Sanctuary
          </h2>
        </div>

        {/* Room Tab Selector */}
        <div className="mt-6 md:mt-0 flex gap-2">
          {ROOM_LOOKS.map((room, idx) => (
            <button
              key={room.id}
              onClick={() => setActiveRoomIndex(idx)}
              className={`text-xs uppercase tracking-[0.18em] py-2 px-3.5 transition-all ${
                activeRoomIndex === idx
                  ? "bg-[#1A1817] text-[#FAF9F6] font-medium"
                  : "text-neutral-600 hover:text-black bg-neutral-100"
              }`}
            >
              {room.subtitle}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Room Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Main Room Photograph with overlay */}
        <div className="lg:col-span-8 relative aspect-[16/10] overflow-hidden bg-neutral-100 shadow-xl group">
          <Image
            src={currentRoom.image}
            alt={currentRoom.name}
            fill
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Room caption overlay */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C2A878] font-medium block">
              {currentRoom.tag}
            </span>
            <h3 className="font-serif text-2xl md:text-4xl font-light text-white mt-1">
              {currentRoom.name}
            </h3>
            <p className="text-xs md:text-sm text-neutral-300 font-light max-w-xl mt-2 leading-relaxed">
              {currentRoom.description}
            </p>
          </div>
        </div>

        {/* Associated Products Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-800">
              Pieces In This Room Look ({roomProducts.length})
            </h4>
            <Sparkles className="w-3.5 h-3.5 text-[#C2A878]" />
          </div>

          <div className="space-y-3">
            {roomProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-3 bg-white border border-neutral-200/80 hover:border-neutral-400 hover:shadow-md transition-all group"
              >
                <Link
                  href={`/products/${product.id}`}
                  className="relative w-16 h-20 bg-neutral-100 shrink-0 overflow-hidden block"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="80px"
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <span className="text-[9px] uppercase tracking-wider text-neutral-400 block truncate">
                    {product.room}
                  </span>
                  <Link href={`/products/${product.id}`} className="block">
                    <h5 className="font-serif text-sm font-medium text-neutral-900 truncate hover:text-[#967A53] transition-colors">
                      {product.name}
                    </h5>
                  </Link>
                  <p className="font-mono text-xs font-semibold text-neutral-900 mt-0.5">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    onClick={() => setQuickViewProduct(product)}
                    className="p-2 text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-full transition-colors"
                    title="Quick preview"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="p-2 text-neutral-700 hover:text-white hover:bg-[#1A1817] rounded-full transition-colors"
                    title="Add to bag"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                roomProducts.forEach((p) => addToCart(p));
              }}
              className="w-full bg-[#1A1817] text-[#FAF9F6] py-3 px-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C2A878] transition-colors flex items-center justify-center gap-2"
            >
              <span>Add All Pieces to Bag</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
