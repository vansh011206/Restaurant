"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Dish } from "../data/content";

export interface CartItem {
  dish: Dish;
  quantity: number;
  selectedPortion?: "Half" | "Full";
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (dish: Dish, portion?: "Half" | "Full") => void;
  removeFromCart: (dishId: number, portion?: "Half" | "Full") => void;
  updateQuantity: (dishId: number, quantity: number, portion?: "Half" | "Full") => void;
  clearCart: () => void;
  totalItemsCount: number;
  totalCartPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("spicebistro_cart_v2");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart items", e);
      }
    }
  }, []);

  // Save cart to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("spicebistro_cart_v2", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (dish: Dish, portion?: "Half" | "Full") => {
    const selectedPortion = dish.hasPortions ? (portion || "Full") : undefined;
    
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.dish.id === dish.id && item.selectedPortion === selectedPortion
      );
      if (existingItem) {
        return prevItems.map((item) =>
          item.dish.id === dish.id && item.selectedPortion === selectedPortion
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { dish, quantity: 1, selectedPortion }];
    });
  };

  const removeFromCart = (dishId: number, portion?: "Half" | "Full") => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.dish.id === dishId && item.selectedPortion === portion)
      )
    );
  };

  const updateQuantity = (dishId: number, quantity: number, portion?: "Half" | "Full") => {
    if (quantity <= 0) {
      removeFromCart(dishId, portion);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.dish.id === dishId && item.selectedPortion === portion
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const totalCartPrice = cartItems.reduce((acc, item) => {
    const priceStr = item.selectedPortion === "Half" && item.dish.halfPrice 
      ? item.dish.halfPrice 
      : item.dish.price;
    const priceNum = parseFloat(priceStr.replace(/[^0-9.]/g, ""));
    return acc + priceNum * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        totalCartPrice,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
