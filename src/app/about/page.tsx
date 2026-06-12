"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chefs from "@/components/Chefs";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function AboutPage() {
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
                ABOUT US
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-[64px] font-serif font-extrabold text-white leading-tight">
                Our Indian <br />
                <span className="text-accent-yellow">Heritage</span>
              </h1>
              <p className="text-neutral-400 max-w-xl font-sans text-sm md:text-base leading-relaxed">
                Learn about our dumpukht cooking heritage, spice-blending techniques, clay oven recipes, and our commitment to bringing authentic flavors to your table.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="absolute w-64 h-64 rounded-full bg-accent-yellow/5 blur-3xl z-0" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden z-10 border-4 border-white ring-4 ring-neutral-900/40 shadow-2xl transition-transform duration-500 hover:rotate-6">
                <Image
                  src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600"
                  alt="Royal Indian Thali Platter"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Section (Cream Background with dot texture) */}
        <section className="bg-cream-bg py-16 px-6 md:px-12 w-full flex flex-col gap-16">
          {/* Section 1: Our Story */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            {/* Left Image */}
            <div className="lg:col-span-5 relative w-full h-[350px] sm:h-[450px] rounded-[32px] overflow-hidden border border-neutral-200 shadow-xl group">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600"
                alt="SpiceBistro Indian Dining Room"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Right Story Details */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full self-start">
                SINCE 2012
              </span>
              <h2 className="font-serif font-black text-3.5xl text-text-dark">
                Crafting Indian Culinary Memories
              </h2>
              <p className="text-text-muted text-sm md:text-base leading-relaxed font-sans">
                SpiceBistro started as a cozy kitchen with a simple dream: to bring people together over authentic, slow-cooked dumpukht biryanis and clay-oven tandoor recipes. Over the last decade, we have established our bistro as a neighborhood staple in the community.
              </p>
              <p className="text-text-muted text-sm md:text-base leading-relaxed font-sans">
                Every curry, rice, and tandoori naan on our menu is prepared using hand-selected, locally sourced organic ingredients. We work closely with local farms to guarantee that every plate is fresh, healthy, and burst-filled with pure, seasonal Indian flavors.
              </p>
            </div>
          </div>

          {/* Section 2: Restored Chefs Bio */}
          <div className="w-full">
            <Chefs />
          </div>

          {/* Section 3: Contact & Location */}
          <section id="contact" className="max-w-7xl mx-auto w-full scroll-mt-28 flex flex-col gap-10">
            <div className="text-center">
              <span className="text-accent-yellow bg-text-dark font-sans font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
                GET IN TOUCH
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-text-dark mt-4">
                Location & Contacts
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
              {/* Left Column: Details Cards */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {/* Location */}
                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-neutral-200/60 shadow-xs text-left">
                  <div className="bg-accent-yellow/10 text-text-dark p-3 rounded-full h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-text-dark" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-text-dark">Our Address</h4>
                    <p className="text-text-muted text-sm mt-1 font-sans">123 Bistro Way, Gourmet Food City, FC 90210</p>
                  </div>
                </Card>

                {/* Opening Hours */}
                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-neutral-200/60 shadow-xs text-left">
                  <div className="bg-accent-yellow/10 text-text-dark p-3 rounded-full h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-text-dark" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-text-dark">Opening Hours</h4>
                    <p className="text-text-muted text-sm mt-1 font-sans">Monday - Sunday: 11:00 AM - 10:00 PM</p>
                  </div>
                </Card>

                {/* Email */}
                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-neutral-200/60 shadow-xs text-left">
                  <div className="bg-accent-yellow/10 text-text-dark p-3 rounded-full h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-text-dark" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-text-dark">Email Us</h4>
                    <p className="text-text-muted text-sm mt-1 font-sans">hello@spicebistro.com</p>
                  </div>
                </Card>

                {/* Phone */}
                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-neutral-200/60 shadow-xs text-left">
                  <div className="bg-accent-yellow/10 text-text-dark p-3 rounded-full h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-text-dark" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-text-dark">Call Us</h4>
                    <p className="text-text-muted text-sm mt-1 font-sans">+1 (555) 123-4567</p>
                  </div>
                </Card>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <Card hoverable={false} className="p-8 bg-white border border-neutral-200/60 shadow-xs">
                  <h3 className="font-serif font-bold text-xl text-text-dark mb-6 text-left">Send Us a Message</h3>
                  <form className="flex flex-col gap-4 text-left font-sans" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase text-text-dark">First Name</label>
                        <input type="text" placeholder="John" className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow text-sm" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase text-text-dark">Last Name</label>
                        <input type="text" placeholder="Smith" className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow text-sm" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase text-text-dark">Email Address</label>
                      <input type="email" placeholder="john.smith@gmail.com" className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow text-sm" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase text-text-dark">Message Description</label>
                      <textarea rows={4} placeholder="Type your message details here..." className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow text-sm resize-none" />
                    </div>
                    <Button variant="primary" className="py-3 mt-2 shadow-md hover:shadow-yellow font-bold">
                      Send Message
                    </Button>
                  </form>
                </Card>
              </div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </>
  );
}
