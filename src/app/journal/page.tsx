import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { JOURNAL_STORIES } from "@/data/journal";

export const metadata = {
  title: "Atelier Journal | VÉLORA Atelier",
  description: "A hardbound visual manifesto of spaces, textures, artisan profiles, and sensory calm.",
};

export default function JournalPage() {
  return (
    <div className="bg-[#070A12] text-[#FAF9F6] min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C2A878] block">
            Editorial Perspectives
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-tight">
            The Atelier Journal
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed">
            Essays on architectural discipline, artisan craftsmanship films, material provenance, and conversations with the world&apos;s foremost spatial thinkers.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {JOURNAL_STORIES.map((story) => (
            <Link
              key={story.slug}
              href={`/journal/${story.slug}`}
              className="group bg-[#0C1222] border border-[#1A2640] hover:border-[#C2A878] transition-all p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative aspect-[16/10] bg-[#0E1528] overflow-hidden">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="flex items-center gap-3 text-[11px] font-mono text-neutral-400">
                  <span>{story.date}</span>
                  <span>·</span>
                  <span className="text-[#C2A878]">{story.readTime}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-white group-hover:text-[#C2A878] transition-colors leading-tight">
                  {story.title}
                </h2>

                <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                  {story.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-[#162138] mt-6 flex items-center justify-between text-xs uppercase tracking-widest text-[#C2A878]">
                <span>Read Full Essay</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
