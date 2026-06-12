"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Send, Check } from "lucide-react";
import { navLinks } from "./Navbar";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    }
  };

  return (
    <footer id="contact" className="bg-[#111215] border-t border-white/[0.05] pt-16 pb-8 px-6 md:px-12 text-white w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-white/[0.05] pb-12">
        
        {/* Col 1: Brand Details */}
        <div className="flex flex-col gap-5 text-left">
          <Link href="/" className="flex items-center gap-2 group self-start">
            <div className="bg-accent-yellow text-text-dark p-2 rounded-full shadow-xs flex items-center justify-center">
              {/* Spoon & Fork Icon */}
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M18 8A6 6 0 0 0 6 8c0 2.2 1.8 4 4 4V20h4V12c2.2 0 4-1.8 4-4z" />
                <line x1="12" y1="2" x2="12" y2="6" />
              </svg>
            </div>
            <span className="font-serif font-black text-2xl tracking-tight text-white">
              Spice<span className="text-accent-yellow">Bistro</span>
            </span>
          </Link>
          <p className="text-sm font-medium text-neutral-400 leading-relaxed font-sans">
            At SpiceBistro, we are passionate about bringing people together over exceptional food. Prepared fresh and served with love.
          </p>
          <div className="flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent-yellow hover:text-text-dark hover:border-accent-yellow hover:scale-105 transition-all"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent-yellow hover:text-text-dark hover:border-accent-yellow hover:scale-105 transition-all"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent-yellow hover:text-text-dark hover:border-accent-yellow hover:scale-105 transition-all"
              aria-label="Twitter"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="flex flex-col gap-5 text-left">
          <h3 className="font-serif font-bold text-lg text-white border-b border-white/[0.05] pb-2">
            Quick Links
          </h3>
          <nav className="flex flex-col gap-3 font-sans">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-semibold text-sm text-neutral-400 hover:text-accent-yellow transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Col 3: Company Policy */}
        <div className="flex flex-col gap-5 text-left">
          <h3 className="font-serif font-bold text-lg text-white border-b border-white/[0.05] pb-2">
            Company
          </h3>
          <ul className="flex flex-col gap-3 text-sm font-semibold text-neutral-400 font-sans">
            <li><a href="#" className="hover:text-accent-yellow transition-all">Policy Updates</a></li>
            <li><a href="#" className="hover:text-accent-yellow transition-all">Party Sharing</a></li>
            <li><a href="#" className="hover:text-accent-yellow transition-all">Our Teams</a></li>
            <li><a href="#" className="hover:text-accent-yellow transition-all">Data Protection</a></li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="flex flex-col gap-5 text-left">
          <h3 className="font-serif font-bold text-lg text-white border-b border-white/[0.05] pb-2">
            Subscribe Newsletter
          </h3>
          <p className="text-sm font-medium text-neutral-400 leading-relaxed font-sans">
            Subscribe to get latest discounts and offer updates.
          </p>
          
          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow bg-white/5 text-white font-medium border border-white/10 px-4 py-2.5 rounded-xl outline-none focus:border-accent-yellow font-sans"
              />
              <button
                type="submit"
                className="bg-accent-yellow text-text-dark p-3 rounded-xl hover:bg-accent-yellow-hover hover:shadow-yellow transition-all cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 text-accent-yellow font-bold text-sm bg-accent-yellow/5 border border-accent-yellow/15 p-3 rounded-xl">
              <Check className="w-5 h-5 text-accent-yellow" />
              <span>Subscribed successfully!</span>
            </div>
          )}
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-neutral-400 font-sans">
        <p>&copy; {new Date().getFullYear()} SpiceBistro All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-accent-yellow transition-all">Privacy Policy</a>
          <a href="#" className="hover:text-accent-yellow transition-all">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
