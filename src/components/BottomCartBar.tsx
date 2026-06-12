"use client";

import React from "react";
import { useCart } from "../context/CartContext";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function BottomCartBar() {
  const { totalItemsCount, totalCartPrice, setIsCartOpen } = useCart();

  if (totalItemsCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-0 right-0 z-40 px-4 flex justify-center pointer-events-none">
      <div 
        onClick={() => setIsCartOpen(true)}
        className="w-full max-w-lg bg-[#111215] text-white border border-white/10 rounded-2xl shadow-2xl flex items-center justify-between px-6 py-4.5 cursor-pointer hover:bg-black/90 transition-all pointer-events-auto transform hover:-translate-y-0.5 duration-200 active:scale-98 animate-bounce-subtle"
      >
        {/* Left: Items count & price */}
        <div className="flex items-center gap-3">
          <div className="bg-accent-yellow text-text-dark p-2 rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="flex flex-col text-left font-sans">
            <span className="font-serif font-black text-sm text-white">
              {totalItemsCount} {totalItemsCount === 1 ? "Item" : "Items"} Added
            </span>
            <span className="text-xs text-neutral-400 font-semibold mt-0.5">
              Subtotal: ₹{totalCartPrice}/-
            </span>
          </div>
        </div>

        {/* Right: View Cart Trigger */}
        <div className="flex items-center gap-2 text-accent-yellow font-serif font-bold text-sm">
          <span>View Cart</span>
          <ArrowRight className="w-4 h-4 text-accent-yellow animate-pulse" />
        </div>
      </div>
    </div>
  );
}
