"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowDown, Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function CinematicWoodPreparation() {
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
      id="wood-preparation"
      className="relative w-full h-[100vh] min-h-[640px] max-h-[1050px] overflow-hidden bg-[#070A12] text-[#FAF9F6] flex items-center justify-center my-0"
    >
      {/* Background HD Video & Graceful Fallback */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* High-Resolution Architectural Timber Fallback Poster */}
        <Image
          src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=2400&q=90"
          alt="Timber Preparation"
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover filter brightness-100 contrast-105"
        />

        {/* Real HD Video Footage: Bright, Sharp & Unobscured */}
        {!hasError && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=2400&q=90"
            onError={() => setHasError(true)}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[1.22] contrast-[1.05] saturate-[1.08]"
          >
            <source src="/videos/wood-preparation.mp4" type="video/mp4" />
          </video>
        )}

        {/* Minimal Subtle Cinematic Vignettes - Reduced Shadows, Maximum Video Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A12]/30 via-transparent to-[#070A12]/35 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(7,10,18,0.20)_0%,_transparent_75%)] pointer-events-none" />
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
          <Sparkles className="w-3.5 h-3.5 text-[#C2A878]" />
          <span>Cinematic Phase 01 · Wood Preparation</span>
        </motion.div>

        {/* Primary Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight font-normal text-white leading-[1.06] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] uppercase"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.95), 0 4px 45px rgba(0,0,0,0.85)" }}
        >
          FROM NATURE, TO DESIGN
        </motion.h2>

        {/* Poetic Sub-Headline */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mt-6 font-serif text-2xl sm:text-3xl md:text-4xl text-[#F5E6BE] font-light italic tracking-wide drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
          style={{ textShadow: "0 2px 16px rgba(0,0,0,0.95)" }}
        >
          &ldquo;Every masterpiece begins with a story.&rdquo;
        </motion.p>

        {/* Context Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-5 text-sm sm:text-base md:text-lg text-white font-normal max-w-2xl leading-relaxed tracking-wide text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
          style={{ textShadow: "0 2px 14px rgba(0,0,0,0.95)" }}
        >
          Curated timber selection from old-growth European white oak and beech reserves. Precision wood cutting and 0.1mm CNC machinery harmonize with gentle steam seasoning to honor the living soul of solid timber.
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
            Timber Selection
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#070A12]/80 border border-white/25 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            High-Precision Wood Cutting
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#070A12]/80 border border-white/25 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            CNC Machinery Tolerances
          </span>
        </motion.div>

        {/* Action Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10"
        >
          <a
            href="#furniture-craftsmanship"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#FAF9F6] hover:bg-[#C2A878] text-[#070A12] hover:text-[#070A12] transition-all duration-300 text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_4px_30px_rgba(0,0,0,0.7)] hover:shadow-[#C2A878]/30"
          >
            <span>Proceed to Hand Craftsmanship</span>
            <ArrowDown className="w-4 h-4" />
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
