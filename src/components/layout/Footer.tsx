"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Truck,
  RefreshCw,
  Sparkles,
  Instagram,
  Linkedin,
  Loader2,
  AlertCircle
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setErrorMessage("Please enter your email address.");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    if (!emailRegex.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address (e.g. name@domain.com).");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Unable to confirm subscription. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Connection anomaly. Please verify your network and retry.");
    }
  };

  return (
    <footer className="bg-[#050811] text-[#FAF9F6] pt-20 pb-12 border-t border-[#141D32]">
      {/* Upper Value Proposition Strip */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16 border-b border-[#141D32]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link href="/shipping" className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C2A878] group-hover:border-[#C2A878] transition-colors">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wider uppercase text-neutral-200 group-hover:text-[#C2A878] transition-colors">
                White Glove Delivery
              </h4>
              <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                In-room placement, uncrating and assembly by specialized luxury couriers.
              </p>
            </div>
          </Link>

          <Link href="/materials" className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C2A878] group-hover:border-[#C2A878] transition-colors">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wider uppercase text-neutral-200 group-hover:text-[#C2A878] transition-colors">
                100% Solid Materials
              </h4>
              <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                Solid Roman travertine, sustainably harvested European oaks and pure wool bouclé.
              </p>
            </div>
          </Link>

          <Link href="/returns" className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C2A878] group-hover:border-[#C2A878] transition-colors">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wider uppercase text-neutral-200 group-hover:text-[#C2A878] transition-colors">
                30-Day Home Trial
              </h4>
              <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                Live with our pieces in your space with complete peace of mind and effortless returns.
              </p>
            </div>
          </Link>

          <Link href="/warranty" className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C2A878] group-hover:border-[#C2A878] transition-colors">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wider uppercase text-neutral-200 group-hover:text-[#C2A878] transition-colors">
                10-Year Craft Guarantee
              </h4>
              <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                Built to transcend passing trends and become treasured generational heirlooms.
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Main Footer Links, Newsletter & Social */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Newsletter & Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-serif text-3xl tracking-[0.25em] text-[#FAF9F6] uppercase block font-light">
                VÉLORA
              </span>
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#C2A878] block mt-0.5">
                Atelier · Copenhagen & Milan
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-light max-w-sm leading-relaxed">
              Join <span className="text-neutral-200">L&apos;Atelier Privé</span>. Receive architectural lookbooks, invitations to design salons, and private access to limited edition stone monoliths.
            </p>

            {status === "success" ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-[#C2A878] bg-[#121C30]/70 border border-[#C2A878]/30 px-4 py-3">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Bienvenue. Your private invitation is confirmed and on its way.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-[11px] text-neutral-400 underline hover:text-white transition-colors"
                >
                  Register another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2 max-w-md w-full">
                <div className="flex w-full min-w-0">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Enter your email address"
                    disabled={status === "loading"}
                    className={`min-w-0 flex-1 bg-neutral-900 border text-sm px-3 sm:px-4 py-3 text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                      status === "error" ? "border-red-500/80 focus:border-red-400" : "border-neutral-800 focus:border-[#C2A878]"
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-[#FAF9F6] text-[#141211] px-4 sm:px-5 py-3 text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] font-semibold hover:bg-[#C2A878] hover:text-white transition-colors flex items-center gap-1.5 disabled:opacity-70 disabled:cursor-not-allowed shrink-0"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Joining...</span>
                      </>
                    ) : (
                      <>
                        <span>Join</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {status === "error" && errorMessage && (
                  <div className="flex items-center gap-2 text-xs text-red-400 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </form>
            )}

            <p className="text-[10px] text-neutral-500 font-light">
              By subscribing, you respect our privacy covenant. Unsubscribe at any time.
            </p>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-3">
                Follow The Atelier
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="#social-instagram"
                  aria-label="Follow VÉLORA Atelier on Instagram"
                  title="Instagram · Official handle configuration pending"
                  className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-[#C2A878] hover:border-[#C2A878] transition-all duration-300"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href="#social-pinterest"
                  aria-label="Follow VÉLORA Atelier on Pinterest"
                  title="Pinterest · Official handle configuration pending"
                  className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-[#C2A878] hover:border-[#C2A878] transition-all duration-300"
                >
                  {/* Clean Pinterest SVG vector */}
                  <svg
                    className="w-3.5 h-3.5 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                  </svg>
                </a>

                <a
                  href="#social-linkedin"
                  aria-label="Follow VÉLORA Atelier on LinkedIn"
                  title="LinkedIn · Official handle configuration pending"
                  className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-[#C2A878] hover:border-[#C2A878] transition-all duration-300"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Collections */}
            <div className="space-y-4">
              <h5 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-300">
                Collections
              </h5>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-light">
                <li><Link href="/category/living" className="hover:text-white transition-colors">Living Room</Link></li>
                <li><Link href="/category/dining" className="hover:text-white transition-colors">Dining Sanctuary</Link></li>
                <li><Link href="/category/bedroom" className="hover:text-white transition-colors">Bedroom Suite</Link></li>
                <li><Link href="/category/lighting" className="hover:text-white transition-colors">Architectural Lighting</Link></li>
                <li><Link href="/category/outdoor" className="hover:text-white transition-colors">Terrace & Outdoor</Link></li>
                <li><Link href="/category/decor" className="hover:text-white transition-colors">Sculptural Objects</Link></li>
              </ul>
            </div>

            {/* Column 2: Atelier & Customer Service */}
            <div className="space-y-4">
              <h5 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-300">
                Atelier & Care
              </h5>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-light">
                <li><Link href="/about" className="hover:text-white transition-colors">About VÉLORA Atelier</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Concierge</Link></li>
                <li><Link href="/shipping" className="hover:text-[#C2A878] transition-colors font-normal text-neutral-300">Shipping & Delivery</Link></li>
                <li><Link href="/returns" className="hover:text-[#C2A878] transition-colors font-normal text-neutral-300">Returns & Refunds</Link></li>
                <li><Link href="/care" className="hover:text-white transition-colors">Stone & Wood Care Guide</Link></li>
                <li><Link href="/warranty" className="hover:text-white transition-colors">10-Year Craft Covenant</Link></li>
                <li><Link href="/interior-design" className="hover:text-white transition-colors">Spatial Interior Design</Link></li>
                <li><Link href="/material-lab" className="hover:text-white transition-colors">Custom Material Swatches</Link></li>
                <li><Link href="/trade" className="hover:text-white transition-colors">Architects & Trade Program</Link></li>
                <li><Link href="/ateliers" className="hover:text-white transition-colors">Book Private Salon</Link></li>
              </ul>
            </div>

            {/* Column 3: Global Ateliers */}
            <div className="space-y-4">
              <h5 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-300">
                Our Ateliers
              </h5>
              <div className="space-y-3 text-xs text-neutral-400 font-light">
                <div>
                  <p className="text-neutral-200 font-normal">SoHo Flagship</p>
                  <p className="text-[11px] text-neutral-500">428 Broome St, New York</p>
                </div>
                <div>
                  <p className="text-neutral-200 font-normal">Copenhagen Studio</p>
                  <p className="text-[11px] text-neutral-500">Bredgade 34, Copenhagen</p>
                </div>
                <div>
                  <p className="text-neutral-200 font-normal">Milan Gallery</p>
                  <p className="text-[11px] text-neutral-500">Via Solferino 11, Brera</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Copyright Strip */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 font-light">
        <p>© {new Date().getFullYear()} VÉLORA ATELIER S.L. ALL RIGHTS RESERVED.</p>
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/shipping" className="hover:text-neutral-300 transition-colors">Shipping & Delivery</Link>
          <Link href="/returns" className="hover:text-neutral-300 transition-colors">Returns & Refunds</Link>
          <Link href="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-neutral-300 transition-colors">Terms of Atelier</Link>
          <Link href="/cookies" className="hover:text-neutral-300 transition-colors">Cookie Preferences</Link>
          <Link href="/sustainability" className="hover:text-neutral-300 transition-colors">Circularity Report</Link>
        </div>
      </div>
    </footer>
  );
}
