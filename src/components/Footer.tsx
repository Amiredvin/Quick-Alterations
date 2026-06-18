import React from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck, Heart } from "lucide-react";
import { SitemapPage } from "../types";

interface FooterProps {
  setCurrentPage: (page: SitemapPage) => void;
  openBooking: () => void;
}

export default function Footer({ setCurrentPage, openBooking }: FooterProps) {
  const handleNavClick = (page: SitemapPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="app-footer" className="bg-[#F5F5F4] text-[#0A0A0A] font-sans border-t border-[#0A0A0A]/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
        
        {/* Column 1: Brand Pitch */}
        <div className="space-y-4">
          <span className="font-sans font-bold tracking-tighter text-xl text-[#0A0A0A] block italic serif">
            AURELIUS <span className="font-light not-italic text-sm">TAILORS</span>
          </span>
          <p className="text-xs text-[#0A0A0A]/70 leading-relaxed font-light">
            We preserve master hand-canvasing suiting techniques while drafting modern male silhouettes. Meticulously fitted over three physical consults in Mayfair.
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest border border-[#0A0A0A]/10 bg-[#0A0A0A]/5 px-2.5 py-1 text-[#0A0A0A]">
              <ShieldCheck size={11} strokeWidth={2.5} /> W3C Schema Mapped
            </span>
          </div>
        </div>

        {/* Column 2: Structural Navigation */}
        <div className="space-y-4">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0A0A0A]">
            Sitemap Explorer
          </h4>
          <ul className="space-y-2.5 text-xs text-[#0A0A0A]/70">
            <li>
              <button
                id="footer-nav-home" 
                onClick={() => handleNavClick("home")}
                className="hover:text-[#0A0A0A] transition-colors cursor-pointer text-left"
              >
                Showroom Main
              </button>
            </li>
            <li>
              <button
                id="footer-nav-services" 
                onClick={() => handleNavClick("services")}
                className="hover:text-[#0A0A0A] transition-colors cursor-pointer text-left"
              >
                Custom Service Tiers
              </button>
            </li>
            <li>
              <button
                id="footer-nav-process" 
                onClick={() => handleNavClick("process")}
                className="hover:text-[#0A0A0A] transition-colors cursor-pointer text-left"
              >
                Tailoring Metrology
              </button>
            </li>
            <li>
              <button
                id="footer-nav-gallery" 
                onClick={() => handleNavClick("gallery")}
                className="hover:text-[#0A0A0A] transition-colors cursor-pointer text-left"
              >
                Commission Archives
              </button>
            </li>
            <li>
              <button
                id="footer-nav-booking" 
                onClick={openBooking}
                className="hover:text-[#0A0A0A] text-[#0A0A0A] font-semibold border-b border-[#0A0A0A]/15 pb-0.5 transition-colors cursor-pointer text-left"
              >
                Commission Fitting Session &rarr;
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact coordinates */}
        <div className="space-y-4">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0A0A0A]">
            The London Laboratory
          </h4>
          <ul className="space-y-3 text-xs font-light text-[#0A0A0A]/75">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-[#0A0A0A]/60 shrink-0 mt-0.5" />
              <span>
                48 Bruton Place, Mayfair,<br />
                London W1J 6NP
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-[#0A0A0A]/60 shrink-0" />
              <span>+44 20 7493 2595</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-[#0A0A0A]/60 shrink-0" />
              <span className="break-all font-mono">commissions@aureliustailors.com</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Operational hours details */}
        <div className="space-y-4">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0A0A0A]">
            Sartorial Desk Hours
          </h4>
          <ul className="space-y-2.5 text-xs font-mono text-[#0A0A0A]/70">
            <li className="flex justify-between border-b border-[#0A0A0A]/10 pb-1.5">
              <span>Mon &mdash; Fri</span>
              <span className="text-[#0A0A0A] font-semibold">09:00 &mdash; 18:00</span>
            </li>
            <li className="flex justify-between border-b border-[#0A0A0A]/10 pb-1.5">
              <span>Sat</span>
              <span className="text-[#0A0A0A] font-semibold">10:00 &mdash; 16:00</span>
            </li>
            <li className="flex justify-between pb-1.5">
              <span>Sunday</span>
              <span className="text-[#0A0A0A]/40">Appointments Only</span>
            </li>
          </ul>
          <p className="text-[10px] text-[#0A0A0A]/60 font-sans italic leading-relaxed">
            Due to high flannel wool weaving seasons, walk-ins without secured paper portfolios cannot guarantee immediate fitting room availability.
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-[#0A0A0A]/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-[#0A0A0A]/50">
        <p>
          &copy; {new Date().getFullYear()} Aurelius &amp; Sarto. All legacy rights reserved.
        </p>
        <div className="flex gap-4">
          <span>Mayfair Studio</span>
          <span>&bull;</span>
          <span>Bespoke Guild Certified</span>
        </div>
      </div>
    </footer>
  );
}
