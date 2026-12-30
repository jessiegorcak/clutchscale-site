/**
 * Portfolio gallery data for the "Featured Work" section on clutchscale.com.
 *
 * To add a new demo (e.g. trucking/logistics, luxury real estate, fitness studio):
 *   1. Drop a 1280px-wide WebP thumbnail in /public/work/portfolio/<id>.webp
 *   2. Optionally add muted hover loops at /public/work/portfolio/preview/<id>.mp4 and .webm
 *   3. Append one entry to PORTFOLIO_DEMOS below. Order = display order.
 *      Set `sector` to one of PORTFOLIO_INDUSTRIES so the industry chips pick it up.
 * Set `flagship: true` on exactly one entry to make it the large hero card.
 */

export const PORTFOLIO_INDUSTRIES = [
  "Trucking & Logistics",
  "Real Estate",
  "Fitness",
  "Home Services",
  "3D Commerce",
  "Agency",
  "Hospitality",
  "Automotive",
] as const;

export type PortfolioIndustry = (typeof PORTFOLIO_INDUSTRIES)[number];

export interface PortfolioDemo {
  id: string;
  name: string;
  industry: string;
  url: string;
  thumbnail: string;
  thumbnailAlt: string;
  preview?: { mp4: string; webm: string };
  summary: string;
  tags: string[];
  /** Industry used by the filter chips. */
  sector: PortfolioIndustry;
  /** Capability labels shown above the card title. */
  categories: string[];
  flagship?: boolean;
  badge?: string;
  specs?: [string, string][];
}

const preview = (id: string) => ({
  mp4: `/work/portfolio/preview/${id}.mp4`,
  webm: `/work/portfolio/preview/${id}.webm`,
});

