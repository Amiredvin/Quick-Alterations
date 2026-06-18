import React, { useState } from "react";
import { X, Search, FileText, ChevronRight, BarChart3, Settings, ShieldCheck, Copy, Check } from "lucide-react";
import { 
  BRAND_POSITIONING, 
  TARGET_CUSTOMER, 
  VALUE_PROPOSITION, 
  PERSONALITY_TRAITS, 
  TONE_OF_VOICE_GUIDE, 
  COMPETITORS, 
  COMPARISON_TABLE, 
  SEO_METADATA, 
  LOCAL_SEO_CHECKLIST, 
  CRO_AUDIT_PRINCIPLES, 
  AB_TESTS 
} from "../data";

interface StrategyDocProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StrategyDoc({ isOpen, onClose }: StrategyDocProps) {
  const [activeTab, setActiveTab] = useState<"brand" | "seo" | "cro" | "schema">("brand");
  const [copiedState, setCopiedState] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedState(id);
    setTimeout(() => setCopiedState(null), 2000);
  };

  const schemaJsonLd = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://aureliustailors.com/#store",
      "name": "Aurelius Tailors",
      "image": "https://aureliustailors.com/assets/showroom_photo.jpg",
      "priceRange": "£££",
      "telephone": "+44 20 7493 2595",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "48 Bruton Place, Mayfair",
        "addressLocality": "London",
        "postalCode": "W1J 6NP",
        "addressCountry": "GB"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "10:00",
          "closes": "16:00"
        }
      ]
    },
    {
      "@type": "Service",
      "name": "Made-to-Measure Suiting Pattern Draft",
      "provider": {
        "@type": "LocalBusiness",
        "name": "Aurelius Tailors"
      },
      "offers": {
        "@type": "Offer",
        "price": "800.00",
        "priceCurrency": "GBP"
      }
    }
  ]
}`;

  return (
    <div id="strategy-doc-overlay" className="fixed inset-0 z-50 flex justify-end bg-black/90 backdrop-blur-sm animate-fade-in">
      <div id="strategy-doc-drawer" className="w-full max-w-4xl bg-[#0A0A0A] h-full shadow-2xl border-l border-[#F5F5F4]/10 flex flex-col text-[#F5F5F4]">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#F5F5F4]/10 bg-[#111111] flex items-center justify-between">
          <div>
            <span className="bg-[#F5F5F4] text-[#0A0A0A] text-[9px] px-2.5 py-0.5 font-mono uppercase tracking-widest font-bold rounded-none">
              Strategist Spec Panel
            </span>
            <h2 className="font-sans font-bold text-sm tracking-widest uppercase mt-2">
              BRAND STRATEGY &amp; SEARCH PACKAGE
            </h2>
          </div>
          <button
            id="close-strategy-drawer-btn"
            onClick={onClose}
            className="text-[#F5F5F4]/55 hover:text-white transition-colors cursor-pointer p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab List */}
        <div className="flex border-b border-[#F5F5F4]/10 bg-[#111111]/40 px-6 font-mono text-[10px] tracking-widest uppercase">
          <button
            id="strategy-tab-brand"
            onClick={() => setActiveTab("brand")}
            className={`py-4 px-4 border-b-2 transition-all cursor-pointer outline-none ${
              activeTab === "brand"
                ? "border-[#F5F5F4] text-white font-bold"
                : "border-transparent text-[#F5F5F4]/40 hover:text-[#F5F5F4]/85"
            }`}
          >
            1. Brand Brief &amp; Copy
          </button>
          <button
            id="strategy-tab-seo"
            onClick={() => setActiveTab("seo")}
            className={`py-4 px-4 border-b-2 transition-all cursor-pointer outline-none ${
              activeTab === "seo"
                ? "border-[#F5F5F4] text-white font-bold"
                : "border-transparent text-[#F5F5F4]/40 hover:text-[#F5F5F4]/85"
            }`}
          >
            2. SEO Keywords
          </button>
          <button
            id="strategy-tab-cro"
            onClick={() => setActiveTab("cro")}
            className={`py-4 px-4 border-b-2 transition-all cursor-pointer outline-none ${
              activeTab === "cro"
                ? "border-[#F5F5F4] text-white font-bold"
                : "border-transparent text-[#F5F5F4]/40 hover:text-[#F5F5F4]/85"
            }`}
          >
            3. CRO Metrics
          </button>
          <button
            id="strategy-tab-schema"
            onClick={() => setActiveTab("schema")}
            className={`py-4 px-4 border-b-2 transition-all cursor-pointer outline-none ${
              activeTab === "schema"
                ? "border-[#F5F5F4] text-white font-bold"
                : "border-transparent text-[#F5F5F4]/40 hover:text-[#F5F5F4]/85"
            }`}
          >
            4. JSON-LD Schema
          </button>
        </div>

        {/* Scrollable Content Outer */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">

          {/* TAB 1: BRAND BRIEF */}
          {activeTab === "brand" && (
            <div className="space-y-6">
              {/* Brand statement */}
              <div className="space-y-2">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                  Brand Positioning Statement
                </h3>
                <p className="font-sans text-sm text-neutral-300 leading-relaxed italic border-l-2 border-[#F5F5F4]/40 pl-4 py-1">
                  &ldquo;{BRAND_POSITIONING.statement}&rdquo;
                </p>
              </div>

              {/* Persona Profile */}
              <div className="space-y-3">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                  Primary Customer Persona (Professionals 28-55)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="bg-[#111111] p-4 border border-[#F5F5F4]/10 rounded-none">
                    <span className="text-white font-bold uppercase tracking-wider text-[10px]">Demographics</span>
                    <p className="text-[#F5F5F4]/75 mt-1.5 font-sans leading-relaxed">{TARGET_CUSTOMER.demographics}</p>
                  </div>
                  <div className="bg-[#111111] p-4 border border-[#F5F5F4]/10 rounded-none">
                    <span className="text-white font-bold uppercase tracking-wider text-[10px]">Core Motivation</span>
                    <p className="text-[#F5F5F4]/75 mt-1.5 font-sans leading-relaxed">{TARGET_CUSTOMER.motivations}</p>
                  </div>
                  <div className="bg-[#111111] p-4 border border-[#F5F5F4]/10 rounded-none">
                    <span className="text-white font-bold uppercase tracking-wider text-[10px]">Strategic Pain Points</span>
                    <p className="text-[#F5F5F4]/75 mt-1.5 font-sans leading-relaxed">{TARGET_CUSTOMER.painPoints}</p>
                  </div>
                  <div className="bg-[#111111] p-4 border border-[#F5F5F4]/10 rounded-none">
                    <span className="text-white font-bold uppercase tracking-wider text-[10px]">Dream Outcome</span>
                    <p className="text-[#F5F5F4]/75 mt-1.5 font-sans leading-relaxed">{TARGET_CUSTOMER.dreamOutcome}</p>
                  </div>
                </div>
              </div>

              {/* Value Proposition */}
              <div className="space-y-2">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                  Unified Value Proposition
                </h3>
                <p className="font-sans text-sm text-[#F5F5F4]/75 leading-relaxed font-light">
                  {VALUE_PROPOSITION}
                </p>
              </div>

              {/* Personality & Tone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                    Personality Traits
                  </h3>
                  <div className="space-y-3">
                    {PERSONALITY_TRAITS.map((p, idx) => (
                      <div key={idx} className="text-xs">
                        <p className="font-sans font-bold text-white tracking-widest uppercase text-[10px]">{p.trait}</p>
                        <p className="font-sans text-[#F5F5F4]/60 mt-1 font-light leading-relaxed">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                    Tone of Voice Framework
                  </h3>
                  <div className="space-y-2 font-mono text-xs">
                    <p className="text-[#F5F5F4]/60 font-sans leading-relaxed font-light">
                      {TONE_OF_VOICE_GUIDE.style}
                    </p>
                    <div className="mt-2 text-[11px] space-y-1">
                      <p className="text-emerald-400">
                        <strong>Use:</strong> {TONE_OF_VOICE_GUIDE.vocabularyToUse.join(", ")}
                      </p>
                      <p className="text-rose-400 text-[11px]">
                        <strong>Avoid:</strong> {TONE_OF_VOICE_GUIDE.vocabularyToAvoid.join(", ")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Competitor Differentiation Matrix */}
              <div className="space-y-3">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                  Competitive Positioning Strategy
                </h3>
                <div className="space-y-4">
                  {COMPETITORS.map((c, idx) => (
                    <div key={idx} className="bg-[#111111] p-4.5 border border-[#F5F5F4]/10 rounded-none">
                      <p className="font-sans font-bold text-xs text-white uppercase tracking-wider">{c.name}</p>
                      <p className="text-xs font-sans text-[#F5F5F4]/60 mt-2 leading-relaxed font-light">
                        <strong className="text-rose-450 font-mono text-[10px] uppercase tracking-wide">Competitor Vulnerability:</strong> {c.weakness}
                      </p>
                      <p className="text-xs font-sans text-[#F5F5F4]/75 mt-2 leading-relaxed">
                        <strong className="text-white font-mono text-[10px] uppercase tracking-wide">Our Superior Answer:</strong> {c.ourDifferentiator}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SEO STRATEGY */}
          {activeTab === "seo" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Keywords list */}
                <div className="space-y-3">
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#F5F5F4]/60 border-b border-[#F5F5F4]/10 pb-1.5 font-bold">
                    Primary Intent Keywords (London)
                  </h4>
                  <ul className="space-y-2 font-mono text-[10px] text-[#F5F5F4]/70">
                    <li>&bull; <strong className="text-white">Made to measure suits London</strong> (High search volume)</li>
                    <li>&bull; <strong className="text-white">Bespoke fashion tailor Mayfair</strong> (Commercial focus)</li>
                    <li>&bull; <strong className="text-white">Wedding suits bespoke London</strong> (Transactional tier)</li>
                    <li>&bull; <strong className="text-white">Custom dress shirts tailors online</strong></li>
                    <li>&bull; <strong className="text-white">Premium suit alteration Mayfair shop</strong></li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#F5F5F4]/60 border-b border-[#F5F5F4]/10 pb-1.5 font-bold">
                    Content Gap Expansion Strategy
                  </h4>
                  <ul className="space-y-2.5 text-xs text-[#F5F5F4]/60 leading-relaxed font-sans font-light">
                    <li>
                      <strong className="text-white font-mono block text-[10px] uppercase tracking-wider font-bold">1. The Anatomy of Lapels:</strong>
                      How head shape and collar lines dictate perfect tuxedo peak selection.
                    </li>
                    <li>
                      <strong className="text-white font-mono block text-[10px] uppercase tracking-wider font-bold">2. Floating Canvas vs Fused Suit:</strong>
                      A structural analysis of how natural dry-cleaning and wear degrades synthetic suit glue.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sitemap Metadata Table */}
              <div className="space-y-3">
                <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#F5F5F4]/60 border-b border-[#F5F5F4]/10 pb-2 font-bold">
                  Production SEO Tag Hierarchy
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px] font-mono border-collapse">
                    <thead>
                      <tr className="bg-[#111111] text-[#F5F5F4]/80">
                        <th className="p-3.5 border border-[#F5F5F4]/10 text-[9px] uppercase tracking-wider">Page</th>
                        <th className="p-3.5 border border-[#F5F5F4]/10 text-[9px] uppercase tracking-wider">Target title tag</th>
                        <th className="p-3.5 border border-[#F5F5F4]/10 text-[9px] uppercase tracking-wider">Meta description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(SEO_METADATA).map(([pageId, meta]) => (
                        <tr key={pageId} className="hover:bg-[#111111]/30">
                          <td className="p-3.5 border border-[#F5F5F4]/10 text-white font-bold">/{meta.slug}</td>
                          <td className="p-3.5 border border-[#F5F5F4]/10 text-[#F5F5F4]/80">{meta.title}</td>
                          <td className="p-3.5 border border-[#F5F5F4]/10 text-[#F5F5F4]/55 leading-relaxed font-light">{meta.metaDesc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Local SEO Action Plan */}
              <div className="space-y-3 bg-[#111111] p-5 border border-[#F5F5F4]/10">
                <h4 className="font-sans text-[10px] uppercase tracking-widest text-white font-bold">
                  GMB &amp; Local SEO Action Checklist
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-mono text-[#F5F5F4]/60 pt-2">
                  {LOCAL_SEO_CHECKLIST.map((task, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-white font-bold">{idx+1}.</span>
                      <p className="font-sans font-light leading-relaxed">{task}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CRO AUDIT */}
          {activeTab === "cro" && (
            <div className="space-y-6">
              {/* CRO principles evaluation */}
              <div className="space-y-3">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                  CRO Principles Audit (Aurelius Custom Review)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CRO_AUDIT_PRINCIPLES.map((audit, idx) => (
                    <div key={idx} className="bg-[#111111] p-4 border border-[#F5F5F4]/10 rounded-none text-xs">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-sans font-bold text-white uppercase tracking-wider text-[10px]">{audit.principle}</span>
                        <span className="font-mono text-[9px] text-white border border-[#F5F5F4]/10 px-2 py-0.5 whitespace-nowrap bg-white/5">
                          Score: {audit.score}/5
                        </span>
                      </div>
                      <p className="font-sans text-[#F5F5F4]/60 leading-relaxed font-light">{audit.action}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AB testing roadmap */}
              <div className="space-y-3">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase border-b border-[#F5F5F4]/10 pb-2">
                  A/B Testing Experiments Roadmap
                </h3>
                <div className="space-y-4 text-xs font-mono">
                  {AB_TESTS.map((test, index) => (
                    <div key={index} className="bg-[#111111] p-4.5 border border-[#F5F5F4]/10 rounded-none">
                      <p className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-[10px]">
                        <span>Test #{index + 1}: Hypothesis Validation</span>
                      </p>
                      <p className="text-[#F5F5F4]/60 mt-2 italic text-[11px] font-sans font-light leading-relaxed">
                        &ldquo;{test.hypothesis}&rdquo;
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t border-[#F5F5F4]/10 text-[10px]">
                        <div>
                          <strong className="text-rose-400">Control Class:</strong> {test.control}
                        </div>
                        <div>
                          <strong className="text-emerald-400">Variant Class:</strong> {test.variant}
                        </div>
                      </div>
                      <p className="text-[#F5F5F4]/55 text-[10px] mt-2.5">
                        <strong>Expected Outcome Indicator:</strong> +{test.lift} improvement (Target Sample Size: {test.sample})
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: JSON-LD MARKUP */}
          {activeTab === "schema" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-[#F5F5F4]/10 pb-2">
                <h3 className="font-sans text-xs font-bold tracking-widest text-[#F5F5F4] uppercase">
                  W3C Compliance JSON-LD Schema
                </h3>
                <button
                  id="copy-schema-btn"
                  onClick={() => handleCopy(schemaJsonLd, "schema")}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#111111] text-[#F5F5F4]/70 border border-[#F5F5F4]/10 rounded-none font-mono text-[10px] hover:bg-[#F5F5F4] hover:text-[#0A0A0A] hover:border-transparent transition-colors cursor-pointer uppercase tracking-wider"
                >
                  {copiedState === "schema" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                  {copiedState === "schema" ? "Copied" : "Copy Code"}
                </button>
              </div>
              <p className="text-xs text-[#F5F5F4]/60 leading-relaxed font-sans mb-2 font-light">
                This schema packages and distributes geographic coordinates, service ranges, booking hour indicators, and currency parameters straight to web crawling engines, asserting direct regional authority in local search queries.
              </p>
              <pre className="p-4 bg-[#111111] border border-[#F5F5F4]/10 text-[#F5F5F4]/80 font-mono text-[10px] rounded-none overflow-x-auto max-h-[40vh]">
                {schemaJsonLd}
              </pre>
            </div>
          )}

        </div>

        {/* Action Bottom */}
        <div className="p-6 border-t border-[#F5F5F4]/10 bg-[#111111] text-center flex justify-end">
          <button
            id="strategy-spec-dismiss-btn"
            onClick={onClose}
            className="border border-[#F5F5F4]/10 hover:border-[#F5F5F4]/30 hover:bg-[#111111]/40 text-[#F5F5F4]/60 hover:text-white px-5 py-2.5 text-[10px] font-mono uppercase tracking-widest transition-colors cursor-pointer rounded-none"
          >
            Collapse Spec Drawer
          </button>
        </div>

      </div>
    </div>
  );
}
