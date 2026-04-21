"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Stats", href: "#case-studies", id: "case-studies" },
    { name: "Clients", href: "#clients", id: "clients" },
    { name: "Accredian Edge", href: "#edge", id: "edge" },
    { name: "CAT", href: "#cat", id: "cat" },
    { name: "How It Works", href: "#how-it-works", id: "how-it-works" },
    { name: "FAQs", href: "#faqs", id: "faqs" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -60% 0px", // Adjust to trigger when section is in top-middle of view
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections that have IDs matching our nav links
    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [navLinks]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-zinc-100 py-4 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="text-2xl font-bold text-blue-600 leading-tight">accredian</span>
          <span className="text-[10px] text-zinc-500 font-medium tracking-tight -mt-1">credentials that matter</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`text-sm font-bold transition-all relative py-1 ${
                activeSection === link.id ? "text-blue-600" : "text-zinc-600 hover:text-blue-600"
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute -bottom-[18px] left-0 right-0 h-1 bg-blue-600 rounded-full" />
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
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-zinc-100 py-6 px-6 flex flex-col gap-4 shadow-lg animate-in slide-in-from-top-2 duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`text-lg font-bold ${activeSection === link.id ? "text-blue-600" : "text-zinc-800"}`}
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
