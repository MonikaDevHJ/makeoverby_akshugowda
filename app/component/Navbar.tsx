
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services", dropdown: true },
    { name: "Gallery", href: "#gallery" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  const serviceLinks = [
    { name: "All", href: "#reception" },

    { name: "Bridal Makeup", href: "#bridal" },
    { name: "Engagement Makeup", href: "#engagement" },
    { name: "Party Makeup", href: "#party" },
    { name: "Reception Makeup", href: "#reception" },
    { name: "Saree Drapping And Foolding", href: "#reception" },
    { name: "HairStyle", href: "#reception" },
    { name: "Water Proff Make Up", href: "#reception" },
    { name: "HD MakeUp", href: "#reception" },
    { name: "Baby Shower", href: "#reception" },





  ];

  return (
    <header className="sticky top-0 z-50 bg-[#080808] px-3 sm:px-5 pt-3">

      <nav className="max-w-[1500px] mx-auto bg-[#111010] border border-[#49372F] rounded-2xl shadow-[0_5px_30px_rgba(0,0,0,0.4)]">

        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 min-h-[85px]">

          {/* LOGO */}
          <Link href="#home" className="shrink-0">
            <Image
              src={Logo}
              alt="Makeover by Akshugowda Logo"
              width={220}
              height={110}
              priority
              className="w-[135px] sm:w-[155px] lg:w-[190px] h-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">

            {navLinks.map((link) => (
              <div key={link.name} className="relative group">

                <Link
                  href={link.href}
                  className="flex items-center gap-2 py-4 text-[12px] xl:text-[13px] uppercase tracking-[1.5px] text-[#E8DDD7] hover:text-[#D9A58F] transition-all duration-300"
                >
                  {link.name}

                  {link.dropdown && (
                    <span className="text-[#D9A58F] text-base group-hover:rotate-180 transition-transform duration-300">
                      ⌄
                    </span>
                  )}
                </Link>

                {/* DESKTOP DROPDOWN */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 w-60 bg-[#151110] border border-[#49372F] rounded-xl overflow-hidden shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

                    {serviceLinks.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="block px-5 py-3.5 text-sm text-[#E8DDD7] hover:bg-[#2B1C19] hover:text-[#D9A58F] transition-all duration-300"
                      >
                        {service.name}
                      </Link>
                    ))}

                  </div>
                )}

              </div>
            ))}

          </div>

          {/* RIGHT SIDE BUTTONS */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Instagram */}
            <Link
              href="https://www.instagram.com/"
              target="_blank"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-[#49372F] flex items-center justify-center text-[#D9A58F] hover:bg-[#D9A58F] hover:text-black transition-all duration-300"
            >
              <span className="font-semibold text-sm">ig</span>
            </Link>

            {/* Facebook */}
            <Link
              href="https://www.facebook.com/"
              target="_blank"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full border border-[#49372F] flex items-center justify-center text-[#D9A58F] hover:bg-[#D9A58F] hover:text-black transition-all duration-300"
            >
              <span className="font-serif font-bold">f</span>
            </Link>

            {/* Booking Button */}
            <Link
              href="#contact"
              className="ml-1 px-5 xl:px-6 py-3 rounded-full bg-[#D9A58F] text-[#160F0C] text-xs xl:text-sm font-semibold hover:bg-[#E8C2AD] hover:shadow-[0_0_20px_rgba(217,165,143,0.25)] hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
            >
              Book Appointment <span className="ml-1">↗</span>
            </Link>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => {
              setIsOpen(!isOpen);
              setServicesOpen(false);
            }}
            className="lg:hidden w-11 h-11 rounded-full border border-[#49372F] text-[#D9A58F] flex items-center justify-center hover:bg-[#2B1C19] transition"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className="text-2xl leading-none">
              {isOpen ? "×" : "☰"}
            </span>
          </button>

        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="lg:hidden border-t border-[#49372F] px-5 py-6">

            <div className="flex flex-col gap-2">

              {navLinks.map((link) => (
                <div key={link.name}>

                  {link.dropdown ? (

                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm uppercase tracking-[1.5px] text-[#E8DDD7] hover:bg-[#241916] hover:text-[#D9A58F] transition"
                      >
                        Services

                        <span className={`text-[#D9A58F] transition-transform ${servicesOpen ? "rotate-180" : ""
                          }`}>
                          ⌄
                        </span>
                      </button>

                      {servicesOpen && (
                        <div className="ml-4 mt-2 pl-3 border-l border-[#D9A58F] flex flex-col gap-1">

                          {serviceLinks.map((service) => (
                            <Link
                              key={service.name}
                              href={service.href}
                              onClick={() => {
                                setIsOpen(false);
                                setServicesOpen(false);
                              }}
                              className="px-3 py-3 text-sm text-[#BBA69A] hover:text-[#D9A58F] transition"
                            >
                              {service.name}
                            </Link>
                          ))}

                        </div>
                      )}
                    </>

                  ) : (

                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-lg text-sm uppercase tracking-[1.5px] text-[#E8DDD7] hover:bg-[#241916] hover:text-[#D9A58F] transition"
                    >
                      {link.name}
                    </Link>

                  )}

                </div>
              ))}

              {/* MOBILE SOCIAL LINKS */}
              <div className="flex items-center gap-3 px-4 pt-4 mt-2 border-t border-[#49372F]">

                <Link
                  href="https://www.instagram.com/"
                  target="_blank"
                  className="w-10 h-10 rounded-full border border-[#49372F] flex items-center justify-center text-[#D9A58F]"
                >
                  ig
                </Link>

                <Link
                  href="https://www.facebook.com/"
                  target="_blank"
                  className="w-10 h-10 rounded-full border border-[#49372F] flex items-center justify-center text-[#D9A58F] font-serif font-bold"
                >
                  f
                </Link>

              </div>

              {/* MOBILE BOOKING */}
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 mt-3 py-3.5 rounded-full bg-[#D9A58F] text-[#160F0C] text-sm font-semibold hover:bg-[#E8C2AD] transition"
              >
                Book Appointment <span>↗</span>
              </Link>

            </div>

          </div>
        )}

      </nav>
    </header>
  );
};

export default Navbar;
