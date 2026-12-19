
"use client";

import Image from "next/image";
import Link from "next/link";

import BabyShower from "../../public/BabyShower.jpeg";
import Bridal from "../../public/Bridal.jpeg";
import HairStyle from "../../public/HairStyle.jpeg";
import HD from "../../public/HD.jpeg";
import Reception from "../../public/Reception.jpeg";
import SarreDrapping from "../../public/SarreDrapping.jpeg";
import WaterProff from "../../public/WaterProff.jpeg";

const services = [
  { name: "Bridal Makeup", image: Bridal, href: "#bridal" },
  { name: "Reception Makeup", image: Reception, href: "#reception" },
  { name: "Saree Draping", image: SarreDrapping, href: "#saree" },
  { name: "Hairstyling", image: HairStyle, href: "#hairstyle" },
  { name: "Waterproof Makeup", image: WaterProff, href: "#waterproof" },
  { name: "HD Makeup", image: HD, href: "#hd-makeup" },
  { name: "Baby Shower", image: BabyShower, href: "#baby-shower" },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080808] text-[#E8DDD7] py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Heading */}
        <div className="text-center mb-9 sm:mb-14">

          <p className="text-[#D9A58F] text-[10px] sm:text-xs tracking-[0.35em] uppercase mb-3">
            Beauty • Elegance • Confidence
          </p>

          <h2 className="font-serif text-3xl sm:text-5xl">
            Our Signature Services
          </h2>

          <p className="text-[#A99B94] text-xs sm:text-sm mt-4 max-w-lg mx-auto leading-relaxed">
            Beautiful looks, thoughtfully created for every occasion.
          </p>

          <div className="w-16 h-[2px] bg-[#D9A58F] mx-auto mt-5" />

        </div>

        {/* Responsive Services Gallery */}
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10">

          {services.map((service, index) => (
            <Link
              href={service.href}
              key={service.name}
              className="group flex flex-col items-center min-w-0"
            >

              {/* Image Shape */}
              <div
                className="relative w-full aspect-[4/5] max-w-[260px]
                  overflow-hidden bg-[#211915]
                  rounded-tl-[50px] rounded-tr-[4px]
                  rounded-br-[50px] rounded-bl-[4px]
                  sm:rounded-tl-[30px] sm:rounded-tr-[5px]
                  sm:rounded-br-[30px] sm:rounded-bl-[5px]
                  border border-[#D9A58F]/40
                  group-hover:border-[#D9A58F]
                  transition-all duration-800"
              >

                {/* Image */}
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                {/* Service Number */}
                <span className="absolute top-2 left-2 sm:top-4 sm:left-4
                  text-white text-[9px] sm:text-xs tracking-widest
                  bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Desktop Hover Overlay */}
                <div className="hidden sm:flex absolute inset-0 items-center justify-center
                  bg-black/50 opacity-0 group-hover:opacity-100
                  transition-all duration-500">

                  <span className="px-5 py-3 border border-[#D9A58F]
                    rounded-full text-[#F1D0BF] text-sm
                    tracking-wide backdrop-blur-sm
                    scale-75 group-hover:scale-100
                    transition-transform duration-500">
                    View More ↗
                  </span>

                </div>

                {/* Desktop Image Title */}
                <div className="hidden sm:block absolute bottom-0 left-0 w-full p-4">

                  <h3 className="text-white text-base lg:text-lg font-medium leading-tight group-hover:text-[#E6BBA7] transition-colors">
                    {service.name}
                  </h3>

                  <div className="w-8 h-[2px] bg-[#D9A58F] mt-2 group-hover:w-full transition-all duration-500" />

                </div>

              </div>

              {/* Mobile Service Name */}
              <div className="sm:hidden text-center mt-2.5 w-full px-0.5">

                <h3 className="text-[#E8DDD7] text-[11px] min-[400px]:text-xs font-medium leading-tight">
                  {service.name}
                </h3>

                <span className="text-[#D9A58F] text-[9px] mt-1 inline-block">
                  View More ↗
                </span>

              </div>

            </Link>
          ))}

        </div>

        {/* Booking Section */}
        <div className="text-center mt-10 sm:mt-14">

          <p className="text-[#A99B94] text-xs sm:text-sm mb-5">
            Let's make your special moments more beautiful.
          </p>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full
              bg-[#D9A58F] text-[#160F0C] text-xs sm:text-sm font-semibold
              hover:bg-[#E8C2AD] hover:-translate-y-1
              transition-all duration-300"
          >
            Book Appointment ↗
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Services;
