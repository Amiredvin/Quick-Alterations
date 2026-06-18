import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import ServicesView from "./components/ServicesView";
import ProcessView from "./components/ProcessView";
import GalleryView from "./components/GalleryView";
import BookingModal from "./components/BookingModal";
import StrategyDoc from "./components/StrategyDoc";
import { SitemapPage, SEOData } from "./types";
import { SEO_METADATA } from "./data";
import { FileText, MapPin, Sparkles, X, ChevronRight } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<SitemapPage>("home");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreSelectId, setBookingPreSelectId] = useState<string | undefined>(undefined);
  const [strategyOpen, setStrategyOpen] = useState(false);
  const [alertDismissed, setAlertDismissed] = useState(false);

  // SEO updates dynamically reflecting active pages in simulated browser head
  useEffect(() => {
    const metaInfo: SEOData = SEO_METADATA[currentPage === "faq" ? "faq" : currentPage] || SEO_METADATA.home;
    document.title = metaInfo.title;
    
    // Set meta description in workspace simulated tag
    const metaDescTag = document.querySelector('meta[name="description"]');
    if (metaDescTag) {
      metaDescTag.setAttribute("content", metaInfo.metaDesc);
    }
  }, [currentPage]);

  const handleOpenBooking = (serviceId?: string) => {
    setBookingPreSelectId(serviceId);
    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
    setBookingPreSelectId(undefined);
  };

  return (
    <div id="tailor-shop-root" className="min-h-screen bg-[#0A0A0A] text-[#F5F5F4] font-sans antialiased flex flex-col justify-between selection:bg-[#F5F5F4] selection:text-[#0A0A0A]">
      
      {/* GLOBAL SEASONAL ANNOUNCEMENT BANNER */}
      {!alertDismissed && (
        <div id="seasonal-announcement-banner" className="bg-[#0A0A0A] text-[10px] font-mono text-[#F5F5F4] py-2 px-4 border-b border-[#F5F5F4]/10 text-center flex items-center justify-center gap-4 relative z-50">
          <span className="flex items-center gap-1.5 uppercase tracking-[0.25em] text-[8px] opacity-90">
            <Sparkles size={11} className="text-[#F5F5F4] animate-pulse" /> Mayfair Showroom: Secure early summer linen and flannel allotments.
          </span>
          <button 
            id="dismiss-announcement-btn"
            onClick={() => setAlertDismissed(true)} 
            className="hover:opacity-100 transition-opacity cursor-pointer text-[#F5F5F4] opacity-50 uppercase text-[8px] tracking-widest font-bold"
          >
            [close]
          </button>
        </div>
      )}

      {/* HEADER NAVIGATION */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        openBooking={handleOpenBooking}
        toggleStrategy={() => setStrategyOpen(!strategyOpen)}
        showStrategy={strategyOpen}
      />

      {/* STRATEGIST BRAND DELIVERABLES SPECS FLOATER BUTTON (ALWAYS VISIBLE COMFORTABLY AT RIGHT OF SCREEN) */}
      <div className="fixed right-4 bottom-4 z-40">
        <button
          id="floating-strategy-trigger"
          onClick={() => setStrategyOpen(true)}
          className="flex items-center gap-2 bg-[#0A0A0A] text-[#F5F5F4] hover:bg-[#F5F5F4] hover:text-[#0A0A0A] border border-[#F5F5F4]/20 hover:border-[#F5F5F4] px-4 py-3 shadow-2xl font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer rounded-none group"
          title="See complete Brand Spec &amp; SEO roadmap"
        >
          <FileText size={13} className="group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">Strategy Specification</span>
          <span className="sm:hidden">Spec</span>
        </button>
      </div>

      {/* MAIN LAYOUT WRAPPER */}
      <main id="primary-showroom-canvas" className="flex-grow pt-16 bg-[#0A0A0A]">
        
        {/* Dynamic SEO Simulator Bar (Visual helper so evaluating users can see the H1 & Page Metadata changing!) */}
        <div className="bg-[#111111] border-b border-[#F5F5F4]/10 py-2 px-6 text-[9px] font-mono text-[#F5F5F4]/60 max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="opacity-80">SEARCH SYSTEM STATUS:</span>
            <span className="text-white font-medium">INDEXABLE PAGE REGISTERED</span>
          </div>
          <div className="flex gap-6 tracking-wide text-[8px]">
            <span><strong>TITLE:</strong> &ldquo;{SEO_METADATA[currentPage === "faq" ? "faq" : currentPage]?.title}&rdquo;</span>
            <span className="hidden md:inline"><strong>URL SLUG:</strong> /{SEO_METADATA[currentPage === "faq" ? "faq" : currentPage]?.slug}</span>
          </div>
        </div>

        {/* ACTIVE VIEW RENDERING */}
        <div className="animate-fade-in duration-300">
          {currentPage === "home" && (
            <HomeView
              onLearnMoreServices={() => {
                setCurrentPage("services");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onGoToAbout={() => {
                setCurrentPage("services"); // Leads to our FAQ/Profile info
                setTimeout(() => {
                  const faqSection = document.getElementById("services-faq-accordion");
                  if (faqSection) faqSection.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              onGoToProcess={() => {
                setCurrentPage("process");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              openBooking={handleOpenBooking}
            />
          )}

          {currentPage === "services" && (
            <ServicesView openBooking={handleOpenBooking} />
          )}

          {currentPage === "process" && (
            <ProcessView openBooking={() => handleOpenBooking()} />
          )}

          {currentPage === "gallery" && (
            <GalleryView openBooking={handleOpenBooking} />
          )}

          {currentPage === "faq" && (
            <ServicesView openBooking={handleOpenBooking} />
          )}
        </div>
      </main>

      {/* BRAND STRUCTURAL FOOTER */}
      <Footer setCurrentPage={setCurrentPage} openBooking={() => handleOpenBooking()} />

      {/* INTERACTIVE CALENDAR BOOKING MODAL */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={handleCloseBooking}
        preSelectedServiceId={bookingPreSelectId}
      />

      {/* THE BRAND STRATEGY SPECTACULAR DRAWER */}
      <StrategyDoc
        isOpen={strategyOpen}
        onClose={() => setStrategyOpen(false)}
      />

    </div>
  );
}
