"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import { Dish } from "../data/content";
import Card from "./ui/Card";
import { useCart } from "../context/CartContext";

interface DishCardProps {
  dish: Dish;
}

export default function DishCard({ dish }: DishCardProps) {
  const { cartItems, addToCart } = useCart();
  const [showPortionSelect, setShowPortionSelect] = useState(false);

  // Find quantities for this dish
  const halfItem = cartItems.find((item) => item.dish.id === dish.id && item.selectedPortion === "Half");
  const fullItem = cartItems.find((item) => item.dish.id === dish.id && item.selectedPortion === "Full");
  const noPortionItem = cartItems.find((item) => item.dish.id === dish.id && !item.selectedPortion);

  const halfQty = halfItem ? halfItem.quantity : 0;
  const fullQty = fullItem ? fullItem.quantity : 0;
  const totalQty = halfQty + fullQty + (noPortionItem ? noPortionItem.quantity : 0);

  // Category Badge Colors
  const badgeColors: Record<string, string> = {
    pizza: "bg-[#FF5C5C] text-white", // Tandoori Starters
    burger: "bg-[#FF9800] text-white", // Chinese Wok
    sides: "bg-[#4CAF50] text-white", // Main Course
    drinks: "bg-[#9C27B0] text-white", // Indian Breads & Extras
  };

  const badgeColor = badgeColors[dish.category] || "bg-neutral-800 text-white";

  // Category Display Name
  const categoryNames: Record<string, string> = {
    pizza: "Tandoori",
    burger: "Chinese",
    sides: "Main Course",
    drinks: "Breads & Extras",
  };
  const categoryLabel = categoryNames[dish.category] || dish.category;

  const handleAddClick = () => {
    if (dish.hasPortions) {
      setShowPortionSelect(true);
    } else {
      addToCart(dish);
    }
  };

  const selectPortion = (portion: "Half" | "Full") => {
    addToCart(dish, portion);
    setShowPortionSelect(false);
  };

  return (
    <Card className="flex flex-col items-center text-center h-full relative group bg-white border border-neutral-200/50 rounded-[32px] p-5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-medium overflow-hidden">
      {/* Category Badge */}
      <span className={`absolute top-4 left-4 z-10 px-3.5 py-1 rounded-full text-[9px] font-sans font-black uppercase tracking-wider ${badgeColor}`}>
        {categoryLabel}
      </span>

      {/* Food Image (Circular Plate with Gold Glow Ring) */}
      <div className="relative w-36 h-36 mt-4 mb-4 rounded-full overflow-hidden shadow-lg border-4 border-white ring-4 ring-neutral-100 group-hover:ring-accent-yellow/20 transition-all duration-500 hover:scale-105 hover:rotate-6 flex-shrink-0">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="144px"
          className="object-cover"
        />
      </div>

      {/* Dish Name */}
      <h3 className="font-serif font-black text-lg text-text-dark mb-1 line-clamp-1">
        {dish.name}
      </h3>

      {/* Description */}
      <p className="text-text-muted text-xs font-sans mb-6 line-clamp-2 min-h-[32px] px-2 leading-relaxed">
        {dish.description}
      </p>

      {/* Portion breakdown displays if added */}
      {totalQty > 0 && dish.hasPortions && (
        <div className="w-full bg-neutral-50 rounded-xl p-2.5 mb-4 text-xs font-sans text-left flex flex-col gap-1">
          <span className="font-bold text-[10px] uppercase text-text-muted">Added Portions:</span>
          {halfQty > 0 && <div className="flex justify-between text-text-dark font-medium"><span>Half Portion (x{halfQty})</span><span>{dish.halfPrice}</span></div>}
          {fullQty > 0 && <div className="flex justify-between text-text-dark font-medium"><span>Full Portion (x{fullQty})</span><span>{dish.price}</span></div>}
        </div>
      )}

      {/* Price & Cart Action Row */}
      <div className="w-full flex items-center justify-between mt-auto border-t border-neutral-100 pt-3.5">
        <div className="flex flex-col items-start">
          <span className="font-serif font-black text-lg text-text-dark">
            {dish.price}
          </span>
          {dish.hasPortions && (
            <span className="text-[10px] text-text-muted font-bold font-sans">
              Half: {dish.halfPrice}
            </span>
          )}
        </div>

        {totalQty > 0 ? (
          /* Swiggy/Zomato style add more trigger */
          <button 
            onClick={handleAddClick}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent-yellow text-text-dark hover:bg-accent-yellow-hover font-sans font-black text-xs transition-all shadow-xs duration-200 cursor-pointer active:scale-95"
            aria-label="Add More Items"
          >
            <span>Added: {totalQty}</span>
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        ) : (
          /* Plus button to add */
          <button 
            onClick={handleAddClick}
            className="w-9 h-9 rounded-full bg-accent-yellow hover:bg-accent-yellow-hover text-text-dark flex items-center justify-center transition-all shadow-sm duration-200 cursor-pointer active:scale-90"
            aria-label="Add to Cart"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
          </button>
        )}
      </div>

      {/* Portion Selection Modal Overlay */}
      {showPortionSelect && (
        <div className="absolute inset-0 bg-[#0F1012]/95 z-30 flex flex-col justify-center p-6 text-white transition-opacity duration-300">
          <button
            onClick={() => setShowPortionSelect(false)}
            className="absolute top-4 right-4 p-1 rounded-full bg-white/10 text-white hover:text-accent-yellow transition-all cursor-pointer"
            aria-label="Close portion select"
          >
            <X className="w-4 h-4" />
          </button>
          
          <h4 className="font-serif font-black text-lg text-accent-yellow mb-2">
            Select Portion
          </h4>
          <p className="text-xs text-neutral-400 font-sans mb-6">
            Choose your preferred serving size for {dish.name}
          </p>

          <div className="flex flex-col gap-3 font-sans">
            <button
              onClick={() => selectPortion("Half")}
              className="w-full bg-white/10 hover:bg-accent-yellow hover:text-text-dark text-white font-bold py-3 rounded-2xl transition-all cursor-pointer text-sm"
            >
              Half Portion ({dish.halfPrice})
            </button>
            <button
              onClick={() => selectPortion("Full")}
              className="w-full bg-accent-yellow text-text-dark hover:bg-accent-yellow-hover font-bold py-3 rounded-2xl transition-all cursor-pointer text-sm"
            >
              Full Portion ({dish.price})
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}
