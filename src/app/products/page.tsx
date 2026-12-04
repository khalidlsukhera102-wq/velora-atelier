"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import {
  Filter,
  SlidersHorizontal,
  X,
  Search,
  ChevronDown,
  Sparkles,
  Grid3X3,
  LayoutGrid,
  Check,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Masterworks" },
  { id: "living", label: "Living Room" },
  { id: "dining", label: "Dining Sanctuary" },
  { id: "bedroom", label: "Bedroom Suite" },
  { id: "lighting", label: "Sculptural Lighting" },
  { id: "decor", label: "Objects & Decor" },
];

const ROOMS = [
  "All Rooms",
  "Living Room",
  "Dining Sanctuary",
  "Bedroom Suite",
  "Studio",
];

const POPULAR_MATERIALS = [
  "Travertine",
  "Oak",
  "Bouclé",
  "Walnut",
  "Velvet",
  "Alabaster",
  "Linen",
  "Bronze",
  "Ash",
];

const SORT_OPTIONS = [
  { id: "featured", label: "Featured Curations" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Highest Rated" },
  { id: "new", label: "New Arrivals" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialSearch = searchParams.get("search") || "";
  const initialRoom = searchParams.get("room") || "All Rooms";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRoom, setSelectedRoom] = useState(initialRoom);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(3);

  // Toggle material selection
  const toggleMaterial = (mat: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat]
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedRoom("All Rooms");
    setSelectedMaterials([]);
    setSearchQuery("");
    setSortBy("featured");
    setInStockOnly(false);
    setPriceRange([0, 5000]);
  };

  // Active filters count
  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedRoom !== "All Rooms" ? 1 : 0) +
    selectedMaterials.length +
    (searchQuery.trim() ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 5000 ? 1 : 0);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((product) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(q) ||
          product.subtitle.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          (product.subCategory && product.subCategory.toLowerCase().includes(q)) ||
          product.materials.some((m) => m.toLowerCase().includes(q)) ||
          product.room.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      // Category
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }

      // Room
      if (selectedRoom !== "All Rooms" && product.room !== selectedRoom) {
        return false;
      }

      // Materials
      if (selectedMaterials.length > 0) {
        const matchesMat = selectedMaterials.some((mat) =>
          product.materials.some((pm) =>
            pm.toLowerCase().includes(mat.toLowerCase())
          )
        );
        if (!matchesMat) return false;
      }

      // In stock
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // Price
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "new":
          return a.badge === "NEW" ? -1 : b.badge === "NEW" ? 1 : 0;
        case "featured":
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedRoom,
    selectedMaterials,
    inStockOnly,
    priceRange,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-[#070A12] text-[#FAF9F6]">
      {/* Editorial Catalog Header */}
      <div className="relative border-b border-[#162138] bg-[#090D18] pt-16 pb-12 sm:pt-20 sm:pb-16 overflow-hidden">
        {/* Subtle decorative radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#162544]/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-400 mb-6 uppercase">
            <Link href="/" className="hover:text-white transition-colors">
              Atelier Home
            </Link>
            <span className="text-[#C2A878]">/</span>
            <span className="text-white font-medium">Architectural Catalog</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121B30] border border-[#202E4B] text-[10px] font-mono tracking-[0.25em] text-[#C2A878] uppercase mb-4">
                <Sparkles className="w-3 h-3 text-[#C2A878]" />
                <span>The Permanent Atelier Collection</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-tight">
                Architectural Furniture & Monoliths
              </h1>
              <p className="mt-3 text-xs sm:text-sm text-neutral-400 font-light max-w-2xl leading-relaxed">
                Sculpted from solid Tivoli travertine, old-growth European white oak, and hand-tailored Northern Italian bouclé. Conceived for timeless residential sanctuaries.
              </p>
            </div>

            {/* Quick Search */}
            <div className="w-full sm:w-80 relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search travertine, bouclé, tables..."
                className="w-full bg-[#0E1626] border border-[#1C2A48] text-white placeholder-neutral-500 text-xs py-3 pl-11 pr-9 focus:outline-none focus:border-[#C2A878] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2 pt-6 border-t border-[#141E34]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs uppercase tracking-[0.16em] py-2 px-4 transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? "bg-[#FAF9F6] text-[#070A12] font-semibold shadow-lg shadow-[#FAF9F6]/10"
                    : "bg-[#0E1626] text-neutral-400 hover:text-white hover:bg-[#142036] border border-[#1C2A48]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Catalog Body */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        {/* Top Control Bar: Active filters & sorting */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#162138] mb-8">
          {/* Left: Filter Toggle & Counter */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-[#0E1626] border border-[#1C2A48] text-xs uppercase tracking-wider text-neutral-200"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C2A878]" />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>

            <span className="text-xs text-neutral-400 font-mono tracking-wider">
              Showing <span className="text-white font-semibold">{filteredProducts.length}</span> curated pieces
            </span>

            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#C2A878] hover:text-white transition-colors underline underline-offset-4"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset all</span>
              </button>
            )}
          </div>

          {/* Right: Sort Dropdown & Layout View */}
          <div className="flex items-center gap-3">
            {/* Sort by */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs text-neutral-400 uppercase tracking-wider font-mono">
                Sort:
              </span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#0E1626] border border-[#1C2A48] text-white text-xs py-2 px-3 pr-8 uppercase tracking-wider focus:outline-none focus:border-[#C2A878] appearance-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#0E1626] text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Desktop Grid Columns Toggle */}
            <div className="hidden lg:flex items-center border border-[#1C2A48] bg-[#0E1626]">
              <button
                onClick={() => setGridCols(3)}
                className={`p-2 transition-colors ${
                  gridCols === 3 ? "bg-[#18253D] text-[#C2A878]" : "text-neutral-400 hover:text-white"
                }`}
                title="3 Columns"
                aria-label="3 Columns view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-2 transition-colors ${
                  gridCols === 4 ? "bg-[#18253D] text-[#C2A878]" : "text-neutral-400 hover:text-white"
                }`}
                title="4 Columns"
                aria-label="4 Columns view"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Layout: Desktop Sidebar + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-8 pr-6 border-r border-[#162138]">
            {/* Rooms Filter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2A878] mb-3 font-mono border-b border-[#162138] pb-2">
                Room Sanctuary
              </h3>
              <ul className="space-y-1.5 text-xs">
                {ROOMS.map((room) => (
                  <li key={room}>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className={`w-full text-left py-1.5 px-2 transition-colors flex items-center justify-between ${
                        selectedRoom === room
                          ? "bg-[#142036] text-white font-medium text-stroke-none"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <span>{room}</span>
                      {selectedRoom === room && <Check className="w-3 h-3 text-[#C2A878]" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials Filter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2A878] mb-3 font-mono border-b border-[#162138] pb-2">
                Materiality
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_MATERIALS.map((mat) => {
                  const isSelected = selectedMaterials.includes(mat);
                  return (
                    <button
                      key={mat}
                      onClick={() => toggleMaterial(mat)}
                      className={`text-[11px] px-3 py-1.5 uppercase tracking-wider transition-all ${
                        isSelected
                          ? "bg-[#C2A878] text-[#070A12] font-semibold"
                          : "bg-[#0E1626] text-neutral-400 hover:text-white border border-[#1C2A48]"
                      }`}
                    >
                      {mat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2A878] mb-3 font-mono border-b border-[#162138] pb-2">
                Price Range
              </h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full accent-[#C2A878] bg-[#162138]"
                />
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>Up to ${priceRange[1].toLocaleString()}</span>
                  <button
                    onClick={() => setPriceRange([0, 5000])}
                    className="text-[10px] text-neutral-500 hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Availability Filter */}
            <div className="pt-2">
              <label className="flex items-center gap-3 cursor-pointer group text-xs text-neutral-300">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded-none border-[#1C2A48] bg-[#0E1626] text-[#C2A878] focus:ring-0 w-4 h-4"
                />
                <span className="group-hover:text-white transition-colors">
                  In Stock & Ready for White-Glove Dispatch
                </span>
              </label>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-9 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-[#090D18] border border-[#162138] p-8 space-y-4">
                <Sparkles className="w-8 h-8 text-[#C2A878] mx-auto opacity-80" />
                <h3 className="font-serif text-2xl text-white font-light">
                  No Curated Pieces Match Your Selection
                </h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed">
                  Try adjusting your material filters, price boundary, or search phrase to explore other architectural masterworks in the archive.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-6 py-3 bg-[#FAF9F6] text-[#070A12] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C2A878] transition-colors"
                >
                  View All Pieces
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  gridCols === 4 ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"
                } gap-6 md:gap-8`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-[#090D18] text-[#FAF9F6] h-full shadow-2xl p-6 overflow-y-auto space-y-8 border-l border-[#162138] z-10">
            <div className="flex items-center justify-between pb-4 border-b border-[#162138]">
              <h3 className="font-serif text-xl uppercase tracking-wider text-white">
                Filters
              </h3>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1 text-neutral-400 hover:text-white"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Categories */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C2A878] mb-2 font-mono">
                Category
              </h4>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setIsMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left py-2 px-3 text-xs uppercase tracking-wider ${
                      selectedCategory === cat.id
                        ? "bg-[#18253D] text-white font-semibold"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Rooms */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C2A878] mb-2 font-mono">
                Room
              </h4>
              <div className="space-y-1">
                {ROOMS.map((room) => (
                  <button
                    key={room}
                    onClick={() => {
                      setSelectedRoom(room);
                      setIsMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left py-2 px-3 text-xs uppercase tracking-wider ${
                      selectedRoom === room
                        ? "bg-[#18253D] text-white font-semibold"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {room}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Materials */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C2A878] mb-2 font-mono">
                Materiality
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_MATERIALS.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => toggleMaterial(mat)}
                    className={`text-[10px] px-2.5 py-1 uppercase tracking-wider ${
                      selectedMaterials.includes(mat)
                        ? "bg-[#C2A878] text-[#070A12] font-semibold"
                        : "bg-[#0E1626] text-neutral-400 border border-[#1C2A48]"
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-[#162138] space-y-3">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-3 bg-[#FAF9F6] text-[#070A12] text-xs uppercase tracking-[0.2em] font-semibold"
              >
                Apply Filters ({filteredProducts.length})
              </button>
              <button
                onClick={() => {
                  resetFilters();
                  setIsMobileFiltersOpen(false);
                }}
                className="w-full py-2.5 bg-transparent border border-[#1C2A48] text-xs uppercase tracking-[0.2em] text-neutral-400"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070A12] flex items-center justify-center text-white font-mono text-xs">Loading Atelier Catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
