import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Atelier & Legal Governance | VÉLORA Atelier",
  description: "Review the terms and conditions governing bespoke furniture commissions, white-glove delivery, and salon appointments at VÉLORA Atelier.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Legal Terms & Conditions
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-white font-light tracking-tight">
            Terms of Atelier
          </h1>
          <p className="text-xs text-neutral-400 font-mono">
            Effective Date: November 2026
          </p>
        </div>

        <div className="space-y-8 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">1. Scope of Agreement</h2>
            <p>
              These Terms govern all commissions, acquisitions, and design services arranged through the VÉLORA Atelier online portal, physical salons, or authorized trade representatives.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">2. Natural Material Variations</h2>
            <p>
              Each VÉLORA piece is sculpted from natural quarry stone (travertine, marble) or slow-growth European timber. Natural mineral striations, tonal gradients, microscopic fossiled cavities, and wood grain variations are intrinsic hallmarks of authentic geological materials, distinguishing genuine works from artificial replicas.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">3. White Glove Delivery & Access</h2>
            <p>
              White-glove delivery includes in-room placement, uncrating, precision assembly, and debris removal. The client is responsible for verifying that entry corridors, elevators, and doorways accommodate the specified piece dimensions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">4. 30-Day Sanctuary Home Trial</h2>
            <p>
              Clients enjoy a 30-day home trial period from the date of white glove delivery. If a standard piece does not achieve absolute harmony in your space, our logistics team will collect the piece for exchange or full refund, less a standardized transit fee.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
