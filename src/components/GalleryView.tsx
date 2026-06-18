import React, { useState } from "react";
import { Filter, Eye, Bookmark, Share2 } from "lucide-react";
import { GALLERY } from "../data";

interface GalleryViewProps {
  openBooking: (serviceId?: string) => void;
}

export default function GalleryView({ openBooking }: GalleryViewProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | "Business" | "Occasion" | "Wedding" | "Heritage">("All");

  const filters: ("All" | "Business" | "Occasion" | "Wedding" | "Heritage")[] = [
    "All", "Business", "Occasion", "Wedding", "Heritage"
  ];

  const filteredItems = activeFilter === "All"
    ? GALLERY
    : GALLERY.filter(item => item.tag === activeFilter);

  return (
    <div id="gallery-view-root" className="w-full bg-[#0A0A0A] text-[#F5F5F4] py-16">
      
      {/* GALLERy HEADER */}
      <section id="gallery-header" className="max-w-6xl mx-auto px-4 md:px-8 text-center pt-20 pb-8 space-y-4">
        <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
          The Sarto Showroom
        </span>
        <h1 className="font-sans text-4xl md:text-5xl font-bold tracking-tight text-[#F5F5F4] uppercase">
          COMMISSIONED ARCHIVES
        </h1>
        <p className="font-sans text-[#F5F5F4]/60 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
          Scroll our actual seasonal menswear creations. Each jacket houses horsehair chest canvasing, handmade lapels, and custom fabrics from Italy &amp; Britain.
        </p>
      </section>

      {/* FILTER TABS */}
      <section id="gallery-filter-tabs" className="max-w-6xl mx-auto px-4 md:px-8 pb-10 flex flex-wrap justify-center gap-2 font-mono text-[9px] tracking-[0.2em] uppercase">
        {filters.map((flt) => (
          <button
            id={`filter-tab-value-${flt}`}
            key={flt}
            onClick={() => setActiveFilter(flt)}
            className={`px-4 py-2 border transition-all cursor-pointer rounded-none outline-none ${
              activeFilter === flt
                ? "border-[#F5F5F4] bg-[#F5F5F4] text-[#0A0A0A] font-bold"
                : "border-[#F5F5F4]/10 text-[#F5F5F4]/60 hover:border-[#F5F5F4]/30 hover:text-white"
            }`}
          >
            {flt}
          </button>
        ))}
      </section>

      {/* FILTERABLE GRID */}
      <section id="gallery-item-grid" className="max-w-6xl mx-auto px-4 md:px-8 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              id={`gallery-item-card-${item.id}`}
              key={item.id}
              className="group border border-[#F5F5F4]/10 bg-[#111111] hover:border-[#F5F5F4]/20 transition-all duration-300"
            >
              {/* Image box placeholder representing premium physical photography */}
              <div className="relative overflow-hidden w-full aspect-[4/5] bg-[#0A0A0A] flex flex-col justify-between p-6">
                
                {/* Meta details */}
                <div className="flex justify-between items-center z-10 text-[9px] font-mono text-neutral-500">
                  <span>AURELIUS SHOT</span>
                  <span>PATTERN ID: {item.id.toUpperCase()}</span>
                </div>

                {/* Central graphics draft layout representation */}
                <div className="w-16 h-36 border border-[#F5F5F4]/10 relative flex flex-col justify-end p-4 mx-auto select-none">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-12 bg-[#F5F5F4]/5 border border-[#F5F5F4]/20" />
                  <span className="text-[7px] text-[#F5F5F4]/40 font-mono tracking-widest uppercase block text-center">
                    {item.tag}
                  </span>
                </div>

                {/* Hover overlay specs drawer prompt */}
                <div className="absolute inset-0 bg-[#0A0A0A]/95 flex flex-col justify-center items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6">
                  <span className="text-[#F5F5F4]/40 font-mono text-[8px] tracking-[0.3em] uppercase block">
                    POSTURE DESIGN CODE
                  </span>
                  <p className="font-sans text-sm font-bold text-white text-center uppercase tracking-widest">
                    {item.title}
                  </p>
                  <p className="font-sans text-[11px] text-[#F5F5F4]/60 leading-relaxed text-center font-light max-w-xs mt-1">
                    Mapped using premium weaves with natural horsehair canvasing structure for posture correction.
                  </p>
                  <button
                    id={`gallery-item-btn-book-${item.id}`}
                    onClick={() => openBooking("made-to-measure")}
                    className="mt-4 bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/85 font-sans font-bold uppercase text-[9px] tracking-widest px-5 py-3 rounded-none cursor-pointer transition-colors duration-200"
                  >
                    Inquire Silhouette
                  </button>
                </div>

                <div className="flex items-center justify-between z-10 text-[8px] font-mono uppercase bg-[#F5F5F4] text-[#0A0A0A] py-0.5 px-2.5 tracking-wider max-w-fit font-semibold select-none">
                  {item.tag}
                </div>
              </div>

              {/* Card Footer Text */}
              <div className="p-6 bg-[#111111] border-t border-[#F5F5F4]/10">
                <h3 className="font-sans text-xs font-bold text-[#F5F5F4] group-hover:text-white transition-colors uppercase tracking-widest">
                  {item.title}
                </h3>
                <p className="font-sans text-[11px] text-[#F5F5F4]/50 mt-2 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK WORKBOOK DOWNLOAD BANNER */}
      <section id="gallery-workbook-teaser" className="max-w-4xl mx-auto px-4 md:px-8 py-10 bg-[#111111] border border-[#F5F5F4]/10 text-center mt-12 rounded-none mb-8">
        <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#F5F5F4] mb-2">
          Seeking custom double-breasted ideas?
        </h3>
        <p className="font-sans text-[#F5F5F4]/60 text-xs max-w-md mx-auto mb-5 leading-relaxed font-light">
          We maintain a comprehensive physical print directory in-showroom, showcasing 150+ double-breasted configurations, peak lapels, and custom monogram fonts.
        </p>
        <button
          id="gallery-book-showroom-cta"
          onClick={() => openBooking("made-to-measure")}
          className="bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/95 font-sans font-bold text-[9px] uppercase tracking-widest px-6 py-3.5 rounded-none cursor-pointer transition-colors duration-200"
        >
          Schedule Room Measuring Session
        </button>
      </section>

    </div>
  );
}
