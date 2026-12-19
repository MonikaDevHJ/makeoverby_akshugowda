
"use client";

import React, { useState } from "react";
import Image from "next/image";

import Bridal1 from "../../public/Bridal.jpeg";
import Reception1 from "../../public/Reception.jpeg";
import HairStyle1 from "../../public/HairStyle.jpeg";
import HD1 from "../../public/HD.jpeg";
import Saree1 from "../../public/SarreDrapping.jpeg";
import BabyShower1 from "../../public/BabyShower.jpeg";

const categories = [
  "All Work",
  "Bridal",
  "Reception",
  "Baby Shower",
  "HD Makeup",
  "Hairstyle",
  "Saree Draping",
];

const works = [
  { title: "Traditional Bridal Look", category: "Bridal", image: Bridal1 },
  { title: "Elegant Reception Look", category: "Reception", image: Reception1 },
  { title: "Beautiful Hairstyle", category: "Hairstyle", image: HairStyle1 },
  { title: "HD Makeup Look", category: "HD Makeup", image: HD1 },
  { title: "Traditional Saree Draping", category: "Saree Draping", image: Saree1 },
  { title: "Baby Shower Look", category: "Party Makeup", image: BabyShower1 },
];

const OurWork = () => {
  const [activeCategory, setActiveCategory] = useState("All Work");

  const filteredWorks =
    activeCategory === "All Work"
      ? works
      : works.filter((work) => work.category === activeCategory);

  return (
    <section
      id="our-work"
      className="bg-[#080808] px-4 py-10 sm:px-6 sm:py-14 text-[#E8DDD7]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Gallery Heading */}
        <div className="mb-7 text-center">
          <p className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D9A58F] mb-2">
            Makeup Portfolio
          </p>

          <h2 className="font-serif text-2xl sm:text-4xl font-semibold">
            My <span className="italic text-[#D9A58F]">Work</span>
          </h2>

          <p className="text-[#A99B94] text-[10px] sm:text-sm mt-2">
            A collection of my makeup looks, beautiful transformations and special moments.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-6 sm:mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-medium transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-[#D9A58F] border-[#D9A58F] text-[#160F0C]"
                    : "bg-[#111010] border-[#49372F] text-[#E8DDD7] hover:border-[#D9A58F] hover:text-[#D9A58F]"
                }`}
            >
              {category === "All Work" && "▧ "}
              {category}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[#49372F] mb-7 sm:mb-9" />

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 max-w-5xl mx-auto">
          {filteredWorks.map((work, index) => (
            <div
              key={work.title}
              className="group overflow-hidden rounded-xl sm:rounded-2xl border border-[#49372F] bg-[#111010] transition-all duration-300 hover:border-[#D9A58F]/70"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#211915]">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Number */}
                <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-[9px] text-[#E8DDD7] backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Category */}
                <span className="absolute bottom-2 left-2 rounded-full bg-[#111010]/90 px-3 py-1 text-[8px] sm:text-[10px] text-[#D9A58F]">
                  {work.category}
                </span>
              </div>

              {/* Image Title and View More */}
              <div className="px-2 py-3 sm:px-4 sm:py-4 text-center">
                <h3 className="font-serif text-[11px] sm:text-sm font-medium text-[#E8DDD7]">
                  {work.title}
                </h3>

                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#D9A58F]/60 px-3 py-1.5 text-[9px] sm:text-xs text-[#D9A58F] transition-all duration-300 hover:bg-[#D9A58F] hover:text-[#160F0C]"
                >
                  View More ↗
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredWorks.length === 0 && (
          <p className="py-10 text-center text-sm text-[#A99B94]">
            More beautiful looks coming soon!
          </p>
        )}

      </div>
    </section>
  );
};

export default OurWork;
