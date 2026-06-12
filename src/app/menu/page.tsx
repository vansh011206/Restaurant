"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DishCard from "@/components/DishCard";
import { popularDishes, menuPack } from "@/data/content";
import { Search } from "lucide-react";

type CategoryFilter = "all" | "pizza" | "burger" | "sides" | "drinks";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Combine all dishes from data arrays
  const allDishes = [...popularDishes, ...menuPack];

  // Unique dishes by ID
  const uniqueDishes = Array.from(new Map(allDishes.map((dish) => [dish.id, dish])).values());

  const filteredDishes = uniqueDishes.filter((dish) => {
    const matchesCategory = activeCategory === "all" || dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: { label: string; value: CategoryFilter }[] = [
    { label: "All Menu", value: "all" },
    { label: "Biryanis", value: "pizza" },
    { label: "Curries", value: "burger" },
    { label: "Tandoori & Breads", value: "sides" },
    { label: "Desserts & Drinks", value: "drinks" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-cream-bg min-h-screen w-full flex flex-col">
        {/* Dark Themed Page Hero */}
        <section className="bg-[#0F1012] py-20 px-6 md:px-12 w-full text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-5 text-left">
              <span className="text-accent-yellow font-sans font-bold text-xs uppercase tracking-widest bg-white/5 border border-white/10 px-4 py-1.5 rounded-full self-start">
                DELICIOUS CATALOG
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-[64px] font-serif font-extrabold text-white leading-tight">
                Our Indian <br />
                <span className="text-accent-yellow">Menu</span>
              </h1>
              <p className="text-neutral-400 max-w-xl font-sans text-sm md:text-base leading-relaxed">
                Browse through our complete collection of slow-cooked dum biryanis, rich butter curries, fresh clay-oven tandoori breads, and sweet cardamom desserts.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="absolute w-64 h-64 rounded-full bg-accent-yellow/5 blur-3xl z-0" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden z-10 border-4 border-white ring-4 ring-neutral-900/40 shadow-2xl transition-transform duration-500 hover:rotate-6">
                <Image
                  src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600"
                  alt="Paneer Butter Masala Curry"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Section (Cream Background with dot texture) */}
        <section className="bg-cream-bg py-16 px-6 md:px-12 w-full">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            {/* Search & Filter Row */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white border border-neutral-200/60 p-5 rounded-3xl shadow-xs">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.value;
                  return (
                    <button
                      key={cat.value}
                      onClick={() => setActiveCategory(cat.value)}
                      className={`px-5 py-2 rounded-full font-serif font-bold text-xs transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-accent-yellow text-text-dark shadow-sm"
                          : "bg-neutral-50 border border-neutral-200 text-text-muted hover:text-text-dark hover:bg-neutral-100"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-80 flex-shrink-0">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search favorite dishes..."
                  className="w-full bg-neutral-50 text-text-dark font-medium border border-neutral-200 rounded-full px-5 py-2.5 pl-11 outline-none focus:border-accent-yellow focus:bg-white text-xs font-sans transition-all"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
              </div>
            </div>

            {/* Dishes Grid */}
            {filteredDishes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredDishes.map((dish) => (
                  <DishCard key={dish.id} dish={dish} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-neutral-200 rounded-3xl mt-4">
                <p className="text-text-muted font-sans text-base">
                  No dishes match your search query. Try another search!
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
