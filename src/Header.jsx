import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Webinar", href: "#webinar" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <a href="/" className="flex items-center">
            <img
              src="https://customer-assets.emergentagent.com/job_e770a1ec-4c91-485d-8188-c81f01f34c9a/artifacts/lg4v696p_image.png"
              alt="Excelencia"
              className="h-18 w-auto object-contain"
            />
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-medium tracking-wide text-gray-800 hover:text-yellow-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
             <div className="hidden md:block">
            <a
              href="#webinar"
              onClick={(e) => handleNavClick(e, "#webinar")}
              className="px-12 py-3 bg-linear-to-r from-gold to-blue-950 text-white text-sm font-semibold rounded-md transition"
            >
              Register Free
            </a>
          </div>
          </nav>

          {/* DESKTOP CTA */}
         

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-6 space-y-4 shadow-md">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block text-sm text-gray-800 hover:text-yellow-600 transition"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#webinar"
            onClick={(e) => handleNavClick(e, "#webinar")}
            className="block mt-4 text-center bg-yellow-600 text-white py-2.5 rounded-md font-semibold hover:bg-yellow-700 transition"
          >
            Register Free
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;