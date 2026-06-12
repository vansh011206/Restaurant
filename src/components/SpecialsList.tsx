"use client";

import React from "react";
import Image from "next/image";
import Button from "./ui/Button";
import { useCart } from "../context/CartContext";
import { specials } from "../data/content";

export default function SpecialsList() {
  const { addToCart } = useCart();
  const [firstSpecial, secondSpecial] = specials;

  return (
    <section id="specials" className="bg-cream-bg py-20 px-6 md:px-12 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="text-center md:text-left">
          <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            DAILY SPECIALS
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-text-dark mt-4">
            Our Best Indian Platters
          </h2>
        </div>

        {/* Specials Content */}
        <div className="flex flex-col gap-16 md:gap-24 mt-4">
          
          {/* Special 1: Royal Indian Thali */}
          {firstSpecial && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Image */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                <div className="relative w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full overflow-hidden border-4 border-white ring-4 ring-neutral-200/50 shadow-2xl transition-transform duration-500 hover:scale-105 hover:rotate-6">
                  <Image
                    src={firstSpecial.image}
                    alt={firstSpecial.title}
                    fill
                    sizes="(max-width: 768px) 280px, 400px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Right Column: Details */}
              <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                <span className="text-accent-yellow bg-text-dark font-sans font-bold text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full self-start">
                  MOST POPULAR
                </span>
                <h3 className="font-serif font-black text-3xl sm:text-4xl text-text-dark">
                  {firstSpecial.title}
                </h3>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans">
                  {firstSpecial.description}
                </p>
                <div className="flex items-center gap-6 mt-2">
                  <span className="font-serif font-black text-2xl text-text-dark">
                    {firstSpecial.price}
                  </span>
                  {/* Map special thali as a custom dish object just in case they add to cart */}
                  <Button 
                    variant="primary" 
                    onClick={() => addToCart({
                      id: firstSpecial.id,
                      name: firstSpecial.title,
                      price: firstSpecial.price,
                      rating: 5,
                      description: firstSpecial.description,
                      image: firstSpecial.image,
                      category: "all"
                    })}
                    className="py-3 px-8 text-sm shadow-md hover:shadow-yellow font-bold"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Special 2: Garlic Naan & Dal Makhani */}
          {secondSpecial && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Details (order last on mobile, first on desktop) */}
              <div className="lg:col-span-7 flex flex-col gap-6 text-left lg:order-first order-last">
                <span className="text-accent-yellow bg-text-dark font-sans font-bold text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full self-start">
                  TANDOOR RECOMMENDATION
                </span>
                <h3 className="font-serif font-black text-3xl sm:text-4xl text-text-dark">
                  {secondSpecial.title}
                </h3>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans">
                  {secondSpecial.description}
                </p>
                <div className="flex items-center gap-6 mt-2">
                  <span className="font-serif font-black text-2xl text-text-dark">
                    {secondSpecial.price}
                  </span>
                  <Button 
                    variant="primary" 
                    onClick={() => addToCart({
                      id: secondSpecial.id,
                      name: secondSpecial.title,
                      price: secondSpecial.price,
                      rating: 5,
                      description: secondSpecial.description,
                      image: secondSpecial.image,
                      category: "sides"
                    })}
                    className="py-3 px-8 text-sm shadow-md hover:shadow-yellow font-bold"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>

              {/* Right Column: Image */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                <div className="relative w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full overflow-hidden border-4 border-white ring-4 ring-neutral-200/50 shadow-2xl transition-transform duration-500 hover:scale-105 hover:-rotate-6">
                  <Image
                    src={secondSpecial.image}
                    alt={secondSpecial.title}
                    fill
                    sizes="(max-width: 768px) 280px, 400px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
