import {
  GraduationCap,
  BarChart3,
  Briefcase,
  Ship,
  Megaphone,
  Wheat,
  Globe2,
  Users,
  Award,
  ShieldCheck,
  Layers,
  Network,
  type LucideIcon,
} from "lucide-react";

export type Division = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  services: string[];
  href: string;
};

export const DIVISIONS: Division[] = [
  {
    slug: "academy",
    name: "ORCEA International Academy",
    short: "Academy",
    tagline: "Professional Import Export training, online & offline.",
    description:
      "Industry-led programs that turn students, professionals and entrepreneurs into globally certified export-import operators.",
    icon: GraduationCap,
    href: "/academy",
    services: [
      "Import Export Courses",
      "Export Documentation Training",
      "International Trade Training",
      "Export Business Setup Training",
      "Agriculture Export Programs",
      "Corporate Workshops",
      "One-to-One Mentorship",
    ],
  },
  {
    slug: "trade-intelligence",
    name: "ORCEA Trade Intelligence",
    short: "Trade Intelligence",
    tagline: "Global market research & trade data solutions.",
    description:
      "Verified shipment data, buyer discovery and competitor intelligence across 80+ countries — the signal exporters need to move first.",
    icon: BarChart3,
    href: "/trade-intelligence",
    services: [
      "Export Import Data",
      "Buyer Database",
      "Competitor Analysis",
      "Market Research",
      "Trade Reports",
      "Industry Intelligence",
    ],
  },
  {
    slug: "consulting",
    name: "ORCEA Global Consulting",
    short: "Global Consulting",
    tagline: "International business consulting for ambitious brands.",
    description:
      "End-to-end advisory across market entry, licensing, documentation and overseas expansion — calibrated to your category.",
    icon: Briefcase,
    href: "/consulting",
    services: [
      "Export Consulting",
      "Market Entry Strategy",
      "Business Registration Support",
      "Export Documentation Guidance",
      "International Expansion Consulting",
    ],
  },
  {
    slug: "logistics",
    name: "ORCEA Logistics Solutions",
    short: "Logistics",
    tagline: "Global logistics & supply chain, door-to-door.",
    description:
      "Sea, air and customs handled by one accountable team — predictable lead times, full-cycle visibility, freight that lands.",
    icon: Ship,
    href: "/logistics",
    services: [
      "Sea Freight",
      "Air Freight",
      "Customs Clearance",
      "Warehousing",
      "Cargo Management",
      "International Shipping",
    ],
  },
  {
    slug: "digital",
    name: "ORCEA Digital Marketing",
    short: "Digital Marketing",
    tagline: "Business growth & digital marketing agency.",
    description:
      "Websites, performance media and SEO engineered to put your export brand in front of qualified international buyers.",
    icon: Megaphone,
    href: "/digital-marketing",
    services: [
      "Website Development",
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Social Media Marketing",
      "Lead Generation",
    ],
  },
  {
    slug: "exports",
    name: "ORCEA Export Import Division",
    short: "Export Import",
    tagline: "Export of agricultural & industrial products.",
    description:
      "Direct-from-source exporters of spices, pulses, grains, fresh produce, dehydrated foods and oil seeds to 50+ countries.",
    icon: Wheat,
    href: "/exports",
    services: [
      "Spices",
      "Pulses",
      "Rice",
      "Wheat",
      "Fresh Vegetables",
      "Fruits",
      "Dehydrated Products",
      "Oil Seeds",
    ],
  },
];

export const WHY_CHOOSE = [
  { icon: Globe2, title: "Global Expertise", body: "Operating playbooks built across 50+ countries and 30+ industries." },
  { icon: Award, title: "Industry Experience", body: "A decade of trade, education and consulting delivered at enterprise standard." },
  { icon: Users, title: "Professional Team", body: "Certified consultants, trainers and freight operators under one roof." },
  { icon: Layers, title: "End-to-End Solutions", body: "From classroom to customs to commercial — six divisions, one accountable partner." },
  { icon: ShieldCheck, title: "Trusted Partner", body: "Audit-ready documentation and compliance for every shipment and client engagement." },
  { icon: Network, title: "International Reach", body: "Buyer networks, agents and logistics nodes across the Americas, EU, GCC and APAC." },
];

export const STATS = [
  { value: 1000, suffix: "+", label: "Students Trained" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 100, suffix: "+", label: "Consulting Clients" },
  { value: 50, suffix: "+", label: "Countries Served" },
  { value: 10, suffix: "+", label: "Years of Experience" },
];

export const COUNTRIES = [
  "United States", "United Kingdom", "United Arab Emirates", "Germany",
  "Australia", "Canada", "Singapore", "Saudi Arabia",
];

export const TESTIMONIALS = [
  {
    name: "Rajiv Mehta",
    role: "Founder, Mehta Exports",
    quote:
      "ORCEA took us from zero to our first container in four months. The training, the docs, the buyer intel — every layer was thought through.",
  },
  {
    name: "Sara Al Mansoori",
    role: "Procurement Lead, GCC Foods",
    quote:
      "Our most reliable origin partner. Lead times are honest, quality is consistent, and the paperwork lands before the ship does.",
  },
  {
    name: "Daniel Hofmann",
    role: "Director, Hofmann Trading GmbH",
    quote:
      "Trade Intelligence reports paid for themselves on the first deal. We now use ORCEA for every market entry workstream in APAC.",
  },
];

