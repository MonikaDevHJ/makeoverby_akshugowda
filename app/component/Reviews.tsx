
"use client";

import React, { useState } from "react";

const reviews = [
  {
    name: "Priya",
    occasion: "Bridal Makeup",
    review: "Loved my bridal look! Beautiful makeup and perfect finishing.",
    initial: "P",
  },
  {
    name: "Sneha",
    occasion: "Reception Makeup",
    review: "Amazing experience! My makeup stayed beautiful throughout.",
    initial: "S",
  },
  {
    name: "Divya",
    occasion: "Party Makeup",
    review: "Loved the look and attention to detail. Highly recommended!",
    initial: "D",
  },
  {
    name: "Ananya",
    occasion: "Engagement Makeup",
    review: "My makeup was so elegant. I received so many compliments!",
    initial: "A",
  },
  {
    name: "Kavya",
    occasion: "HD Makeup",
    review: "Very professional work and a beautiful natural finish.",
    initial: "K",
  },
  {
    name: "Meghana",
    occasion: "Baby Shower",
    review: "Wonderful makeover! I felt confident and beautiful.",
    initial: "M",
  },
   {
    name: "Monika",
    occasion: "Baby Shower",
    review: "Wonderful makeover! I felt confident and beautiful.",
    initial: "M",
  },
   {
    name: "Chaithra",
    occasion: "Baby Shower",
    review: "Wonderful makeover! I felt confident and beautiful.",
    initial: "M",
  },
];

const Reviews = () => {
  const [page, setPage] = useState(0);

  const visibleReviews = reviews.slice(page * 3, page * 3 + 3);

  const nextReviews = () => {
    setPage((prev) => (prev === 0 ? 1 : 0));
  };

  const previousReviews = () => {
    setPage((prev) => (prev === 1 ? 0 : 1));
  };

  return (
    <section
      id="reviews"
      className="bg-[#080808] px-3 py-10 sm:px-6 sm:py-14 text-[#E8DDD7]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-7">
          <p className="text-[9px] sm:text-xs tracking-[0.35em] uppercase text-[#D9A58F] mb-2">
            Our Happy Customers
          </p>

          <h2 className="font-serif text-2xl sm:text-4xl">
            Customer <span className="italic text-[#D9A58F]">Reviews</span>
          </h2>

          <p className="text-[#A99B94] text-[10px] sm:text-sm mt-2">
            A little love from our beautiful clients.
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-5">
          {visibleReviews.map((item) => (
            <div
              key={item.name}
              className="rounded-xl sm:rounded-2xl border border-[#49372F] bg-[#111010] p-2.5 sm:p-6 text-center transition-all duration-300 hover:border-[#D9A58F]"
            >
              {/* Stars */}
              <div className="text-[#D9A58F] text-[10px] sm:text-sm mb-2">
                ★★★★★
              </div>

              {/* Review */}
              <p className="text-[#C8BAB3] text-[9px] sm:text-sm leading-relaxed min-h-[65px] sm:min-h-[75px]">
                "{item.review}"
              </p>

              <div className="w-7 h-px bg-[#D9A58F]/60 mx-auto my-3" />

              {/* Customer */}
              <div className="flex flex-col items-center gap-1">
                <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full border border-[#D9A58F]/60 bg-[#D9A58F]/10 flex items-center justify-center font-serif text-sm sm:text-lg text-[#D9A58F]">
                  {item.initial}
                </div>

                <h3 className="text-[#E8DDD7] text-[10px] sm:text-sm font-medium">
                  {item.name}
                </h3>

                <p className="text-[#B9907D] text-[8px] sm:text-[10px]">
                  {item.occasion}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-5 mt-6">

          <button
            onClick={previousReviews}
            aria-label="Previous reviews"
            className="w-8 h-8 rounded-full border border-[#D9A58F]/50 text-[#D9A58F] hover:bg-[#D9A58F] hover:text-black transition-all"
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {[0, 1].map((dot) => (
              <button
                key={dot}
                onClick={() => setPage(dot)}
                aria-label={`Show review group ${dot + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  page === dot
                    ? "w-6 bg-[#D9A58F]"
                    : "w-2 bg-[#6A554B]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextReviews}
            aria-label="Next reviews"
            className="w-8 h-8 rounded-full border border-[#D9A58F]/50 text-[#D9A58F] hover:bg-[#D9A58F] hover:text-black transition-all"
          >
            →
          </button>

        </div>

        <p className="text-center text-[9px] text-[#8F817A] mt-3 tracking-widest">
          {page === 0 ? "01 — 03" : "04 — 06"}
        </p>

      </div>
    </section>
  );
};

export default Reviews;
