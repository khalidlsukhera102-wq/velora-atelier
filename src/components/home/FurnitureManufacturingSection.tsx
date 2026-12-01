"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Hammer, Sparkles, CheckCircle2, ShieldCheck, Factory, ArrowRight } from "lucide-react";

const MANUFACTURING_STEPS = [
  {
    step: "01",
    phase: "Material Extraction",
    title: "Old-Growth Sustainable Timber Sourcing",
    description: "Every timber beam is hand-selected from certified sustainably managed European forests in France and Germany. We only select logs with dense annual rings for maximum structural stability and timeless grain character.",
    image: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=85",
    metrics: "100% FSC-Certified Hardwood",
  },
  {
    step: "02",
    phase: "Thermal Shaping",
    title: "Precision Steam-Bending & Kiln Seasoning",
    description: "Solid ash and beech timbers are gently softened in steam chambers at 100°C, then bent along custom architectural aluminum jigs to form fluid, unbroken curvilinear silhouettes that cannot crack or splinter.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=85",
    metrics: "96 Hours Kiln Drying to 8% Moisture",
  },
  {
    step: "03",
    phase: "Generational Joinery",
    title: "Hand-Cut Mortise & Tenon Architecture",
    description: "We strictly reject staple guns, particle board, or quick knock-down cam locks. Every joint is locked with interlocking solid wood tenons, reinforced with butterfly keys that expand and contract naturally with changing seasons.",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=85",
    metrics: "Zero Composite Fasteners",
  },
  {
    step: "04",
    phase: "Structural Balancing",
    title: "Artisanal Caliper Inspection & Planing",
    description: "Before moving to the upholstery and polishing ateliêrs, master woodworkers hand-plane every edge with Japanese hand planes, testing structural deflection under 250kg pressure loads to ensure generational durability.",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=85",
    metrics: "±0.5mm Precision Tolerance",
  },
];

export default function FurnitureManufacturingSection() {
  return (
    <section id="manufacturing-process" className="py-28 bg-[#070A12] text-[#FAF9F6] border-t border-[#162138] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20 pb-8 border-b border-[#1A2640]">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 text-[#C2A878] text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">
              <Factory className="w-3.5 h-3.5" />
              <span>Section 02 · Manufacturing Discipline</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white leading-tight">
              Honest Manufacturing.<br className="hidden sm:inline" /> Industrial Rigor Meets Master Woodworking.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              At VÉLORA Atelier, luxury is defined from the inside out. We manufacture furniture designed to outlast fast trends and stand firm for generations.
            </p>
          </div>
        </div>

        {/* Scroll-Based 4-Step Manufacturing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {MANUFACTURING_STEPS.map((stepItem, idx) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group bg-[#0B101E] border border-[#19243C] hover:border-[#C2A878]/60 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-xl"
            >
              {/* Media Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0F172A]">
                <Image
                  src={stepItem.image}
                  alt={stepItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B101E] via-transparent to-transparent" />

                {/* Step badge */}
                <div className="absolute top-4 left-4 bg-[#070A12]/80 backdrop-blur-md px-3 py-1 border border-[#202E4B] text-[11px] font-mono tracking-widest text-[#C2A878]">
                  STAGE {stepItem.step} · {stepItem.phase}
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif text-2xl text-white font-light group-hover:text-[#C2A878] transition-colors duration-300">
                    {stepItem.title}
                  </h3>
                  <p className="mt-4 text-xs sm:text-sm text-neutral-300/80 font-light leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                {/* Technical Metric footer */}
                <div className="mt-8 pt-4 border-t border-[#172238] flex items-center justify-between text-[11px] font-mono tracking-wider text-neutral-400">
                  <span className="flex items-center gap-1.5 text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C2A878]" />
                    {stepItem.metrics}
                  </span>
                  <span className="text-neutral-500 group-hover:text-neutral-300 transition-colors">
                    Stage 0{idx + 1} of 04
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
