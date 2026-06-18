import React from "react";
import { Coffee, Ruler, Scissors, Shirt, Sparkles, Award, ShieldCheck, MapPin } from "lucide-react";

interface ProcessViewProps {
  openBooking: () => void;
}

export default function ProcessView({ openBooking }: ProcessViewProps) {
  const steps = [
    {
      idx: "01",
      title: "Anatomical Sizing Consult",
      subtitle: "Over espresso, we map your skeleton",
      desc: "Our master tailor measures 32 body metrics including skeletal bone width, asymmetric posture tilts, shoulder drop curves, and natural muscle projection. We record an archival physical profile so you don't require remeasuring for legacy commissions.",
      location: "Mayfair Room Workshop",
      icon: <Coffee size={20} />
    },
    {
      idx: "02",
      title: "Mill-Sourcing Prestige Cloth",
      subtitle: "Biella and Yorkshire heritage fabrics",
      desc: "Choose from 400+ luxury wools, Cashmeres, and linen blends. Sourced immediately from prestigious mills like Scabal (Yorkshire) and Loro Piana (Biella, Italy). These natural yarns retain internal fiber structure, breathable cooling, and avoid physical camera surface shining.",
      location: "European Sourcing Mill",
      icon: <Ruler size={20} />
    },
    {
      idx: "03",
      title: "The Basted Muslim Prototype",
      subtitle: "Hand-assembling a fitting footprint",
      desc: "We draft your geometric pattern onto paper templates and construct a temporary structural suit out of coarse cotton muslin. During this fit, we dissect arm holes, collar roll, and lapel balance before cutting into your luxury wool fabric.",
      location: "Basting Board Desk",
      icon: <Scissors size={20} />
    },
    {
      idx: "04",
      title: "The Final Stitch & Delivery",
      subtitle: "Horsehair canvas drape molds to you",
      desc: "The real luxury wool is hand-stitched containing a 100% natural float-mesh chest canvas. On your third fitting session, we finalize trouser hems, sleeve margins, and custom monogram alignments. You leave with an heirloom tailored garment.",
      location: "Showroom Ingress",
      icon: <Shirt size={20} />
    }
  ];

  return (
    <div id="process-view-root" className="w-full bg-[#0A0A0A] text-[#F5F5F4] py-16">
      
      {/* PROCESS HEADER */}
      <section id="process-lead-header" className="max-w-4xl mx-auto px-4 md:px-8 text-center pt-20 pb-12 space-y-4">
        <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
          Metrology &amp; Thread Lineage
        </span>
        <h1 className="font-sans text-4xl md:text-5xl font-bold tracking-tight uppercase leading-[1.1]">
          THE ARCHITECTURE OF A SUIT
        </h1>
        <p className="font-sans text-[#F5F5F4]/60 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-light">
          Unlike modern synthetic suiting factories, we assemble floating canvased garments custom mapped to you over three intimate showroom consultation fitting slots.
        </p>
      </section>

      {/* METRIC SPECS GRID */}
      <section id="process-specs" className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center border border-[#F5F5F4]/10 bg-[#111111]/40 p-8 rounded-none">
          <div className="space-y-2">
            <span className="font-sans font-black text-3xl sm:text-4xl text-[#F5F5F4] block">32</span>
            <span className="font-mono text-[9px] text-[#F5F5F4]/40 uppercase tracking-[0.2em] block">Anatomical Draft Lines</span>
            <p className="font-sans text-xs text-[#F5F5F4]/60 leading-relaxed font-light">Including shoulder-rise curves, skeletal posture drop adjustments, and hip offsets.</p>
          </div>
          <div className="space-y-2 border-t md:border-t-0 md:border-l md:border-r border-[#F5F5F4]/10 py-6 md:py-0 md:px-4">
            <span className="font-sans font-black text-3xl sm:text-4xl text-[#F5F5F4] block">400+</span>
            <span className="font-mono text-[9px] text-[#F5F5F4]/40 uppercase tracking-[0.2em] block">Prestige Fabric Cuts</span>
            <p className="font-sans text-xs text-[#F5F5F4]/60 leading-relaxed font-light">Flannel, twill, fresco, sharkskin weaves sourced from certified British and Italian heritage mills.</p>
          </div>
          <div className="space-y-2">
            <span className="font-sans font-black text-3xl sm:text-4xl text-[#F5F5F4] block">100%</span>
            <span className="font-mono text-[9px] text-[#F5F5F4]/40 uppercase tracking-[0.2em] block">Horsehair Canvasing</span>
            <p className="font-sans text-xs text-[#F5F5F4]/60 leading-relaxed font-light">Completely chemical-free floating weave that aligns with your posture the more you wear it.</p>
          </div>
        </div>
      </section>

      {/* TIMELINE TIMEMAP */}
      <section id="process-timeline-map" className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <div className="relative border-l border-[#F5F5F4]/10 pl-6 sm:pl-10 space-y-12">
          
          {steps.map((st, i) => (
            <div
              id={`timeline-step-marker-${st.idx}`}
              key={st.idx} 
              className="relative group animate-fade-in"
            >
              {/* Point Node */}
              <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 bg-[#F5F5F4] text-[#0A0A0A] text-[10px] items-center justify-center font-bold font-mono tracking-tighter flex rounded-full border-4 border-[#0A0A0A] select-none">
                {st.idx}
              </span>

              <div className="space-y-3 bg-[#111111] border border-[#F5F5F4]/10 p-6 hover:border-[#F5F5F4]/20 transition-colors rounded-none">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-[#F5F5F4]">
                    <span className="text-[#F5F5F4]/75 shrink-0">{st.icon}</span>
                    <h3 className="font-sans font-bold text-sm tracking-widest uppercase">
                      {st.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-[#F5F5F4]/40">
                    <MapPin size={9} className="text-[#F5F5F4]/50" /> {st.location}
                  </span>
                </div>
                
                <p className="font-mono text-[10px] text-[#F5F5F4]/50 tracking-[0.2em] italic uppercase mt-1">
                  &ldquo;{st.subtitle}&rdquo;
                </p>

                <p className="font-sans text-[#F5F5F4]/60 text-xs leading-relaxed font-light mt-1.5">
                  {st.desc}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="process-cta-banner" className="max-w-4xl mx-auto px-4 md:px-8 py-12 text-center border-t border-[#F5F5F4]/10 mt-12">
        <h3 className="font-sans text-sm font-semibold tracking-widest text-[#F5F5F4] uppercase mb-4">
          Ready to chart your skeletal mapping profile?
        </h3>
        <p className="font-sans text-[#F5F5F4]/50 text-xs max-w-md mx-auto mb-6 leading-relaxed font-light">
          Commission your measuring appointment. Zero cost is finalized until you select fabrics and authorize production patterns in-shop.
        </p>
        <button
          id="process-booking-cta"
          onClick={openBooking}
          className="bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/90 font-sans text-[10px] uppercase tracking-widest font-bold px-8 py-4 rounded-none transition-colors cursor-pointer"
        >
          Secure Sizing Appointment
        </button>
      </section>

    </div>
  );
}
