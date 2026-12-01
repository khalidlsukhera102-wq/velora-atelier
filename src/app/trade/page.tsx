"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, Building2, Layers, Compass, ArrowRight, Download } from "lucide-react";

export default function TradePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firmName: "",
    contactName: "",
    email: "",
    website: "",
    designDiscipline: "Interior Architecture Practice",
    taxId: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Architectural & Commercial Collaborations
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            The Atelier Trade Program
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            Engineered exclusively for licensed architects, interior designers, and luxury hospitality curators specifying residential monoliths and custom contract installations.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <span className="text-2xl font-mono text-[#C2A878]">01</span>
            <h3 className="font-serif text-xl text-white">Tiered Professional Courtesy</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Preferential trade pricing starting at 20% to 35% with no minimum spend requirements on initial residential specifications.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <span className="text-2xl font-mono text-[#C2A878]">02</span>
            <h3 className="font-serif text-xl text-white">3D CAD, BIM & Revit Assets</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Instant access to high-precision 3D models (FBX, OBJ, DWG, Revit) for seamless spatial rendering in client presentations.
            </p>
          </div>

          <div className="bg-[#0C1222] border border-[#1A2640] p-8 space-y-4">
            <span className="text-2xl font-mono text-[#C2A878]">03</span>
            <h3 className="font-serif text-xl text-white">Dedicated Project Architect</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              A single point of contact at our European workshops to oversee dimensional modifications, finish customization, and freight coordination.
            </p>
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-[#0C1222] border border-[#1A2640] p-8 sm:p-12 max-w-4xl mx-auto shadow-2xl">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#C2A878] mx-auto" />
              <h3 className="font-serif text-3xl text-white">Application Received</h3>
              <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed">
                Thank you, {formData.contactName}. Our Trade Liaison team will review your credentials and issue your Atelier Trade Credentials within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-[#162138] pb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878]">
                  Verification & Credentialing
                </span>
                <h3 className="font-serif text-2xl text-white font-light mt-1">
                  Apply for Atelier Trade Privileges
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Architecture / Design Firm Name</label>
                  <input
                    type="text"
                    required
                    value={formData.firmName}
                    onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Lead Contact Name</label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Professional Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Portfolio or Studio Website</label>
                  <input
                    type="text"
                    required
                    placeholder="https://studio.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Primary Discipline</label>
                <select
                  value={formData.designDiscipline}
                  onChange={(e) => setFormData({ ...formData, designDiscipline: e.target.value })}
                  className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                >
                  <option>Interior Architecture Practice</option>
                  <option>Residential Architecture Firm</option>
                  <option>Luxury Hospitality Developer</option>
                  <option>Yacht & Private Aviation Stylist</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Submit Trade Application</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
