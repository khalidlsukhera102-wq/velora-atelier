"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowRight,
  Hammer,
  Feather,
  ShieldCheck,
  Compass,
} from "lucide-react";

const CRAFT_HIGHLIGHTS = [
  {
    icon: Hammer,
    step: "01",
    title: "Hand Carving & Shaping",
    description: "Hands shaping raw timber with heirloom Japanese chisels, following natural growth rings with master intuition.",
  },
  {
    icon: Compass,
    step: "02",
    title: "Mortise & Tenon Assembly",
    description: "Interlocking solid beech and oak tenons locked with butterfly keys. Built without fast composite shortcuts.",
  },
  {
    icon: Feather,
    step: "03",
    title: "Sequential Hand Sanding",
    description: "Surfaced through five successive fine grits down to 800-grit to unveil the velvety tactile soul of the wood.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Organic Beeswax Finishing",
    description: "Cold-pressed linseed oil and pure Bavarian beeswax rubbed warm by hand for a soft, generational patina.",
  },
];

export default function HandcraftedArtisanSection() {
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
      id="handcrafted-artisan"
      className="relative w-full min-h-[920px] lg:min-h-[1020px] overflow-hidden bg-[#070A12] text-[#FAF9F6] py-24 sm:py-32 flex flex-col justify-between"
    >
      {/* Background 1440p Quad HD Video with Graceful High-Res Fallback */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* High-Resolution Workshop Fallback Poster: Real Artisan Carving Hands */}
        <Image
          src="https://images.unsplash.com/photo-1455297463052-94abc38ba022?auto=format&fit=crop&w=2400&q=90"
          alt="Artisan Hands Carving and Shaping Wood"
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover filter brightness-100 contrast-105"
        />

        {/* Real 1440p Quad HD Footage: Artisan Hands Shaping & Carving Wood */}
        {!hasError && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster="https://images.unsplash.com/photo-1455297463052-94abc38ba022?auto=format&fit=crop&w=2400&q=90"
            onError={() => setHasError(true)}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[1.05] contrast-[1.06] saturate-[1.06]"
          >
            <source src="/videos/handcrafted-artisan.mp4" type="video/mp4" />
          </video>
        )}

        {/* Cinematic Scrims - High Video Visibility & Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A12]/60 via-[#070A12]/35 to-[#070A12]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(7,10,18,0.42)_0%,_transparent_75%)] pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 w-full text-center flex flex-col items-center">
        {/* Stage Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#070A12]/80 backdrop-blur-md border border-[#C2A878]/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] mb-6 text-[11px] sm:text-[12px] font-mono tracking-[0.3em] uppercase text-[#F3E5AB]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C2A878]" />
          <span>Artisan Craftsmanship · Handcrafted Furniture</span>
        </motion.div>

        {/* Primary Headline Requested by User */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight font-normal text-white leading-[1.06] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] uppercase"
        >
          Crafted by Hand, Made to Last
        </motion.h2>

        {/* Poetic Sub-Headline */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mt-6 font-serif text-2xl sm:text-3xl md:text-4xl text-[#F5E6BE] font-light italic tracking-wide drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
        >
          &ldquo;In the quiet rhythm of the workshop, time yields to touch.&rdquo;
        </motion.p>

        {/* Refined Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-white/95 font-normal max-w-3xl leading-relaxed tracking-wide text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        >
          Every curve is born from human touch. Master artisans use heirloom chisels, steam-softened European hardwoods, and generational mortise-and-tenon joinery to hand-carve and shape each piece. Surfaces are patiently hand-sanded across five micro-grits and rubbed with warm Bavarian beeswax, creating an unhurried luxury that matures with dignity across centuries.
        </motion.p>

        {/* 4 Process Highlight Cards with Translucent Luxury Glass */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.6 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full text-left"
        >
          {CRAFT_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-none bg-[#070A12]/75 backdrop-blur-md border border-white/15 hover:border-[#C2A878]/60 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#C2A878] group-hover:bg-[#C2A878] group-hover:text-[#070A12] transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400 tracking-wider">
                    {item.step}
                  </span>
                </div>
                <h4 className="font-serif text-lg text-white font-medium mb-1.5 leading-snug drop-shadow-sm">
                  {item.title}
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* Action Link to Atelier Collections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#curated-navy"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#FAF9F6] hover:bg-[#C2A878] text-[#070A12] transition-all duration-300 text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_4px_30px_rgba(0,0,0,0.7)] hover:shadow-[#C2A878]/40"
          >
            <span>Explore Handcrafted Pieces</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <Link
            href="/products"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all duration-300 text-xs uppercase tracking-[0.22em] font-medium shadow-md"
          >
            <span>View Complete Atelier</span>
          </Link>
        </motion.div>
      </div>

      {/* Floating Bottom Media Controls */}
      <div className="relative z-20 flex justify-end px-6 md:px-12 mt-8">
        <div className="flex items-center gap-2.5">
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
      </div>
    </section>
  );
}
