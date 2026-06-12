"use client";

import React, { useState } from "react";
import { menuPack } from "../data/content";
import DishCard from "./DishCard";

type Category = "all" | "pizza" | "burger" | "sides" | "drinks";

const categories: { label: string; value: Category }[] = [
  { label: "All Items", value: "all" },
  { label: "Biryanis", value: "pizza" },
  { label: "Curries", value: "burger" },
  { label: "Tandoori & Breads", value: "sides" },
  { label: "Desserts & Drinks", value: "drinks" },
];

export default function MenuPack() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredDishes = menuPack.filter((dish) => {
    if (activeCategory === "all") return true;
    return dish.category === activeCategory;
  });

  return (
    <section id="menu" className="bg-cream-bg py-16 px-6 md:px-12 w-full border-t border-neutral-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Section Title */}
        <div className="text-center">
          <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            TOP-RATED CHOICES
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-text-dark mt-4">
            Our Regular Menu Pack
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-6 py-2.5 rounded-full font-serif font-bold text-sm transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-accent-yellow text-text-dark shadow-sm"
                    : "bg-white border border-neutral-200 text-text-muted hover:text-text-dark hover:bg-neutral-50"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dishes Grid */}
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-neutral-200 rounded-3xl mt-4">
            <p className="text-text-muted font-sans text-base">
              No dishes found in this category. More coming soon!
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
