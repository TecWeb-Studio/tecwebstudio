"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  const navLinks = [
    {
      label: t("menu.home"),
      action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      label: t("menu.portfolio"),
      action: () => scrollToSection("portfolio-section"),
    },
    {
      label: t("menu.services"),
      action: () => scrollToSection("services-section"),
    },

    { label: t("menu.team"), action: () => scrollToSection("team-section") },
    // {
    //   label: t("menu.contact"),
    //   action: () => scrollToSection("contact-section"),
    // },
  ];

  return (
    <nav className="site-nav fixed w-full top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <div className="brand-mark font-display text-2xl font-semibold text-white">
                TecWeb Studio
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links hidden md:flex items-center space-x-8">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={link.action}
                className="relative text-slate-300 hover:text-emerald-300 transition-colors duration-200 font-medium text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => scrollToSection("contact-section")}
              className="px-5 py-2 rounded-lg font-semibold text-xs uppercase tracking-[0.12em] text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors duration-200 cursor-pointer"
            >
              {t("cta.startProject")}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              className="inline-flex items-center justify-center p-2 text-slate-300 hover:text-emerald-300 hover:bg-white/5 transition-colors duration-200"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-950 border-t border-slate-800">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={link.action}
                className="block w-full text-left px-3 py-2 rounded-md text-white/80 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300 font-medium"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contact-section")}
              className="w-full mt-4 px-6 py-3 rounded-lg font-semibold text-xs uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors duration-200 text-center block"
            >
              {t("cta.startProject")}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
