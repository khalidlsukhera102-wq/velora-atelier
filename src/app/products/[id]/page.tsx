import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_PRODUCTS, getProductById } from "@/data/products";
import ProductDetailClient from "./ProductDetailClient";

interface Props {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: "Piece Not Found | VÉLORA Atelier",
      description: "The requested architectural piece could not be located.",
    };
  }

  return {
    title: `${product.name} | VÉLORA Atelier`,
    description: `${product.subtitle}. ${product.description.slice(0, 150)}...`,
    openGraph: {
      title: `${product.name} — VÉLORA Atelier`,
      description: product.subtitle,
      images: [
        {
          url: product.images[0],
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
  };
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  // Find related pieces from same category or room
  const relatedProducts = ALL_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.room === product.room)
  ).slice(0, 4);

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
