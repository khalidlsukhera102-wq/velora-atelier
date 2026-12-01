import React from "react";
import type { Metadata } from "next";
import { ALL_PRODUCTS } from "@/data/products";
import { CATEGORY_DEFINITIONS } from "@/data/categories";
import CategoryPageClient from "./CategoryPageClient";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(CATEGORY_DEFINITIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = CATEGORY_DEFINITIONS[params.slug] || {
    title: `${params.slug.replace(/-/g, " ")} | VÉLORA Atelier`,
    subtitle: "Architectural Home & Furniture Collection",
    description: "Explore handcrafted luxury furniture and sculptural objects by VÉLORA Atelier.",
  };

  return {
    title: `${cat.title} | VÉLORA Atelier`,
    description: `${cat.subtitle}. ${cat.description}`,
  };
}

export default function CategoryPage({ params }: Props) {
  const slug = params.slug.toLowerCase();
  const definition = CATEGORY_DEFINITIONS[slug] || {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: "Architectural Curations",
    description: "Timeless forms handcrafted by European master artisans from honest earthen materials.",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
  };

  // Precision matching logic across unique curated collections
  const matchingProducts = ALL_PRODUCTS.filter((product) => {
    // 1. Exact subCategory match (the 15 dedicated collections)
    if (product.subCategory === slug) return true;

    // 2. Exact parent room category match (e.g. living, dining, bedroom, lighting)
    if (product.category === slug) return true;

    // 3. Normalized compound aliases for backward compatibility
    if (slug === "lounge-chairs" && product.subCategory === "lounge-chairs") return true;
    if (slug === "coffee-tables" && product.subCategory === "coffee-tables") return true;
    if (slug === "dining-tables" && product.subCategory === "dining-tables") return true;
    if (slug === "dining-chairs" && product.subCategory === "dining-chairs") return true;
    if (slug === "sideboards" && product.subCategory === "sideboards") return true;
    if (slug === "outdoor" && product.materials.some(m => m.toLowerCase().includes("teak") || m.toLowerCase().includes("outdoor"))) return true;
    if (slug === "decor" && (product.subCategory === "tableware" || product.subCategory === "rugs")) return true;

    return false;
  });

  const displayedProducts =
    matchingProducts.length > 0
      ? matchingProducts
      : ALL_PRODUCTS.filter((p) => p.category === "living");

  return (
    <CategoryPageClient
      slug={slug}
      definition={definition}
      products={displayedProducts}
    />
  );
}
