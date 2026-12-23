
"use client";

import { useState } from "react";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-[#30221C] text-[#F5EFE7]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

        {/* Salon branding */}
        <a href="#home" className="flex flex-col">
          <span className="text-xs tracking-[0.3em] text-[#B58B69]">
            LOGO HERE
          </span>

          <span className="font-heading text-xl tracking-wide">
            BEAUTY STUDIO NAME
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-wide transition-colors hover:text-[#B58B69]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop booking button */}
        <a
          href="#booking"
          className="hidden border border-[#B58B69] px-6 py-3 text-xs tracking-[0.15em] transition-colors hover:bg-[#B58B69] hover:text-[#30221C] md:block"
        >
          BOOK NOW
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className="h-px w-7 bg-[#F5EFE7]" />
          <span className="h-px w-7 bg-[#F5EFE7]" />
          <span className="h-px w-7 bg-[#F5EFE7]" />
        </button>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div className="flex flex-col gap-5 border-t border-[#604333] px-6 py-6 md:hidden">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm tracking-wide hover:text-[#B58B69]"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#booking"
            onClick={() => setIsMenuOpen(false)}
            className="w-fit border border-[#B58B69] px-6 py-3 text-xs tracking-[0.15em]"
          >
            BOOK NOW
          </a>
        </div>
      )}
    </header>
  );
}

