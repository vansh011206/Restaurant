"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, MapPin, CreditCard, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import Button from "./ui/Button";

type ServiceMode = "delivery" | "takeaway" | "dinein";
type PaymentMethod = "online" | "cod" | "counter";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalCartPrice,
    clearCart,
  } = useCart();

  const [serviceMode, setServiceMode] = useState<ServiceMode>("delivery");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("online");
  const [address, setAddress] = useState("");

  if (!isCartOpen) return null;

  // Pricing calculations
  const gstRate = 0.05; // 5% GST
  const gstCharges = totalCartPrice * gstRate;
  const deliveryCharge = serviceMode === "delivery" ? 40 : 0;
  const grandTotal = totalCartPrice + gstCharges + deliveryCharge;

  const handleServiceModeChange = (mode: ServiceMode) => {
    setServiceMode(mode);
    // Adjust payment methods to valid options
    if (mode === "delivery") {
      if (paymentMethod === "counter") setPaymentMethod("online");
    } else {
      if (paymentMethod === "cod") setPaymentMethod("online");
    }
  };

  const handleCheckout = () => {
    if (serviceMode === "delivery" && !address.trim()) {
      alert("📍 Please enter a delivery address to proceed.");
      return;
    }

    const orderDetails = 
      `Order placed successfully!\n\n` +
      `Service: ${serviceMode.toUpperCase()}\n` +
      `Payment: ${paymentMethod.toUpperCase()}\n` +
      (serviceMode === "delivery" ? `Address: ${address}\n` : "") +
      `Grand Total: ₹${Math.round(grandTotal)}/-\n\n` +
      `Enjoy your fresh Indian delicacies! 🍛`;

    alert(orderDetails);
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      {/* Background Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-neutral-100">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-accent-yellow" />
            <h2 className="font-serif font-black text-xl text-text-dark">
              My Cart ({cartItems.length})
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-text-muted hover:text-text-dark hover:bg-neutral-50 rounded-full transition-all cursor-pointer"
            aria-label="Close cart drawer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Items List & Options */}
        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6">
          {cartItems.length > 0 ? (
            <>
              {/* Order Mode Selection (Swiggy/Zomato style tab selector) */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-text-muted text-left font-sans">
                  Choose Order Mode
                </span>
                <div className="grid grid-cols-3 gap-2 bg-neutral-50 p-1.5 rounded-2xl border border-neutral-200/60 font-sans font-bold text-xs">
                  <button
                    onClick={() => handleServiceModeChange("delivery")}
                    className={`py-2 rounded-xl transition-all cursor-pointer ${
                      serviceMode === "delivery"
                        ? "bg-accent-yellow text-text-dark shadow-xs"
                        : "text-text-muted hover:text-text-dark"
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    onClick={() => handleServiceModeChange("takeaway")}
                    className={`py-2 rounded-xl transition-all cursor-pointer ${
                      serviceMode === "takeaway"
                        ? "bg-accent-yellow text-text-dark shadow-xs"
                        : "text-text-muted hover:text-text-dark"
                    }`}
                  >
                    Takeaway
                  </button>
                  <button
                    onClick={() => handleServiceModeChange("dinein")}
                    className={`py-2 rounded-xl transition-all cursor-pointer ${
                      serviceMode === "dinein"
                        ? "bg-accent-yellow text-text-dark shadow-xs"
                        : "text-text-muted hover:text-text-dark"
                    }`}
                  >
                    Dine In
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-text-muted text-left font-sans">
                  Selected Dishes
                </span>
                <div className="flex flex-col gap-4 bg-neutral-50/40 border border-neutral-100 p-4 rounded-3xl">
                  {cartItems.map((item) => {
                    const priceStr = item.selectedPortion === "Half" && item.dish.halfPrice 
                      ? item.dish.halfPrice 
                      : item.dish.price;
                    const priceNum = parseFloat(priceStr.replace(/[^0-9.]/g, ""));
                    const itemTotal = priceNum * item.quantity;
                    return (
                      <div
                        key={`${item.dish.id}-${item.selectedPortion || "none"}`}
                        className="flex items-center gap-4 pb-3 border-b border-neutral-100 last:border-b-0 last:pb-0"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-14 h-14 rounded-full overflow-hidden border border-neutral-200/50 shadow-xs flex-shrink-0">
                          <Image
                            src={item.dish.image}
                            alt={item.dish.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-grow text-left">
                          <h4 className="font-serif font-bold text-sm text-text-dark leading-tight">
                            {item.dish.name}
                          </h4>
                          {item.selectedPortion && (
                            <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-sans font-bold bg-accent-yellow/20 text-text-dark mt-1">
                              {item.selectedPortion} Portion
                            </span>
                          )}
                          <span className="text-xs text-text-muted mt-1 block font-sans">
                            ₹{priceNum} x {item.quantity}
                          </span>
                        </div>

                        {/* Adjuster & Delete */}
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <button
                            onClick={() => removeFromCart(item.dish.id, item.selectedPortion)}
                            className="text-neutral-400 hover:text-red-500 p-1 rounded-full hover:bg-neutral-50 transition-all cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          {/* Adjuster */}
                          <div className="flex items-center bg-white border border-neutral-200 text-text-dark rounded-full px-2 py-0.5 gap-2 font-sans font-bold text-[9px]">
                            <button
                              onClick={() => updateQuantity(item.dish.id, item.quantity - 1, item.selectedPortion)}
                              className="w-3.5 h-3.5 rounded-full flex items-center justify-center hover:bg-neutral-100 transition-all cursor-pointer"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.dish.id, item.quantity + 1, item.selectedPortion)}
                              className="w-3.5 h-3.5 rounded-full flex items-center justify-center hover:bg-neutral-100 transition-all cursor-pointer"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Address (only if serviceMode === "delivery") */}
              {serviceMode === "delivery" && (
                <div className="flex flex-col gap-2.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-text-muted text-left font-sans flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent-yellow" />
                    <span>Delivery Address</span>
                  </span>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter complete delivery address..."
                    className="w-full bg-neutral-50 text-text-dark font-medium border border-neutral-200 rounded-2xl px-4 py-2.5 outline-none focus:border-accent-yellow focus:bg-white text-xs font-sans resize-none transition-all"
                  />
                </div>
              )}

              {/* Payment Method Selection */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-text-muted text-left font-sans flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-accent-yellow" />
                  <span>Choose Payment Option</span>
                </span>
                <div className="flex flex-col gap-2 font-sans text-xs">
                  {/* Online/UPI */}
                  <label className="flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50/20 hover:bg-neutral-50 cursor-pointer transition-all">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        value="online"
                        checked={paymentMethod === "online"}
                        onChange={() => setPaymentMethod("online")}
                        className="accent-accent-yellow"
                      />
                      <span className="font-semibold text-text-dark">Online / UPI Payment</span>
                    </div>
                    <span className="text-[10px] text-accent-yellow font-bold uppercase">Popular</span>
                  </label>

                  {/* COD (Only for Delivery) */}
                  {serviceMode === "delivery" && (
                    <label className="flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50/20 hover:bg-neutral-50 cursor-pointer transition-all">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="payment"
                          value="cod"
                          checked={paymentMethod === "cod"}
                          onChange={() => setPaymentMethod("cod")}
                          className="accent-accent-yellow"
                        />
                        <span className="font-semibold text-text-dark">Cash on Delivery (COD)</span>
                      </div>
                    </label>
                  )}

                  {/* Pay at Counter (For Dine In & Takeaway) */}
                  {serviceMode !== "delivery" && (
                    <label className="flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50/20 hover:bg-neutral-50 cursor-pointer transition-all">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="payment"
                          value="counter"
                          checked={paymentMethod === "counter"}
                          onChange={() => setPaymentMethod("counter")}
                          className="accent-accent-yellow"
                        />
                        <span className="font-semibold text-text-dark">Pay at Counter</span>
                      </div>
                    </label>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center my-20">
              <ShoppingBag className="w-16 h-16 text-neutral-200 stroke-[1]" />
              <div>
                <p className="font-serif font-bold text-text-dark text-base">Your cart is empty</p>
                <p className="font-sans text-xs text-text-muted mt-1">Add Indian specialties from our menu!</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Billing Details */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-neutral-100 bg-neutral-50/50 flex flex-col gap-4 font-sans text-sm">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-text-muted">
                <span>Items Subtotal</span>
                <span>₹{totalCartPrice}/-</span>
              </div>
              <div className="flex items-center justify-between text-text-muted">
                <span>GST & Taxes (5%)</span>
                <span>₹{Math.round(gstCharges)}/-</span>
              </div>
              {serviceMode === "delivery" && (
                <div className="flex items-center justify-between text-text-muted">
                  <span>Delivery Charges</span>
                  <span>₹{deliveryCharge}/-</span>
                </div>
              )}
              <div className="border-t border-neutral-200 my-1" />
              <div className="flex items-center justify-between font-serif font-black text-base text-text-dark">
                <span>Grand Total</span>
                <span className="text-lg text-text-dark">₹{Math.round(grandTotal)}/-</span>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={handleCheckout}
              className="w-full py-4 text-sm font-bold shadow-md hover:shadow-yellow rounded-xl mt-2 flex items-center justify-center gap-2"
            >
              <span>Place Order</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}
