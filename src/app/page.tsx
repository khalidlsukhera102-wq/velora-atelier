import React from "react";
import DarkNavyHero from "@/components/home/DarkNavyHero";
import CinematicWoodPreparation from "@/components/home/CinematicWoodPreparation";
import CinematicCraftsmanship from "@/components/home/CinematicCraftsmanship";
import CinematicDesignStudio from "@/components/home/CinematicDesignStudio";
import HandcraftedArtisanSection from "@/components/home/HandcraftedArtisanSection";
import DesignSketchesSection from "@/components/home/DesignSketchesSection";
import FurnitureManufacturingSection from "@/components/home/FurnitureManufacturingSection";
import HandPolishingSection from "@/components/home/HandPolishingSection";
import ArtisanCraftsmanshipSection from "@/components/home/ArtisanCraftsmanshipSection";
import CuratedNavyCollection from "@/components/home/CuratedNavyCollection";

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#070A12] text-[#FAF9F6]">
      {/* 1. Full-Screen Cinematic Hero with Dark Navy Luxury Furniture & Large Typography */}
      <DarkNavyHero />

      {/* 2. Cinematic Video Film 01: Wood Preparation (Timber selection, wood cutting & CNC machinery) */}
      <CinematicWoodPreparation />

      {/* 3. Cinematic Video Film 02: Furniture Craftsmanship (Artisans assembling, sanding & polishing) */}
      <CinematicCraftsmanship />

      {/* 4. Cinematic Video Film 03: Design Studio (Designer sketching & adding tailored colors) */}
      <CinematicDesignStudio />

      {/* 5. Handcrafted Furniture & Artisan Craftsmanship: "Crafted by Hand, Made to Last" */}
      <HandcraftedArtisanSection />

      {/* 6. Architectural Blueprints & Design Sketches Deep Dive */}
      <DesignSketchesSection />

      {/* 7. Sustainable Timber Sourcing & Manufacturing Rigor */}
      <FurnitureManufacturingSection />

      {/* 8. The Alchemy of Hand Polishing, Waxing & Stone Honing */}
      <HandPolishingSection />

      {/* 9. The Guild of European Artisans & Generational Craft */}
      <ArtisanCraftsmanshipSection />

      {/* 10. Signature Curated Dark Navy & Travertine Collection with Shopping Bag/Wishlist Actions */}
      <CuratedNavyCollection />
    </div>
  );
}
