import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ShieldCheck, Check, Droplets, Sun, Wind } from "lucide-react";

export const metadata = {
  title: "Stone & Wood Care Guide | VÉLORA Atelier",
  description: "Preservation instructions for unsealed Roman travertine, oiled French white oak, and Belgian bouclé.",
};

export default function CareGuidePage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Generational Preservation
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            Stone & Wood Care Guide
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            Honest materials age with dignity. By observing a few mindful preservation practices, your VÉLORA pieces will develop a rich, storied patina across generations.
          </p>
        </div>

        {/* Section 1: Roman Travertine */}
        <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6">
          <div className="flex items-center gap-3 text-[#C2A878]">
            <Droplets className="w-5 h-5" />
            <h2 className="font-serif text-2xl text-white">Roman Travertine & Natural Stone</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Our travertine is quarried in Tivoli and sealed with a breathable, invisible bio-protective penetrating sealant. The natural cavities and porous striations remain breathable.
          </p>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Clean immediately with a soft, lint-free damp microfiber cloth and pH-neutral stone soap.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Avoid citrus juices, wine, vinegar, and acidic or abrasive household chemical cleaners.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>We provide a complimentary annual stone nourishment kit with every monolithic table purchase.</span>
            </li>
          </ul>
        </div>

        {/* Section 2: Solid French Oak */}
        <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6">
          <div className="flex items-center gap-3 text-[#C2A878]">
            <Sun className="w-5 h-5" />
            <h2 className="font-serif text-2xl text-white">Solid French Oak & European Hardwoods</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Every dining monolith and credenza is hand-rubbed with organic hot-pressed linseed oil and raw beeswax. Timber is an organic living medium that adapts to spatial climate.
          </p>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Maintain relative indoor humidity between 40% and 60% to prevent seasonal joint movement.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Reapply organic furniture oil or beeswax once annually along the natural grain direction.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Use felt glides and trivets beneath hot vessels to prevent thermal shock marks.</span>
            </li>
          </ul>
        </div>

        {/* Section 3: Italian Bouclé & Belgian Linen */}
        <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6">
          <div className="flex items-center gap-3 text-[#C2A878]">
            <Wind className="w-5 h-5" />
            <h2 className="font-serif text-2xl text-white">Italian Wool-Bouclé & Belgian Linen</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Woven in Northern Italy from virgin wool and organic cotton. Our yarns receive a specialized nanotech repellent bath prior to weaving that causes liquids to bead on contact.
          </p>
          <ul className="space-y-2 text-xs text-neutral-400">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Vacuum weekly using a soft upholstery brush attachment on low suction setting.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>In the event of accidental spills, blot gently with a dry undyed linen cloth. Never scrub.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>All cushions feature tailored hidden zippers for professional eco-friendly dry cleaning.</span>
            </li>
          </ul>
        </div>

        <div className="pt-8 border-t border-[#162138] flex justify-between items-center text-xs">
          <span className="text-neutral-400">Questions regarding specific stain treatment?</span>
          <Link href="/interior-design" className="text-[#C2A878] hover:text-white uppercase tracking-widest">
            Contact Atelier Care Specialist →
          </Link>
        </div>
      </div>
    </div>
  );
}
