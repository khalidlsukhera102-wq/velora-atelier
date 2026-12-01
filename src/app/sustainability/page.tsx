import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Leaf, ShieldCheck, RefreshCw, Sparkles, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Circularity & Sustainability Report | VÉLORA Atelier",
  description: "Our circularity covenant: zero synthetic composites, FSC-certified European hardwoods, and generational longevity.",
};

export default function SustainabilityPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Circularity Covenant
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            Sustainability & Circularity
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            The most sustainable piece of furniture is the one that never needs to be replaced. We build heirlooms designed to endure for a century.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <Leaf className="w-6 h-6 text-[#C2A878]" />
            <h3 className="font-serif text-2xl text-white">100% Solid Earthen Materials</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              We prohibit MDF, synthetic veneers, polyurethane chemical foams, and single-use plastic fasteners. We only specify solid stone, FSC-certified hardwoods, natural latex, and virgin wool.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <RefreshCw className="w-6 h-6 text-[#C2A878]" />
            <h3 className="font-serif text-2xl text-white">Zero-Landfill Circularity</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              All stone offcuts from our Tivoli quarry are crushed into aggregate for architectural terrazzo. All timber shavings from our Danish workshops are converted to biomass fuel for winter heating.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <ShieldCheck className="w-6 h-6 text-[#C2A878]" />
            <h3 className="font-serif text-2xl text-white">Non-Toxic Botanical Finishes</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Our French oaks and American walnuts are finished with hot-pressed linseed oil and organic beeswax—emitting zero harmful VOCs into residential sanctuaries.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <Sparkles className="w-6 h-6 text-[#C2A878]" />
            <h3 className="font-serif text-2xl text-white">Generational Take-Back Service</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Should you ever relocate or reconfigure your residence, our Atelier Buy-Back & Restoration program ensures pieces are refurbished or placed in secondary private collections.
            </p>
          </div>
        </div>

        <div className="p-8 bg-[#0C1222] border border-[#1A2640] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-serif text-xl text-white">Read the Material Provenance Guide</h4>
            <p className="text-xs text-neutral-400">Discover where each piece of timber and stone originates.</p>
          </div>
          <Link
            href="/materials"
            className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors shrink-0"
          >
            Explore Material Lab
          </Link>
        </div>
      </div>
    </div>
  );
}
