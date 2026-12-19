"use client";

import React, { useEffect, useState } from "react";

export default function Contact() {
  const whatsappNumber = "918050776518";

  const [minDate, setMinDate] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    location: "",
    message: "",
  });

  // Get today's date after component mounts
  useEffect(() => {
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMinDate(localDate);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
✨ APPOINTMENT BOOKING ✨

Hello Makeover by Akshugowda!

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📅 Appointment Date: ${formData.date}
📍 Location: ${formData.location}

💬 Message: ${formData.message || "No additional message"}

I would like to book an appointment. Please share the details.
`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="bg-[#080808] px-4 py-16 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#D9A58F]">
            Get In Touch
          </p>

          <h2 className="font-serif text-3xl font-semibold text-[#E8DDD7] sm:text-4xl">
            Book Your{" "}
            <span className="italic text-[#D9A58F]">
              Appointment
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#A99B94]">
            Let us make your special moments more beautiful.
            Get in touch to book your makeup session.
          </p>
        </div>

        <div className="grid gap-8 overflow-hidden rounded-2xl border border-[#49372F] bg-[#111010] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">

          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D9A58F]">
              Makeover by Akshugowda
            </p>

            <h3 className="font-serif text-3xl leading-snug text-[#E8DDD7] sm:text-4xl">
              Beauty Begins With
              <span className="block italic text-[#D9A58F]">
                The Right Touch.
              </span>
            </h3>

            <p className="mt-5 text-sm leading-7 text-[#A99B94]">
              From bridal elegance to party-perfect looks, we are
              here to make you feel confident and beautiful on
              every special occasion.
            </p>

            <div className="mt-8 space-y-5">

              {/* WhatsApp */}
              <a
                href="https://wa.me/918050776518"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-[#E8DDD7] transition hover:text-[#D9A58F]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A58F]/50 text-xl text-[#D9A58F]">
                  ☎
                </span>

                <span>
                  <span className="block text-xs text-[#9D918B]">
                    Call / WhatsApp
                  </span>
                  <span className="text-sm">
                    +91 80507 76518
                  </span>
                </span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 text-[#E8DDD7]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A58F]/50 text-xl text-[#D9A58F]">
                  📍
                </span>

                <span>
                  <span className="block text-xs text-[#9D918B]">
                    Location
                  </span>
                  <span className="text-sm">
                    Share your location while booking
                  </span>
                </span>
              </div>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/makeoverby_akshugowda/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-[#E8DDD7] transition hover:text-[#D9A58F]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A58F]/50 text-xl text-[#D9A58F]">
                  ◎
                </span>

                <span>
                  <span className="block text-xs text-[#9D918B]">
                    Instagram
                  </span>
                  <span className="text-sm">
                    @makeoverby_akshugowda
                  </span>
                </span>
              </a>

            </div>
          </div>

          {/* Right Side - Booking Form */}
          <div className="rounded-xl border border-[#49372F] bg-[#080808] p-5 sm:p-7">

            <h3 className="mb-6 font-serif text-2xl text-[#E8DDD7]">
              Appointment Details
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm text-[#D9A58F]">
                  👤 Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#49372F] bg-[#111010] px-4 py-3 text-sm text-[#E8DDD7] outline-none placeholder:text-[#81756F] focus:border-[#D9A58F]"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm text-[#D9A58F]">
                  📞 Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className="w-full rounded-lg border border-[#49372F] bg-[#111010] px-4 py-3 text-sm text-[#E8DDD7] outline-none placeholder:text-[#81756F] focus:border-[#D9A58F]"
                />
              </div>

              {/* Appointment Date */}
              <div>
                <label className="mb-2 block text-sm text-[#D9A58F]">
                  📅 Appointment Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={minDate || undefined}
                  required
                  className="w-full rounded-lg border border-[#49372F] bg-[#111010] px-4 py-3 text-sm text-[#E8DDD7] outline-none [color-scheme:dark] focus:border-[#D9A58F]"
                />
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block text-sm text-[#D9A58F]">
                  📍 Your Location
                </label>

                <input
                  type="text"
                  name="location"
                  placeholder="Enter your city / area"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#49372F] bg-[#111010] px-4 py-3 text-sm text-[#E8DDD7] outline-none placeholder:text-[#81756F] focus:border-[#D9A58F]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm text-[#D9A58F]">
                  💬 Your Message (Optional)
                </label>

                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us about your occasion..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-lg border border-[#49372F] bg-[#111010] px-4 py-3 text-sm text-[#E8DDD7] outline-none placeholder:text-[#81756F] focus:border-[#D9A58F]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-lg bg-[#D9A58F] px-5 py-3.5 text-sm font-semibold text-[#160F0C] transition duration-300 hover:bg-[#B9907D] hover:shadow-[0_0_20px_rgba(217,165,143,0.2)]"
              >
                Book Appointment via WhatsApp ↗
              </button>

              <p className="text-center text-xs text-[#81756F]">
                Your booking details will be sent directly to WhatsApp.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
