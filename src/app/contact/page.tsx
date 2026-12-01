"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    inquiryType: "residential",
    interestPiece: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Breadcrumbs */}
      <div className="border-b border-[#141C30] bg-[#090D18]/90">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3.5 flex items-center gap-2 text-xs text-neutral-400 font-mono tracking-wider">
          <Link href="/" className="hover:text-white transition-colors">
            Atelier
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-600" />
          <span className="text-[#C2A878]">Contact Concierge</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative py-20 px-6 md:px-10 border-b border-[#162138] overflow-hidden bg-gradient-to-b from-[#0B1120] to-[#070A12]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Private Client Advisory & Commissions
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-white tracking-tight">
            Connect with the Atelier
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-light max-w-xl mx-auto leading-relaxed">
            Whether inquiring about bespoke stone dimensions, scheduling a private salon walkthrough, or commissioning a complete residential suite, our curators are at your disposal.
          </p>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="py-20 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-[#0C1222] border border-[#1A2640] p-8 md:p-12 shadow-2xl">
            {submitted ? (
              <div className="text-center py-16 space-y-5 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#101A30] border border-[#C2A878] mx-auto flex items-center justify-center text-[#C2A878]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
                  Inquiry Dispatched
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                  Thank you, {formData.firstName || "esteemed client"}.
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-md mx-auto leading-relaxed">
                  Your communication has been delivered directly to our Senior Private Client Curator. You will receive a bespoke reply within four business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="border border-[#1A2640] text-xs uppercase tracking-[0.2em] px-6 py-3 text-neutral-400 hover:text-white hover:border-[#C2A878] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block mb-1">
                    Direct Concierge Form
                  </span>
                  <h3 className="font-serif text-2xl text-white font-light">
                    Send a Private Inquiry
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Alexander"
                      className="w-full bg-[#070A12] border border-[#1E2D4A] px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C2A878] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Von Wright"
                      className="w-full bg-[#070A12] border border-[#1E2D4A] px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C2A878] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="a.vonwright@domain.com"
                      className="w-full bg-[#070A12] border border-[#1E2D4A] px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C2A878] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (212) 555-0198"
                      className="w-full bg-[#070A12] border border-[#1E2D4A] px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C2A878] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                      Inquiry Nature
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full bg-[#070A12] border border-[#1E2D4A] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C2A878] transition-colors"
                    >
                      <option value="residential">Private Residential Commission</option>
                      <option value="trade">Architect & Interior Designer Trade</option>
                      <option value="salon">Book Flagship Salon Walkthrough</option>
                      <option value="custom">Custom Stone / Sizing Request</option>
                      <option value="order">Existing Order Concierge</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                      Piece or Collection of Interest
                    </label>
                    <input
                      type="text"
                      value={formData.interestPiece}
                      onChange={(e) => setFormData({ ...formData, interestPiece: e.target.value })}
                      placeholder="e.g. Navona Console, Alba Sofa"
                      className="w-full bg-[#070A12] border border-[#1E2D4A] px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C2A878] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2 font-mono">
                    Message or Architectural Scope *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please specify room dimensions, preferred stone/timber finishes, or specific timeline constraints..."
                    className="w-full bg-[#070A12] border border-[#1E2D4A] p-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#C2A878] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-4 px-8 text-xs uppercase tracking-[0.22em] font-semibold transition-all flex items-center justify-center gap-2 shadow-2xl"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry to Concierge</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Channels & Salons */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
                Immediate Desks
              </span>
              <h3 className="font-serif text-2xl text-white font-light">
                Direct Channels
              </h3>

              <div className="space-y-4 text-xs text-neutral-300">
                <div className="flex items-start gap-4 pb-4 border-b border-[#141C30]">
                  <Phone className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[#C2A878] uppercase text-[10px] tracking-wider">
                      Private Client Line
                    </p>
                    <p className="text-white text-sm font-medium mt-0.5">
                      +1 (212) 555-0198 (Americas)
                    </p>
                    <p className="text-white text-sm font-medium mt-0.5">
                      +39 02 8900 1204 (Europe / International)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-4 border-b border-[#141C30]">
                  <Mail className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[#C2A878] uppercase text-[10px] tracking-wider">
                      Concierge Inbox
                    </p>
                    <p className="text-white text-sm mt-0.5">
                      concierge@velora-atelier.com
                    </p>
                    <p className="text-neutral-400 text-[11px] mt-0.5">
                      Average response: Under 4 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[#C2A878] uppercase text-[10px] tracking-wider">
                      Operating Hours
                    </p>
                    <p className="text-white mt-0.5">
                      Monday – Saturday: 08:00 – 20:00 CET / EST
                    </p>
                    <p className="text-neutral-400 text-[11px] mt-0.5">
                      Sunday: Private client appointments only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Flagship Salon Addresses */}
            <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878] block">
                Physical Salons
              </span>
              <h3 className="font-serif text-2xl text-white font-light">
                Visit in Person
              </h3>

              <div className="space-y-4 text-xs text-neutral-300">
                <div className="flex items-start gap-3 pb-3 border-b border-[#141C30]">
                  <MapPin className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">SoHo Flagship Salon</p>
                    <p className="text-neutral-400 text-[11px]">428 Broome St, New York, NY 10013</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-[#141C30]">
                  <MapPin className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Copenhagen Studio & Archive</p>
                    <p className="text-neutral-400 text-[11px]">Bredgade 34, 1260 København K, Denmark</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Milan Material Gallery</p>
                    <p className="text-neutral-400 text-[11px]">Via Solferino 11, 20121 Milano, Italy</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/ateliers"
                  className="w-full bg-[#070A12] border border-[#1E2D4A] hover:border-[#C2A878] text-white py-3 text-center text-xs uppercase tracking-[0.2em] block transition-colors"
                >
                  Explore Salon Walkthroughs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
