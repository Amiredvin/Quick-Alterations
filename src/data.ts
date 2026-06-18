import { ServiceItem, TestimonialItem, FAQItem, SEOData } from "./types";

export const BRAND_POSITIONING = {
  statement: "We craft immaculate made-to-measure tailoring and bespoke menswear for the modern professional and occasion dresser. By combining classic heritage cutting styles with clean, contemporary silhouettes, we provide an unparalleled fit that builds unshakeable confidence.",
  elevator: "Aurelius Tailors delivers exceptional made-to-measure suits, shirts, and alterations for professionals aged 28-55 in London. Our precision measuring process guarantees an off-the-rack look will never satisfy you again.",
};

export const TARGET_CUSTOMER = {
  demographics: "Professionals, lawyers, executives, and groom/occasion dressers aged 28-55.",
  motivations: "The desire to look incredibly confident, establish commanding executive presence, and feel comfortable in a second skin for weddings or high-stakes corporate settings.",
  painPoints: "Sleeves too long/short, trousers restrictive, off-the-rack fabric degradation, low-quality synthetic blends, and cold, impersonal retail experiences.",
  dreamOutcome: "A meticulously styled wardrobe that fits their unique posture perfectly, commands respect effortlessly, and stands the test of decades.",
};

export const VALUE_PROPOSITION = "Our 32-point physical measurement system paired with hand-curated Italian and British fabrics ensures your garments map perfectly to your skeletal structure, delivering a silhouette that off-the-rack brands cannot physically replicate.";

export const PERSONALITY_TRAITS = [
  {
    trait: "Meticulous & Exact",
    desc: "We live in the fractions of a millimeter, obsessing over collar rolls, sleeve drops, and pocket alignment.",
  },
  {
    trait: "Understated Luxury",
    desc: "No loud logos or flashiness; we represent quiet confidence, structural perfection, and heritage materials.",
  },
  {
    trait: "Empathetic & Collaborative",
    desc: "We don't dictate what looks good; we partner with you to align fabric drape with your personal lifestyle.",
  },
];

export const TONE_OF_VOICE_GUIDE = {
  style: "Refined, assured, and educational. We speak with the quiet authority of a master craftsman assisting an equal partner.",
  vocabularyToUse: ["Artisanal drape", "Heritage fabrics", "Immaculate silhouette", "Bespoke pattern", "Hand-basted chest canvas", "Skeletal mapping"],
  vocabularyToAvoid: ["Cheap deal", "Discount suit", "Trendy outfit", "Trendy gears", "Budget tailoring", "Fast-fashion styles"],
};

