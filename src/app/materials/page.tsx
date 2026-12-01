"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Check, ArrowRight, ShieldCheck, Layers, Package } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const MATERIAL_SAMPLES = [
  {
    id: "mat-01",
    name: "Roman Honed Travertine",
    category: "stone",
    origin: "Tivoli, Italy",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",
    description: "Sustainably extracted volcanic sedimentary limestone with porous organic veining and warm honed texture.",
  },
  {
    id: "mat-02",
    name: "Solid French White Oak",
    category: "wood",
    origin: "Bourgogne, France",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80",
    description: "120-year slow-growth certified European oak treated with zero-VOC hot pressed linseed oil.",
  },
  {
    id: "mat-03",
    name: "Warm Ecru Italian Bouclé",
    category: "textile",
    origin: "Biella, Northern Italy",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    description: "Multi-tonal looped virgin wool and cotton blend with stain-repellent nanotech yarn shielding.",
  },
  {
    id: "mat-04",
    name: "Unlacquered Champagne Brass",
    category: "metal",
    origin: "Brescia, Italy",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80",
    description: "Heavy solid brass hand-brushed and left alive to develop an authentic natural patina over generations.",
  },
  {
    id: "mat-05",
    name: "Stonewashed Belgian Flax",
    category: "textile",
    origin: "Kortrijk, Flanders",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    description: "Pure Master of Linen certified flax, stone-tumbled with pumice for relaxed organic drape.",
  },
  {
    id: "mat-06",
    name: "Nero Marquina Marble",
    category: "stone",
    origin: "Markina, Spain",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
    description: "Dense jet-black metamorphic rock intersected by dramatic fossilized white calcite veins.",
  },
];

export default function MaterialsPage() {
  const { showToast } = useStore();
  const [activeTab, setActiveTab] = useState<"all" | "stone" | "wood" | "textile" | "metal">("all");
  const [selectedSwatches, setSelectedSwatches] = useState<string[]>([]);
  const [ordered, setOrdered] = useState(false);

  const filtered = activeTab === "all" ? MATERIAL_SAMPLES : MATERIAL_SAMPLES.filter((m) => m.category === activeTab);

  const toggleSwatch = (name: string) => {
    if (selectedSwatches.includes(name)) {
      setSelectedSwatches(selectedSwatches.filter((s) => s !== name));
    } else {
      if (selectedSwatches.length >= 4) {
        showToast("Maximum of 4 complimentary swatches per swatch box.");
        return;
      }
      setSelectedSwatches([...selectedSwatches, name]);
    }
  };

  const handleOrderBox = (e: React.FormEvent) => {
    e.preventDefault();
    setOrdered(true);
    showToast("Complimentary swatch box scheduled for dispatch.");
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 border-b border-[#162138] gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
              Honest Provenance & Tactility
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light">
              The Material Lab
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              We reject synthetic veneers and transient composites. Every surface is sculpted from solid minerals, generational hardwoods, and noble Italian textiles.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#0C1222] border border-[#1A2640] p-4 text-xs">
            <Package className="w-5 h-5 text-[#C2A878]" />
            <div>
              <span className="text-white font-medium block">Complimentary Swatch Box</span>
              <span className="text-neutral-400">Select up to 4 swatches for residential delivery</span>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-[#1A2640] gap-4 sm:gap-8 overflow-x-auto text-xs uppercase tracking-[0.18em]">
          {(["all", "stone", "wood", "textile", "metal"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 transition-all relative ${
                activeTab === tab ? "text-[#C2A878] font-semibold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>{tab === "all" ? "All Materials (120+)" : tab.toUpperCase()}</span>
              {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />}
            </button>
          ))}
        </div>

        {/* Swatch Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((mat) => {
            const isSelected = selectedSwatches.includes(mat.name);
            return (
              <div
                key={mat.id}
                className={`bg-[#0C1222] border transition-all p-6 flex flex-col justify-between ${
                  isSelected ? "border-[#C2A878] shadow-lg shadow-[#C2A878]/10" : "border-[#1A2640] hover:border-neutral-500"
                }`}
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#0E1528] overflow-hidden mb-4">
                    <Image src={mat.image} alt={mat.name} fill sizes="400px" className="object-cover" />
                    <span className="absolute top-3 left-3 bg-[#070A12]/80 backdrop-blur-md px-2.5 py-1 text-[9px] font-mono uppercase text-[#C2A878] border border-[#202E4B]">
                      {mat.origin}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl text-white font-medium">{mat.name}</h3>
                  <p className="text-xs text-neutral-300 font-light mt-2 leading-relaxed">
                    {mat.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#162138] mt-6">
                  <button
                    onClick={() => toggleSwatch(mat.name)}
                    className={`w-full py-2.5 text-xs uppercase tracking-[0.15em] font-medium transition-colors flex items-center justify-center gap-2 ${
                      isSelected
                        ? "bg-[#C2A878] text-[#070A12] font-semibold"
                        : "border border-[#1A2640] text-neutral-300 hover:text-white hover:border-[#C2A878]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Selected in Box</span>
                      </>
                    ) : (
                      <span>+ Add to Swatch Box</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Swatch Box Bar */}
        {selectedSwatches.length > 0 && !ordered && (
          <div className="sticky bottom-6 z-30 p-6 bg-[#0C1222]/95 backdrop-blur-md border border-[#C2A878] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878] block">
                Your Atelier Sample Box ({selectedSwatches.length}/4)
              </span>
              <p className="text-xs text-white mt-1">
                {selectedSwatches.join(" · ")}
              </p>
            </div>
            <form onSubmit={handleOrderBox} className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                required
                placeholder="Enter shipping email"
                className="bg-[#070A12] border border-[#1A2640] text-xs text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
              />
              <button
                type="submit"
                className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors shrink-0"
              >
                Request Free Box
              </button>
            </form>
          </div>
        )}

        {ordered && (
          <div className="p-6 bg-emerald-950/60 border border-emerald-700/60 text-center space-y-2">
            <h4 className="font-serif text-lg text-emerald-300">Your Swatch Box Has Been Dispatched</h4>
            <p className="text-xs text-neutral-300">
              We have packaged your tactile mineral swatches in recycled linen pouches. Arrival within 2 business days.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
