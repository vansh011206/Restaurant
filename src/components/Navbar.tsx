"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import Button from "./ui/Button";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Menu", href: "/menu" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-cream-bg/90 backdrop-blur-md border-b border-neutral-200/50 py-4 px-6 md:px-12 flex items-center justify-between transition-all">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-accent-yellow text-text-dark p-2 rounded-full shadow-sm flex items-center justify-center">
            {/* Spoon & Fork Icon SVG */}
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M18 8A6 6 0 0 0 6 8c0 2.2 1.8 4 4 4V20h4V12c2.2 0 4-1.8 4-4z" />
              <line x1="12" y1="2" x2="12" y2="6" />
            </svg>
          </div>
          <span className="font-serif font-bold text-2xl text-text-white">
            Pankhuri<span className="text-accent-yellow"> Restaurant</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-sans font-bold text-sm transition-all ${
                  isActive
                    ? "text-accent-yellow"
                    : "text-text-dark/75 hover:text-accent-yellow"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action button: Yellow Contact button with phone icon */}
        <div className="hidden md:block">
          <Link href="/about#contact">
            <Button variant="primary" className="flex items-center gap-2 px-6 py-2.5 text-xs rounded-full">
              <PhoneCall className="w-4 h-4 fill-current" />
              <span>Contact</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-text-dark hover:text-accent-yellow transition-all"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      <aside
        className={`fixed top-0 right-0 z-45 w-[280px] h-full bg-cream-bg border-l border-neutral-200/50 p-8 pt-24 flex flex-col gap-8 transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-serif font-bold text-xl transition-all ${
                  isActive ? "text-accent-yellow" : "text-text-dark hover:text-accent-yellow"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          <Link href="/about#contact" onClick={() => setIsOpen(false)}>
            <Button variant="primary" className="w-full flex items-center justify-center gap-2">
              <PhoneCall className="w-4 h-4 fill-current" />
              <span>Contact Us</span>
            </Button>
          </Link>
        </div>
      </aside>
    </>
  );
}
