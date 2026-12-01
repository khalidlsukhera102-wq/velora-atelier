"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CookiePreferencesPage() {
  const { showToast } = useStore();
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    experience: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Cookie preferences updated successfully.");
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Client Privacy Controls
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-white font-light tracking-tight">
            Cookie Preferences
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Configure how VÉLORA Atelier utilizes cookies and local storage tokens to deliver our luxury digital experience.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6 bg-[#0C1222] border border-[#1A2640] p-8 shadow-2xl">
          <div className="space-y-6">
            <div className="flex items-start justify-between pb-6 border-b border-[#162138] gap-4">
              <div>
                <h3 className="font-serif text-lg text-white font-medium">Essential Technical Cookies</h3>
                <p className="text-xs text-neutral-400 font-light mt-1">
                  Required for session management, bag persistence, and checkout token security. Cannot be disabled.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878] bg-[#101A30] px-3 py-1 border border-[#202E4B] shrink-0">
                Always Active
              </span>
            </div>

            <div className="flex items-start justify-between pb-6 border-b border-[#162138] gap-4">
              <div>
                <h3 className="font-serif text-lg text-white font-medium">Sensory Experience & Wishlist</h3>
                <p className="text-xs text-neutral-400 font-light mt-1">
                  Saves your recently viewed stone plinths and private wishlist across browser sessions.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={preferences.experience}
                  onChange={(e) => setPreferences({ ...preferences, experience: e.target.checked })}
                  className="w-4 h-4 accent-[#C2A878]"
                />
              </label>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg text-white font-medium">Anonymous Analytics</h3>
                <p className="text-xs text-neutral-400 font-light mt-1">
                  Helps us understand spatial navigation patterns to continuously refine our digital salon.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                  className="w-4 h-4 accent-[#C2A878]"
                />
              </label>
            </div>
          </div>

          <div className="pt-6 border-t border-[#162138] flex justify-end">
            <button
              type="submit"
              className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
