"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Search, ChevronRight, ChevronDown, Heart, User, MapPin } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { useStore } from "@/context/StoreContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { setIsSearchOpen, setIsWishlistOpen, wishlist } = useStore();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-sm bg-[#070A12] text-[#FAF9F6] h-full shadow-2xl flex flex-col z-10 animate-fade-in overflow-y-auto border-r border-[#162138]">
        {/* Top Header */}
        <div className="p-6 border-b border-[#162138] flex items-center justify-between">
          <div>
            <span className="font-serif text-xl tracking-[0.2em] uppercase font-light text-white">
              VÉLORA
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#C2A878] block">
              Atelier · Living
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Mobile Search */}
        <div className="p-5 border-b border-[#162138]">
          <button
            onClick={() => {
              onClose();
              setIsSearchOpen(true);
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 bg-[#0D1527] text-neutral-400 text-xs tracking-wider uppercase border border-[#202E4B]"
          >
            <Search className="w-4 h-4 text-[#C2A878]" />
            <span>Search travertine, sofas, lighting...</span>
          </button>
        </div>

        {/* Navigation Accordion */}
        <div className="flex-1 py-4 px-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <div key={link.label} className="border-b border-[#162138] py-3">
              {link.megaMenu ? (
                <div>
                  <button
                    onClick={() =>
                      setExpandedSection(
                        expandedSection === link.label ? null : link.label
                      )
                    }
                    className="w-full flex items-center justify-between text-left text-sm font-medium tracking-[0.15em] uppercase text-neutral-200 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 transition-transform ${
                        expandedSection === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Submenu */}
                  {expandedSection === link.label && (
                    <div className="mt-3 pl-3 space-y-4 pt-2 border-l-2 border-[#C2A878]/60">
                      {link.megaMenu.categories.map((cat, cIdx) => (
                        <div key={cIdx} className="space-y-1.5">
                          <p className="text-[11px] font-semibold text-[#C2A878] tracking-wider uppercase font-mono">
                            {cat.name}
                          </p>
                          <ul className="space-y-1 pl-2">
                            {cat.links.map((sub, sIdx) => (
                              <li key={sIdx}>
                                <Link
                                  href={sub.href}
                                  onClick={onClose}
                                  className="text-xs text-neutral-300 hover:text-white py-1 block"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between text-sm font-medium tracking-[0.15em] uppercase text-neutral-200 hover:text-white"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[9px] bg-[#C2A878] text-[#070A12] px-1.5 py-0.5 font-semibold font-mono">
                      {link.badge}
                    </span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Footer shortcuts */}
        <div className="p-6 bg-[#090D18] border-t border-[#162138] space-y-4 text-xs text-neutral-400">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                onClose();
                setIsWishlistOpen(true);
              }}
              className="flex items-center gap-2 hover:text-white text-neutral-300"
            >
              <Heart className="w-4 h-4 text-[#C2A878]" />
              <span>Wishlist ({wishlist.length})</span>
            </button>
            <Link
              href="/account"
              onClick={onClose}
              className="flex items-center gap-2 hover:text-white text-neutral-300"
            >
              <User className="w-4 h-4 text-[#C2A878]" />
              <span>Account</span>
            </Link>
          </div>
          <div className="pt-2 border-t border-[#162138] flex items-center gap-2 text-neutral-500 text-[11px]">
            <MapPin className="w-3.5 h-3.5 text-[#C2A878]" />
            <span>Ateliers: Copenhagen · Milan · New York</span>
          </div>
        </div>
      </div>
    </div>
  );
}
