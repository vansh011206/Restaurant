"use client";

import React from "react";
import { popularDishes } from "../data/content";
import DishCard from "./DishCard";

export default function PopularDishes() {
  return (
    <section id="popular" className="bg-cream-bg pt-40 pb-16 px-6 md:px-12 w-full">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left">
          <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            CUSTOMER FAVORITES
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-text-dark mt-4">
            Popular Dishes
          </h2>
        </div>

        {/* Dishes Grid - 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

      </div>
    </section>
  );
}
