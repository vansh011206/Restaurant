"use client";

import React from "react";
import Image from "next/image";
import Button from "./ui/Button";

export default function Hero() {
  const handleScrollToMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = menuSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative bg-[#0F1012] pt-8 pb-32 flex flex-col gap-12 overflow-visible">
      {/* Hero Content Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center px-6 md:px-12 max-w-7xl mx-auto w-full relative z-10">
        {/* Left Column: Headline & CTA */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          <h1 className="text-5xl sm:text-6xl md:text-[72px] font-serif font-extrabold tracking-tight text-white leading-[1.1]">
            Get Taste of <br />
            <span className="text-accent-yellow">Indian</span> <br />
            Cuisine
          </h1>
          
          <p className="text-sm sm:text-base text-neutral-400 font-medium max-w-lg leading-relaxed font-sans">
            Explore our curated culinary collection of authentic clay-oven tandoors, slow-cooked dumpukht biryanis, and rich butter curries. Prepared with local, fresh ingredients by our master chefs.
          </p>

          <div className="mt-2">
            <Button variant="primary" onClick={handleScrollToMenu} className="py-4 px-10 text-base font-bold shadow-md hover:shadow-yellow">
              Order Now
            </Button>
          </div>
        </div>

        {/* Right Column: Biryani on Plate */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          {/* Subtle warm glow behind board */}
          <div className="absolute w-72 h-72 sm:w-[450px] sm:h-[450px] rounded-full bg-accent-yellow/5 blur-3xl z-0" />
          
          <div className="relative w-80 h-80 sm:w-[480px] sm:h-[480px] rounded-full overflow-hidden z-10 p-2 flex justify-center items-center shadow-2xl transition-transform duration-500 hover:rotate-6 border-4 border-white ring-4 ring-neutral-900/40">
            <Image
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600"
              alt="Authentic Royal Chicken Biryani Platter"
              fill
              priority
              sizes="(max-width: 768px) 320px, 480px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Overlapping Block Cards at the Bottom */}
      <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-20 px-6 md:px-12 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Slate-mauve */}
          <div className="bg-[#A38C96] text-white p-8 rounded-3xl flex flex-col gap-3 shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[160px]">
            <h3 className="font-serif font-extrabold text-xl leading-tight">
              Biryani & Rice
            </h3>
            <p className="text-xs text-white/80 leading-relaxed font-sans">
              Enjoy authentic saffron layered Hyderabadi chicken and mutton biryanis.
            </p>
          </div>

          {/* Card 2: Lighter mauve */}
          <div className="bg-[#B398A2] text-white p-8 rounded-3xl flex flex-col gap-3 shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[160px]">
            <h3 className="font-serif font-extrabold text-xl leading-tight">
              Clay Oven Tandoor
            </h3>
            <p className="text-xs text-white/80 leading-relaxed font-sans">
              Fresh garlic naan and tandoori paneer tikka grilled in clay oven tandoors.
            </p>
          </div>

          {/* Card 3: Light creamish-yellow */}
          <div className="bg-[#F5E1C3] text-text-dark p-8 rounded-3xl flex flex-col gap-3 shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[160px]">
            <h3 className="font-serif font-extrabold text-xl leading-tight text-text-dark">
              Rich Curries
            </h3>
            <p className="text-xs text-text-dark/85 leading-relaxed font-sans">
              Creamy paneer butter masala and simmered butter chicken curry.
            </p>
          </div>

          {/* Card 4: Vibrant yellow */}
          <div className="bg-[#FFC529] text-text-dark p-8 rounded-3xl flex flex-col gap-3 shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[160px]">
            <h3 className="font-serif font-extrabold text-xl leading-tight text-text-dark">
              Drinks & Sweets
            </h3>
            <p className="text-xs text-text-dark/85 leading-relaxed font-sans">
              Indulge in sweet mango lassi and hot milk-solid gulab jamun.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
