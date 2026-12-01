import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ArrowRight, Sparkles, ShieldCheck, Compass, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About VÉLORA Atelier | Heritage, Craftsmanship & Architectural Living",
  description: "Discover the heritage of VÉLORA Atelier. Handcrafted luxury furniture, monolithic stone tables, and timeless sculptural silhouettes created by European master artisans.",
};

const ATELIER_PILLARS = [
  {
    number: "01",
    title: "Honest Monolithic Materials",
    subtitle: "Quarried & Harvested with Reverence",
    description: "Every piece begins at the earth. We source un-filled Roman travertine directly from Tivoli, sustainably felled old-growth European white oaks from PEFC-certified French forests, and textured boucle woven by generational mills in Piedmont.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Generational Joinery",
    subtitle: "Built Without Compromise",
    description: "Our artisans reject artificial adhesives and veneers where solid timber belongs. Exposed butterfly mortise keys, hand-cut dovetails, and steam-bent solid beech crest rails ensure our creations withstand decades of daily rituals.",
    icon: Award,
  },
  {
    number: "03",
    title: "Spatial Stillness",
    subtitle: "Brutalist Rhythm & Nordic Warmth",
    description: "Our design studio operates at the intersection of brutalist architectural purity and Mediterranean ease. We craft furniture that creates a sanctuary of quiet contemplation, transforming houses into sacred living spaces.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "The 10-Year Craft Covenant",
    subtitle: "Generational Heirlooms",
    description: "Every commission comes inscribed with an individualized archive number and our 10-year structural covenant. If a joint ever loosens or a stone facet requires honing, our itinerant master artisans will restore it to original splendor.",
    icon: ShieldCheck,
  },
];

const FLAGSHIPS = [
  {
    city: "New York",
    neighborhood: "SoHo Flagship Salon",
    address: "428 Broome Street, New York, NY 10013",
    hours: "Tuesday – Sunday, 10:00 – 19:00 (Private Walk-in & Appointments)",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    city: "Copenhagen",
    neighborhood: "Design Studio & Archive",
    address: "Bredgade 34, 1260 København K, Denmark",
    hours: "Monday – Friday, 09:00 – 18:00 (By Appointment)",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    city: "Milan",
    neighborhood: "Brera Material Gallery",
    address: "Via Solferino 11, 20121 Milano, Italy",
    hours: "Monday – Saturday, 10:00 – 19:30 (Curated Salons)",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="border-b border-[#141C30] bg-[#090D18]/90">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3.5 flex items-center gap-2 text-xs text-neutral-400 font-mono tracking-wider">
          <Link href="/" className="hover:text-white transition-colors">
            Atelier
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-600" />
          <span className="text-[#C2A878]">About VÉLORA Atelier</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[580px] md:min-h-[680px] flex items-center justify-center overflow-hidden border-b border-[#162138] px-6 py-24">
        <Image
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=95"
          alt="VÉLORA Atelier Heritage"
          fill
          priority
          sizes="100vw"
          className="object-cover filter brightness-[0.4] contrast-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/50 to-transparent" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#070A12]/30 to-[#070A12]/80" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#070A12]/80 backdrop-blur-md border border-[#C2A878]/60 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C2A878] shadow-2xl">
            <Sparkles className="w-3.5 h-3.5 text-[#C2A878]" />
            <span>Founded in Copenhagen & Milan</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.08] text-balance">
            The Architecture of Silence & Substance.
          </h1>

          <p className="text-base sm:text-lg text-neutral-300 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            VÉLORA Atelier was established with a singular architectural conviction: that human beings flourish in environments composed of honest, enduring earthen materials shaped by disciplined artisan hands.
          </p>

          <div className="pt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3.5 px-8 text-xs uppercase tracking-[0.22em] font-medium transition-all shadow-xl"
            >
              Explore Catalogue
            </Link>
            <Link
              href="/ateliers"
              className="border border-[#1A2640] hover:border-[#C2A878] text-neutral-300 hover:text-white py-3.5 px-8 text-xs uppercase tracking-[0.22em] transition-all bg-[#090D18]/70 backdrop-blur-sm"
            >
              Book Private Salon
            </Link>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10 border-b border-[#141C30]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
              Our Genesis
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light leading-tight">
              In an age of rapid consumption, we chose the slower path of permanent form.
            </h2>
            <p className="text-sm text-neutral-300 font-light leading-relaxed">
              Founded in 2018 by architects and master cabinetmakers, VÉLORA unites the geometric clarity of Danish modernism with the textural sensuality of Northern Italian stone craftsmanship.
            </p>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              Every dining table, low-slung credenza, and modular sofa we build is treated as a residential monolith. We do not manufacture furniture for a single season; we shape spatial anchors meant to be inherited by your children.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#0C1222] border border-[#1A2640]">
              <Image
                src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1000&q=85"
                alt="Artisan Timber Workshop"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover filter brightness-90 hover:brightness-100 transition-all duration-700"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-[#0C1222] border border-[#1A2640] translate-y-6">
              <Image
                src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=85"
                alt="Quarried Travertine Stone"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover filter brightness-90 hover:brightness-100 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10 border-b border-[#141C30]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Craft Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
            Four Tenets of the Atelier
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Standards that govern every cut of the saw, chisel stroke, and hand-rubbed wax finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ATELIER_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="p-8 bg-[#0C1222] border border-[#1A2640] hover:border-[#C2A878]/60 transition-all duration-500 space-y-4 shadow-xl group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#C2A878] tracking-widest font-semibold">
                    {pillar.number}
                  </span>
                  <Icon className="w-5 h-5 text-[#C2A878] group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-serif text-xl text-white font-normal pt-2">
                  {pillar.title}
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-[#C2A878] font-mono">
                  {pillar.subtitle}
                </p>
                <p className="text-xs text-neutral-400 font-light leading-relaxed pt-1">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Atelier Locations */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#141C30]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block mb-2">
              Global Presence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
              Our Physical Sanctuaries
            </h2>
          </div>
          <Link
            href="/ateliers"
            className="text-xs uppercase tracking-[0.2em] text-[#C2A878] hover:text-white transition-colors flex items-center gap-1.5 mt-4 md:mt-0 font-medium"
          >
            <span>Book Private Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {FLAGSHIPS.map((f) => (
            <div
              key={f.city}
              className="bg-[#0C1222] border border-[#1A2640] overflow-hidden group shadow-2xl flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#090D18]">
                <Image
                  src={f.image}
                  alt={`${f.city} Atelier`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878]">
                    {f.city}
                  </span>
                  <h3 className="font-serif text-xl text-white font-medium mt-1">
                    {f.neighborhood}
                  </h3>
                  <p className="text-xs text-neutral-300 font-light mt-2">
                    {f.address}
                  </p>
                </div>
                <p className="text-[11px] text-neutral-500 font-mono pt-3 border-t border-[#141C30]">
                  {f.hours}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
