import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Truck, ShieldCheck, Box, Clock, Compass, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Shipping & White-Glove Delivery | VÉLORA Atelier",
  description: "Learn about VÉLORA Atelier's white-glove delivery, in-room placement, uncrating, lead times, and specialized luxury transport.",
};

export default function ShippingPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Specialized Logistics & Curatorial Care
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            White-Glove Delivery & Transport
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl">
            From our artisan workshops in Europe to your private residence, every VÉLORA creation is handled with meticulous curatorial care, ensuring stone monoliths, solid timber joinery, and tailored textiles arrive in flawless state.
          </p>
        </div>

        {/* 4 Pillars of White Glove Delivery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4 hover:border-[#C2A878]/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#121C30] border border-[#C2A878]/30 flex items-center justify-center text-[#C2A878]">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-white">1. White-Glove In-Room Placement</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              Standard for all major furniture pieces—including modular sofas, stone tables, credenzas, and platform beds. Our specialized luxury transport team coordinates a pre-scheduled delivery window and carefully carries each piece into your room of choice.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4 hover:border-[#C2A878]/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#121C30] border border-[#C2A878]/30 flex items-center justify-center text-[#C2A878]">
              <Box className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-white">2. Uncrating & Precision Assembly</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              Monolithic stone slabs, solid oak frameworks, and modular bay locks are assembled by trained technicians according to architectural specifications, followed by levelling and surface inspection.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4 hover:border-[#C2A878]/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#121C30] border border-[#C2A878]/30 flex items-center justify-center text-[#C2A878]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-white">3. Sustainable Packaging Removal</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              We remove all bespoke timber crates, protective corners, and recyclable wrapping from your space, leaving your room immaculately clean and ready for living.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4 hover:border-[#C2A878]/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#121C30] border border-[#C2A878]/30 flex items-center justify-center text-[#C2A878]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-white">4. Scheduled Appointment Window</h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              Prior to dispatch, our transport concierge contacts you directly to select a dedicated date and a guaranteed 2-hour arrival window, accompanied by 30-minute advance transit notifications.
            </p>
          </div>
        </div>

        {/* Lead Times & Delivery Methods */}
        <div className="bg-[#0C1222] border border-[#141D32] p-8 sm:p-12 space-y-8">
          <div className="border-b border-[#141D32] pb-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
              Timeline & Dispatch
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              Crafting & Fulfillment Lead Times
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="space-y-2">
              <span className="text-[#C2A878] font-mono text-[11px] uppercase tracking-wider block">In-Stock Pieces</span>
              <h4 className="text-white font-medium text-base">3 – 7 Business Days</h4>
              <p className="text-neutral-400 font-light leading-relaxed">
                Curated items housed in our regional logistics hubs are prepared and routed for white-glove transit within one week.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[#C2A878] font-mono text-[11px] uppercase tracking-wider block">Made-To-Order</span>
              <h4 className="text-white font-medium text-base">6 – 10 Weeks</h4>
              <p className="text-neutral-400 font-light leading-relaxed">
                Handcrafted bespoke finishes, select stone slabs, and customized upholstery tailored individually by our European master artisans.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[#C2A878] font-mono text-[11px] uppercase tracking-wider block">Tactile Objects & Bedding</span>
              <h4 className="text-white font-medium text-base">2 – 4 Business Days</h4>
              <p className="text-neutral-400 font-light leading-relaxed">
                Tableware, table lamps, and washed linen bedding are dispatched via carbon-neutral insured express parcel service.
              </p>
            </div>
          </div>
        </div>

        {/* Architectural Access & Preparation Checklist */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl text-white">Pre-Delivery Access Checklist</h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Due to the substantial weight and architectural scale of solid stone monoliths and solid hardwood pieces, clients are kindly requested to verify entryway clearances prior to the delivery appointment:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-neutral-300 font-light">
            <div className="flex items-start gap-3 bg-[#0C1222] border border-[#141D32] p-4">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Doorway widths and height clearances along the entire entry corridor</span>
            </div>
            <div className="flex items-start gap-3 bg-[#0C1222] border border-[#141D32] p-4">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Staircase turning radii, landing angles, and overhead chandelier clearance</span>
            </div>
            <div className="flex items-start gap-3 bg-[#0C1222] border border-[#141D32] p-4">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Service elevator dimensions and building freight reservation guidelines</span>
            </div>
            <div className="flex items-start gap-3 bg-[#0C1222] border border-[#141D32] p-4">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span>Clear interior path to the final designated room placement</span>
            </div>
          </div>
        </div>

        {/* Concierge Contact Callout */}
        <div className="bg-[#0C1222] border border-[#C2A878]/40 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-serif text-xl text-white">Need Bespoke Logistics Coordination?</h3>
            <p className="text-xs text-neutral-400 font-light">
              Our Concierge coordinates crane hoisting, complex architectural deliveries, and international air freight.
            </p>
          </div>
          <Link
            href="/contact"
            className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center gap-2 shrink-0"
          >
            <span>Contact Concierge</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
