"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PopularDishes from "@/components/PopularDishes";
import SpecialsList from "@/components/SpecialsList";
import MenuPack from "@/components/MenuPack";
import Testimonials from "@/components/Testimonials";
import Chefs from "@/components/Chefs";
import Footer from "@/components/Footer";

// Scroll reveal settings with explicit Framer Motion typing
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // Cubic-bezier ease
    },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-cream-bg min-h-screen">
        {/* Hero Section (Includes Header & Ticket Coupon) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={revealVariants}
        >
          <Hero />
        </motion.div>

        {/* Popular Dishes */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={revealVariants}
        >
          <PopularDishes />
        </motion.div>

        {/* Specials Section (Best Delivered) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={revealVariants}
        >
          <SpecialsList />
        </motion.div>

        {/* Menu Pack */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={revealVariants}
        >
          <MenuPack />
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={revealVariants}
        >
          <Testimonials />
        </motion.div>

        {/* Meet Our Chefs */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={revealVariants}
        >
          <Chefs />
        </motion.div>
      </main>
      <Footer />
    </>
  );
}

