import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { RefreshCw, ShieldCheck, CheckCircle2, Truck, ArrowRight, Clock, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "30-Day Home Trial & Returns | VÉLORA Atelier",
  description: "Experience VÉLORA furniture in your private sanctuary with our 30-day home trial, white-glove collection, and transparent return process.",
};

export default function ReturnsPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            The Sanctuary Trial Covenant
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            30-Day Home Trial & Returns
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl">
            We believe that true design resonance cannot be rushed in a showroom. Experiencing how an architectural piece interacts with your home&apos;s shifting daylight, proportions, and acoustics is essential.
          </p>
        </div>

        {/* 3-Step Return Process */}
        <div className="space-y-6">
          <div className="border-b border-[#141D32] pb-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
              Effortless Concierge Assistance
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              The 3-Step Return Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4">
              <span className="text-[#C2A878] font-mono text-xs uppercase tracking-widest block">Step 01</span>
              <h3 className="font-serif text-xl text-white">Contact Concierge</h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Within 30 calendar days of delivery, notify our Client Concierge through your account or by submitting a return request with your order details.
              </p>
            </div>

            <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4">
              <span className="text-[#C2A878] font-mono text-xs uppercase tracking-widest block">Step 02</span>
              <h3 className="font-serif text-xl text-white">White-Glove Pickup</h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Our specialized luxury couriers schedule an in-home appointment to inspect, protective-wrap, and remove the piece directly from your room.
              </p>
            </div>

            <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4">
              <span className="text-[#C2A878] font-mono text-xs uppercase tracking-widest block">Step 03</span>
              <h3 className="font-serif text-xl text-white">Prompt Refund</h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Once received at our European workshop hub and verified for original unblemished condition, your refund is processed to the original payment method.
              </p>
            </div>
          </div>
        </div>

        {/* Eligibility & Conditions */}
        <div className="bg-[#0C1222] border border-[#141D32] p-8 sm:p-12 space-y-8">
          <div className="border-b border-[#141D32] pb-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
              Guidelines & Care
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              Return Eligibility Criteria
            </h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span><strong>Pristine Condition:</strong> The furniture item must be unblemished, free from accidental spills, pet damage, direct outdoor exposure, or post-delivery alterations.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span><strong>Hardware & Documentation:</strong> Must include all original assembly hardware, certificates of quarry authenticity, and care kits.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span><strong>Natural Material Inherent Traits:</strong> Natural variations in travertine veining, microscopic fossil cavities, and solid timber grain are geological signatures rather than defects and do not constitute damage.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
              <span><strong>Bespoke Commissions:</strong> Custom dimensional requests and client-specified upholstery fabrics (COM) are custom-crafted and final sale, except under our 10-Year Craft Covenant.</span>
            </div>
          </div>
        </div>

        {/* Refund Timelines & Fees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#C2A878]">
              <Clock className="w-5 h-5" />
              <h3 className="font-serif text-xl text-white">Refund Processing</h3>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              Approved refunds are credited back to your original payment method within 5 to 10 business days following workshop arrival and inspection confirmation.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#C2A878]">
              <Truck className="w-5 h-5" />
              <h3 className="font-serif text-xl text-white">Return Transit & Exchanges</h3>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              White-glove collection entails a standardized return transit fee covering specialized dual-person handling and uninstallation. Alternatively, clients choosing to exchange for another VÉLORA piece enjoy subsidized return logistics.
            </p>
          </div>
        </div>

        {/* Damaged or Transit Anomalies */}
        <div className="bg-[#0C1222] border border-[#141D32] p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#C2A878]">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="font-serif text-xl text-white">Transit Anomaly Guarantee</h3>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            In the rare event that a piece arrives with an unexpected freight anomaly or delivery defect, simply note it on the courier delivery manifest and notify our concierge within 48 hours. We arrange an immediate complimentary white-glove replacement or artisan restoration at zero expense to you.
          </p>
        </div>

        {/* Support Link */}
        <div className="bg-[#0C1222] border border-[#C2A878]/40 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-serif text-xl text-white">Initiate a Home Trial Return</h3>
            <p className="text-xs text-neutral-400 font-light">
              Our Client Concierge is available Monday through Saturday to coordinate your request.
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