const ALL_PORTFOLIO_DEMOS: PortfolioDemo[] = [
  {
    id: "cypress-residence",
    name: "The Cypress Residence — Cinematic Property Walkthrough",
    industry: "Luxury Real Estate · West Vancouver",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/property-walkthrough",
    thumbnail: "/work/portfolio/cypress-residence-20261229.webp",
    thumbnailAlt: "The Cypress Residence cinematic property walkthrough showing an aerial view of a modern cedar and glass home among evergreens",
    preview: preview("cypress-residence-20261229"),
    summary:
      "A luxury real estate listing that opens with an aerial drone approach through the front pivot door into the foyer. Explore each room with drag-to-look views, navigate the walk-in floor plan, step out to the backyard pool terrace and request a private showing.",
    tags: ["Aerial Drone Fly-In", "Room-by-Room Walkthrough", "Interactive Floor Plan", "Private Showing Requests"],
    sector: "Real Estate",
    categories: ["Scroll Cinematics", "Booking & Backend"],
    flagship: true,
    badge: "FEATURED CINEMATIC WALKTHROUGH",
    specs: [
      ["Arrival", "Aerial drone fly-in through the front door"],
      ["Explore", "Interactive rooms and walk-in floor plan"],
      ["Contact", "Private showing requests"],
    ],
  },
  {
    id: "pacific-peak",
    name: "Pacific Peak — Photoreal Flagship & Scroll Cutaway",
    industry: "HVAC & Plumbing · Metro Vancouver",
    url: "https://pacific-peak-web-production.up.railway.app",
    thumbnail: "/work/pacific-peak-v4.webp",
    thumbnailAlt: "Pacific Peak HVAC & Plumbing flagship — warm golden-hour West Coast cedar residence with 4-way time-of-day lighting",
    preview: preview("pacific-peak"),
    summary:
      "A 7-page luxury HVAC & plumbing flagship featuring a full-bleed twilight architectural hero, a 97-frame Apple-style scroll-scrubbed inverter heat pump cutaway, an interactive 5-zone Home Comfort Explorer, a dark topographic Metro Vancouver dispatch map, and live Stripe-backed online booking.",
    tags: ["97-Frame Scroll Cutaway", "Home Comfort Explorer", "Topographic Dispatch", "95/100 Mobile Lighthouse", "Live Booking & CRM"],
    sector: "Home Services",
    categories: ["Scroll Cinematics", "Booking & Backend"],
    flagship: true,
    badge: "FLAGSHIP v4 PRODUCTION BUILD",
    specs: [
      ["Hardware Stage", "97-frame WebP scroll cutaway"],
      ["Lighthouse Score", "95 Mobile · 100 Desktop"],
      ["Conversion UX", "Live booking, rebates & 24/7 CRM"],
    ],
  },
  {
    id: "northline-freight",
    name: "Northline Freight — Cross-Border Logistics",
    industry: "Trucking & Logistics · Vancouver",
    url: "https://northline-web-production.up.railway.app",
    thumbnail: "/work/portfolio/northline-freight.webp",
    thumbnailAlt: "Northline Freight hero with a matte black semi on a sunlit snow-capped alpine highway with 4-way time-of-day lighting",
    preview: preview("northline-freight"),
    summary:
      "A cross-border trucking flagship whose hero scrubs a matte black semi from dusk into night on a mountain highway, with a live corridor telemetry map of clickable shipments, a scroll-through 53-foot reefer cutaway, an instant quote calculator that captures leads, a compliance wall and a driver application form.",
    tags: ["Dusk-to-Night Scroll Hero", "Live Corridor Map", "53' Reefer Cutaway", "Instant Quote Calculator"],
    sector: "Trucking & Logistics",
    categories: ["Scroll Cinematics", "Quote & Lead Capture"],
  },
  {
    id: "halden-vale",
    name: "Halden & Vale Residences — Coal Harbour Tower",
    industry: "Luxury Real Estate · Vancouver",
    url: "https://halden-vale-web-production.up.railway.app",
    thumbnail: "/work/portfolio/halden-vale.webp",
    thumbnailAlt: "Halden & Vale Residences bright sunlit coastal morning view of a curved glass tower on Coal Harbour with 4-way time-of-day lighting",
    preview: preview("halden-vale"),
    summary:
      "A luxury tower site with a golden-hour drone fly-in that plays as you scroll, switchable morning and night scenes, a clickable tower whose floor tiers reveal prices and availability, a drag-to-look 360° penthouse tour, clickable floor plans, a BC mortgage and property transfer tax calculator and showing bookings with email confirmation.",
    tags: ["Drone Fly-In Scroll", "Clickable Floor Tiers", "360° Penthouse Tour", "BC Mortgage Calculator"],
    sector: "Real Estate",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "forge-athletic",
    name: "Forge Athletic Club — Private Performance Studio",
    industry: "Fitness Studio · Coaching",
    url: "https://forge-athletic-web-production.up.railway.app",
    thumbnail: "/work/portfolio/forge-athletic-20261229.webp",
    thumbnailAlt: "Forge Athletic Club homepage — Engineered for Forge, with an athlete lifting a barbell in a bright, sunlit studio",
    preview: preview("forge-athletic-20261229"),
    summary:
      "A bright, sunlit fitness studio site with a cinematic deadlift that plays as you scroll, a bronze anatomy model where clicking a muscle opens its program, a pan-around facility tour with clickable equipment, live class booking, a TDEE and macro calculator, coach profiles and membership checkout.",
    tags: ["Cinematic Scroll Hero", "Clickable Anatomy Model", "Facility Tour", "Class Booking & Macros"],
    sector: "Fitness",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "atelier-veron-showroom",
    name: "Atelier Véron — Spatial Showroom",
    industry: "Luxury Retail · 3D Store",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/showroom",
    thumbnail: "/work/portfolio/atelier-veron-showroom.webp",
    thumbnailAlt: "Atelier Véron white Venetian plaster architectural showroom with sneaker, steel watch and headphones on lit shelves",
    preview: preview("atelier-veron-showroom"),
    summary:
      "A real-time 3D retail store with photo-scanned products on lit glass shelves, hover spotlights, click-to-inspect camera moves, finish and colourway swatches, five layout presets and a shopping bag with Stripe checkout.",
    tags: ["Photo-Scanned 3D Products", "Click-to-Inspect", "Colourway Swatches", "5 Layout Presets", "Bag & Stripe Checkout"],
    sector: "3D Commerce",
    categories: ["3D Commerce"],
  },
  {
    id: "maison-velour",
    name: "Maison Vélour — Luxury Commerce",
    industry: "Fashion House · Montreal & Paris",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/luxury-commerce",
    thumbnail: "/work/portfolio/maison-velour.webp",
    thumbnailAlt: "Maison Vélour luxury commerce hero with a model in a colonnade and the headline Nocturne Silhouette",
    preview: preview("maison-velour"),
    summary:
      "A cinematic fashion flagship with a campaign-film hero, a drag-to-rotate 360° product viewer with angle rail and loupe zoom, size selection and bag, plus an editorial lookbook with full-screen lightbox.",
    tags: ["Campaign Film Hero", "360° Product Viewer", "Loupe Zoom", "Size & Bag", "Lookbook Lightbox"],
    sector: "3D Commerce",
    categories: ["3D Commerce", "Scroll Cinematics"],
  },
  {
    id: "nebula-studio",
    name: "Nebula Studio — Creative Agency",
    industry: "Agency · Brand Flagship",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/agency",
    thumbnail: "/work/portfolio/nebula-studio.webp",
    thumbnailAlt: "Nebula Studio agency hero with a glowing gold infinity ribbon dissolving into particles",
    preview: preview("nebula-studio"),
    summary:
      "A scroll-driven agency site where a gold wireframe loop explodes into tens of thousands of GPU particles, morphs into 3D forms, passes behind a frosted glass featured-work carousel and flies through a glowing core and tunnel.",
    tags: ["GPU Particle Morph", "Glass Card Carousel", "Camera Fly-Through", "Liquid Distortion"],
    sector: "Agency",
    categories: ["Agency/Brand", "Scroll Cinematics"],
  },
  {
    id: "kuro-fuoco-restaurant",
    name: "Kuro & Fuoco — Omakase & Wood-Fired Kitchen",
    industry: "Restaurant · Dining",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/restaurant",
    thumbnail: "/work/portfolio/kuro-fuoco-restaurant.webp",
    thumbnailAlt: "Kuro & Fuoco restaurant hero with sushi and sashimi and the headline Fire, Blade & Umami",
    preview: preview("kuro-fuoco-restaurant"),
    summary:
      "A restaurant site with scroll-rotated signature dishes, cursor-reactive 2.5D ingredient parallax, a signature-plate selector, a dough-to-oven exploded assembly slider and an overhead floor map for picking a table.",
    tags: ["Dish Rotation Scrub", "2.5D Parallax", "Exploded Assembly", "Overhead Table Map"],
    sector: "Hospitality",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "obsidian-ceramic",
    name: "Obsidian Ceramic Studio — Paint Correction",
    industry: "Auto Detailing",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/detailing",
    thumbnail: "/work/portfolio/obsidian-ceramic.webp",
    thumbnailAlt: "Obsidian Ceramic Studio hero with a close-up of a glossy black sports car",
    preview: preview("obsidian-ceramic"),
    summary:
      "A detailing studio site with a scroll-driven orbit of the ceramic finish, a before-and-after decontamination wipe, a 30-second booking panel and a studio lead dashboard showing automated SMS confirmations.",
    tags: ["Orbital Gloss Scrub", "Before/After Wipe", "30s Booking Panel", "SMS Lead Dashboard"],
    sector: "Automotive",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "crestline-estates",
    name: "Crestline Estates — Architectural Build",
    industry: "Luxury Real Estate",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/real-estate",
    thumbnail: "/work/portfolio/crestline-estates.webp",
    thumbnailAlt: "Crestline Estates sunlit morning cantilevered glass hillside residence and infinity pool with 4-way time-of-day lighting",
    preview: preview("crestline-estates"),
    summary:
      "A luxury residence site that scrubs from hillside excavation through structure and glazing to the completed golden-hour home, then offers a floor picker with numbered room hotspots and a VIP first-look enquiry.",
    tags: ["Construction Timelapse", "Floor Picker", "Room Hotspots", "VIP Lead Enquiry"],
    sector: "Real Estate",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "aurelia-tower",
    name: "Aurelia Tower — Supertall Residences",
    industry: "Luxury Tower · Dubai",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/tower",
    thumbnail: "/work/portfolio/aurelia-tower.webp",
    thumbnailAlt: "Aurelia Tower rising through golden clouds above Dubai",
    preview: preview("aurelia-tower"),
    summary:
      "A supertall residence site that glides through golden clouds toward the tower, slices open an architectural dollhouse cross-section, and lets buyers pick any floor to inspect its layout and book a private viewing.",
    tags: ["Cloud Fly-In", "Dollhouse Cutaway", "Floor Selector", "Private Viewing Booking"],
    sector: "Real Estate",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "aether-rooftop-spa",
    name: "Aether Rooftop Bathhouse — Spa & Wellness",
    industry: "Spa & Wellness",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/spa",
    thumbnail: "/work/portfolio/aether-rooftop-spa.webp",
    thumbnailAlt: "Aether Rooftop Spa bright sunlit morning steaming infinity pool with 4-way time-of-day lighting",
    preview: preview("aether-rooftop-spa"),
    summary:
      "A rooftop bathhouse site that rises above a steaming infinity pool and tilts into a top-down deck map, where guests tap a room, book it and receive a digital key card.",
    tags: ["Rise-and-Tilt Sequence", "Top-Down Room Map", "Side-Panel Booking", "Digital Key Card"],
    sector: "Hospitality",
    categories: ["Scroll Cinematics", "Booking & Backend"],
  },
  {
    id: "aegis-shell-x1",
    name: "Aegis Shell X1 — Exploded Product",
    industry: "Technical Apparel · Product Launch",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/product",
    thumbnail: "/work/portfolio/aegis-shell-x1.webp",
    thumbnailAlt: "Aegis Shell X1 matte alpine hardshell jacket in a clean white cyclorama technical studio",
    preview: preview("aegis-shell-x1"),
    summary:
      "A product launch page with a scroll-scrubbed orbit of an alpine hardshell, an interactive four-layer exploded membrane breakdown with material telemetry, and a real-time ClutchMotion particle accent.",
    tags: ["Scroll Product Orbit", "4-Layer Exploded View", "ClutchMotion Particle Accent", "Batch Pre-Order"],
    sector: "3D Commerce",
    categories: ["3D Commerce", "Scroll Cinematics"],
  },
  {
    id: "kestrel-roasters",
    name: "Kestrel Roasters — Multi-Shot Scroll Story",
    industry: "Specialty Coffee · Vancouver",
    url: "https://signature-3d-web-production.up.railway.app/cinematic/scroll-story",
    thumbnail: "/work/portfolio/kestrel-roasters.webp",
    thumbnailAlt: "Kestrel Roasters Scroll Story with a golden espresso extraction on a clean espresso bar and the chapter headline Golden Espresso Extraction",
    preview: preview("kestrel-roasters"),
    summary:
      "A five-chapter origin-to-cup story for a specialty coffee roaster: the pinned screen scrubs through photoreal scenes as you scroll, from misty volcanic highlands and green beans meeting the roaster to first crack, a golden espresso extraction and a latte art finish, with chapter headlines timed to each scene, a chapter rail, and an end card that leads into the roast shop grid.",
    tags: ["5-Beat Scroll Story", "Photoreal Scene Sequence", "Chapter Rail", "End-Card to Shop Grid"],
    sector: "Hospitality",
    categories: ["Scroll Cinematics"],
  },
];

// Retired from public listings. Remove an id here to restore the demo.
// Source data and preview assets remain available for restoration.
export const RETIRED_PORTFOLIO_IDS: readonly string[] = [
  "atelier-veron-showroom",
  "aurelia-tower",
  "pacific-peak",
];

export const PORTFOLIO_DEMOS: PortfolioDemo[] = ALL_PORTFOLIO_DEMOS.filter(
  (demo) => !RETIRED_PORTFOLIO_IDS.includes(demo.id),
);
