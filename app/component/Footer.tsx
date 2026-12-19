import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-[#49372F] bg-[#080808] px-5 pt-14 pb-6 sm:px-8 lg:px-16">

      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#D9A58F]">
            Makeover
            <span className="block text-lg text-[#E8DDD7]">
              By Akshugowda
            </span>
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-7 text-[#A99B94]">
            Enhancing your natural beauty with elegance and
            perfection. Making every special moment memorable.
          </p>

          <a
            href="https://www.instagram.com/makeoverby_akshugowda/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Instagram"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9A58F]/50 text-xl text-[#D9A58F] transition hover:bg-[#D9A58F] hover:text-[#080808]"
          >
            ◎
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-serif text-lg text-[#E8DDD7]">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm text-[#A99B94]">
            {[
              { name: "Home", href: "#home" },
              { name: "About Us", href: "#about" },
              { name: "Services", href: "#services" },
              { name: "Our Work", href: "#gallery" },
              { name: "Contact", href: "#contact" },
            ].map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="transition hover:text-[#D9A58F]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-5 font-serif text-lg text-[#E8DDD7]">
            Our Services
          </h3>

          <ul className="space-y-3 text-sm text-[#A99B94]">
            {[
              "Bridal Makeup",
              "Engagement Makeup",
              "Party Makeup",
              "Reception Makeup",
              "Saree Draping",
              "Hairstyling",
              "HD Makeup",
            ].map((service) => (
              <li key={service}>
                <Link
                  href="#services"
                  className="transition hover:text-[#D9A58F]"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-serif text-lg text-[#E8DDD7]">
            Get In Touch
          </h3>

          <div className="space-y-4 text-sm text-[#A99B94]">

            {/* WhatsApp */}
            <a
              href="https://wa.me/918050776518"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-[#D9A58F]"
            >
              <span className="text-lg text-[#D9A58F]">☎</span>
              +91 80507 76518
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/makeoverby_akshugowda/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-[#D9A58F]"
            >
              <span className="text-lg text-[#D9A58F]">◎</span>
              Instagram
            </a>

            {/* Appointment */}
            <Link
              href="#contact"
              className="flex items-center gap-3 transition hover:text-[#D9A58F]"
            >
              <span className="text-lg text-[#D9A58F]">✉</span>
              Book An Appointment
            </Link>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="mx-auto mt-12 max-w-6xl border-t border-[#49372F] pt-6">

        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">

          <p className="text-xs text-[#9D918B]">
            © 2026 Makeover by Akshugowda. All Rights Reserved.
          </p>

          <p className="text-xs text-[#D9A58F]">
            Made with ♡ for Beauty & Elegance
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
