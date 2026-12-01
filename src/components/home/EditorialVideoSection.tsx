"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Pause, Play, Sparkles, ArrowRight } from "lucide-react";

export default function EditorialVideoSection() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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
      id="editorial-film"
      className="relative w-full h-[85vh] min-h-[580px] max-h-[900px] overflow-hidden bg-[#11100F] text-[#FAF9F6] flex items-center justify-center my-12"
    >
      {/* Background Video & Fallback Image */}
      <div className="absolute inset-0 w-full h-full">
        {/* High-Resolution Architectural Editorial Image */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85"
            alt="Atelier Craftsmanship"
            fill
            sizes="100vw"
            className="w-full h-full object-cover scale-105 animate-slow-pan filter brightness-75 contrast-105"
          />
        </div>

        {/* Video stream */}
        {!videoError && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            crossOrigin="anonymous"
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            className={`w-full h-full object-cover scale-105 filter brightness-75 contrast-105 transition-opacity duration-1000 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-luxury-modern-house-living-room-41527-large.mp4"
              type="video/mp4"
            />
          </video>
        )}

        {/* Sophisticated Dark Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px]" />
      </div>

      {/* Animated Typography Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C2A878] mb-6 font-medium"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Atelier Manifesto · Volume IV</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-white leading-tight tracking-tight text-balance"
        >
          &ldquo;True luxury is not loud ornament; it is the silent weight of natural stone, the honest grain of unyielding oak, and the warmth of Mediterranean sunlight.&rdquo;
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-xs sm:text-sm text-neutral-300 font-light tracking-widest uppercase max-w-lg"
        >
          Crafted by master artisans in Tivoli, Brianza, and Copenhagen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10"
        >
          <Link
            href="/inspiration"
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-white/10 hover:bg-white text-white hover:text-black border border-white/30 hover:border-white text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 backdrop-blur-md"
          >
            <span>Explore The Craftsmanship Essay</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      {/* Floating Video Control Controls */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-2">
        <button
          onClick={togglePlay}
          className="p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 transition-colors"
          aria-label={isPlaying ? "Pause editorial video" : "Play editorial video"}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={toggleMute}
          className="p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 transition-colors"
          aria-label={isMuted ? "Unmute editorial video" : "Mute editorial video"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </section>
  );
}
