
import React from "react";
import Link from "next/link";
import Image from "next/image";
import img1 from "../../public/img1.jpeg";

const HomePage = () => {
  return (
    <main className="bg-[#080808] text-[#E8DDD7] overflow-hidden">

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[calc(100vh-95px)] flex items-center"
      >

        {/* Background Decoration */}
        <div className="absolute top-20 left-0 w-72 h-72 bg-[#D9A58F]/5 blur-[120px] rounded-full" />

        <div className="max-w-[1450px] w-full mx-auto px-6 md:px-10 py-16 lg:py-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-center">

            {/* LEFT CONTENT */}
            <div className="relative z-10 text-center lg:text-left">

              {/* Small Label */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-7">

                <span className="w-10 h-[1px] bg-[#D9A58F]" />

                <p className="text-[#D9A58F] text-xs md:text-sm tracking-[5px] uppercase">
                  Makeover By Akshugowda
                </p>

                <span className="w-10 h-[1px] bg-[#D9A58F] lg:hidden" />

              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl xl:text-[88px] leading-[1.12] tracking-wide">

                BEAUTY

                <br />

                <span className="text-[#D9A58F] italic">
                  BEGINS
                </span>

                <br />

                WITH YOU.

              </h1>

              {/* Description */}
              <p className="max-w-lg mx-auto lg:mx-0 mt-7 text-[#BBAFA9] text-sm md:text-base leading-8">
                Enhancing your natural beauty with elegance and artistry.
                From beautiful bridal looks to glamorous special occasions,
                let's make every moment unforgettable.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-9">

                <Link
                  href="#contact"
                  className="w-full sm:w-auto px-9 py-4 bg-[#D9A58F] text-[#160F0C] text-xs tracking-[2px] uppercase font-semibold rounded-full hover:bg-[#E8C2AD] transition-all duration-300 hover:-translate-y-1"
                >
                  Book Your Appointment ↗
                </Link>

                <Link
                  href="#gallery"
                  className="w-full sm:w-auto px-9 py-4 border border-[#D9A58F]/60 text-[#E8DDD7] text-xs tracking-[2px] uppercase rounded-full hover:bg-[#D9A58F] hover:text-black transition-all duration-300"
                >
                  Explore Gallery
                </Link>

              </div>

              {/* Social Proof */}
              <div className="mt-14 flex items-center justify-center lg:justify-start gap-8">

                <div>
                  <h3 className="text-2xl font-serif text-[#D9A58F]">
                    Beauty
                  </h3>

                  <p className="text-[10px] uppercase tracking-[2px] text-[#9D918B] mt-1">
                    In Every Detail
                  </p>
                </div>

                <div className="w-[1px] h-12 bg-[#49372F]" />

                <div>
                  <h3 className="text-2xl font-serif text-[#D9A58F]">
                    Elegance
                  </h3>

                  <p className="text-[10px] uppercase tracking-[2px] text-[#9D918B] mt-1">
                    In Every Look
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="relative max-w-[520px] w-full mx-auto lg:ml-auto">

              {/* Decorative Border */}
              <div className="absolute top-[-18px] right-[-15px] w-[75%] h-[85%] border border-[#D9A58F]/60 rounded-t-full" />

              {/* Image Container */}
              <div className="relative z-10 h-[420px] sm:h-[550px] lg:h-[600px] overflow-hidden rounded-t-full border border-[#49372F] bg-[#17100E]">

                <Image
                  src={img1}
                  alt="Makeover by Akshugowda - Professional Makeup Artist"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 520px"
                  className="object-cover object-center"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              </div>

              {/* Floating Decoration */}
              <div className="absolute z-20 bottom-8 -left-3 sm:-left-10 bg-[#17100E] border border-[#D9A58F]/50 rounded-2xl px-5 py-4 shadow-xl">

                <p className="text-[#D9A58F] font-serif text-lg">
                  Your Special Day
                </p>

                <p className="text-[#BBAFA9] text-xs mt-1 tracking-wider">
                  Your Beauty, Our Artistry
                </p>

              </div>

              {/* Sparkle Decoration */}
              <span className="absolute top-10 -right-3 sm:-right-5 text-[#D9A58F] text-4xl">
                ✧
              </span>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default HomePage;