export const COMPETITORS = [
  {
    name: "Generic High-Street Suiting Chains",
    weakness: "Fused waistbands, cheap synthetic fabrics that shine on cameras, generic boxy cuts, and lack of real customization.",
    ourDifferentiator: "Our patterns are draft-constructed for your specific posture, using pure-wool, cashmere, and linen fibers from prestige European mills.",
  },
  {
    name: "Purely Automated Online Custom Tailors",
    weakness: "Rely on basic algorithms or mobile camera scans which fail to account for sloping shoulders, muscular chests, or asymmetric postures.",
    ourDifferentiator: "A real physical tailor measures and checks you during key fitting stages, guaranteeing a true three-dimensional anatomical fit.",
  },
  {
    name: "Old-Guard Master Savile Row Tailors",
    weakness: "Incredibly expensive (custom suits start at £5,000+), intimidating booking thresholds, and multi-month completion schedules.",
    ourDifferentiator: "Our made-to-measure line begins at £800, providing 90% of the ultra-bespoke structure and materials with a modern, fast turnaround of 4 weeks.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "made-to-measure",
    name: "Made-to-Measure Suits",
    subtitle: "The Ultimate Silhouette",
    price: 800,
    priceJustification: "We craft a master bespoke pattern based on 32 body measurements and posture angles, utilizing pure merino wools that hold sharp drapes for decades.",
    included: [
      "Master pattern draft tailored to your precise physical asymmetries",
      "Choice of 400+ luxury wools from Scabal, Loro Piana, and Canonico",
      "Full internal horsehair chest-canvas structure that molds to your chest over time",
      "Two custom fitting stages with master tailor to refine shoulders & sleeves",
    ],
    microCTA: "Inquire for Your Silhouette",
    objection: "Worried about the timeline? Most garments are ready in 4 weeks, and we offer a 14-day express fast-track service.",
    deliveryWeeks: 4,
  },
  {
    id: "bespoke-shirts",
    name: "Bespoke Dress Shirts",
    subtitle: "The Second Skin",
    price: 180,
    priceJustification: "Crafted out of certified Egyptian Giza extra-long staple cotton that stays incredibly crisp, cooling, and exceptionally soft against your chest.",
    included: [
      "Individually hand-aligned collar, yoke, and point-to-point cuffs",
      "Giza 100% long-staple compact cotton weave with high thread density",
      "Monogram stitching, standard mother-of-pearl buttons, and split back-yoke",
      "Collar angle consultation to match your neck and facial jaw profile",
    ],
    microCTA: "Design Your Collar Profile",
    objection: "Unsure of the collar shape? We consult during your fit to match your face structure perfectly.",
    deliveryWeeks: 3,
  },
  {
    id: "wedding-suits",
    name: "Wedding & Occasion Suits",
    subtitle: "The Legacy Occasion",
    price: 1400,
    priceJustification: "A high-end wedding tuxedo or lounge suit with premium silk-blend structural lapels, specialized linings, and personal styling packages for your big moment.",
    included: [
      "Premium occasion-specific lining selection and hidden custom embroidery",
      "Groom style consultation covering lapels, buttons, single/double breasts",
      "Coordinated fit checks for bridal groupings or groomsmen patterns",
      "Complimentary steam pressing 48 hours before the wedding ceremony",
    ],
    microCTA: "Secure Wedding Date Consult",
    objection: "Worried about fluctuating weight before the wedding? Enjoy a dedicated weight adjustment fit 7 days before your ceremony.",
    deliveryWeeks: 5,
  },
  {
    id: "alterations",
    name: "Alterations & Structural Repairs",
    subtitle: "The Restored Heritage",
    price: 30,
    priceJustification: "Breathe new life into existing fine tailoring, restructuring jackets or trousers to create modern, clean silhouettes.",
    included: [
      "Precise jacket waist darting and sleeve-length crown adjustments",
      "Trousers waist widening or contour tapering down to the ankles",
      "Vintage heirloom repair using historical visual color-matching threads",
      "Free physical assessment of any brand's structural alterations viability",
    ],
    microCTA: "Refresh Your Fit Today",
    objection: "Wondering if an existing suit can be salvaged? Bring it to our shop for a zero-cost structural assessment.",
    deliveryWeeks: 1,
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "The Consultation & Measurement",
    desc: "Over premium espresso, we map 32 skeletal points, evaluate your natural shoulder incline, and select from premium British & Italian linens or wools.",
    icon: "Ruler",
  },
  {
    step: 2,
    title: "Drafting & Hand-Basting",
    desc: "Your pattern is drawn individually and hand-cut. We assemble a structural prototype using cotton-muslin fabric so we can fine-tune your postural shape.",
    icon: "Scissors",
  },
  {
    step: 3,
    title: "The Final Fitting & Delivery",
    desc: "Your actual luxurious wool garment is hand-stitched together with internal horsehair canvasing. You try it on for final fine-tuning, then take it home.",
    icon: "Shirt",
  },
];

