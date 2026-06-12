"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { testimonials, Testimonial } from "@/data/content";
import { Star, MessageSquarePlus } from "lucide-react";

export default function ReviewsPage() {
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(testimonials);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Verified Diner");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && review) {
      const newReview: Testimonial = {
        id: Date.now(),
        name,
        role,
        review,
        rating,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150", // generic avatar
      };

      setReviewsList([newReview, ...reviewsList]);
      setName("");
      setRole("Verified Diner");
      setRating(5);
      setReview("");
      setShowForm(false);
    }
  };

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
                DINER REVIEWS
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-[64px] font-serif font-extrabold text-white leading-tight">
                What Diners <br />
                <span className="text-accent-yellow">Say</span>
              </h1>
              <p className="text-neutral-400 max-w-xl font-sans text-sm md:text-base leading-relaxed">
                Read authentic feedback from our verified customers or submit your own review to share your dining experience at SpiceBistro.
              </p>
              
              <div className="mt-4 self-start">
                <Button 
                  variant="primary" 
                  onClick={() => setShowForm(!showForm)} 
                  className="flex items-center gap-2"
                >
                  <MessageSquarePlus className="w-5 h-5" />
                  <span>{showForm ? "Close Review Form" : "Submit Your Review"}</span>
                </Button>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="absolute w-64 h-64 rounded-full bg-accent-yellow/5 blur-3xl z-0" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden z-10 border-4 border-white ring-4 ring-neutral-900/40 shadow-2xl transition-transform duration-500 hover:rotate-6">
                <Image
                  src="https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600"
                  alt="Punjabi Samosa Platter"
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
            {/* Interactive Review Form */}
            {showForm && (
              <div className="max-w-xl mx-auto w-full bg-white border border-neutral-200/60 p-6 md:p-8 rounded-3xl shadow-sm transition-all duration-300">
                <h3 className="font-serif font-extrabold text-xl text-text-dark mb-6 text-left">
                  Share Your Experience
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left font-sans">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-name" className="text-xs font-black uppercase text-text-dark">
                      Your Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-neutral-50 text-text-dark font-medium border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow focus:bg-white text-sm"
                    />
                  </div>

                  {/* Role */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-role" className="text-xs font-black uppercase text-text-dark">
                      Role / Title
                    </label>
                    <input
                      id="form-role"
                      type="text"
                      placeholder="e.g. Verified Diner, Local Guide"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="bg-neutral-50 text-text-dark font-medium border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow focus:bg-white text-sm"
                    />
                  </div>

                  {/* Rating selection */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-black uppercase text-text-dark">
                      Rating
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="cursor-pointer hover:scale-110 transition-all"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star 
                            className={`w-6 h-6 ${
                              star <= rating
                                ? "fill-accent-yellow text-accent-yellow"
                                : "text-neutral-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-review" className="text-xs font-black uppercase text-text-dark">
                      Review Description
                    </label>
                    <textarea
                      id="form-review"
                      required
                      rows={4}
                      placeholder="Tell us about the flavor, delivery service, atmosphere..."
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      className="bg-neutral-50 text-text-dark font-medium border border-neutral-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent-yellow focus:bg-white text-sm resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <Button type="submit" variant="primary" className="py-3 mt-2 font-bold shadow-md hover:shadow-yellow">
                    Submit Review
                  </Button>
                </form>
              </div>
            )}

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviewsList.map((t) => (
                <Card key={t.id} className="flex flex-col gap-6 bg-white border border-neutral-200/60 p-8 shadow-xs hover:translate-y-[-4px]">
                  {/* Author Info */}
                  <div className="flex items-center gap-4 pb-4 border-b border-neutral-100">
                    <div className="relative w-12 h-12 rounded-full border-2 border-accent-yellow/20 overflow-hidden flex-shrink-0 bg-accent-yellow shadow-xs">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-serif font-black text-base text-text-dark leading-none mb-1">
                        {t.name}
                      </span>
                      <span className="text-[10px] text-text-muted font-sans font-medium mb-1">
                        {t.role}
                      </span>
                      <div className="flex items-center gap-0.5 text-accent-yellow">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-3 h-3 ${
                              idx < t.rating
                                ? "fill-accent-yellow text-accent-yellow"
                                : "text-neutral-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <blockquote className="text-sm font-medium text-text-muted leading-relaxed text-left font-sans">
                    "{t.review}"
                  </blockquote>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
