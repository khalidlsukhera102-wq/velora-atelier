"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, PenTool, Sparkles, ArrowRight, Layers, Ruler } from "lucide-react";

interface SketchItem {
  id: string;
  pieceName: string;
  category: string;
  architectNote: string;
  specs: { label: string; value: string }[];
  sketchImage: string;
  prototypeImage: string;
  dimensions: string;
}

const SKETCH_STUDIES: SketchItem[] = [
  {
    id: "sketch-01",
    pieceName: "Nuit Curved Modular Sectional",
    category: "Living Sanctuary · Orthographic Study",
    architectNote: "The curve follows a natural catenary arch. We eliminate rigid orthogonal angles so the seating contours envelop the body without visual bulk.",
    specs: [
      { label: "Radii Angle", value: "114° Curvature" },
      { label: "Seat Depth", value: "980 mm" },
      { label: "Internal Frame", value: "Steam-Bent Beech" },
      { label: "Textile", value: "Midnight Navy Wool-Bouclé" },
    ],
    sketchImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85",
    prototypeImage: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=1400&q=85",
    dimensions: "W 320cm × D 165cm × H 74cm",
  },
  {
    id: "sketch-02",
    pieceName: "Aurelius Cantilever Dining Chair",
    category: "Dining Refectory · Structural Blueprint",
    architectNote: "Tension and counter-balance in blackened oak. By tapering the rear legs into a continuous aerodynamic sweep, we achieved structural stability with minimum material mass.",
    specs: [
      { label: "Back Incline", value: "103° Ergonomic" },
      { label: "Joinery", value: "Blind Mortise & Tenon" },
      { label: "Wood Species", value: "French White Oak" },
      { label: "Finish", value: "Smoked Dark Charcoal" },
    ],
    sketchImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1400&q=85",
    prototypeImage: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1400&q=85",
    dimensions: "W 58cm × D 54cm × H 79cm",
  },
  {
    id: "sketch-03",
    pieceName: "Calvi Travertine Plinth Monolith",
    category: "Architectural Stone · Elevation Drawing",
    architectNote: "Monolithic geometry carved from solid quarry blocks. The negative reveal beneath the top creates an illusion of gravitational weightlessness.",
    specs: [
      { label: "Stone Origin", value: "Tivoli Roman Quarry" },
      { label: "Bevel Edge", value: "6mm Eased Radius" },
      { label: "Total Mass", value: "92 kg Solid Stone" },
      { label: "Surface Finish", value: "Honed Matte Silk" },
    ],
    sketchImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1400&q=85",
    prototypeImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
    dimensions: "W 140cm × D 80cm × H 35cm",
  },
];

export default function DesignSketchesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState<"sketch" | "prototype">("sketch");

  const study = SKETCH_STUDIES[activeTab];

  return (
    <section id="design-sketches" className="py-28 bg-[#090D18] text-[#FAF9F6] border-t border-[#19243C] relative overflow-hidden">
      {/* Background architectural grid lines */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#1A2640]">
          <div>
            <div className="flex items-center gap-2.5 text-[#C2A878] text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">
              <PenTool className="w-3.5 h-3.5" />
              <span>Section 01 · The Architectural Genesis</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
              From Charcoal Sketch to Monolith
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-400 font-light max-w-md leading-relaxed">
            Every piece begins in our design atelier with hand-drawn charcoal drafts, physical orthographic blueprints, and rigorous scale mockups before a single block is cut.
          </p>
        </div>

        {/* Study Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-10">
          {SKETCH_STUDIES.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(index);
                setViewMode("sketch");
              }}
              className={`text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] px-3.5 sm:px-5 py-2.5 sm:py-3 transition-all duration-300 flex items-center gap-2 text-left ${
                activeTab === index
                  ? "bg-[#18233C] text-white border-b-2 border-[#C2A878] font-medium"
                  : "text-neutral-400 hover:text-white bg-[#0E1527]/60 hover:bg-[#121B30]"
              }`}
            >
              <Compass className="w-3 h-3 text-[#C2A878] shrink-0" />
              <span>{item.pieceName}</span>
            </button>
          ))}
        </div>

        {/* Interactive Sketch vs Prototype Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Visual Display Container */}
          <div className="lg:col-span-7 flex flex-col space-y-4 min-w-0">
            {/* View Mode Toggle: Sketch vs Finished Piece */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
              <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-[#C2A878] uppercase">
                {study.category}
              </span>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-1 bg-[#10172A] p-1 border border-[#223356] self-start sm:self-auto max-w-full">
                <button
                  onClick={() => setViewMode("sketch")}
                  className={`text-[9px] sm:text-[10px] tracking-[0.06em] sm:tracking-widest uppercase px-2 sm:px-3 py-1.5 transition-colors whitespace-nowrap ${
                    viewMode === "sketch"
                      ? "bg-[#FAF9F6] text-[#0B1120] font-semibold"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Architectural Sketch
                </button>
                <button
                  onClick={() => setViewMode("prototype")}
                  className={`text-[9px] sm:text-[10px] tracking-[0.06em] sm:tracking-widest uppercase px-2 sm:px-3 py-1.5 transition-colors whitespace-nowrap ${
                    viewMode === "prototype"
                      ? "bg-[#FAF9F6] text-[#0B1120] font-semibold"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Finished Piece
                </button>
              </div>
            </div>

            {/* Media Canvas with High-Resolution Image & Blueprint Overlays */}
            <div className="relative aspect-[16/11] bg-[#0C1222] border border-[#202E4E] overflow-hidden group shadow-2xl">
              <div key={`${study.id}-${viewMode}`} className="w-full h-full relative">
                <Image
                  src={viewMode === "sketch" ? study.sketchImage : study.prototypeImage}
                  alt={study.pieceName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Blueprint Grid Watermark & Corner Dimensions */}
                {viewMode === "sketch" && (
                  <div className="absolute inset-0 bg-[#090E1D]/40 pointer-events-none flex flex-col justify-between p-6">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#C2A878]">
                      <span>ELEVATION STUDY · 1:10 SCALE</span>
                      <span>FIG. {activeTab + 1}.04</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-neutral-300">
                      <span>DIMENSIONS: {study.dimensions}</span>
                      <span>TOLERANCE ±0.5mm</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Architectural Notes & Blueprint Specs */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#0D1424] p-8 md:p-10 border border-[#1A2640] shadow-2xl">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C2A878] mb-2 font-medium">
                <Ruler className="w-3.5 h-3.5" />
                <span>Design Notes & Intent</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                {study.pieceName}
              </h3>
              <p className="mt-4 text-xs sm:text-sm text-neutral-300/90 font-light leading-relaxed">
                &ldquo;{study.architectNote}&rdquo;
              </p>
            </div>

            {/* Technical Specifications Matrix */}
            <div className="space-y-4 pt-6 border-t border-[#1C2A48]">
              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
                Proportional Specifications
              </span>
              <div className="grid grid-cols-2 gap-4">
                {study.specs.map((spec, i) => (
                  <div key={i} className="bg-[#121B30] p-3 border border-[#1D2C4A]">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                      {spec.label}
                    </span>
                    <span className="text-xs font-medium text-white mt-1 block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom link to manufacturing step */}
            <div className="pt-4">
              <a
                href="#manufacturing-process"
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#C2A878] hover:text-white transition-colors font-medium"
              >
                <span>Continue to Manufacturing Process</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
