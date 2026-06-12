"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X, ZoomIn } from "lucide-react";

interface GalleryItem {
  id: number;
  category: "food" | "bistro" | "events" | "drinks";
  title: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "food",
    title: "Hyderabadi Mutton Biryani",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    category: "food",
    title: "Saffron Chicken Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 3,
    category: "food",
    title: "Paneer Butter Masala",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 4,
    category: "bistro",
    title: "SpiceBistro Cozy Dining",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 5,
    category: "bistro",
    title: "Warm Clay Oven Kitchen",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 6,
    category: "bistro",
    title: "Chef संजय Kapoor in Action",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 7,
    category: "events",
    title: "Traditional Banquet Layout",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 8,
    category: "events",
    title: "Indian Family Toast & Feasts",
    image: "https://images.unsplash.com/photo-1530101978244-799b8ac7f0c9?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 9,
    category: "drinks",
    title: "Creamy Alphonso Mango Lassi",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 10,
    category: "drinks",
    title: "Hot Cardamom Masala Chai",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600",
  },
];

type CategoryFilter = "all" | "food" | "bistro" | "events" | "drinks";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  const categories: { label: string; value: CategoryFilter }[] = [
    { label: "All Photos", value: "all" },
    { label: "Our Dishes", value: "food" },
    { label: "Bistro Vibe", value: "bistro" },
    { label: "Events", value: "events" },
    { label: "Drinks", value: "drinks" },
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
                VISUAL EXPERIENCE
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-[64px] font-serif font-extrabold text-white leading-tight">
                Our Bistro <br />
                <span className="text-accent-yellow">Gallery</span>
              </h1>
              <p className="text-neutral-400 max-w-xl font-sans text-sm md:text-base leading-relaxed">
                Take a visual tour through our signature dishes, cozy clay-oven kitchen atmosphere, and special family banquets celebrating authentic Indian flavors.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="absolute w-64 h-64 rounded-full bg-accent-yellow/5 blur-3xl z-0" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden z-10 border-4 border-white ring-4 ring-neutral-900/40 shadow-2xl transition-transform duration-500 hover:rotate-6">
                <Image
                  src="https://images.unsplash.com/photo-1622313762347-3c09fe5f2719?auto=format&fit=crop&q=80&w=600"
                  alt="Gulab Jamun Sweet Platter"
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
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-3">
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

            {/* Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxImage(item)}
                  className="relative h-72 rounded-3xl overflow-hidden border border-neutral-200/60 shadow-xs cursor-pointer group"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-white">
                      <ZoomIn className="w-8 h-8 text-accent-yellow" />
                      <span className="font-serif font-bold text-sm">{item.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-accent-yellow transition-all p-2 cursor-pointer"
            onClick={() => setLightboxImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="relative max-w-4xl w-full h-[70vh] sm:h-[80vh] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImage.image}
              alt={lightboxImage.title}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-4 rounded-2xl text-left border border-white/10">
              <span className="text-accent-yellow text-[10px] font-bold uppercase tracking-wider">
                {lightboxImage.category}
              </span>
              <h3 className="text-white font-serif font-bold text-lg mt-1">
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
