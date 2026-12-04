"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  CreditCard,
  Building,
  Check,
} from "lucide-react";

export default function CheckoutPage() {
  const { cart, cartSubtotal, cartTax, cartTotal, clearCart } = useStore();

  const [step, setStep] = useState<"shipping" | "delivery" | "payment" | "confirmed">("shipping");
  const [formData, setFormData] = useState({
    firstName: "Alexander",
    lastName: "Von Wright",
    email: "a.vonwright@atelier-priv.com",
    phone: "+1 (212) 555-0198",
    address: "740 Park Avenue, Apt 14B",
    city: "New York",
    state: "NY",
    zip: "10021",
    country: "United States",
    deliverySpeed: "white-glove",
    paymentMethod: "card",
  });
  const [orderNumber, setOrderNumber] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomOrderNum = `VEL-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(randomOrderNum);
    setStep("confirmed");
    clearCart();
  };

  if (step === "confirmed") {
    return (
      <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-24 px-6 md:px-12 flex items-center justify-center">
        <div className="max-w-xl w-full bg-[#0C1222] border border-[#1A2640] p-8 md:p-12 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#101A30] border border-[#C2A878]/60 mx-auto flex items-center justify-center text-[#C2A878]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Atelier Order Confirmed
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-white font-light">
            Thank you, {formData.firstName}.
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Your private commission <span className="font-mono text-[#C2A878] font-semibold">{orderNumber}</span> has been logged with our Master Craftsmen. Our White Glove logistics curator will contact you shortly to schedule personalized room delivery.
          </p>

          <div className="p-4 bg-[#070A12] border border-[#162138] text-left text-xs text-neutral-400 space-y-2">
            <div className="flex justify-between">
              <span>Delivery Address:</span>
              <span className="text-white">{formData.address}, {formData.city}</span>
            </div>
            <div className="flex justify-between">
              <span>Service Level:</span>
              <span className="text-[#C2A878]">Complimentary White Glove & Assembly</span>
            </div>
            <div className="flex justify-between">
              <span>Receipt Notification:</span>
              <span className="text-white">{formData.email}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3 px-6 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Return to Atelier Home
            </Link>
            <Link
              href="/products"
              className="border border-[#1A2640] text-neutral-300 hover:text-white py-3 px-6 text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Explore Catalogue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-[#162138] mb-10">
          <div>
            <Link href="/" className="inline-block group">
              <span className="font-serif text-2xl tracking-[0.22em] text-white uppercase block font-light">
                VÉLORA
              </span>
              <span className="text-[9px] tracking-[0.38em] uppercase text-[#C2A878] block -mt-1 font-light">
                Secure Atelier Checkout
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono">
            <Lock className="w-3.5 h-3.5 text-[#C2A878]" />
            <span>256-Bit Encrypted Vault</span>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-4 max-w-md mx-auto">
            <Sparkles className="w-8 h-8 text-[#C2A878] mx-auto" />
            <h2 className="font-serif text-2xl text-white">Your Curation Bag is Empty</h2>
            <p className="text-xs text-neutral-400">
              Please select an architectural piece from our collections before proceeding to checkout.
            </p>
            <Link
              href="/products"
              className="inline-block mt-4 bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Form Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Stepper Tabs */}
              <div className="flex flex-wrap sm:flex-nowrap border-b border-[#1A2640] pb-3 sm:pb-4 gap-4 sm:gap-8 text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em]">
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className={step === "shipping" ? "text-[#C2A878] font-semibold border-b-2 border-[#C2A878] pb-4 -mb-4.5" : "text-neutral-400"}
                >
                  1. Residence
                </button>
                <button
                  type="button"
                  onClick={() => setStep("delivery")}
                  className={step === "delivery" ? "text-[#C2A878] font-semibold border-b-2 border-[#C2A878] pb-4 -mb-4.5" : "text-neutral-400"}
                >
                  2. White Glove Service
                </button>
                <button
                  type="button"
                  onClick={() => setStep("payment")}
                  className={step === "payment" ? "text-[#C2A878] font-semibold border-b-2 border-[#C2A878] pb-4 -mb-4.5" : "text-neutral-400"}
                >
                  3. Settlement
                </button>
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-6">
                {step === "shipping" && (
                  <div className="space-y-4 animate-fade-in">
                    <h3 className="font-serif text-xl text-white font-light">
                      Residential Delivery Destination
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Street Address</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">State / Region</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">Postal Code</label>
                        <input
                          type="text"
                          name="zip"
                          value={formData.zip}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#0C1222] border border-[#1A2640] text-sm text-white px-4 py-2.5 focus:outline-none focus:border-[#C2A878]"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep("delivery")}
                      className="mt-4 bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3 px-8 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center gap-2"
                    >
                      <span>Continue to Delivery Method</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {step === "delivery" && (
                  <div className="space-y-4 animate-fade-in">
                    <h3 className="font-serif text-xl text-white font-light">
                      Luxury Logistics Experience
                    </h3>

                    <div className="space-y-3">
                      <label className="flex items-start gap-4 p-4 bg-[#0C1222] border border-[#C2A878] cursor-pointer">
                        <input
                          type="radio"
                          name="deliverySpeed"
                          value="white-glove"
                          checked={formData.deliverySpeed === "white-glove"}
                          onChange={handleChange}
                          className="mt-1 accent-[#C2A878]"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-white flex items-center gap-2">
                              <Truck className="w-4 h-4 text-[#C2A878]" />
                              White Glove In-Room Installation
                            </span>
                            <span className="text-xs font-mono font-semibold text-[#C2A878]">
                              COMPLIMENTARY
                            </span>
                          </div>
                          <p className="text-xs text-neutral-400 font-light mt-1">
                            Two-person uniformed team places your piece in the exact desired sanctuary room, completes precision assembly, and removes all protective timber crating.
                          </p>
                        </div>
                      </label>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep("shipping")}
                        className="border border-[#1A2640] text-neutral-300 py-3 px-6 text-xs uppercase tracking-[0.2em]"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep("payment")}
                        className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3 px-8 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center gap-2"
                      >
                        <span>Continue to Settlement</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {step === "payment" && (
                  <div className="space-y-6 animate-fade-in">
                    <h3 className="font-serif text-xl text-white font-light">
                      Payment & Settlement
                    </h3>

                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 bg-[#0C1222] border border-[#1A2640] cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={formData.paymentMethod === "card"}
                          onChange={handleChange}
                          className="accent-[#C2A878]"
                        />
                        <CreditCard className="w-4 h-4 text-[#C2A878]" />
                        <span className="text-sm text-white">Credit Card (Black Card / Platinum / Visa Infinite)</span>
                      </label>

                      <label className="flex items-center gap-3 p-4 bg-[#0C1222] border border-[#1A2640] cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="wire"
                          checked={formData.paymentMethod === "wire"}
                          onChange={handleChange}
                          className="accent-[#C2A878]"
                        />
                        <Building className="w-4 h-4 text-[#C2A878]" />
                        <span className="text-sm text-white">Private Atelier Bank Wire Transfer (5% Privilege Rebate)</span>
                      </label>
                    </div>

                    <div className="p-4 bg-[#090D18] border border-[#1A2640] text-xs text-neutral-400 space-y-2">
                      <div className="flex items-center gap-2 text-[#C2A878]">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="font-medium">10-Year Craft Covenant & 30-Day Sanctuary Guarantee</span>
                      </div>
                      <p className="leading-relaxed">
                        By authorizing this order, you secure master artisan assembly and guaranteed white-glove room delivery.
                      </p>
                    </div>

                    <div className="flex gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep("delivery")}
                        className="border border-[#1A2640] text-neutral-300 py-3 px-6 text-xs uppercase tracking-[0.2em]"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-4 px-8 text-xs uppercase tracking-[0.22em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-xl"
                      >
                        <Lock className="w-4 h-4" />
                        <span>Place Atelier Order ({formatPrice(cartTotal)})</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Right Summary Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0C1222] border border-[#1A2640] p-6 space-y-6 sticky top-28 shadow-xl">
                <h3 className="font-serif text-lg text-white font-light border-b border-[#1A2640] pb-3">
                  Curation Summary ({cart.length} Pieces)
                </h3>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {cart.map((item, idx) => (
                    <div key={`${item.product.id}-${item.selectedFinish || "default"}-${idx}`} className="flex gap-3 pb-3 border-b border-[#162138] last:border-0">
                      <div className="relative w-16 h-20 bg-[#0E1528] shrink-0 overflow-hidden">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 text-xs">
                        <h4 className="font-serif text-sm text-white">{item.product.name}</h4>
                        {item.selectedFinish && (
                          <p className="text-neutral-400 text-[11px] mt-0.5">Finish: {item.selectedFinish}</p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-neutral-500 font-mono">Qty: {item.quantity}</span>
                          <span className="font-mono text-white font-semibold">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-xs pt-4 border-t border-[#1A2640]">
                  <div className="flex justify-between text-neutral-400">
                    <span>Subtotal</span>
                    <span className="font-mono text-white">{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>White Glove In-Room Delivery</span>
                    <span className="text-emerald-400 font-mono">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Estimated Luxury Residential Tax (8%)</span>
                    <span className="font-mono text-white">{formatPrice(cartTax)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-3 border-t border-[#162138] text-white font-semibold">
                    <span>Total Settlement</span>
                    <span className="font-mono text-base text-[#C2A878]">{formatPrice(cartTotal)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
