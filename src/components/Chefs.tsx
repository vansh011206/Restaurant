"use client";

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { headChef } from "../data/content";
import Card from "./ui/Card";
import Button from "./ui/Button";

export default function Chefs() {
  return (
    <section id="about" className="bg-cream-bg py-20 px-6 md:px-12 w-full border-t border-neutral-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="text-center md:text-left">
          <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            OUR TEAM
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-text-dark mt-4">
            Meet Our Chefs
          </h2>
        </div>

        {/* Split 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-4">
          {/* Left Column: Chef Portrait */}
          <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[500px] md:h-[550px] rounded-[32px] overflow-hidden border border-neutral-200 shadow-xl group">
            <Image
              src={headChef.image}
              alt={headChef.name}
              fill
              sizes="(max-width: 1024px) 100vw, 450px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            {/* Subtle vignette/gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Chef Name overlay tag for mobile */}
            <div className="absolute bottom-6 left-6 block lg:hidden">
              <h4 className="font-serif font-bold text-xl text-white">
                {headChef.name}
              </h4>
              <p className="text-accent-yellow text-xs font-semibold uppercase tracking-wider mt-1">
                {headChef.role}
              </p>
            </div>
          </div>

          {/* Right Column: White Bio Card */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Card hoverable={false} className="p-8 md:p-12 relative flex flex-col gap-6 bg-white border border-neutral-200/60 shadow-sm">
              {/* Quote Icon in background/accent */}
              <div className="absolute top-8 right-8 text-accent-yellow/10 pointer-events-none">
                <Quote className="w-24 h-24 stroke-[1.5]" />
              </div>

              {/* Header info for desktop */}
              <div className="hidden lg:flex flex-col gap-1.5 z-10 text-left">
                <span className="text-accent-yellow bg-text-dark font-sans font-bold text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full self-start">
                  {headChef.role}
                </span>
                <h3 className="font-serif font-black text-3.5xl text-text-dark mt-2">
                  {headChef.name}
                </h3>
              </div>

              {/* Bio description */}
              <p className="text-text-muted text-sm md:text-base leading-relaxed font-sans z-10 text-left">
                {headChef.bio}
              </p>

              <div className="border-t border-neutral-100 my-2 z-10" />

              {/* Action button */}
              <div className="z-10 self-start">
                <Button variant="outline" className="px-8 py-3.5 text-sm">
                  View All Chefs
                </Button>
              </div>
            </Card>
          </div>
        </div>

      </div>
    </section>
  );
}
