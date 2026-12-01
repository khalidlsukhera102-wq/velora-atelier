import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft, Clock, Calendar, Share2, Sparkles } from "lucide-react";
import { JOURNAL_STORIES } from "@/data/journal";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return JOURNAL_STORIES.map((s) => ({ slug: s.slug }));
}

export default function JournalDetailPage({ params }: Props) {
  const story = JOURNAL_STORIES.find((s) => s.slug === params.slug) || {
    slug: params.slug,
    title: params.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: "Atelier Editorial Essay",
    date: "2026 Archive",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85",
    excerpt: "An exploration into material honesty, sensory stillness, and architectural geometry.",
  };

  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen">
      {/* Header Scrim */}
      <div className="border-b border-[#141C30] bg-[#090D18]/90">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-neutral-400 font-mono">
          <Link href="/journal" className="hover:text-white transition-colors flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Journal</span>
          </Link>
          <div className="flex items-center gap-3">
            <span>{story.date}</span>
            <span>·</span>
            <span className="text-[#C2A878]">{story.readTime}</span>
          </div>
        </div>
      </div>

      {/* Main Article Container */}
      <article className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        <div className="space-y-4 text-center max-w-3xl mx-auto">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            {story.subtitle}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-tight leading-tight">
            {story.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed pt-2">
            {story.excerpt}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/10] overflow-hidden border border-[#1A2640] shadow-2xl">
          <Image
            src={story.image}
            alt={story.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        {/* Essay Prose */}
        <div className="max-w-2xl mx-auto space-y-6 text-neutral-300 font-light leading-relaxed text-sm sm:text-base">
          <p>
            When we surround ourselves with objects engineered to appease fleeting seasonal novelty, our sensory relationship with space degrades into visual noise. Genuine luxury, by contrast, operates on a geological and generational timeline.
          </p>

          <blockquote className="border-l-2 border-[#C2A878] pl-6 py-2 my-8 font-serif text-xl sm:text-2xl text-white font-light italic">
            &ldquo;A piece of furniture should not demand attention through ornamentation, but anchor space through honest gravity and tactile truth.&rdquo;
          </blockquote>

          <p>
            Every mineral vein running through our Tivoli travertine plinths was deposited by thermal mineral waters over hundreds of thousands of years. When master stone masons hone the surface with unsealed micro-reliefs, they honor that subterranean history rather than masking it under artificial resins.
          </p>

          <p>
            Likewise, our solid French oak dining refectories employ hand-cut butterfly mortise keys. These joinery elements are not mere aesthetic embellishments—they are mechanical joints that breathe with seasonal humidity changes, allowing the timber to expand and contract across decades without cracking.
          </p>

          <div className="p-6 bg-[#0C1222] border border-[#1A2640] my-8 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2A878] block">
              Atelier Principle
            </span>
            <h4 className="font-serif text-lg text-white">The 10-Year Craft Covenant</h4>
            <p className="text-xs text-neutral-400">
              Every creation leaving our workshops is accompanied by a registered Certificate of Provenance and a 10-year structural guarantee.
            </p>
          </div>

          <p>
            By designing residential pieces that outlast human trends, we engage in true ecological circularity. Furniture that never requires replacement never enters the waste stream.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-2xl mx-auto pt-10 border-t border-[#162138] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/products"
            className="bg-[#FAF9F6] text-[#070A12] hover:bg-[#C2A878] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
          >
            Explore Masterworks
          </Link>
          <Link
            href="/journal"
            className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white"
          >
            Read More Stories →
          </Link>
        </div>
      </article>
    </div>
  );
}
