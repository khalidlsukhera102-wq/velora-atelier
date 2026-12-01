"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Award, Shield, Check, Droplets } from "lucide-react";

const POLISHING_RITUALS = [
  {
    id: "stone-honing",
    material: "Roman Honed Travertine",
    title: "Sequential Diamond Honing",
    quote: "True stone polishing is not about creating a mirror gloss; it is about awakening the dormant warmth and porous history of the mineral without sealing it in synthetic acrylics.",
    steps: [
      "Initial 220-grit wet diamond leveling",
      "Manual pore sediment clearing with natural water wash",
      "800-grit micro-abrasive satin softening",
      "Invisible breathable hydrophobic mineral sealant"
    ],
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=85",
    timeSpent: "18 Hours of Hand Finishing per Table",
  },
  {
    id: "wood-waxing",
    material: "Smoked French White Oak",
    title: "Hand-Rubbed Organic Beeswax & Linseed Oil",
    quote: "By rubbing warm organic beeswax directly into open-grain oak with cotton cloths, the wood retains its natural breathability and develops a deep, glowing patina that matures beautifully over decades.",
    steps: [
      "Three sequential hand-sandings down to 400 grit",
      "Deep hot-linseed oil infusion to highlight natural rays",
      "Hand application of unfiltered organic Bavarian beeswax",
      "Final dry wool fleece polishing to a soft cashmere sheen"
    ],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85",
    timeSpent: "14 Hours of Layered Hand Rubbing",
  },
  {
    id: "edge-chamfering",
    material: "Architectural Solid Monoliths",
    title: "Hand-Sculpted Micro-Chamfering",
    quote: "The fingertips remember sharp machine edges. We relieve every boundary by hand with a soft 3mm curve so touching our furniture feels like smooth river stones worn by running water.",
    steps: [
      "Micro-chamfering of all acute corners",
      "Continuous tactile palm inspection",
      "Raking light reflection audit under 5000K daylight lamps",
      "Master artisan wax seal certification"
    ],
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1400&q=85",
    timeSpent: "Inspected & Signed by Master Finisher",
  },
];

export default function HandPolishingSection() {
  const [activeRitual, setActiveRitual] = useState(0);
  const current = POLISHING_RITUALS[activeRitual];

  return (
    <section id="hand-polishing" className="py-28 bg-[#090D18] text-[#FAF9F6] border-t border-[#162138] relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#121B33]/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#1A2640]">
          <div>
            <div className="flex items-center gap-2.5 text-[#C2A878] text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">
              <Droplets className="w-3.5 h-3.5" />
              <span>Section 03 · Tactile Materiality</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
              The Alchemy of Hand Polishing
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-400 font-light max-w-md leading-relaxed">
            No machine can replicate the sensitivity of a master artisan&apos;s palm. We finish every surface by hand using ancestral European oils, waxes, and diamond abrasives.
          </p>
        </div>

        {/* Material Selection Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {POLISHING_RITUALS.map((ritual, idx) => (
            <button
              key={ritual.id}
              onClick={() => setActiveRitual(idx)}
              className={`text-xs uppercase tracking-[0.2em] px-6 py-3.5 transition-all duration-300 ${
                activeRitual === idx
                  ? "bg-[#18233C] text-white border-b-2 border-[#C2A878] font-medium"
                  : "text-neutral-400 hover:text-white bg-[#0D1424]/80 hover:bg-[#121B30]"
              }`}
            >
              {ritual.material}
            </button>
          ))}
        </div>

        {/* Feature Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* High-Resolution Workshop Visual */}
          <div className="lg:col-span-7 relative aspect-[16/11] bg-[#0E1528] border border-[#202E4E] overflow-hidden group shadow-2xl">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full relative"
            >
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090D18]/90 via-transparent to-transparent" />

              {/* Stamp of certification overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs tracking-widest text-[#FAF9F6]">
                <span className="font-mono text-[#C2A878] text-[11px] uppercase">
                  {current.timeSpent}
                </span>
                <span className="text-[10px] uppercase text-neutral-400 tracking-wider">
                  Hand-Finished in Northern Italy
                </span>
              </div>
            </motion.div>
          </div>

          {/* Editorial Content & Step Rituals */}
          <div className="lg:col-span-5 bg-[#0D1424] p-8 md:p-10 border border-[#1A2640] shadow-2xl flex flex-col justify-between space-y-8">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#C2A878] block mb-2">
                Ancestral Finishing Method
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                {current.title}
              </h3>
              <p className="mt-4 text-xs sm:text-sm text-neutral-300 font-light italic leading-relaxed">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>

            {/* Sequential Steps Checklist */}
            <div className="pt-6 border-t border-[#1C2A48] space-y-3.5">
              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
                Finishing Protocol
              </span>
              {current.steps.map((st, i) => (
                <div key={i} className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="w-4 h-4 rounded-full bg-[#18233C] border border-[#2D3E64] flex items-center justify-center shrink-0 mt-0.5 text-[#C2A878]">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span className="leading-snug">{st}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-[11px] font-mono tracking-wider text-neutral-400 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#C2A878]" />
              <span>Certified Bio-Organic & VOC-Free Sealants</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
