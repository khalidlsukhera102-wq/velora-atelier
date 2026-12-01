"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, ShieldCheck, HeartHandshake, MapPin, Feather, Sparkles } from "lucide-react";

const ATELIER_GUILDS = [
  {
    guild: "Atelier I · Brianza, Lombardy",
    specialty: "High-Fashion Upholstery & Midnight Velvets",
    quote: "Every stitch in our midnight bouclé is pulled with measured manual tension so the tailored fabric hugs the internal curved frame without wrinkling or loosening over decades of daily repose.",
    artisan: "Master Upholsterer Matteo De Luca",
    experience: "34 Years of Atelier Craft",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
  },
  {
    guild: "Atelier II · Tivoli, Lazio",
    specialty: "Roman Travertine Monoliths & Quarry Carving",
    quote: "Travertine has breathed Roman air for three million years. Our task as stone carvers is not to impose ourselves, but to reveal the geological currents formed by volcanic subterranean springs.",
    artisan: "Senior Stone Mason Lorenzo Conti",
    experience: "Third-Generation Stone Carver",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    guild: "Atelier III · Fyn, Denmark",
    specialty: "Solid French White Oak & Precision Joinery",
    quote: "We listen to the wood before the blade touches it. The grain dictates where the butterfly keys lock and how the solid tabletop expands in the summer warmth.",
    artisan: "Cabinetmaker Erik Lindqvist",
    experience: "Master Joiner · Royal Guild Certified",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function ArtisanCraftsmanshipSection() {
  return (
    <section className="py-28 bg-[#070A12] text-[#FAF9F6] border-t border-[#162138] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#1A2640]">
          <div>
            <div className="flex items-center gap-2.5 text-[#C2A878] text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Section 04 · Generational Mastery</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
              The Guild of European Artisans
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-400 font-light max-w-md leading-relaxed">
            Every piece bearing the VÉLORA Atelier hallmark is handcrafted in dedicated family-owned workshops across Northern Italy, Denmark, and Belgium.
          </p>
        </div>

        {/* 3 Guild Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ATELIER_GUILDS.map((guild, idx) => (
            <motion.div
              key={guild.guild}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="group bg-[#0B101E] border border-[#19243C] hover:border-[#C2A878]/70 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-xl"
            >
              {/* Media image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0F172A]">
                <Image
                  src={guild.image}
                  alt={guild.guild}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B101E] via-transparent to-transparent" />

                {/* Location pill */}
                <div className="absolute top-4 left-4 bg-[#070A12]/80 backdrop-blur-md px-3 py-1 border border-[#202E4B] text-[10px] font-mono tracking-widest text-[#C2A878] flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#C2A878]" />
                  <span>{guild.guild.split("·")[1]?.trim()}</span>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block mb-1">
                    {guild.guild}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-light group-hover:text-[#C2A878] transition-colors">
                    {guild.specialty}
                  </h3>
                  <p className="mt-4 text-xs sm:text-sm text-neutral-300 font-light italic leading-relaxed">
                    &ldquo;{guild.quote}&rdquo;
                  </p>
                </div>

                {/* Artisan credit */}
                <div className="pt-4 border-t border-[#172238] flex items-center justify-between text-[11px] font-mono tracking-wider text-neutral-400">
                  <span className="text-white font-medium">{guild.artisan}</span>
                  <span className="text-[#C2A878]">{guild.experience}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
