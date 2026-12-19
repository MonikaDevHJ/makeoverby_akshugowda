"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const phoneNumber = "918050776518";

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services", dropdown: true },
    { name: "Gallery", href: "#gallery" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  const serviceLinks = [
    { name: "All Services", href: "#services" },
    { name: "Bridal Makeup", href: "#bridal" },
    { name: "Engagement Makeup", href: "#engagement" },
    { name: "Party Makeup", href: "#party" },
    { name: "Reception Makeup", href: "#reception" },
    { name: "Saree Draping And Folding", href: "#services" },
    { name: "Hairstyle", href: "#services" },
    { name: "Waterproof Makeup", href: "#services" },
    { name: "HD Makeup", href: "#services" },
    { name: "Baby Shower", href: "#services" },
  ];

  // Phone Icon
  const PhoneIcon = ({ size = "h-5 w-5" }: { size?: string }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={size}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.92a16 16 0 0 0 6 6l1.29-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
    </svg>
  );

  // WhatsApp Icon
  const WhatsAppIcon = ({ size = "h-5 w-5" }: { size?: string }) => (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={size}
      aria-hidden="true"
    >
      <path d="M16.02 3C8.85 3 3.02 8.82 3.02 15.98c0 2.3.61 4.55 1.77 6.53L3 29l6.66-1.74a13 13 0 0 0 6.36 1.66h.01c7.16 0 12.99-5.82 13-12.98A12.92 12.92 0 0 0 16.02 3Zm0 23.73h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.95 1.04 1.05-3.85-.26-.4a10.73 10.73 0 0 1-1.66-5.8c0-5.93 4.83-10.75 10.75-10.75 2.87 0 5.56 1.12 7.59 3.15a10.67 10.67 0 0 1 3.14 7.6c0 5.93-4.82 10.75-10.75 10.75Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.6-.95-.84-1.6-1.89-1.79-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.09 1.3 3.3c.16.21 2.24 3.42 5.42 4.8.76.33 1.36.52 1.83.67.77.24 1.47.2 2.02.12.62-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.14-.29-.22-.61-.38Z" />
    </svg>
  );

  // Contact Buttons
  const ContactButtons = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex items-center ${mobile ? "gap-2" : "gap-3"}`}>

      <a
        href="tel:+918050776518"
        aria-label="Call Akshugowda"
        className={`flex shrink-0 items-center justify-center rounded-full border border-[#D9A58F]/50 bg-[#6B1530] text-white shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#842044] ${
          mobile ? "h-10 w-10" : "h-11 w-11"
        }`}
      >
        <PhoneIcon size={mobile ? "h-4 w-4" : "h-5 w-5"} />
      </a>

      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`flex shrink-0 items-center justify-center rounded-full border border-[#D9A58F]/50 bg-[#D9A58F] text-[#160F0C] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#E8C2AD] ${
          mobile ? "h-10 w-10" : "h-11 w-11"
        }`}
      >
        <WhatsAppIcon size={mobile ? "h-5 w-5" : "h-6 w-6"} />
      </a>

    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#080808] px-3 pt-3 sm:px-5">

      <nav className="mx-auto max-w-[1500px] rounded-2xl border border-[#49372F] bg-[#111010] shadow-[0_5px_30px_rgba(0,0,0,0.4)]">

        <div className="flex min-h-[75px] items-center justify-between gap-3 px-3 sm:min-h-[85px] sm:px-6 lg:px-8">

          {/* LOGO */}
          <Link href="#home" className="shrink-0">
            <Image
              src={Logo}
              alt="Makeover by Akshugowda Logo"
              width={220}
              height={110}
              priority
              className="h-auto w-[110px] object-contain sm:w-[145px] lg:w-[175px]"
            />
          </Link>

          {/* DESKTOP CONTACT ICONS - BETWEEN LOGO AND NAVIGATION */}
          <div className="hidden lg:block">
            <ContactButtons />
          </div>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-5 xl:gap-7 lg:flex">

            {navLinks.map((link) => (
              <div key={link.name} className="group relative">

                <Link
                  href={link.href}
                  className="flex items-center gap-2 py-4 text-[12px] uppercase tracking-[1.3px] text-[#E8DDD7] transition-all duration-300 hover:text-[#D9A58F] xl:text-[13px]"
                >
                  {link.name}

                  {link.dropdown && (
                    <span className="text-base text-[#D9A58F] transition-transform duration-300 group-hover:rotate-180">
                      ⌄
                    </span>
                  )}
                </Link>

                {/* DESKTOP DROPDOWN */}
                {link.dropdown && (
                  <div className="invisible absolute left-0 top-full z-50 w-60 overflow-hidden rounded-xl border border-[#49372F] bg-[#151110] opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100">

                    {serviceLinks.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="block px-5 py-3 text-sm text-[#E8DDD7] transition-all duration-300 hover:bg-[#2B1C19] hover:text-[#D9A58F]"
                      >
                        {service.name}
                      </Link>
                    ))}

                  </div>
                )}

              </div>
            ))}

          </div>

          {/* DESKTOP BOOKING BUTTON */}
          <div className="hidden lg:block">
            <Link
              href="#contact"
              className="whitespace-nowrap rounded-full bg-[#D9A58F] px-5 py-3 text-xs font-semibold text-[#160F0C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8C2AD] xl:px-6 xl:text-sm"
            >
              Book Appointment <span className="ml-1">↗</span>
            </Link>
          </div>

          {/* MOBILE CONTACT ICONS */}
          <div className="ml-auto lg:hidden">
            <ContactButtons mobile />
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => {
              setIsOpen(!isOpen);
              setServicesOpen(false);
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#49372F] text-[#D9A58F] transition hover:bg-[#2B1C19] sm:h-11 sm:w-11"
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
          <div className="border-t border-[#49372F] px-5 py-6 lg:hidden">

            <div className="flex flex-col gap-2">

              {navLinks.map((link) => (
                <div key={link.name}>

                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm uppercase tracking-[1.5px] text-[#E8DDD7] transition hover:bg-[#241916] hover:text-[#D9A58F]"
                      >
                        Services

                        <span
                          className={`text-[#D9A58F] transition-transform ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        >
                          ⌄
                        </span>
                      </button>

                      {servicesOpen && (
                        <div className="ml-4 mt-2 flex flex-col gap-1 border-l border-[#D9A58F] pl-3">

                          {serviceLinks.map((service) => (
                            <Link
                              key={service.name}
                              href={service.href}
                              onClick={() => {
                                setIsOpen(false);
                                setServicesOpen(false);
                              }}
                              className="px-3 py-3 text-sm text-[#BBA69A] transition hover:text-[#D9A58F]"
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
                      className="block rounded-lg px-4 py-3 text-sm uppercase tracking-[1.5px] text-[#E8DDD7] transition hover:bg-[#241916] hover:text-[#D9A58F]"
                    >
                      {link.name}
                    </Link>
                  )}

                </div>
              ))}

              {/* MOBILE BOOKING BUTTON */}
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#D9A58F] py-3.5 text-sm font-semibold text-[#160F0C] transition hover:bg-[#E8C2AD]"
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
