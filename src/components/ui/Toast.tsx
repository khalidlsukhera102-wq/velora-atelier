"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { Check, Sparkles } from "lucide-react";

export default function Toast() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <aside
      aria-label="Notification"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-40 flex items-center gap-3 bg-[#1A1817] text-[#FAF9F6] px-4 sm:px-5 py-3.5 shadow-2xl rounded-none border border-neutral-700/50 backdrop-blur-md animate-fade-up sm:max-w-md text-sm pointer-events-none"
    >
      <div className="w-5 h-5 rounded-full bg-[#C2A878]/20 text-[#C2A878] flex items-center justify-center shrink-0">
        <Sparkles className="w-3 h-3" />
      </div>
      <p className="font-light tracking-wide text-xs uppercase letter-spacing-1">{toastMessage}</p>
    </aside>
  );
}
