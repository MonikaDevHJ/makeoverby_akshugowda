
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
            {/* Image Section */}
            <div className="relative w-full max-w-[520px] mx-auto lg:ml-auto py-6">

              {/* Soft Background */}
              <div className="absolute inset-4 bg-[#D9A58F]/10 rounded-[35px]" />

              {/* Main Image */}
              <div className="relative z-10 overflow-hidden rounded-[28px]
    bg-[#17100E] h-[430px] sm:h-[540px] lg:h-[590px]
    shadow-xl">

                <Image
                  src={img1}
                  alt="Makeover by Akshugowda makeup artistry"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 520px"
                  className="object-cover object-center"
                />

                {/* Subtle Bottom Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t
      from-black/65 via-transparent to-transparent" />

                {/* Image Caption */}
                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">

                  <p className="text-[#E6BBA7] text-xs uppercase
        tracking-[0.25em] mb-2">
                    Makeover by Akshugowda
                  </p>

                  <h3 className="text-white text-3xl sm:text-4xl font-serif">
                    Feel Beautiful.
                    <br />
                    Be Confident.
                  </h3>

                </div>
              </div>

              {/* Appointment Label */}
              <div className="relative z-20 flex items-center gap-3
    bg-[#17100E] border border-[#49372F]
    rounded-2xl p-4 sm:p-5
    w-[85%] mx-auto -mt-7 shadow-lg">

                <div className="w-11 h-11 rounded-full bg-[#D9A58F]/15
      flex items-center justify-center text-[#D9A58F] text-xl">
                  ✨
                </div>

                <div>
                  <p className="text-[#E8DDD7] text-sm font-medium">
                    Your Beauty, Our Priority
                  </p>
                  <p className="text-[#9D918B] text-xs mt-1">
                    Let's create your perfect look.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>

      </section>

    </main>
  );
};

export default HomePage;
