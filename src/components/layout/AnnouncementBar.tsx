"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Globe } from "lucide-react";

const ANNOUNCEMENTS = [
  "COMPLIMENTARY WHITE-GLOVE RESIDENTIAL DELIVERY ON CURATIONS OVER $2,500",
  "THE NOCTURNE EDIT: MIDNIGHT ITALIAN BOUCLÉ & HONED TRAVERTINE NOW LIVE",
  "PRIVATE ATELIER APPOINTMENTS NOW OPEN IN SOHO, MILAN & COPENHAGEN",
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-[#050811] text-[#FAF9F6] text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase py-2.5 px-4 relative z-40 border-b border-[#141D32]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left region label */}
        <div className="hidden lg:flex items-center gap-2 text-neutral-400 font-normal normal-case tracking-normal text-[11px] shrink-0">
          <Globe className="w-3.5 h-3.5 text-[#C2A878]" />
          <span>VÉLORA Atelier · Worldwide White-Glove Logistics</span>
        </div>

        {/* Center sliding message */}
        <div className="flex-1 flex items-center justify-center gap-3">
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
            }
            className="text-neutral-400 hover:text-[#C2A878] transition-colors p-0.5"
            aria-label="Previous announcement"
          >
            <ChevronLeft className="w-3 h-3" />
          </button>

          <div className="overflow-hidden h-4 flex items-center justify-center text-center">
            <span
              key={currentIndex}
              className="inline-block animate-fade-in transition-all duration-500 whitespace-nowrap text-[#FAF9F6]/95"
            >
              {ANNOUNCEMENTS[currentIndex]}
            </span>
          </div>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
            className="text-neutral-400 hover:text-[#C2A878] transition-colors p-0.5"
            aria-label="Next announcement"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Right close & currency */}
        <div className="flex items-center gap-4">
          <span className="hidden lg:inline-block text-[#C2A878] text-[10px] font-mono tracking-wider">USD ($)</span>
          <button
            onClick={() => setIsVisible(false)}
            className="text-neutral-400 hover:text-white transition-colors p-1"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