export const GALLERY = [
  {
    id: "g1",
    title: "The Charcoal Flannel Double-Breasted",
    desc: "A bold corporate power suit, complete with wide peak lapels and Loro Piana flannel wool drape.",
    image: "charcoal_ flannel_jacket",
    tag: "Business",
  },
  {
    id: "g2",
    title: "The Alabaster Linen unstructured Jacket",
    desc: "Refined Mediterranean warmth. Ideal for beach weddings and summer casual cocktail hours.",
    image: "alabaster_linen_jacket",
    tag: "Occasion",
  },
  {
    id: "g3",
    title: "The Midnight Tuxedo with Grosgrain Details",
    desc: "Bespoke peak silk lapels styled with mother-of-pearl stud closures for black-tie elegance.",
    image: "midnight_tuxedo_gala",
    tag: "Wedding",
  },
  {
    id: "g4",
    title: "The Emerald Velvet Dinner Jacket",
    desc: "Exotic evening jacket tailored with deep British velvet and quilted silk internal lining.",
    image: "emerald_velvet_jacket",
    tag: "Occasion",
  },
  {
    id: "g5",
    title: "The Navy Pinpoint 3-Piece Executive",
    desc: "Classic three-piece structured set featuring dual rear-vent openings and bespoke monogrammed stitching.",
    image: "navy_pinpoint_executive",
    tag: "Business",
  },
  {
    id: "g6",
    title: "The Champagne Herringbone Outercoat",
    desc: "Heavyweight seasonal custom overcoat woven out of 10% cashmere and 90% virgin British wool.",
    image: "champagne_herringbone_coat",
    tag: "Heritage",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote: "I ordered my wedding suit from Aurelius. Their attention to dynamic fitting ensured I felt extremely comfortable dancing, and the Scabal fabric looked stunning under variable reception lighting.",
    author: "Douglas Vance",
    role: "Senior Director at Goldman",
    occasion: "Bespoke Bridal Suit",
    rating: 5,
  },
  {
    id: "t2",
    quote: "For years I bought premium high-street suits and spent hundreds modifying them. After trying Aurelius's Made-to-measure, the raw confidence of a custom postural sleeve drape is unmatched.",
    author: "Julian Thorne",
    role: "Equity Barrister",
    occasion: "Charcoal Double-Breasted Masterpiece",
    rating: 5,
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "How long does a made-to-measure suit take to construct?",
    answer: "Typically, from the first initial measurement to taking the completed suit home safely takes 4 weeks. This includes the initial canvas testing and a mid-point structural correction fitting. We do offer a 14-day express fast-track service for a 15% rush surcharge.",
    category: "process",
  },
  {
    id: "faq2",
    question: "Do you accommodate bodyweight changes close to events?",
    answer: "Yes, this is an Aurelius promise. We schedule our occasion fittings strategically, and perform a final micro-adjustment review 7 days prior to any major service event (like weddings) to guarantee absolute physical perfection.",
    category: "general",
  },
  {
    id: "faq3",
    question: "Where do you source your fabrics and materials?",
    answer: "All Sarto & Aurelius fabrics are sourced from historic European master weaving mills, primarily luxury wools from Biella (Italy) such as Vitale Barberis Canonico and Loro Piana, and robust English patterns from Scabal or Dormeuil.",
    category: "fabrics",
  },
  {
    id: "faq4",
    question: "Is there a minimum price premium for alterations?",
    answer: "Our targeted repair and alteration services start at £30 for basic trouser taperings or hem adjustment. We provide a full, zero-cost structural assessment of any jacket, regardless of visual brand, to confirm structure before work begins.",
    category: "pricing",
  },
];

export const COMPARISON_TABLE = {
  headers: ["Feature / Metric", "Standard Off-the-Rack", "Alterations Only", "Aurelius Made-to-Measure"],
  rows: [
    ["Measuring Protocol", "Basic chest number sizing", "Alters only existing ready seams", "32-point custom skeletal posture mapping"],
    ["Fabric Origin", "Synthetics & wool blends (polyester)", "Whatever fabric the original suit is made of", "100% fine wools from Scabal, Loro Piana, Vitale"],
    ["Shoulder Fitting", "Unstructured shoulder, rigid padding", "Near impossible to alter correctly", "Constructed to match your personal shoulder slant"],
    ["Canvasing Structure", "Fused synthetic glue (delaminates in dry clean)", "Fixed template glue", "Natural horsehair floating canvas (molds to body shape)"],
    ["Longevity Guarantee", "Usually breaks down or shines in 1-2 years", "Subject to original garment wear", "Lifetime seams adjustments + premium durability"],
  ],
};

export const SEO_METADATA: { [key: string]: SEOData } = {
  home: {
    title: "Aurelius Tailors | Bespoke & Made-to-Measure Suits London",
    metaDesc: "Discover immaculate made-to-measure suits, custom shirts & alterations in London. Hand-basted horsehair chest canvases & 32-point postural fit. Book your fit.",
    h1: "IMPECCABLE POSTURAL FIT. ENDURING CONFIDENCE.",
    slug: "",
  },
  services: {
    title: "Bespoke Suit & Shirt Services Tiers | Aurelius Tailors",
    metaDesc: "Explore our premium made-to-measure suiting options from £800, Egyptian cotton custom shirts from £180, wedding styling & alterations packages.",
    h1: "COMMISSIONED MENSWEAR SERVICES",
    slug: "services",
  },
  process: {
    title: "Skeletal Posture Mapping & Tailoring Process | Aurelius",
    metaDesc: "From initial high-level 32-point measurement and Italian fabric sourcing to hand-basted fitting and final adjustments. Our 3-stage legacy technique.",
    h1: "THE ARCHITECTURE OF A SUIT",
    slug: "our-process",
  },
  gallery: {
    title: "Editorial Custom Suits & Portfolio Gallery | Aurelius",
    metaDesc: "Scroll our latest commissioned double-breasted suits, lightweight alabaster linen summer jackets, wedding tuxedos, and cashmere overcoats.",
    h1: "COMMISSIONED EDITORIAL GALLERY",
    slug: "gallery",
  },
  about: {
    title: "Masters of Bespoke Craft & Tailoring Heritage | Aurelius",
    metaDesc: "Our pedigree. Meet the master tailors keeping floating canvased tailoringalive. Discover our fabric partnerships in Loro Piana & Scabal mills.",
    h1: "HERITAGE, SHAPED TO THE BODY",
    slug: "about",
  },
  testimonials: {
    title: "Customer Success Stories & Suiting Reviews | Aurelius",
    metaDesc: "Read verified reviews from barristers, equity executives, and grooms. See why a customized 32-point posture draft beats off-the-rack brands.",
    h1: "TESTIMONIALS OF BESPOKE CONFIDENCE",
    slug: "testimonials",
  },
  faq: {
    title: "Taylor Pricing, Fabrics & Timing Questions FAQ | Aurelius",
    metaDesc: "Aurelius FAQs: Sizing timing, fabric sourcing, post-wedding alterations, weight shifts and custom styling appointment expectations answered.",
    h1: "BESPOKE INQUIRIES & DETAILS FAQ",
    slug: "faq",
  },
  contact: {
    title: "Book Master Fitting Consultation London | Aurelius Tailors",
    metaDesc: "Schedule your luxury custom measuring assembly over premium espresso. Choose your preferred service tier and select available hours in London.",
    h1: "COMMISSION YOUR PATTERN",
    slug: "book-appointment",
  },
};

