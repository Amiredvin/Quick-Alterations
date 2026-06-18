import React, { useState, useEffect } from "react";
import { Menu, X, ShieldCheck, Award, Briefcase, FileText } from "lucide-react";
import { SitemapPage } from "../types";

interface HeaderProps {
  currentPage: SitemapPage;
  setCurrentPage: (page: SitemapPage) => void;
  openBooking: (serviceId?: string) => void;
  toggleStrategy: () => void;
  showStrategy: boolean;
}

export default function Header({
  currentPage,
  setCurrentPage,
  openBooking,
  toggleStrategy,
  showStrategy
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: { label: string; id: SitemapPage }[] = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Our Process", id: "process" },
    { label: "Gallery", id: "gallery" },
    { label: "Client Q&A & Reviews", id: "faq" },
  ];

  const handleNavClick = (id: SitemapPage) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      id="main-app-header"
      className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-[#0A0A0A]/95 md:py-4 py-3 shadow-2xl border-[#F5F5F4]/10 backdrop-blur-md"
          : "bg-transparent md:py-8 py-4 border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="brand-logo-btn"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-1.5 cursor-pointer text-left text-xl md:text-2xl font-bold tracking-tighter italic serif text-[#F5F5F4]"
        >
          AURELIUS <span className="font-light not-italic tracking-normal text-xs md:text-sm uppercase opacity-85 ml-1">TAILORS</span>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-display text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-200 cursor-pointer ${
                currentPage === item.id
                  ? "text-[#F5F5F4] border-b border-[#F5F5F4]/40 pb-1"
                  : "text-[#F5F5F4]/60 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Strategy spec activator */}
          <button
            id="toggle-strategy-btn"
            onClick={toggleStrategy}
            className={`flex items-center gap-1.5 px-4 py-1.5 border text-[9px] font-mono tracking-widest uppercase transition-colors duration-200 cursor-pointer ${
              showStrategy
                ? "bg-[#F5F5F4] text-[#0A0A0A] border-[#F5F5F4]"
                : "border-[#F5F5F4]/20 text-[#F5F5F4]/70 hover:border-[#F5F5F4] hover:text-[#F5F5F4]"
            }`}
            title="Toggle Brand Strategy & SEO specification"
          >
            <FileText size={11} />
            Strategy Spec
          </button>

          <button
            id="book-commission-btn"
            onClick={() => openBooking()}
            className="border border-[#F5F5F4]/30 px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-[#F5F5F4] hover:text-[#0A0A0A] transition-colors rounded-none cursor-pointer"
          >
            Book Fitting
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center lg:hidden gap-2">
          {/* Strategy Spec Mini trigger for Mobile */}
          <button
            id="mobile-toggle-strategy-btn"
            onClick={toggleStrategy}
            className={`sm:hidden p-2 border ${
              showStrategy ? "bg-[#F5F5F4] text-[#0A0A0A] border-[#F5F5F4]" : "border-[#F5F5F4]/25 text-[#F5F5F4]/80"
            }`}
            title="Strategic Spec"
          >
            <FileText size={15} />
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#F5F5F4] p-2 hover:bg-[#1A1A1A] border border-[#F5F5F4]/15 rounded-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden bg-[#0A0A0A] border-t border-[#F5F5F4]/15 py-6 px-4 absolute top-full left-0 w-full shadow-2xl backdrop-blur-lg flex flex-col gap-5">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-item-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-display uppercase tracking-widest py-2 text-xs border-b border-[#F5F5F4]/10 ${
                  currentPage === item.id ? "text-white font-semibold" : "text-[#F5F5F4]/60"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              id="mobile-trigger-booking"
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="border border-[#F5F5F4]/40 hover:bg-[#F5F5F4] hover:text-[#0A0A0A] text-[#F5F5F4] text-center font-display uppercase py-3 font-semibold text-xs tracking-wider cursor-pointer"
            >
              Book Fitting
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
