import React from "react";
import { Award, Ruler, Scissors, Shirt, ArrowRight, Star, ArrowUpRight, HelpCircle, ShieldCheck, MapPin } from "lucide-react";
import { SERVICES, HOW_IT_WORKS, GALLERY } from "../data";

interface HomeViewProps {
  onLearnMoreServices: () => void;
  onGoToAbout: () => void;
  onGoToProcess: () => void;
  openBooking: (serviceId?: string) => void;
}

export default function HomeView({
  onLearnMoreServices,
  onGoToAbout,
  onGoToProcess,
  openBooking
}: HomeViewProps) {
  return (
    <div id="home-view-root" className="w-full bg-[#0A0A0A]">
      
      {/* SECTION 1: HERO - Full-viewport height, dark luxurious background */}
      <section 
        id="hero-section" 
        className="relative bg-[#0A0A0A] min-h-[92vh] flex items-center justify-center text-center px-4 md:px-8 border-b border-[#F5F5F4]/10 overflow-hidden pt-24"
      >
        {/* Abstract elegant background design element */}
        <div id="hero-background-pattern" className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#F5F5F4]/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-[#F5F5F4]/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rotate-45 border border-[#F5F5F4]/5" />
        </div>

        <div className="relative max-w-5xl mx-auto space-y-10 z-10 py-16">
          {/* Subtle location category */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-[#F5F5F4]/20 bg-[#F5F5F4]/5 text-[#F5F5F4]/90 text-[8px] font-mono uppercase tracking-[0.4em]">
            <MapPin size={9} /> Mayfair Room, London
          </div>

          <div className="space-y-6">
            <h1 className="font-sans text-5xl sm:text-7xl lg:text-[104px] font-bold text-[#F5F5F4] tracking-tighter uppercase leading-[0.88]">
              IMPECCABLE <br className="hidden lg:inline" /> <span className="font-light italic serif text-[#F5F5F4]/80">Postural</span> FIT.<br /> ENDURING CONFIDENCE.
            </h1>
            
            <p className="font-sans text-[#F5F5F4]/60 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
              We draft individual made-to-measure patterns mapping 32 anatomical posture points, crafting an immaculate silhouette off-the-rack suits cannot replicate.
            </p>
          </div>

          {/* Call to action & social hook */}
          <div className="space-y-6 pt-2">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="hero-primary-cta"
                onClick={() => openBooking()}
                className="bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/85 transition-all duration-300 font-display font-semibold uppercase tracking-widest text-[10px] px-8 py-4 rounded-none w-full sm:w-auto cursor-pointer"
              >
                Commission Your Pattern
              </button>
              <button
                id="hero-secondary-cta"
                onClick={onLearnMoreServices}
                className="border border-[#F5F5F4]/30 text-[#F5F5F4] hover:bg-[#F5F5F4] hover:text-[#0A0A0A] transition-all duration-300 font-display font-semibold uppercase tracking-widest text-[10px] px-8 py-4 rounded-none w-full sm:w-auto cursor-pointer"
              >
                View Service Tiers
              </button>
            </div>

            {/* Social proof hook */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <div className="flex text-[#F5F5F4]/80 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} fill="currentColor" />
                ))}
              </div>
              <p className="font-mono text-[9px] tracking-[0.25em] text-[#F5F5F4]/40 uppercase">
                Trusted by 1,200+ professionals &amp; occasion dressers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST BAR - Authority benchmarks, European source credentials */}
      <section id="trust-bar-section" className="bg-[#0A0A0A] py-10 border-b border-[#F5F5F4]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-center font-mono text-[9px] tracking-[0.3em] text-[#F5F5F4]/40 uppercase mb-8">
            Credibility Benchmarks &amp; Sourcing Authority
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center items-center divide-x divide-[#F5F5F4]/10">
            <div className="px-2">
              <span className="font-display font-semibold text-lg md:text-xl text-[#F5F5F4] tracking-tighter block">32</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F5F4]/55">Postural Mapping Metrics</span>
            </div>
            <div className="px-2">
              <span className="font-display font-semibold text-lg md:text-xl text-[#F5F5F4] tracking-tighter block">100% FLOATING</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F5F4]/55">Horsehair Chest Canvas</span>
            </div>
            <div className="px-2">
              <span className="font-display font-semibold text-lg md:text-xl text-[#F5F5F4] tracking-tighter block">EUROPEAN</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F5F4]/55">Master Sourced Weavers</span>
            </div>
            <div className="px-2">
              <span className="font-display font-semibold text-lg md:text-xl text-[#F5F5F4] tracking-tighter block">15+ YEARS</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F5F4]/55">Master Guild Craftsmanship</span>
            </div>
            <div className="px-2 hidden lg:block">
              <span className="font-display font-semibold text-lg md:text-xl text-[#F5F5F4] tracking-tighter block">LIFETIME</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F5F4]/55">Seam Adjustment Promise</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES OVERVIEW - 3 Cards with dynamic details */}
      <section id="services-teaser-section" className="py-24 bg-[#0A0A0A] border-b border-[#F5F5F4]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b border-[#F5F5F4]/15 pb-8">
            <div className="space-y-3">
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#F5F5F4]/40 uppercase block">
                The Commission Catalog
              </span>
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-[#F5F5F4] uppercase">
                COMMISSIONED SERVICES
              </h2>
            </div>
            <button
              id="view-all-services-btn"
              onClick={onLearnMoreServices}
              className="group inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.2em] text-[#F5F5F4] font-medium hover:opacity-85 transition-opacity pt-4 md:pt-0 cursor-pointer"
            >
              See All Detailed Services &amp; FAQS <span className="serif italic text-[14px] font-normal leading-none lowercase">&amp; reviews</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform opacity-70" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div
                id={`teaser-card-${service.id}`}
                key={service.id}
                className="group border border-[#F5F5F4]/10 p-8 space-y-6 flex flex-col justify-between hover:border-[#F5F5F4]/20 transition-all duration-350 bg-[#111111]/80"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[9px] text-[#F5F5F4] tracking-[0.15em] uppercase border border-[#F5F5F4]/15 bg-[#F5F5F4]/5 px-3 py-1">
                      From £{service.price}
                    </span>
                    <span className="font-mono text-[9px] text-[#F5F5F4]/40 tracking-wider">
                      ~ {service.deliveryWeeks}w Delivery
                    </span>
                  </div>

                  <h3 className="font-sans text-lg font-bold text-[#F5F5F4] group-hover:text-white transition-colors uppercase tracking-wide">
                    {service.name}
                  </h3>
                  
                  <p className="font-sans text-xs text-[#F5F5F4]/60 leading-relaxed font-light">
                    {service.subtitle}. {service.priceJustification.split(".")[0]}.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#F5F5F4]/10 flex items-center justify-between">
                  <button
                    id={`learn-more-link-${service.id}`}
                    onClick={onLearnMoreServices}
                    className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F5F4]/50 group-hover:text-white transition-colors cursor-pointer"
                  >
                    Learn more &rarr;
                  </button>
                  <button
                    id={`card-quick-book-${service.id}`}
                    onClick={() => openBooking(service.id)}
                    className="border border-[#F5F5F4]/20 hover:border-[#F5F5F4] hover:bg-[#F5F5F4] text-[#F5F5F4] hover:text-[#0A0A0A] px-5 py-2.5 text-[9px] uppercase font-mono tracking-widest font-semibold transition-colors duration-250 rounded-none cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS - 3 Step Heritage Process */}
      <section id="heritage-process-teaser-section" className="py-24 bg-[#0A0A0A] text-[#F5F5F4] border-b border-[#F5F5F4]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
              The Journey of Creation
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight uppercase">
              THREE STAGES TO FLUSH CONTOUR
            </h2>
            <p className="font-sans text-[#F5F5F4]/60 text-xs sm:text-sm font-light">
              We separate ourselves from simple off-the-rack vendors by tracking your posture at every physical phase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((hStep, idx) => (
              <div
                id={`process-step-teaser-${hStep.step}`}
                key={hStep.step}
                className="relative p-8 border border-[#F5F5F4]/10 bg-[#111111]/80 space-y-5"
              >
                {/* Numeric label absolute */}
                <span className="absolute top-4 right-6 font-mono text-[#F5F5F4]/5 text-6xl font-bold leading-none select-none">
                  0{hStep.step}
                </span>

                <div className="inline-flex p-3 border border-[#F5F5F4]/15 bg-[#F5F5F4]/5 text-[#F5F5F4]/90 mb-2 rounded-none">
                  {idx === 0 && <Ruler size={16} />}
                  {idx === 1 && <Scissors size={16} />}
                  {idx === 2 && <Shirt size={16} />}
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans text-sm tracking-widest font-semibold text-[#F5F5F4] uppercase">
                    {hStep.title}
                  </h3>
                  <p className="font-sans text-xs text-[#F5F5F4]/50 leading-relaxed font-light">
                    {hStep.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              id="full-process-redirect-btn"
              onClick={onGoToProcess}
              className="text-[10px] uppercase font-mono text-[#F5F5F4]/70 hover:text-white transition-colors tracking-[0.25em] cursor-pointer"
            >
              Explore Sizing &amp; Fitting Protocols &rarr;
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 5: FEATURED WORK - 3 Image placeholders / captions */}
      <section id="featured-work-section" className="py-24 bg-[#0A0A0A] border-b border-[#F5F5F4]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#F5F5F4]/10 pb-8">
            <div className="space-y-3">
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#F5F5F4]/40 uppercase block">
                Craftsmanship Archive
              </span>
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-[#F5F5F4] uppercase">
                COMMISSIONED WORKPORTFOLIO
              </h2>
            </div>
            <p className="font-sans text-xs text-[#F5F5F4]/60 max-w-sm font-light pt-2 md:pt-0 leading-relaxed">
              Each garment represents decades of specialized tailoring lineage captured in modern, masculine silhouettes.
            </p>
          </div>

          {/* Grid of featured image captures */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GALLERY.slice(0, 3).map((item) => (
              <div
                id={`featured-item-${item.id}`}
                key={item.id}
                className="group relative overflow-hidden bg-[#111111] border border-[#F5F5F4]/10"
              >
                {/* Simulated luxury image block with vector placeholder patterns */}
                <div className="w-full aspect-[3/4] bg-[#0A0A0A] relative flex items-center justify-center p-8 transition-all duration-500 group-hover:opacity-90">
                  <div className="absolute inset-0 opacity-10 flex flex-col justify-between p-4 font-mono text-[8px] text-white">
                    <div>AURELIUS MAYFAIR WORKSHOP</div>
                    <div className="text-right">PATTERN SPEC: {item.id.toUpperCase()}</div>
                  </div>

                  {/* Elegant abstract suit representation pattern */}
                  <div className="w-24 h-48 border border-[#F5F5F4]/20 relative flex flex-col justify-between py-6">
                    <div className="w-full border-t border-b border-[#F5F5F4]/10 h-4" />
                    <div className="absolute left-1/2 top-4 -translate-x-1/2 w-[1px] h-[75%] bg-[#F5F5F4]/30" />
                    <div className="font-mono text-[8px] text-[#F5F5F4]/50 text-center uppercase tracking-widest">
                      {item.tag}
                    </div>
                  </div>

                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 bg-[#F5F5F4] text-[#0A0A0A] font-mono text-[8px] tracking-[0.2em] uppercase font-semibold px-2.5 py-1">
                    {item.tag}
                  </span>
                </div>

                <div className="p-6 bg-[#111111] border-t border-[#F5F5F4]/10">
                  <h4 className="font-sans text-xs font-semibold text-[#F5F5F4] uppercase tracking-wider">
                    {item.title}
                  </h4>
                  <p className="font-sans text-[11px] text-[#F5F5F4]/50 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS - Verified quotes by professionals */}
      <section id="testimonials-teaser-section" className="py-24 bg-[#F5F5F4] text-[#0A0A0A] border-b border-[#0A0A0A]/10">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center space-y-12">
          
          <div className="space-y-3">
            <span className="font-mono text-[9px] tracking-[0.4em] text-[#0A0A0A]/55 uppercase block">
              The Peer Review
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A] uppercase">
              CONFIDENCE REPORTED BY CLIENTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-[#FAF9F6] p-8 border border-[#0A0A0A]/5 space-y-5">
              <div className="flex text-[#0A0A0A]/70 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} fill="currentColor" />
                ))}
              </div>
              <blockquote className="font-sans text-[#0A0A0A]/85 text-xs md:text-sm leading-relaxed italic">
                &ldquo;I ordered my wedding suit from Aurelius. Their attention to dynamic fitting ensured I felt extremely comfortable dancing, and the Scabal fabric looked stunning under variable reception lighting.&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-[#0A0A0A]/10">
                <cite className="font-sans text-xs font-bold text-[#0A0A0A] uppercase block not-italic tracking-wider">
                  Douglas Vance
                </cite>
                <span className="font-mono text-[8px] text-[#0A0A0A]/50 uppercase tracking-widest block mt-1">
                  Senior Director at Goldman &bull; Bespoke Bridal Suit
                </span>
              </div>
            </div>

            <div className="bg-[#FAF9F6] p-8 border border-[#0A0A0A]/5 space-y-5">
              <div className="flex text-[#0A0A0A]/70 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} fill="currentColor" />
                ))}
              </div>
              <blockquote className="font-sans text-[#0A0A0A]/85 text-xs md:text-sm leading-relaxed italic">
                &ldquo;For years I bought premium high-street suits and spent hundreds modifying them. After trying Aurelius's Made-to-measure, the raw confidence of a custom postural sleeve drape is unmatched.&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-[#0A0A0A]/10">
                <cite className="font-sans text-xs font-bold text-[#0A0A0A] uppercase block not-italic tracking-wider">
                  Julian Thorne
                </cite>
                <span className="font-mono text-[8px] text-[#0A0A0A]/50 uppercase tracking-widest block mt-1">
                  Equity Barrister &bull; Charcoal Double-Breasted Masterpiece
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7: ABOUT TEASER - Two sentence brand story */}
      <section id="about-teaser-section" className="py-24 bg-[#0A0A0A] border-b border-[#F5F5F4]/10">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center space-y-6">
          <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
            Our Savile Heritage
          </span>
          
          <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tighter text-[#F5F5F4] uppercase">
            A MODERN POSTURE VISION KEPT ALIVE
          </h2>

          <p className="font-sans text-[#F5F5F4]/60 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            Founded by fourth-generation tailors, we keep floating hair canvas construction alive while mapping contemporary masculine postures. Hand-cutting is not our marketing angle; it is our physical requirement.
          </p>

          <div className="pt-4">
            <button
              id="about-teaser-cta"
              onClick={onGoToAbout}
              className="border border-[#F5F5F4]/30 hover:bg-[#F5F5F4] hover:text-[#0A0A0A] text-[#F5F5F4] transition-colors duration-300 px-8 py-3.5 text-[10px] uppercase font-display font-semibold tracking-widest cursor-pointer rounded-none"
            >
              Meet Our Tailors
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA SECTION - Compelling headline & scheduling button */}
      <section id="final-cta-section" className="py-24 bg-[#0A0A0A] text-white text-center relative border-t border-[#F5F5F4]/10 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(245,245,244,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(245,245,244,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        <div className="relative max-w-3xl mx-auto px-4 md:px-8 space-y-8 z-10">
          <span className="font-mono text-[9px] tracking-[0.4em] text-[#F5F5F4]/40 uppercase block">
            Next Generation Outerwear
          </span>

          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tighter uppercase leading-tight text-[#F5F5F4]">
            COMMISSION YOUR LIFETIME PATTERN TODAY
          </h2>

          <p className="font-sans text-[#F5F5F4]/50 text-xs sm:text-sm max-w-lg mx-auto font-light leading-relaxed">
            Active wool weaving cycles are highly seasonal. Arrange your measuring consult today to secure early delivery targets on Scabal flannel materials.
          </p>

          <div className="pt-2">
            <button
              id="final-cta-booking-trigger"
              onClick={() => openBooking()}
              className="bg-[#F5F5F4] text-[#0A0A0A] hover:bg-[#F5F5F4]/90 font-sans font-semibold text-[10px] uppercase tracking-widest px-8 py-4 transition-all duration-300 rounded-none cursor-pointer"
            >
              Secure Initial Fitting Consultation
            </button>
          </div>

          <div className="flex justify-center items-center gap-1.5 text-[#F5F5F4]/40 font-mono text-[9px] uppercase tracking-wider">
            <ShieldCheck size={13} className="text-[#F5F5F4]/60" /> Zero upfront layout lock-ins &bull; Sizing profiles permanently stored
          </div>
        </div>
      </section>

    </div>
  );
}
