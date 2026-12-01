"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, ArrowRight, Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function CinematicDesignStudio() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      id="creative-design-studio"
      className="relative w-full h-[100vh] min-h-[640px] max-h-[1050px] overflow-hidden bg-[#070A12] text-[#FAF9F6] flex items-center justify-center my-0"
    >
      {/* Background HD Video & Graceful Fallback */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Fallback image: Architectural design studio & sketching */}
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=90"
          alt="Design Studio Architectural Sketching"
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover filter brightness-100 contrast-105"
        />

        {/* Real HD Video: Architectural studio, concept drawing & material selection (1440p Quad HD) */}
        {!hasError && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=90"
            onError={() => setHasError(true)}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[1.0] contrast-[1.08] saturate-[1.06]"
          >
            <source src="/videos/design-studio.mp4" type="video/mp4" />
          </video>
        )}

        {/* Cinematic Scrims - High Text Contrast & Clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A12]/60 via-[#070A12]/35 to-[#070A12]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(7,10,18,0.45)_0%,_transparent_75%)] pointer-events-none" />
      </div>

      {/* Animated Overlay Typography */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Stage Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#070A12]/80 backdrop-blur-md border border-[#C2A878]/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] mb-6 text-[11px] sm:text-[12px] font-mono tracking-[0.3em] uppercase text-[#F3E5AB]"
        >
          <Compass className="w-3.5 h-3.5 text-[#C2A878]" />
          <span>Cinematic Phase 03 · Creative Design Studio</span>
        </motion.div>

        {/* Primary Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight font-normal text-white leading-[1.06] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] uppercase"
        >
          IMAGINED WITH PASSION
        </motion.h2>

        {/* Poetic Sub-Headline */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mt-6 font-serif text-2xl sm:text-3xl md:text-4xl text-[#F5E6BE] font-light italic tracking-wide drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
        >
          &ldquo;Where creativity becomes reality.&rdquo;
        </motion.p>

        {/* Context Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-5 text-sm sm:text-base md:text-lg text-white/95 font-normal max-w-2xl leading-relaxed tracking-wide text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        >
          Inside our Milan and Copenhagen design studios, designers sketch architectural furniture by hand, sculpting fluid contours and adding tailored colors to each piece. Exploring harmonious palettes, rich wood stains, and tactile Italian bouclé finishes.
        </motion.p>

        {/* Feature Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 text-[11px] sm:text-[12px] font-mono tracking-widest uppercase text-white"
        >
          <span className="px-4 py-1.5 rounded-full bg-[#070A12]/80 border border-white/25 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            Hand-Drawn Furniture Sketches
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#070A12]/80 border border-white/25 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            Color Palette & Finishes Design
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#070A12]/80 border border-white/25 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            Spatial Proportions & Ergonomics
          </span>
        </motion.div>

        {/* Dual Actions: Explore Catalog & Discover Navy Collection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#C2A878] hover:bg-[#D4BC8B] text-[#070A12] transition-all duration-300 text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_4px_30px_rgba(0,0,0,0.7)] hover:shadow-[#C2A878]/40"
          >
            <span>Explore Complete Atelier</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href="#curated-navy"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#FAF9F6] hover:bg-white text-[#070A12] transition-all duration-300 text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_4px_30px_rgba(0,0,0,0.7)]"
          >
            <span>View Navy Masterpieces</span>
          </a>
        </motion.div>
      </div>

      {/* Floating Bottom Media Controls */}
      <div className="absolute bottom-8 right-8 md:right-12 z-20 flex items-center gap-2.5">
        <button
          onClick={togglePlay}
          className="p-3 rounded-full bg-[#070A12]/80 text-white hover:text-[#C2A878] backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-105"
          aria-label={isPlaying ? "Pause background footage" : "Play background footage"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          onClick={toggleMute}
          className="p-3 rounded-full bg-[#070A12]/80 text-white hover:text-[#C2A878] backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-105"
          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </section>
  );
}
