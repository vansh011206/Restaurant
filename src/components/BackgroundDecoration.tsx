"use client";

import React from "react";
import { Pizza, Utensils, Soup, ChefHat, Salad, Flame } from "lucide-react";

export default function BackgroundDecoration() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* 1. Pizza Slice - Top Left (Viewport height 12%) */}
      <div className="absolute top-[12%] left-[4%] text-accent-yellow/[0.05] rotate-[15deg] animate-pulse duration-[8000ms]">
        <Pizza className="w-28 h-28 stroke-[1.2]" />
      </div>

      {/* 2. Utensils (Fork & Spoon) - Top Right (Viewport height 22%) */}
      <div className="absolute top-[22%] right-[5%] text-accent-yellow/[0.05] -rotate-12 animate-pulse duration-[6000ms]">
        <Utensils className="w-32 h-32 stroke-[1.2]" />
      </div>

      {/* 3. Steaming Soup Bowl - Mid Left (Viewport height 40%) */}
      <div className="absolute top-[40%] left-[5%] text-accent-yellow/[0.05] rotate-45 animate-pulse duration-[10000ms]">
        <Soup className="w-24 h-24 stroke-[1.2]" />
      </div>

      {/* 4. Chef Hat - Mid Right (Viewport height 55%) */}
      <div className="absolute top-[55%] right-[6%] text-accent-yellow/[0.05] -rotate-[30deg] animate-pulse duration-[7000ms]">
        <ChefHat className="w-28 h-28 stroke-[1.2]" />
      </div>

      {/* 5. Hot Chilli/Flame - Lower Left (Viewport height 72%) */}
      <div className="absolute top-[72%] left-[4%] text-accent-yellow/[0.05] rotate-12 animate-pulse duration-[9000ms]">
        <Flame className="w-24 h-24 stroke-[1.2]" />
      </div>

      {/* 6. Salad Bowl - Lower Right (Viewport height 85%) */}
      <div className="absolute top-[85%] right-[5%] text-accent-yellow/[0.05] rotate-[20deg] animate-pulse duration-[11000ms]">
        <Salad className="w-26 h-26 stroke-[1.2]" />
      </div>
    </div>
  );
}
