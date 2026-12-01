"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { ALL_PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import {
  User,
  Heart,
  Package,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  ChevronRight,
} from "lucide-react";

export default function AccountPage() {
  const { wishlist, cart } = useStore();
  const [activeTab, setActiveTab] = useState<"orders" | "wishlist" | "addresses" | "consultations">("orders");

  const wishlistItems = ALL_PRODUCTS.filter((p) => wishlist.includes(p.id));

  const DEMO_ORDERS = [
    {
      id: "VEL-2026-849201",
      date: "November 18, 2026",
      status: "In Artisan Assembly (Fyn Workshop)",
      items: [
        {
          name: "Sorrento Smoked Oak Dining Table",
          finish: "Smoked French Oak",
          price: 2850,
          image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=400&q=80",
        },
      ],
      total: 3078,
      tracking: "VIP Courier White Glove #WG-9921",
    },
    {
      id: "VEL-2026-621045",
      date: "October 04, 2026",
      status: "Delivered to Residence",
      items: [
        {
          name: "Calvi Solid Travertine Plinth Table",
          finish: "Honed Warm Travertine",
          price: 2190,
          image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80",
        },
      ],
      total: 2365,
      tracking: "Delivered by White Glove Logistics",
    },
  ];

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Profile Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-[#162138] mb-12 gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-[#101A30] border border-[#C2A878] flex items-center justify-center text-[#C2A878] text-xl font-serif">
              AV
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-serif text-2xl md:text-3xl text-white font-light">
                  Alexander Von Wright
                </h1>
                <span className="text-[9px] font-mono uppercase tracking-[0.25em] bg-[#C2A878] text-[#070A12] px-2.5 py-0.5 font-semibold">
                  Privé Member
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-light mt-1">
                Client ID: VEL-884920 · Member since Milano Salon 2024
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/interior-design"
              className="bg-[#0C1222] border border-[#1A2640] hover:border-[#C2A878] text-neutral-300 hover:text-white px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors flex items-center gap-2"
            >
              <Compass className="w-3.5 h-3.5 text-[#C2A878]" />
              <span>Contact Dedicated Architect</span>
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#1A2640] gap-8 mb-8 overflow-x-auto text-xs uppercase tracking-[0.18em]">
          <button
            onClick={() => setActiveTab("orders")}
            className={`pb-4 transition-all relative ${
              activeTab === "orders" ? "text-[#C2A878] font-semibold" : "text-neutral-400 hover:text-white"
            }`}
          >
            <span>Commissions & Orders ({DEMO_ORDERS.length})</span>
            {activeTab === "orders" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />}
          </button>

          <button
            onClick={() => setActiveTab("wishlist")}
            className={`pb-4 transition-all relative ${
              activeTab === "wishlist" ? "text-[#C2A878] font-semibold" : "text-neutral-400 hover:text-white"
            }`}
          >
            <span>Saved Wishlist ({wishlistItems.length})</span>
            {activeTab === "wishlist" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />}
          </button>

          <button
            onClick={() => setActiveTab("addresses")}
            className={`pb-4 transition-all relative ${
              activeTab === "addresses" ? "text-[#C2A878] font-semibold" : "text-neutral-400 hover:text-white"
            }`}
          >
            <span>Sanctuary Residences</span>
            {activeTab === "addresses" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />}
          </button>

          <button
            onClick={() => setActiveTab("consultations")}
            className={`pb-4 transition-all relative ${
              activeTab === "consultations" ? "text-[#C2A878] font-semibold" : "text-neutral-400 hover:text-white"
            }`}
          >
            <span>Atelier Consultations</span>
            {activeTab === "consultations" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />}
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            {DEMO_ORDERS.map((order) => (
              <div key={order.id} className="bg-[#0C1222] border border-[#1A2640] p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#162138] text-xs gap-2">
                  <div>
                    <span className="font-mono text-[#C2A878] font-semibold">{order.id}</span>
                    <span className="text-neutral-500 mx-2">·</span>
                    <span className="text-neutral-400">{order.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white font-medium">{order.status}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-center">
                      <div className="relative w-16 h-20 bg-[#0E1528] overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex-1 text-xs">
                        <h4 className="font-serif text-sm text-white font-medium">{item.name}</h4>
                        <p className="text-neutral-400 mt-0.5">Finish: {item.finish}</p>
                        <p className="font-mono text-white mt-1">{formatPrice(item.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#162138] flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-3">
                  <span className="text-neutral-400">{order.tracking}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-neutral-400">Total: <strong className="font-mono text-white">{formatPrice(order.total)}</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "wishlist" && (
          <div>
            {wishlistItems.length === 0 ? (
              <div className="text-center py-16 text-neutral-400 space-y-3">
                <Heart className="w-8 h-8 text-[#C2A878] mx-auto" />
                <p className="font-serif text-lg text-white">Your Wishlist is Empty</p>
                <Link href="/products" className="inline-block mt-2 text-xs uppercase tracking-widest text-[#C2A878]">
                  Browse Curated Pieces →
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistItems.map((product) => (
                  <div key={product.id} className="bg-[#0C1222] border border-[#1A2640] p-4 flex flex-col justify-between">
                    <div className="relative aspect-[4/3] bg-[#0E1528] overflow-hidden mb-3">
                      <Image src={product.images[0]} alt={product.name} fill sizes="300px" className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base text-white">{product.name}</h4>
                      <p className="font-mono text-xs text-[#C2A878] mt-1">{formatPrice(product.price)}</p>
                    </div>
                    <Link
                      href={`/products/${product.id}`}
                      className="mt-4 w-full bg-[#1A2640] text-white hover:bg-[#C2A878] hover:text-[#070A12] text-center py-2 text-xs uppercase tracking-wider transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-[#0C1222] border border-[#C2A878] space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878] block">Primary Residence</span>
              <h4 className="font-serif text-lg text-white">Manhattan Penthouse</h4>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                740 Park Avenue, Apt 14B<br />
                New York, NY 10021<br />
                United States
              </p>
            </div>
            <div className="p-6 bg-[#0C1222] border border-[#1A2640] space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">Secondary Residence</span>
              <h4 className="font-serif text-lg text-white">Copenhagen Coastal Retreat</h4>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Strandvejen 240<br />
                2920 Charlottenlund<br />
                Denmark
              </p>
            </div>
          </div>
        )}

        {activeTab === "consultations" && (
          <div className="p-8 bg-[#0C1222] border border-[#1A2640] space-y-4">
            <h3 className="font-serif text-xl text-white">Upcoming Atelier Design Sessions</h3>
            <p className="text-xs text-neutral-300 font-light max-w-lg leading-relaxed">
              Virtual 3D Spatial Walkthrough scheduled with Master Joiner & Senior Interior Architect Elena Rostova on December 02, 2026.
            </p>
            <Link
              href="/interior-design"
              className="inline-block bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Manage Consultation Details
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
