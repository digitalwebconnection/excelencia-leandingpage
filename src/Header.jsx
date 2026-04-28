import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import PopupForm from "../src/sections/PopupForm";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Webinar", href: "#webinar" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Disable scroll when popup OR mobile menu is open
  useEffect(() => {
    document.body.style.overflow = popupOpen || menuOpen ? "hidden" : "auto";
  }, [popupOpen, menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      // Small delay to let the menu close animation finish on mobile
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, menuOpen ? 300 : 0);
    }
  };

  const logoUrl = "https://customer-assets.emergentagent.com/job_e770a1ec-4c91-485d-8188-c81f01f34c9a/artifacts/lg4v696p_image.png";

  return (
    <>
      {/* 🟢 STYLES FOR CUSTOM ANIMATIONS */}
      <style>{`
        @keyframes menuItemIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-menu-item {
          animation: menuItemIn 0.4s ease forwards;
          opacity: 0; /* Start hidden */
        }
      `}</style>

      {/* HEADER */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
          : "bg-white"
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">

            {/* LOGO */}
            <a href="/" className="flex items-center">
              <img
                src={logoUrl}
                alt="Excelencia"
                className="h-14"
              />
            </a>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-lg font-medium text-gray-800 hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}

              {/* ✅ DESKTOP CTA */}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPopupOpen(true);
                }}
                className="px-8 py-2.5 bg-linear-to-r from-gold to-blue-950 text-white rounded-xl font-semibold transition-transform hover:scale-105 active:scale-95"
              >
                Register Free
              </a>
            </nav>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 text-gray-800 hover:text-gold transition-colors"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* OVERLAY - Fades in */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* MOBILE DRAWER - Slides in from right */}
      <div
        className={`fixed top-0 right-0 h-120 w-80 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ✅ MOBILE MENU HEADER WITH LOGO */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <img
            src={logoUrl}
            alt="Excelencia"
            className="h-10"
          />
          <button 
            onClick={() => setMenuOpen(false)}
            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* MOBILE MENU LINKS */}
        <div className="flex-1 p-6 space-y-6 pt-5">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              // 🟢 STAGGERED ANIMATION
              className={`block text-xl font-medium text-gray-800 hover:text-gold ${menuOpen ? 'animate-menu-item' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* ✅ MOBILE CTA - Slides up from bottom */}
        <div className="p-6 border-t border-gray-100 mt-4">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setPopupOpen(true);
              setMenuOpen(false);
            }}
            className={`block text-center bg-linear-to-r from-gold to-blue-950 text-white py-4 rounded-xl font-semibold text-lg transition-transform active:scale-95 ${menuOpen ? 'animate-menu-item' : ''}`}
            style={{ animationDelay: `${navLinks.length * 0.1}s` }}
          >
            Register Free
          </a>
        </div>
      </div>

      {/* ✅ POPUP OUTSIDE HEADER */}
      <PopupForm open={popupOpen} setOpen={setPopupOpen} />
    </>
  );
};

export default Header;