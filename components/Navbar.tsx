"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Stats", href: "#case-studies", id: "stats" },
    { name: "Clients", href: "#clients", id: "clients" },
    { name: "Accredian Edge", href: "#edge", id: "edge" },
    { name: "CAT", href: "#cat", id: "cat" },
    { name: "How It Works", href: "#how-it-works", id: "how-it-works" },
    { name: "FAQs", href: "#faqs", id: "faqs" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      // Simple logic for active section
      if (scrollPosition < 500) setActiveSection("home");
      else if (scrollPosition < 1200) setActiveSection("stats");
      // ... more logic could be added here
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-zinc-100 py-4 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-bold text-blue-600 leading-tight">accredian</span>
          <span className="text-[10px] text-zinc-500 font-medium tracking-tight -mt-1">credentials that matter</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`text-sm font-medium transition-all relative py-1 ${
                activeSection === link.id ? "text-blue-600" : "text-zinc-700 hover:text-blue-600"
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-zinc-700 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <LuX size={24} /> : <LuMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-zinc-100 py-6 px-4 flex flex-col gap-4 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-lg font-medium text-zinc-800 py-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
