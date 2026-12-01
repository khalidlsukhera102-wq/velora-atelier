import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Covenant | VÉLORA Atelier",
  description: "Our privacy covenant and data discretion policy for clients of VÉLORA Atelier.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Client Discretion
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-white font-light tracking-tight">
            Privacy Policy & Discretion Covenant
          </h1>
          <p className="text-xs text-neutral-400 font-mono">
            Last Updated: Milano Edition · November 2026
          </p>
        </div>

        <div className="space-y-8 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">1. Our Commitment to Discretion</h2>
            <p>
              VÉLORA Atelier S.L. treats client identity, residential delivery addresses, and bespoke commissions with absolute discretion. We do not sell, rent, monetize, or trade client information to any third-party marketing brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">2. Information We Collect</h2>
            <p>
              When commissioning an architectural piece, scheduling a 3D consultation, or joining L&apos;Atelier Privé, we collect your name, residential delivery destination, contact email, and telephone number solely to coordinate white-glove logistics and craft authentication.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">3. Payment Security & Encryption</h2>
            <p>
              Financial transactions are processed via bank-grade tokenized cryptographic vaults. VÉLORA does not store full credit card numbers on local infrastructure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-white">4. Your Statutory Rights</h2>
            <p>
              In accordance with GDPR (EU/EEA), UK Data Protection Act, and CCPA, you have the perpetual right to request complete data erasure or an exported audit of your records by writing to concierge@velora-atelier.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