export const COURSES = [
  { name: "Import Export Beginner Program", duration: "8 weeks", level: "Beginner", price: "Live + Recorded" },
  { name: "Advanced Export Program", duration: "12 weeks", level: "Intermediate", price: "Live + Mentorship" },
  { name: "Agriculture Export Program", duration: "10 weeks", level: "Specialised", price: "Live + Case Studies" },
  { name: "Documentation Mastery", duration: "4 weeks", level: "All Levels", price: "Self-Paced" },
  { name: "Global Trade Strategy", duration: "6 weeks", level: "Executive", price: "Cohort Based" },
  { name: "One-to-One Mentorship", duration: "Custom", level: "Founders", price: "By Application" },
];

export const PRODUCTS = [
  { slug: "spices", name: "Indian Spices", category: "Spices",
    packaging: "5kg / 25kg jute · retail packs available",
    markets: "USA · UAE · UK · Saudi Arabia · Germany",
    description: "Single-origin turmeric, chili, coriander, cumin and blended masalas, milled to international purity standards." },
  { slug: "rice", name: "Basmati & Non-Basmati Rice", category: "Grains",
    packaging: "5kg · 25kg · 50kg PP / jute",
    markets: "GCC · EU · Africa · Southeast Asia",
    description: "1121, 1509 and Sona Masoori rice — steam, raw and parboiled grades aged for export." },
  { slug: "wheat", name: "Indian Wheat", category: "Grains",
    packaging: "25kg · 50kg PP bags",
    markets: "Middle East · Africa · Bangladesh",
    description: "Hard and soft wheat varieties sorted, fumigated and shipped with full phyto documentation." },
  { slug: "pulses", name: "Lentils & Pulses", category: "Pulses",
    packaging: "25kg · 50kg PP bags",
    markets: "EU · UK · Middle East · Africa",
    description: "Chana, toor, moong, urad and masoor — machine cleaned and color sorted for premium grades." },
  { slug: "fruits", name: "Fresh Fruits", category: "Fresh Produce",
    packaging: "Telescopic cartons with VFC palletisation",
    markets: "GCC · EU · Far East",
    description: "Mangoes, pomegranates, grapes and bananas — pre-cooled, reefer-shipped to retail-ready spec." },
  { slug: "vegetables", name: "Fresh Vegetables", category: "Fresh Produce",
    packaging: "5kg / 10kg corrugated boxes",
    markets: "GCC · UK · Maldives",
    description: "Onions, garlic, ginger and green chillies sourced from FPO clusters across Maharashtra & Gujarat." },
  { slug: "dehydrated", name: "Dehydrated Products", category: "Processed",
    packaging: "10kg / 20kg multi-layer bags",
    markets: "EU · USA · APAC food manufacturers",
    description: "Dehydrated onion, garlic, tomato and vegetable flakes / powders, ISO and HACCP compliant." },
  { slug: "oilseeds", name: "Oil Seeds", category: "Oilseeds",
    packaging: "25kg · 50kg PP bags · bulk containers",
    markets: "China · EU · Southeast Asia",
    description: "Sesame, groundnut, mustard, niger and castor seeds graded for crushing and confectionery use." },
];

export const BLOG_POSTS = [
  { slug: "starting-export-business-2026", title: "Starting Your Export Business in 2026: A Founder's Playbook",
    category: "Business Growth", date: "Jun 18, 2026", excerpt:
    "What's changed in incentives, documentation and buyer behavior — and the 7-step path from IEC code to first shipment." },
  { slug: "agri-export-corridors", title: "India's Five Agri-Export Corridors You Should Watch",
    category: "Export News", date: "Jun 11, 2026", excerpt:
    "Where supply, infrastructure and policy are aligning to create the next wave of agricultural export opportunities." },
  { slug: "sea-vs-air-freight", title: "Sea vs Air Freight: A 2026 Cost & Lead-Time Breakdown",
    category: "Logistics", date: "May 28, 2026", excerpt:
    "Real lane data from our operations team to help you pick the right mode for the right cargo." },
  { slug: "google-ads-for-exporters", title: "Google Ads That Actually Convert International Buyers",
    category: "Digital Marketing", date: "May 14, 2026", excerpt:
    "Keyword strategy, landing-page anatomy and the conversion events that move enterprise procurement." },
  { slug: "buyer-database-due-diligence", title: "Buyer Database Due Diligence: A Five-Minute Checklist",
    category: "Trade Updates", date: "Apr 30, 2026", excerpt:
    "How to validate any overseas buyer before you ship — KYC signals, customs trail, and red flags." },
  { slug: "spice-export-quality", title: "Quality Standards That Win Spice Contracts in the EU",
    category: "Trade Updates", date: "Apr 16, 2026", excerpt:
    "MRL, aflatoxin and traceability standards that separate qualified exporters from the rest of the market." },
];

export const FAQS = [
  { q: "Who is ORCEA Group built for?",
    a: "Exporters, importers, manufacturers, founders and professionals who want a single accountable partner across training, intelligence, consulting, logistics, marketing and direct trade." },
  { q: "Can I work with just one division?",
    a: "Absolutely. Most clients begin with one division — typically Academy, Consulting or Logistics — and expand as their international operations grow." },
  { q: "Do you serve clients outside India?",
    a: "Yes. We work with importers, buyers and partners across the USA, UK, EU, GCC, Africa and APAC, with consulting and intelligence delivered remotely or on-site." },
  { q: "How do your courses combine online and offline learning?",
    a: "Live cohort classes, lifetime access to recorded sessions, downloadable study material, real export case work and one-to-one mentorship windows." },
  { q: "What payment methods do you accept?",
    a: "Bank transfer, UPI, international wire (USD / EUR / GBP / AED) and major cards for course payments. Trade contracts settle on LC, TT or as negotiated." },
];
