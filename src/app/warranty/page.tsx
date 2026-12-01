import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Check, Award, Compass, ArrowRight } from "lucide-react";

export const metadata = {
  title: "The 10-Year Craft Covenant | VÉLORA Atelier",
  description: "Our generational guarantee covering structural timber joinery, solid stone integrity, and master craftsmanship.",
};

export default function WarrantyPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Generational Assurance
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            The 10-Year Craft Covenant
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            Every VÉLORA Atelier creation is built to outlive the fast-furniture cycle. We stand behind our master joiners and stone sculptors with an uncompromising decade-long covenant.
          </p>
        </div>

        {/* Covenant Details */}
        <div className="bg-[#0C1222] border border-[#C2A878] p-8 sm:p-12 space-y-8 shadow-2xl">
          <div className="flex items-center gap-3 pb-6 border-b border-[#1A2640]">
            <Award className="w-8 h-8 text-[#C2A878]" />
            <div>
              <h2 className="font-serif text-2xl text-white">The Atelier Structural Covenant</h2>
              <span className="text-xs text-[#C2A878] font-mono">10 Years from White Glove Delivery</span>
            </div>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            <div>
              <h3 className="font-serif text-lg text-white mb-2">1. Solid Timber Frames & Mortise Joinery</h3>
              <p>
                Guaranteed against structural loosening, internal frame fracturing, joint separation, and warping of solid kiln-dried beech, oak, and walnut timber frames.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-lg text-white mb-2">2. Solid Quarry Travertine & Marble Slabs</h3>
              <p>
                Guaranteed against structural stone shear or plinth detachment under normal residential architectural use. (Natural microscopic subterranean fossil cavities and mineral variations are hallmarks of geological authenticity and not defects).
              </p>
            </div>

            <div>
              <h3 className="font-serif text-lg text-white mb-2">3. Architectural Metal Hardware & Pneumatic Reveals</h3>
              <p>
                All custom solid brass glides, concealed German-engineered soft-close hinges, and bronze plinths are guaranteed for flawless continuous operation.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-lg text-white mb-2">4. White Glove Repair or Replacement</h3>
              <p>
                In the rare event of a warrantable issue, VÉLORA dispatches our specialized luxury transport curators to inspect, repair, or replace the piece in your residence at zero cost to you.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#1A2640] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-neutral-400">Registered to your client account upon delivery.</span>
            <Link
              href="/interior-design"
              className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center gap-2"
            >
              <span>Submit Warranty Inquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
