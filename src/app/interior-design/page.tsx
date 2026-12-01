"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Check,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function InteriorDesignPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    spaceType: "Living Room Sanctuary",
    location: "Virtual 3D Consultation",
    timeline: "Immediate (1-3 months)",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Hero Banner */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden border-b border-[#162138] px-6 py-24 text-center">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
          alt="VÉLORA Atelier Interior Design"
          fill
          priority
          sizes="100vw"
          className="object-cover filter brightness-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/60 to-[#070A12]/40" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Atelier Bespoke Spatial Planning
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight leading-tight">
            Curated Spaces for Sensory Stillness
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light max-w-xl mx-auto leading-relaxed">
            Collaborate directly with our Copenhagen and Milan interior architects to sculpt harmonious living environments tailored to your architectural footprint.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-b border-[#162138]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878]">
            Three Tiers of Engagement
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
            Architectural Design Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878]">Tier 01</span>
              <h3 className="font-serif text-2xl text-white">Virtual 3D Consultation</h3>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Complimentary 45-minute video session with an atelier architect. We analyze your floor plan and provide curated 3D spatial elevations and material palettes.
              </p>
              <ul className="space-y-2 text-xs text-neutral-400 pt-2">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> 3D Spatial Walkthrough</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> Digital Swatch Palette</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> Complimentary Service</li>
              </ul>
            </div>
            <a
              href="#booking-form"
              className="block w-full text-center bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Book Virtual Session
            </a>
          </div>

          <div id="atelier" className="bg-[#0C1222] border border-[#C2A878] p-8 space-y-6 flex flex-col justify-between relative shadow-xl">
            <div className="absolute top-4 right-4 bg-[#C2A878] text-[#070A12] text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 font-bold">
              Flagship Signature
            </div>
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878]">Tier 02</span>
              <h3 className="font-serif text-2xl text-white">In-Atelier Salon</h3>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Private private viewing in our SoHo (New York), Copenhagen (Bredgade), or Milan (Brera) ateliers. Touch raw stone slabs, test upholstery, and explore custom sizing.
              </p>
              <ul className="space-y-2 text-xs text-neutral-400 pt-2">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> Private Champagne Reception</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> Tactile 120+ Finish Library</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> Dedicated Master Joiner</li>
              </ul>
            </div>
            <a
              href="#booking-form"
              className="block w-full text-center bg-[#C2A878] text-[#070A12] hover:bg-white py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Reserve Salon Appointment
            </a>
          </div>

          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878]">Tier 03</span>
              <h3 className="font-serif text-2xl text-white">Turnkey Residence Styling</h3>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                End-to-end residential curation for private residences, luxury chalets, and yachts. Includes bespoke commission coordination and on-site white-glove installation.
              </p>
              <ul className="space-y-2 text-xs text-neutral-400 pt-2">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> Bespoke Millwork & Stone</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> On-Site Architect Direction</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#C2A878]" /> White Glove Handover</li>
              </ul>
            </div>
            <Link
              href="/trade"
              className="block w-full text-center border border-[#1A2640] hover:border-[#C2A878] text-white py-3 text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Inquire for Residences
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking-form" className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-[#0C1222] border border-[#1A2640] p-8 sm:p-12 shadow-2xl">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#C2A878] mx-auto" />
              <h3 className="font-serif text-3xl text-white">Consultation Requested</h3>
              <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed">
                Our Senior Spatial Architect will review your specifications and contact you within 24 hours to confirm your private design session.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-xs uppercase tracking-widest text-[#C2A878] hover:text-white"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 border-b border-[#162138] pb-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878]">
                  Direct Atelier Access
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                  Schedule Private Consultation
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Lady Vivienne Montgomery"
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-3 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-3 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Space Typology</label>
                  <select
                    value={formData.spaceType}
                    onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-3 focus:outline-none focus:border-[#C2A878]"
                  >
                    <option>Living Room Sanctuary</option>
                    <option>Dining Refectory</option>
                    <option>Master Bedroom Suite</option>
                    <option>Complete Penthouse / Villa</option>
                    <option>Hospitality / Commercial Salon</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Consultation Atelier</label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-3 focus:outline-none focus:border-[#C2A878]"
                  >
                    <option>Virtual 3D Consultation (Worldwide)</option>
                    <option>SoHo Flagship Atelier (New York)</option>
                    <option>Copenhagen Studio (Bredgade)</option>
                    <option>Milan Gallery (Brera)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Project Details or Architectural Dimensions (Optional)</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Share ceiling heights, room dimensions, natural lighting, or specific stone/wood preferences..."
                  className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-3 focus:outline-none focus:border-[#C2A878]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Request Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
