"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

const ATELIER_LOCATIONS = [
  {
    city: "New York",
    name: "SoHo Flagship Atelier",
    address: "428 Broome Street, New York, NY 10013",
    hours: "Tuesday – Saturday: 10:00 – 19:00 (Private Salons by Appointment)",
    phone: "+1 (212) 555-0198",
    email: "soho@velora-atelier.com",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    city: "Copenhagen",
    name: "Bredgade Design Studio",
    address: "Bredgade 34, 1260 København K, Denmark",
    hours: "Monday – Friday: 10:00 – 18:00",
    phone: "+45 33 12 44 80",
    email: "cph@velora-atelier.com",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
  },
  {
    city: "Milan",
    name: "Brera Design Gallery",
    address: "Via Solferino 11, 20121 Milano MI, Italy",
    hours: "Tuesday – Saturday: 11:00 – 19:30",
    phone: "+39 02 8945 3320",
    email: "milano@velora-atelier.com",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function AteliersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedAtelier, setSelectedAtelier] = useState("SoHo Flagship Atelier (New York)");

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Physical Sanctuaries
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            Our Global Ateliers
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            Experience our furniture pieces in person. Walk across monolithic travertine plinths, test our Italian bouclé seating, and consult directly with our spatial architects.
          </p>
        </div>

        {/* Ateliers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ATELIER_LOCATIONS.map((atelier) => (
            <div key={atelier.name} className="bg-[#0C1222] border border-[#1A2640] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] bg-[#0E1528] overflow-hidden">
                  <Image src={atelier.image} alt={atelier.name} fill sizes="400px" className="object-cover" />
                  <span className="absolute top-3 left-3 bg-[#070A12]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase font-mono tracking-widest text-[#C2A878] border border-[#202E4B]">
                    {atelier.city}
                  </span>
                </div>

                <div className="p-6 space-y-4 text-xs">
                  <h3 className="font-serif text-2xl text-white font-medium">{atelier.name}</h3>

                  <div className="space-y-2 text-neutral-300 font-light">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                      <span>{atelier.address}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                      <span>{atelier.hours}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#C2A878] shrink-0" />
                      <span>{atelier.phone}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#C2A878] shrink-0" />
                      <span>{atelier.email}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => {
                    setSelectedAtelier(atelier.name);
                    const el = document.getElementById("reserve-salon");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full bg-[#1A2640] hover:bg-[#C2A878] text-white hover:text-[#070A12] py-2.5 text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  Book Private Salon Here
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        <div id="reserve-salon" className="bg-[#0C1222] border border-[#1A2640] p-8 sm:p-12 max-w-3xl mx-auto shadow-2xl">
          {submitted ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#C2A878] mx-auto" />
              <h3 className="font-serif text-2xl text-white">Private Salon Booked</h3>
              <p className="text-xs text-neutral-300">
                Our concierge has received your request and will confirm your champagne welcome reservation.
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
              <div className="border-b border-[#162138] pb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C2A878]">
                  Private Salon Reservation
                </span>
                <h3 className="font-serif text-2xl text-white font-light mt-1">
                  Schedule Your Atelier Visit
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Selected Atelier</label>
                <select
                  value={selectedAtelier}
                  onChange={(e) => setSelectedAtelier(e.target.value)}
                  className="w-full bg-[#070A12] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                >
                  <option>SoHo Flagship Atelier (New York)</option>
                  <option>Bredgade Design Studio (Copenhagen)</option>
                  <option>Brera Design Gallery (Milan)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>Confirm Salon Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
