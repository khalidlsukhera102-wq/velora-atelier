"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/ui/ProductCard";
import {
  Heart,
  ShoppingBag,
  Share2,
  ShieldCheck,
  Truck,
  Sparkles,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  Check,
  Star,
  Maximize2,
  X,
  Plus,
  Minus,
  Ruler,
  Layers,
  Compass,
} from "lucide-react";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCartOpen,
    addRecentlyViewed,
    showToast,
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<string>(
    product.finishes[0]?.name || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "dimensions" | "materials" | "care">("details");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isFav = isInWishlist(product.id);

  useEffect(() => {
    addRecentlyViewed(product.id);
  }, [product.id, addRecentlyViewed]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedFinish);
    setIsCartOpen(true);
    showToast(`Added ${quantity} × ${product.name} to your curation bag.`);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast("Private piece link copied to clipboard.");
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="border-b border-[#141C30] bg-[#090D18]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3.5 flex items-center justify-between text-xs text-neutral-400">
          <nav className="flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-white transition-colors">
              Atelier
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600 shrink-0" />
            <Link href="/products" className="hover:text-white transition-colors">
              Catalogue
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600 shrink-0" />
            <Link
              href={`/category/${product.category}`}
              className="capitalize hover:text-white transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600 shrink-0" />
            <span className="text-[#C2A878] font-medium truncate max-w-[200px]">
              {product.name}
            </span>
          </nav>

          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            <span>← Return to Catalogue</span>
          </Link>
        </div>
      </div>

      {/* Main Product Showcase */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Visual Gallery */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Large Image */}
            <div className="relative aspect-[4/3] sm:aspect-[16/11] bg-[#0E1528] border border-[#1A2640] overflow-hidden group shadow-2xl">
              <Image
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                {product.badge && (
                  <span className="bg-[#070A12]/80 backdrop-blur-md text-[#C2A878] text-[10px] uppercase tracking-[0.25em] px-3 py-1 font-mono border border-[#202E4B]">
                    {product.badge}
                  </span>
                )}
                {product.inStock ? (
                  <span className="bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-[9px] uppercase tracking-[0.2em] px-2.5 py-0.5 border border-emerald-800/40">
                    In Stock · Ready for Delivery
                  </span>
                ) : (
                  <span className="bg-amber-950/80 backdrop-blur-md text-amber-300 text-[9px] uppercase tracking-[0.2em] px-2.5 py-0.5 border border-amber-800/40">
                    Made to Order · 4-6 Weeks
                  </span>
                )}
              </div>

              {/* Lightbox Trigger Button */}
              <button
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-4 right-4 p-2.5 bg-[#070A12]/80 backdrop-blur-md text-neutral-300 hover:text-white border border-[#202E4B] transition-colors rounded-none"
                aria-label="Enlarge piece view"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnails Row */}
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 h-20 sm:w-28 sm:h-24 bg-[#0E1528] shrink-0 border transition-all overflow-hidden ${
                      activeImageIndex === idx
                        ? "border-[#C2A878] ring-1 ring-[#C2A878]"
                        : "border-[#1A2640] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Craftsmanship Guarantees Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#162138] text-neutral-400">
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4 text-[#C2A878] shrink-0" />
                <span className="text-[11px] leading-tight">
                  White Glove Delivery & In-Room Placement
                </span>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-[#C2A878] shrink-0" />
                <span className="text-[11px] leading-tight">
                  30-Day In-Home Sanctuary Trial
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#C2A878] shrink-0" />
                <span className="text-[11px] leading-tight">
                  10-Year Craft Covenant Warranty
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Piece Specifications & Add to Cart */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Category & Room tag */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878]">
                  {product.room} · {product.category}
                </span>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors text-[11px] uppercase tracking-wider"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? "Link Copied" : "Share Piece"}</span>
                </button>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm sm:text-base text-neutral-400 font-light mt-2 leading-relaxed">
                  {product.subtitle}
                </p>
              </div>

              {/* Ratings */}
              <div className="flex items-center gap-3 py-2 border-y border-[#162138]">
                <div className="flex items-center text-[#C2A878]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating)
                          ? "fill-[#C2A878]"
                          : "text-neutral-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs font-semibold text-white">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-neutral-500 text-xs">·</span>
                <span className="text-xs text-neutral-400">
                  {product.reviewsCount} Atelier Verifications
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-white">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-base text-neutral-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-[11px] text-[#C2A878] uppercase tracking-wider font-mono">
                  All Taxes & Duties Included
                </span>
              </div>

              {/* Architectural Description */}
              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Finish Selector */}
              {product.finishes && product.finishes.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-[#162138]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                      Artisan Finish Palette:
                    </span>
                    <span className="font-medium text-[#C2A878]">
                      {selectedFinish}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.finishes.map((f) => (
                      <button
                        key={f.name}
                        onClick={() => setSelectedFinish(f.name)}
                        className={`group flex items-center gap-2.5 px-3 py-2 border transition-all ${
                          selectedFinish === f.name
                            ? "border-[#C2A878] bg-[#101A30]"
                            : "border-[#1A2640] hover:border-neutral-500 bg-[#090D18]"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/40 shrink-0"
                          style={{ backgroundColor: f.hex }}
                        />
                        <span className="text-xs text-neutral-200">
                          {f.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Dimensions Quick Tag */}
              <div className="p-3 bg-[#0C1222] border border-[#1A2640] flex items-center justify-between text-xs">
                <span className="text-neutral-400 flex items-center gap-2">
                  <Ruler className="w-3.5 h-3.5 text-[#C2A878]" />
                  <span>Footprint Dimensions</span>
                </span>
                <span className="font-mono text-neutral-200">
                  {product.dimensions}
                </span>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap sm:flex-nowrap gap-2.5 sm:gap-3">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-[#1A2640] bg-[#0C1222] shrink-0">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-2.5 sm:p-3 text-neutral-400 hover:text-white transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 sm:px-4 text-xs font-mono font-medium text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-2.5 sm:p-3 text-neutral-400 hover:text-white transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Add to Bag CTA */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 min-w-[155px] bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white py-3.5 px-4 sm:px-6 text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to Bag</span>
                  </button>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-3.5 border transition-colors shrink-0 ${
                      isFav
                        ? "border-rose-500/60 bg-rose-950/60 text-rose-400"
                        : "border-[#1A2640] text-neutral-400 hover:text-white bg-[#0C1222]"
                    }`}
                    aria-label="Save to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? "fill-rose-400" : ""}`} />
                  </button>
                </div>

                {/* Consultation Booking Link */}
                <Link
                  href="/interior-design"
                  className="w-full py-3 border border-[#1A2640] hover:border-[#C2A878] text-neutral-300 hover:text-white text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors bg-[#090D18]"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C2A878]" />
                  <span>Request Bespoke Sizing or Material Sample</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs Section */}
        <div className="mt-20 border-t border-[#162138] pt-12">
          {/* Tab Navigation */}
          <div className="flex border-b border-[#1A2640] overflow-x-auto gap-5 sm:gap-8 whitespace-nowrap">
            <button
              onClick={() => setActiveTab("details")}
              className={`pb-4 text-xs uppercase tracking-[0.2em] font-medium transition-all relative ${
                activeTab === "details"
                  ? "text-[#C2A878] font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>Craftsmanship & Details</span>
              {activeTab === "details" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("dimensions")}
              className={`pb-4 text-xs uppercase tracking-[0.2em] font-medium transition-all relative ${
                activeTab === "dimensions"
                  ? "text-[#C2A878] font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>Dimensions & Fit</span>
              {activeTab === "dimensions" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("materials")}
              className={`pb-4 text-xs uppercase tracking-[0.2em] font-medium transition-all relative ${
                activeTab === "materials"
                  ? "text-[#C2A878] font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>Materials & Provenance</span>
              {activeTab === "materials" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("care")}
              className={`pb-4 text-xs uppercase tracking-[0.2em] font-medium transition-all relative ${
                activeTab === "care"
                  ? "text-[#C2A878] font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>White Glove Care & Covenant</span>
              {activeTab === "care" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2A878]" />
              )}
            </button>
          </div>

          {/* Tab Panes */}
          <div className="py-8 text-neutral-300">
            {activeTab === "details" && (
              <div className="max-w-3xl space-y-4">
                <h4 className="font-serif text-xl text-white font-light">
                  Architectural Synthesis
                </h4>
                <p className="text-sm font-light text-neutral-300 leading-relaxed">
                  {product.description}
                </p>
                <ul className="space-y-3 pt-3">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-light">
                      <Check className="w-4 h-4 text-[#C2A878] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "dimensions" && (
              <div className="max-w-2xl space-y-6">
                <h4 className="font-serif text-xl text-white font-light">
                  Precise Metric Sizing
                </h4>
                <div className="p-6 bg-[#0C1222] border border-[#1A2640] space-y-3">
                  <div className="flex justify-between py-2 border-b border-[#162138] text-sm">
                    <span className="text-neutral-400">Footprint:</span>
                    <span className="font-mono text-white">{product.dimensions}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#162138] text-sm">
                    <span className="text-neutral-400">Primary Room:</span>
                    <span className="text-white">{product.room}</span>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-neutral-400">Spatial Clearance:</span>
                    <span className="text-neutral-300">Recommend 75cm perimeter walking allowance</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "materials" && (
              <div className="max-w-3xl space-y-6">
                <h4 className="font-serif text-xl text-white font-light">
                  Honest Earthen Materials
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.materials.map((mat, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#0C1222] border border-[#1A2640] space-y-1.5"
                    >
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878]">
                        Constituent {idx + 1}
                      </span>
                      <h5 className="font-serif text-base text-white">{mat}</h5>
                      <p className="text-xs text-neutral-400 font-light">
                        Responsibly quarried or harvested under stringent circular European forestry standards.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "care" && (
              <div className="max-w-3xl space-y-4">
                <h4 className="font-serif text-xl text-white font-light">
                  Care & The 10-Year Craft Covenant
                </h4>
                <p className="text-sm font-light text-neutral-300 leading-relaxed">
                  Every VÉLORA Atelier piece is treated with natural organic sealants. Dust lightly with a soft lint-free microfiber cloth. Natural stone surfaces should be shielded from acidic liquids, and oiled hardwoods benefit from annual organic beeswax rehydration.
                </p>
                <div className="p-4 bg-[#0C1222] border border-[#1A2640] flex items-center gap-4 mt-4">
                  <ShieldCheck className="w-6 h-6 text-[#C2A878] shrink-0" />
                  <p className="text-xs text-neutral-300 font-light">
                    Protected by the VÉLORA 10-Year Craft Covenant covering structural joinery integrity, monolithic stone stability, and craftsmanship defects.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Pieces Showcase */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-[#162138] pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#C2A878] block mb-2">
                  Complete The Aesthetic
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-white font-light">
                  Harmonious Curations
                </h3>
              </div>
              <Link
                href="/products"
                className="mt-4 sm:mt-0 text-xs uppercase tracking-[0.2em] text-[#C2A878] hover:text-white transition-colors"
              >
                View Complete Collection →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 text-neutral-400 hover:text-white transition-colors"
            aria-label="Close enlarged preview"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh]">
            <Image
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
