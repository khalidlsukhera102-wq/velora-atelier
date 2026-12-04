"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { NAV_LINKS } from "@/data/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-30 transition-all duration-500 ${
          isScrolled
            ? "bg-[#070A12]/95 backdrop-blur-md shadow-2xl py-4 border-b border-[#162138]"
            : "bg-[#070A12] py-5 border-b border-[#141C30]"
        }`}
        onMouseLeave={() => setActiveMegaMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-2">
          {/* Left: Brand Identity & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-4 md:gap-8 min-w-0">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-neutral-300 hover:text-white transition-colors -ml-1.5 sm:-ml-2 shrink-0"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/" className="inline-block group shrink-0">
              <span className="font-serif text-xl sm:text-2xl md:text-3xl tracking-[0.16em] sm:tracking-[0.22em] text-white uppercase block font-light">
                VÉLORA
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.28em] sm:tracking-[0.38em] uppercase text-[#C2A878] block -mt-1 font-light group-hover:text-white transition-colors">
                Atelier · Living
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 lg:gap-7 xl:gap-9 text-[12px] xl:text-[13px] tracking-[0.16em] uppercase font-medium text-neutral-300">
            {NAV_LINKS.map((item) => (
              <div
                key={item.label}
                className="relative group py-2"
                onMouseEnter={() => {
                  if (item.megaMenu) {
                    setActiveMegaMenu(item.label);
                  } else {
                    setActiveMegaMenu(null);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] bg-[#C2A878] text-[#070A12] px-1.5 py-0.5 rounded-none font-semibold tracking-widest font-mono">
                      {item.badge}
                    </span>
                  )}
                  {item.megaMenu && (
                    <ChevronDown className="w-3 h-3 text-neutral-400 group-hover:rotate-180 transition-transform duration-300" />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3.5 md:gap-5 text-neutral-300 shrink-0">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:text-white transition-colors"
              aria-label="Search furniture and collections"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            {/* Account */}
            <Link
              href="/account"
              className="hidden sm:inline-block p-2 hover:text-white transition-colors"
              aria-label="Account profile"
            >
              <User className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5]" />
            </Link>

            {/* Wishlist */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 hover:text-white transition-colors"
              aria-label="Open wishlist"
            >
              <Heart className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#C2A878] text-[#070A12] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:text-white transition-colors group"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5] group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#C2A878] text-[#070A12] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Flyout */}
        {activeMegaMenu && (
          <div
            className="hidden lg:block absolute top-full left-0 w-full bg-[#090D18] border-b border-[#1A2640] shadow-2xl transition-all duration-300 animate-fade-in"
            onMouseEnter={() => {}}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <div className="max-w-7xl mx-auto px-10 py-10">
              {(() => {
                const activeNav = NAV_LINKS.find((i) => i.label === activeMegaMenu);
                if (!activeNav?.megaMenu) return null;
                return (
                  <div className="grid grid-cols-12 gap-10">
                    {/* Columns */}
                    <div className="col-span-8 grid grid-cols-3 gap-8">
                      {activeNav.megaMenu.categories.map((cat, idx) => (
                        <div key={idx} className="space-y-4">
                          <h4 className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C2A878] border-b border-[#1C2A48] pb-2 font-mono">
                            {cat.name}
                          </h4>
                          <ul className="space-y-2.5">
                            {cat.links.map((link, lIdx) => (
                              <li key={lIdx}>
                                <Link
                                  href={link.href}
                                  onClick={() => setActiveMegaMenu(null)}
                                  className="group/item flex flex-col hover:text-white transition-colors"
                                >
                                  <span className="text-sm font-normal text-neutral-300 group-hover/item:text-white group-hover/item:translate-x-0.5 transition-transform">
                                    {link.label}
                                  </span>
                                  {link.count && (
                                    <span className="text-[10px] text-neutral-500 font-light tracking-wider font-mono">
                                      {link.count}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Featured side editorial */}
                    {activeNav.megaMenu.featured && (
                      <div className="col-span-4 border-l border-[#1C2A48] pl-8">
                        <Link
                          href={activeNav.megaMenu.featured.link}
                          onClick={() => setActiveMegaMenu(null)}
                          className="group/card block space-y-3"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden bg-[#0F172A] border border-[#202E4B]">
                            <Image
                              src={activeNav.megaMenu.featured.image}
                              alt={activeNav.megaMenu.featured.title}
                              fill
                              sizes="400px"
                              className="object-cover group-hover/card:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover/card:bg-black/10 transition-colors" />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C2A878] font-mono block">
                              Editorial Spotlight
                            </span>
                            <h4 className="font-serif text-lg text-white group-hover/card:text-[#C2A878] transition-colors mt-0.5">
                              {activeNav.megaMenu.featured.title}
                            </h4>
                            <p className="text-xs text-neutral-400 font-light line-clamp-2 mt-1 leading-relaxed">
                              {activeNav.megaMenu.featured.description}
                            </p>
                          </div>
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
