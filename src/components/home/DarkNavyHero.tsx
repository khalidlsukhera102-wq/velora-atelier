"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles, Volume2, VolumeX, Pause, Play } from "lucide-react";

interface HeroSlide {
  id: string;
  tagline: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  objectPosition?: string;
  badge: string;
  ctaText: string;
  ctaLink: string;
  exploreText: string;
  exploreLink: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "midnight-modular",
    tagline: "VÉLORA Atelier · Nocturne 2026 Collection",
    title: "The Architecture of Silence.",
    subtitle: "Midnight Italian Bouclé & Sculpted Monoliths",
    description: "Deep dark navy textiles, steam-bent European oak, and hand-honed travertine sculpted for timeless contemplative residential sanctuaries.",
    image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=2400&q=95",
    objectPosition: "50% 64%",
    badge: "Milano Design Week 2026 Edit",
    ctaText: "Discover Collection",
    ctaLink: "#curated-navy",
    exploreText: "Explore Craft Films",
    exploreLink: "#wood-preparation",
  },
  {
    id: "smoked-oak-sanctuary",
    tagline: "Generational European Craftsmanship",
    title: "Honest Forms. Shadow & Substance.",
    subtitle: "Smoked French Oak & Brushed Champagne Brass",
    description: "Carved from monolithic sustainably harvested timber, celebrating deep mineral grains and the quiet elegance of dark architectural spaces.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=95",
    objectPosition: "50% 58%",
    badge: "Solid Certified European Hardwood",
    ctaText: "Discover Collection",
    ctaLink: "#curated-navy",
    exploreText: "Explore Craft Films",
    exploreLink: "#furniture-craftsmanship",
  },
  {
    id: "sculptural-lounge",
    tagline: "The Poetry of Ergonomic Geometry",
    title: "Curved Contours. Tactile Solitude.",
    subtitle: "Dark Navy Velvet & Low-Slung Minimalist Seating",
    description: "An intentional dialogue between brutalist discipline and enveloping comfort, hand-tailored by master upholsterers in Northern Italy.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=2400&q=95",
    objectPosition: "50% 55%",
    badge: "Master Artisan Hand-Stitched",
    ctaText: "Discover Collection",
    ctaLink: "#curated-navy",
    exploreText: "Explore Craft Films",
    exploreLink: "#creative-design-studio",
  },
];

