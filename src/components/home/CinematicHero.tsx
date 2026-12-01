"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Pause, Play, ArrowDown, ArrowRight, Sparkles } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    tagline: "Autumn / Winter 2026 Architectural Edit",
    title: "The Architecture of Sanctuary",
    description: "Monolithic honed travertine, organic curved silhouettes, and tactile Italian bouclé sculpted for modern contemplative living.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-modern-interior-design-of-a-living-room-41525-large.mp4",
    poster: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
    ctaText: "Explore Collection",
    ctaLink: "#featured-curations",
    badge: "Milano Design Selection",
  },
  {
    id: 2,
    tagline: "Generational European Craftsmanship",
    title: "Honest Forms. Unyielding Craft.",
    description: "Steam-bent European ash, sustainably harvested French white oak, and natural top-grain aniline leather that ages with quiet grace.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-bright-kitchen-and-dining-room-interior-design-41526-large.mp4",
    poster: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=90",
    ctaText: "Discover Materials",
    ctaLink: "#brand-philosophy",
    badge: "100% Solid Certified Timber",
  },
];

export default function CinematicHero() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  // Reset video state when slide changes
  useEffect(() => {
    setVideoLoaded(false);
    setVideoError(false);
  }, [currentSlideIndex]);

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

  const scrollToNextSection = () => {
    const el = document.getElementById("curated-collections");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-[92vh] min-h-[640px] max-h-[1050px] overflow-hidden bg-[#141211] text-[#FAF9F6] flex items-center justify-center">
      {/* Background Video & Cinematic Fallback Image */}
      <div className="absolute inset-0 w-full h-full">
        {/* Editorial High-Resolution Image Fallback with Slow Architectural Pan */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <Image
            src={currentSlide.poster}
            alt={currentSlide.title}
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover scale-105 animate-slow-pan"
          />
        </div>

        {/* Video Element */}
        {!videoError && (
          <video
            ref={videoRef}
            key={currentSlide.video}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            crossOrigin="anonymous"
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            className={`w-full h-full object-cover scale-105 transition-opacity duration-1000 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={currentSlide.video} type="video/mp4" />
          </video>
        )}

        {/* Sophisticated Architectural Dark Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
      </div>

      {/* Main Hero Content with Framer Motion Typography */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Tagline / Architectural Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 text-xs font-medium tracking-[0.25em] uppercase text-[#FAF9F6]/90"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C2A878]" />
              <span>{currentSlide.tagline}</span>
            </motion.div>

            {/* Monumental Hero Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9 }}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight font-light max-w-4xl leading-[1.08] text-white"
            >
              {currentSlide.title}
            </motion.h1>

            {/* Subtext Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-6 text-sm sm:text-base md:text-lg text-neutral-300 font-light max-w-2xl leading-relaxed tracking-wide text-balance"
            >
              {currentSlide.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
            >
              <Link
                href={currentSlide.ctaLink}
                className="w-full sm:w-auto bg-[#FAF9F6] text-[#141211] px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C2A878] hover:text-white transition-all duration-300 flex items-center justify-center gap-2.5 shadow-xl group"
              >
                <span>{currentSlide.ctaText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                onClick={() => {
                  const el = document.getElementById("editorial-film");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 border border-white/40 text-white text-xs uppercase tracking-[0.22em] font-medium hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <span>Watch The Craft Film</span>
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation Switches */}
      <div className="absolute bottom-10 left-8 md:left-12 z-20 hidden sm:flex items-center gap-3">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlideIndex(index)}
            className={`flex items-center gap-2 text-xs uppercase tracking-[0.2em] transition-all py-1 ${
              currentSlideIndex === index
                ? "text-white font-medium border-b-2 border-[#C2A878]"
                : "text-neutral-400 hover:text-white border-b-2 border-transparent"
            }`}
          >
            <span>0{index + 1}</span>
            <span className="hidden md:inline">{slide.badge}</span>
          </button>
        ))}
      </div>

      {/* Floating Video Controls: Play/Pause & Audio Mute */}
      <div className="absolute bottom-10 right-8 md:right-12 z-20 flex items-center gap-2">
        <button
          onClick={togglePlay}
          className="p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 transition-colors"
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={toggleMute}
          className="p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 transition-colors"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Bottom Scroll Indicator */}
      <button
        onClick={scrollToNextSection}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-neutral-400 hover:text-white transition-colors group cursor-pointer"
        aria-label="Scroll down to explore"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-light">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
      </button>
    </section>
  );
}