export const LOCAL_SEO_CHECKLIST = [
  "Complete 100% Google Business Profile with location, phone, and hours.",
  "Embed customized structured LocalBusiness JSON-LD on the page footer or head.",
  "Cultivate 5-star Google Reviews specifically mentioning 'Made-to-measure suits' and 'London Tailor'.",
  "Target citations in high-authority local fashion directories and tailoring listings.",
  "Write highly intentful geo-targeted metadata tags referencing neighborhoods like Savile Row and Mayfair.",
  "Add high-quality geotagged photo files of the storefront and luxury workshop interior.",
  "Configure Apple Maps, Bing Places, and Yelp locations with precise matching address details.",
  "Produce localized content covering seasonal fabric care appropriate for the regional climate.",
  "Establish inbound backlinks from wedding planners, luxury hotels, and local executive networks.",
  "Optimize mobile-first booking speed because 70% of local tailoring searches happen on mobile.",
];

export const CRO_AUDIT_PRINCIPLES = [
  {
    principle: "Clarity",
    score: 5,
    action: "Value proposition immediately positions Aurelius vs off-the-rack using real physical millimeter posture measuring hook.",
  },
  {
    principle: "Relevance",
    score: 5,
    action: "Matches search intent for both grooming/wedding dressers and corporate executives with clear category splits.",
  },
  {
    principle: "Trust",
    score: 5,
    action: "Social proof in the hero ('Trusted by 1,200+ professionals'), prominent reviews with real occasion names (Equity Barrister, etc.).",
  },
  {
    principle: "Friction",
    score: 4.5,
    action: "Pre-empts concerns about timeline and pricing tiers directly inside service listings ('Most shirts ready in 3 weeks').",
  },
  {
    principle: "Motivation",
    score: 5,
    action: "Uses aspirational language stressing confidence, physical posture corrections, and lasting heirloom quality.",
  },
  {
    principle: "Urgency",
    score: 4,
    action: "Includes notification on the booking modal alerting users of current active fabric seasonal demand constraints.",
  },
  {
    principle: "CTA Strength",
    score: 5,
    action: "Highly visual buttons utilizing 'Gold Accent' color and action verbs specifically custom to services (e.g. 'Inquire for Your Silhouette').",
  },
];

export const AB_TESTS = [
  {
    hypothesis: "If we replace general CTA button labels with highly dynamic personalized labels, then conversions will rise by 12% because it triggers specific user outcome visualization.",
    control: "'Book Appointment' as the standard hero CTA label.",
    variant: "'Commission Your Pattern' or 'Secure Fitting Session' with sub-info.",
    metric: "Booking initiation click rate.",
    lift: "9% - 15% improvement.",
    sample: "2,400 sessions per path.",
  },
  {
    hypothesis: "If we place floating reviews closer to service price tags, then price resistance drop-offs will decrease by 8% due to immediate value grounding.",
    control: "Reviews placed exclusively at the base of page.",
    variant: "Inline quoted review directly beneath 'Made-to-measure £800' card.",
    metric: "Service CTA conversion rate.",
    lift: "5% - 10% improvement.",
    sample: "1,800 sessions per tier.",
  },
];
