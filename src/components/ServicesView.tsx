import React, { useState } from "react";
import { Check, HelpCircle, ChevronDown, ChevronUp, Star, Award, Sparkles, Scale, Info, BookmarkCheck } from "lucide-react";
import { SERVICES, FAQS, COMPARISON_TABLE } from "../data";

interface ServicesViewProps {
  openBooking: (serviceId?: string) => void;
}

export default function ServicesView({ openBooking }: ServicesViewProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    if (openFaq === id) {
      setOpenFaq(null);
    } else {
      setOpenFaq(id);
    }
  };

  return (
    <div id="services-view-root" className="w-full bg-[#0A0A0A] text-[#F5F5F4] py-16">
      
      {/* PAGE HERO */}
      <section id="services-hero" className="max-w-6xl mx-auto px-4 md:px-8 text-center pt-20 pb-12 space-y-4">
        <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
          The Art of Adjustment
        </span>
        <h1 className="font-sans text-4xl md:text-5xl font-bold tracking-tight uppercase">
          COMMISSIONED MENSWEAR SERVICES
        </h1>
        <p className="font-sans text-[#F5F5F4]/60 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
          From precise 32-point Made-to-measure suiting templates to refined alterations, we shape durable natural fibers to the unique geometry of your skeletal posture.
        </p>
      </section>

      {/* CORE SERVICES CARDS */}
      <section id="detailed-services-grid" className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((s) => (
            <div
              id={`service-card-detail-${s.id}`}
              key={s.id}
              className="bg-[#111111] border border-[#F5F5F4]/10 hover:border-[#F5F5F4]/25 transition-colors p-8 flex flex-col justify-between group space-y-8"
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-[#F5F5F4]/10 pb-5">
                  <div>
                    <h2 className="font-sans text-lg md:text-xl font-bold text-[#F5F5F4] uppercase group-hover:text-white transition-colors">
                      {s.name}
                    </h2>
                    <p className="font-mono text-[10px] text-[#F5F5F4]/40 tracking-wider mt-1 italic">
                      &ldquo;{s.subtitle}&rdquo;
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-lg sm:text-xl font-bold text-[#F5F5F4] block">
                      £{s.price}
                    </span>
                    <span className="font-mono text-[8px] text-[#F5F5F4]/40 uppercase tracking-widest block mt-1">
                      Starting price
                    </span>
                  </div>
                </div>

                {/* Price justification description */}
                <p className="font-sans text-[11px] text-[#F5F5F4]/70 leading-relaxed bg-[#0A0A0A] p-4 border-l-2 border-[#F5F5F4]/40 font-light">
                  <strong className="text-[#F5F5F4]">Value:</strong> {s.priceJustification}
                </p>

                {/* Benefits / Includes list */}
                <div className="space-y-3 pt-2">
                  <p className="font-mono text-[9px] text-[#F5F5F4]/40 uppercase tracking-[0.2em]">
                    Included Components &bull; Benefit Focus
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#F5F5F4]/60">
                    {s.included.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check size={14} className="text-[#F5F5F4] mt-0.5 shrink-0" />
                        <span className="font-light">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Objection Handling block & Custom micro-CTA */}
              <div className="pt-6 border-t border-[#F5F5F4]/10 space-y-5">
                {/* Pre-empted Objection */}
                <div className="flex gap-2.5 p-4 bg-[#1A1A1A] border border-[#F5F5F4]/5 text-[11px] text-[#F5F5F4]/60 rounded-none leading-relaxed font-light">
                  <Info size={14} className="text-[#F5F5F4]/60 shrink-0 mt-0.5" />
                  <p className="font-sans italic">
                    {s.objection}
                  </p>
                </div>

                {/* CTA Action */}
                <button
                  id={`service-cta-trigger-${s.id}`}
                  onClick={() => openBooking(s.id)}
                  className="w-full bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/90 transition-colors font-sans text-[9px] uppercase tracking-[0.25em] py-3.5 font-bold text-center cursor-pointer rounded-none"
                >
                  {s.microCTA}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* THREE COLUMN VALUE COMPARISON TABLE */}
      <section id="suiting-comparison-section" className="py-24 bg-[#0A0A0A] text-[#F5F5F4] border-t border-b border-[#F5F5F4]/10 my-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase">
              The Reality of Fit
            </span>
            <h2 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Bespoke Made-to-Measure vs Off-the-Rack
            </h2>
            <p className="font-sans text-[#F5F5F4]/60 text-xs sm:text-sm font-light leading-relaxed">
              An evidence-based structural assessment of why off-the-rack patterns cannot support your movement.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#F5F5F4]/10 bg-[#111111]/60">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="bg-[#111111] border-b border-[#F5F5F4]/10 text-[#F5F5F4] font-sans">
                  {COMPARISON_TABLE.headers.map((hdr, i) => (
                    <th key={i} className="p-4 border-r border-[#F5F5F4]/10 font-bold tracking-widest text-[9px] uppercase">
                      {hdr}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F5F4]/10">
                {COMPARISON_TABLE.rows.map((row, r_idx) => (
                  <tr key={r_idx} className="hover:bg-[#111111] transition-colors">
                    {row.map((cell, c_idx) => (
                      <td
                        key={c_idx}
                        className={`p-4 border-r border-[#F5F5F4]/10 leading-relaxed ${
                          c_idx === 0 
                            ? "text-[#F5F5F4] font-bold font-sans" 
                            : c_idx === 3 
                              ? "text-[#F5F5F4] font-bold" 
                              : "text-[#F5F5F4]/60 font-light"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center text-[9px] text-[#F5F5F4]/40 font-mono flex items-center justify-center gap-1.5 uppercase tracking-wider">
            <BookmarkCheck size={13} className="text-[#F5F5F4]/60" /> Floating canvased jackets remain flexible for decades vs dry-clean fused glue.
          </div>
        </div>
      </section>

      {/* ACCORDION FAQ BLOCK */}
      <section id="services-faq-accordion" className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        <div className="space-y-3 text-center mb-12">
          <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
            Technical Inquiries
          </span>
          <h2 className="font-sans text-2xl md:text-3xl font-bold text-[#F5F5F4] uppercase">
            BESPOKE DETAILS FAQ
          </h2>
        </div>

        <div className="space-y-4 divide-y divide-[#F5F5F4]/10">
          {FAQS.map((faq) => (
            <div
              id={`faq-item-container-${faq.id}`}
              key={faq.id}
              className="pt-4 first:pt-0"
            >
              <button
                id={`faq-toggle-btn-${faq.id}`}
                onClick={() => toggleFaq(faq.id)}
                className="w-full flex items-center justify-between text-left py-2.5 font-sans text-xs sm:text-sm font-semibold text-[#F5F5F4] uppercase hover:text-white transition-colors cursor-pointer tracking-wider"
              >
                <span>{faq.question}</span>
                {openFaq === faq.id ? (
                  <ChevronUp size={14} className="text-[#F5F5F4]" />
                ) : (
                  <ChevronDown size={14} className="text-[#F5F5F4]/40" />
                )}
              </button>

              {openFaq === faq.id && (
                <div id={`faq-answer-block-${faq.id}`} className="py-4 pl-3.5 border-l border-[#F5F5F4]/30 text-xs text-[#F5F5F4]/75 font-sans leading-relaxed animate-fade-in font-light">
                  {faq.answer}
                  <div className="mt-2.5 text-[8px] font-mono uppercase tracking-[0.15em] text-[#F5F5F4]/40">
                    Category: {faq.category}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* TRUST SEAL HERO */}
      <section id="services-footer-banner" className="max-w-4xl mx-auto px-4 md:px-8 py-8 text-center bg-[#111111] border border-[#F5F5F4]/10 mt-8 rounded-none">
        <Award className="mx-auto text-[#F5F5F4]/70 mb-3" size={24} />
        <h3 className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-[#F5F5F4]">
          THE AURELIUS MEASURING COMMITMENT
        </h3>
        <p className="font-sans text-[#F5F5F4]/60 text-xs mt-1.5 max-w-lg mx-auto leading-relaxed font-light">
          If your completed commission does not drape to pre-agreed specifications during your final fitting, our tailors rework the shoulders, draft, and hems complimentary within 7 business days until absolute visual perfection is realized.
        </p>
      </section>

    </div>
  );
}
