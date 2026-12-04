"use client";

import React, { useEffect, useState, useCallback, RefObject } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const AUDIO_FOCUS_EVENT = "velora:workshop-audio-focus";

interface WorkshopVideoControlsProps {
  id: string;
  sectionRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  audioLabel: string;
  targetVolume?: number;
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  className?: string;
}

export default function WorkshopVideoControls({
  id,
  sectionRef,
  videoRef,
  audioLabel,
  targetVolume = 0.65,
  isPlaying,
  onPlayingChange,
  className = "absolute bottom-4 right-4 sm:bottom-8 sm:right-10 z-20",
}: WorkshopVideoControlsProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [userMuted, setUserMuted] = useState(false);

  // Sync muted state & calibrated volume to the HTMLVideoElement
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    video.volume = isMuted ? 0 : targetVolume;
  }, [isMuted, targetVolume, videoRef]);

  // Mute automatically when another workshop section takes audio focus
  useEffect(() => {
    const handleOtherFocus = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail;
      if (detail?.id && detail.id !== id) {
        setIsMuted(true);
      }
    };
    window.addEventListener(AUDIO_FOCUS_EVENT, handleOtherFocus);
    return () => window.removeEventListener(AUDIO_FOCUS_EVENT, handleOtherFocus);
  }, [id]);

  // Mute audio automatically if section leaves viewport so background tracks never overlap
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            setIsMuted(true);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      onPlayingChange(false);
    } else {
      video.play().catch(() => {});
      onPlayingChange(true);
    }
  }, [isPlaying, onPlayingChange, videoRef]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      // Explicit user interaction unlocks browser audio safely at calibrated volume
      window.dispatchEvent(new CustomEvent(AUDIO_FOCUS_EVENT, { detail: { id } }));
      video.muted = false;
      video.volume = targetVolume;
      if (video.paused) {
        video.play().catch(() => {});
        onPlayingChange(true);
      }
      setIsMuted(false);
      setUserMuted(false);
    } else {
      video.muted = true;
      setIsMuted(true);
      setUserMuted(true);
    }
  }, [id, isMuted, onPlayingChange, targetVolume, videoRef]);

  return (
    <div className={`${className} flex items-center gap-2`}>
      <span
        className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border text-[10px] font-mono tracking-[0.16em] uppercase transition-colors ${
          !isMuted && !userMuted
            ? "bg-[#070A12]/90 border-[#C2A878]/70 text-[#F3E5AB]"
            : "bg-[#070A12]/75 border-white/15 text-neutral-300"
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            !isMuted ? "bg-[#C2A878] animate-pulse" : "bg-neutral-500"
          }`}
        />
        <span>{isMuted ? `Tap for Audio · ${audioLabel}` : audioLabel}</span>
      </span>

      <button
        type="button"
        onClick={togglePlay}
        className="w-11 h-11 flex items-center justify-center rounded-full bg-[#070A12]/80 text-white hover:text-[#C2A878] backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-105"
        aria-label={isPlaying ? "Pause background footage" : "Play background footage"}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        className={`w-11 h-11 flex items-center justify-center rounded-full backdrop-blur-md border shadow-xl transition-all hover:scale-105 ${
          !isMuted
            ? "bg-[#C2A878] text-[#070A12] border-[#C2A878]"
            : "bg-[#070A12]/80 text-white hover:text-[#C2A878] border-white/20"
        }`}
        aria-label={isMuted ? `Unmute ${audioLabel}` : `Mute ${audioLabel}`}
        title={isMuted ? `Enable ${audioLabel}` : `Mute ${audioLabel}`}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );
}