export default function DarkNavyHero() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  // Auto-slide every 7 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-[580px] sm:min-h-[680px] h-[100svh] max-h-[1100px] overflow-hidden bg-[#070A12] text-[#FAF9F6] flex items-center justify-center pb-14 sm:pb-0">
      {/* Background High-Resolution Dark Navy Imagery */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Base Static Image for Instant SSR Display */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <Image
            src={currentSlide.image}
            alt={currentSlide.title}
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: currentSlide.objectPosition || "50% 64%" }}
            className="object-cover transition-all duration-1000 scale-105 sm:scale-110 md:scale-115 lg:scale-120 transform-gpu filter brightness-[1.0] contrast-[1.04] saturate-[1.04]"
          />
        </div>

        {/* Refined Luxury Lighting Vignettes - Reduced Darkness, Preserving Natural Light & Furniture Visibility */}
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#070A12]/60 via-[#070A12]/15 to-transparent pointer-events-none z-[1]" />
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#070A12] via-[#070A12]/35 to-transparent pointer-events-none z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#070A12]/40 via-[#070A12]/15 to-transparent pointer-events-none z-[1]" />
      </div>

      {/* Main Hero Content: Elegant Large Typography */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-12 text-center flex flex-col items-center pt-4 sm:pt-8">
        <div key={currentSlide.id} className="flex flex-col items-center animate-fade-in">
          {/* Tagline / Editorial Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#070A12]/80 backdrop-blur-md border border-[#C2A878]/60 mb-5 sm:mb-6 text-[10px] sm:text-[11px] font-medium tracking-[0.16em] sm:tracking-[0.28em] uppercase text-[#C2A878] shadow-2xl max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C2A878] shrink-0" />
            <span>{currentSlide.tagline}</span>
          </div>

          {/* Monumental Hero Headline with Elegant Text Shadows */}
          <h1
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.02em] font-light max-w-4xl leading-[1.06] text-white text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9), 0 4px 45px rgba(0,0,0,0.7)" }}
          >
            {currentSlide.title}
          </h1>

          {/* Subtitle / Material Spec */}
          <p
            className="mt-4 text-xs sm:text-sm font-light uppercase tracking-[0.32em] text-[#C2A878] max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
            style={{ textShadow: "0 2px 14px rgba(0,0,0,0.95)" }}
          >
            {currentSlide.subtitle}
          </p>

          {/* Editorial Description */}
          <p
            className="mt-4 text-sm sm:text-base md:text-lg text-neutral-100 font-light max-w-2xl leading-relaxed tracking-wide text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
            style={{ textShadow: "0 2px 16px rgba(0,0,0,0.9)" }}
          >
            {currentSlide.description}
          </p>

          {/* Beautiful CTA Buttons: "Discover Collection" & "Explore More" */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6 w-full sm:w-auto">
            {/* Primary CTA: Discover Collection */}
            <button
              onClick={() => scrollToSection(currentSlide.ctaLink)}
              className="group relative inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#FAF9F6] text-[#0B1120] hover:bg-[#C2A878] hover:text-white transition-all duration-500 font-medium text-xs tracking-[0.2em] sm:tracking-[0.24em] uppercase shadow-[0_8px_30px_rgba(0,0,0,0.5)] w-full max-w-[270px] sm:w-auto sm:min-w-[220px]"
            >
              <span>{currentSlide.ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            {/* Ghost CTA: Explore More */}
            <button
              onClick={() => scrollToSection(currentSlide.exploreLink)}
              className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#070A12]/75 hover:bg-[#070A12] text-[#FAF9F6] border border-[#C2A878]/70 hover:border-[#C2A878] backdrop-blur-md transition-all duration-500 font-normal text-xs tracking-[0.2em] sm:tracking-[0.24em] uppercase shadow-[0_8px_30px_rgba(0,0,0,0.5)] w-full max-w-[270px] sm:w-auto sm:min-w-[200px]"
            >
              <span>{currentSlide.exploreText}</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300 text-[#C2A878]" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Switchers & Bottom Status Bar */}
      <div className="absolute bottom-8 left-0 right-0 z-20 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between text-xs tracking-[0.2em] uppercase text-neutral-400">
        {/* Slide Indicators */}
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => {
                setCurrentSlideIndex(idx);
                setIsAutoPlaying(false);
              }}
              className={`flex items-center gap-2 py-2 group transition-all`}
              aria-label={`Go to slide ${idx + 1}`}
            >
              <span
                className={`h-0.5 transition-all duration-500 ${
                  currentSlideIndex === idx
                    ? "w-10 bg-[#C2A878]"
                    : "w-4 bg-neutral-600 group-hover:bg-neutral-400"
                }`}
              />
              <span
                className={`text-[10px] font-mono transition-colors ${
                  currentSlideIndex === idx ? "text-[#FAF9F6] font-semibold" : "text-neutral-500"
                }`}
              >
                0{idx + 1}
              </span>
            </button>
          ))}
        </div>

        {/* Central Scroll Cue */}
        <button
          onClick={() => scrollToSection("#wood-preparation")}
          className="hidden md:flex items-center gap-2 text-[10px] text-neutral-400 hover:text-white transition-colors tracking-[0.25em]"
        >
          <span>Scroll to Craft Films</span>
          <ArrowDown className="w-3 h-3 animate-bounce text-[#C2A878]" />
        </button>

        {/* Badge Info */}
        <div className="flex items-center gap-2 text-[10px] text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">{currentSlide.badge}</span>
        </div>
      </div>
    </section>
  );
}
