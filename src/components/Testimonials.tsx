"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import Card from "./ui/Card";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-cream-bg border-t border-neutral-100 px-6 md:px-12 w-full">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            WHAT THEY SAY?
          </span>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <Card key={t.id} className="flex flex-col gap-6 bg-white border border-neutral-200/60 p-8 shadow-xs">
              
              {/* Author Info (Centered Avatar & Details) */}
              <div className="flex items-center gap-4 pb-4 border-b border-neutral-100">
                <div className="relative w-12 h-12 rounded-full border-2 border-accent-yellow/20 overflow-hidden flex-shrink-0 bg-accent-yellow shadow-xs">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-serif font-black text-base text-text-dark leading-none mb-1">
                    {t.name}
                  </span>
                  {/* Star rating */}
                  <div className="flex items-center gap-0.5 text-accent-yellow">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-accent-yellow text-accent-yellow"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <blockquote className="text-sm font-medium text-text-muted leading-relaxed text-left font-sans">
                "{t.review}"
              </blockquote>

            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
