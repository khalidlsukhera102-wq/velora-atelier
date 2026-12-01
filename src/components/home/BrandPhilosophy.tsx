"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Shield, Feather, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Compass,
    num: "01",
    title: "Monolithic Geology",
    subtitle: "Roman Quarried Travertine",
    description: "We work directly with historic family-owned quarries in Tivoli. Each stone block is carved with minimal intervention, honouring the millions of years of mineral layering within.",
  },
  {
    icon: Feather,
    num: "02",
    title: "Tactile Honesty",
    subtitle: "Heavyweight Bouclé & Belgian Flax",
    description: "Every fabric in our upholstery archive is spun from unblended virgin fibers. High pile textures that bring acoustic quietness and warmth to modern residential spaces.",
  },
  {
    icon: Shield,
    num: "03",
    title: "Generational Joinery",
    subtitle: "Certified European Hardwoods",
    description: "We eschew fast veneers and composite substrates. All wooden structures are crafted from solid sustainably harvested French white oak and beech with heirloom butterfly tenons.",
  },
  {
    icon: Sparkles,
    num: "04",
    title: "White Glove Stewardship",
    subtitle: "In-Room Assembly & Packaging Care",
    description: "Our dedicated logistics teams unpack, inspect, level, and place each piece in your designated room, removing all protective packaging for comprehensive recycling.",
  },
];

export default function BrandPhilosophy() {
  return (
    <section id="brand-philosophy" className="py-24 bg-[#FAF9F6] border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-8 border-b border-neutral-200">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C2A878] block mb-2">
              Our Design Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 font-light tracking-tight">
              Quiet Luxury Conceived to Transcend Seasons
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs md:text-sm text-neutral-600 font-light leading-relaxed">
              In a culture of fleeting novelties, VÉLORA Atelier returns to the fundamental essence of architecture: weight, proportion, texture, and light.
            </p>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="group p-8 bg-white border border-neutral-200 hover:border-neutral-900 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-neutral-400 mb-6">
                    <span className="font-mono text-sm tracking-widest">{pillar.num}</span>
                    <Icon className="w-5 h-5 text-neutral-500 group-hover:text-[#C2A878] transition-colors" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C2A878] font-medium block">
                    {pillar.subtitle}
                  </span>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal mt-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-neutral-500 font-light mt-3 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-100">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-400 group-hover:text-black flex items-center gap-1 transition-colors">
                    <span>Learn More</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Split Banner */}
        <div className="mt-16 bg-[#1A1817] text-[#FAF9F6] p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C2A878] font-medium block">
              Bespoke Residential Consultation
            </span>
            <h3 className="font-serif text-2xl md:text-4xl font-light text-white leading-tight">
              Curate Your Home with Our Spatial Architecture Studio
            </h3>
            <p className="text-xs md:text-sm text-neutral-400 font-light max-w-2xl leading-relaxed">
              Book a complimentary spatial consultation with our Copenhagen &amp; SoHo interior designers. Receive 3D room visualisations, material swatches, and tailored layout plans.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/interior-design"
              className="bg-[#FAF9F6] text-[#141211] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C2A878] hover:text-white transition-colors flex items-center gap-2"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
