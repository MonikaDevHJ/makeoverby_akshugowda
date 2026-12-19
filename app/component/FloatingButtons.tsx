const FloatingButtons = () => {
  const phoneNumber = "918050776518";

  return (
    <div className="fixed bottom-6 right-4 z-[100] flex flex-col items-center gap-3 sm:bottom-8 sm:right-6">

      {/* Phone Button */}
      <a
        href="tel:+918050776518"
        aria-label="Call us"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D9A58F]/60 bg-[#25D366] text-white shadow-[0_5px_20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-110 hover:bg-[#842044]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.92a16 16 0 0 0 6 6l1.29-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
        </svg>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1EBE5D]"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.02 3C8.85 3 3.02 8.82 3.02 15.98c0 2.3.61 4.55 1.77 6.53L3 29l6.66-1.74a13 13 0 0 0 6.36 1.66h.01c7.16 0 12.99-5.82 13-12.98A12.92 12.92 0 0 0 16.02 3Zm0 23.73h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.95 1.04 1.05-3.85-.26-.4a10.73 10.73 0 0 1-1.66-5.8c0-5.93 4.83-10.75 10.75-10.75 2.87 0 5.56 1.12 7.59 3.15a10.67 10.67 0 0 1 3.14 7.6c0 5.93-4.82 10.75-10.75 10.75Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.6-.95-.84-1.6-1.89-1.79-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.09 1.3 3.3c.16.21 2.24 3.42 5.42 4.8.76.33 1.36.52 1.83.67.77.24 1.47.2 2.02.12.62-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.14-.29-.22-.61-.38Z" />
        </svg>
      </a>

    </div>
  );
};

export default FloatingButtons;
