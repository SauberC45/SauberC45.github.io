/**
 * ============================================================================
 * HERMAN — PERSONAL WEBSITE & PHOTOGRAPHY ARCHIVE CONFIG
 * ============================================================================
 * Edit this file to customize your bio, interests, links, and photos.
 *
 * Adding new uncompressed photos later:
 * 1. Drop your original .JPG / .PNG / .WEBP file into the `photos/` folder.
 * 2. Add a new object to the `photos` array below pointing `src` to it.
 * 3. Use any category from `photoCategories` (or add a new one there).
 */

window.SITE_DATA = {
  // 1. Identity & Branding
  brand: {
    initials: "H",
    name: "Herman",
    wordmark: "HERMAN",
    tagline: "Visual Archive · Automotive & Street Photography",
    location: "Hong Kong",
    footerNote: "Uncompressed photographic archive. All rights reserved.",
  },

  // 2. Full-Bleed Editorial Hero
  hero: {
    eyebrow: "Selected Works · Nikon Z 6 Archive",
    headlineLine1: "Light, Lacquer",
    headlineItalic: "& Quiet Moments.",
    intro:
      "I'm Herman — a photographer and builder documenting timeless coachwork, sculpted emblems, and atmospheric city streets in uncompromised full resolution.",
    primaryCta: { label: "Enter Archive", href: "#archive" },
    secondaryCta: { label: "Explore Interests", href: "#interests" },
    // Slides cycled in the cinematic hero backdrop (matching IDs in `photos`)
    featuredIds: ["ferrari-cavallino", "porsche-911", "fairlady-z-rear", "fairlady-z-front"],
  },

  // 3. Marquee Ticker Items
  marquee: [
    "NIKON Z 6",
    "CAR PHOTOGRAPHY",
    "UNCOMPRESSED ORIGINALS",
    "STUTTGART · MARANELLO · YOKOHAMA",
    "HONG KONG STREETS",
    "LIGHT & REFLECTION",
  ],

  // 4. Gallery Categories (Displayed in filter tabs alongside "All")
  // Tip: You can add "Travel", "Everyday / Lifestyle", or "Portraits" here anytime!
  photoCategories: ["Car Photography", "Street"],

  // 5. Photographs (100% Original Uncompressed Files)
  photos: [
    {
      id: "ferrari-cavallino",
      plate: "01",
      title: "Grigio & Cavallino",
      subtitle: "Ferrari Rear Deck Study",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      camera: "Nikon Z 6",
      focal: "70mm",
      aperture: "ƒ/4",
      shutter: "1/50s",
      iso: "ISO 125",
      resolution: "1920 × 1080",
      caption:
        "City towers melt across metallic Grigio lacquer as the chrome Prancing Horse catches the late-afternoon glare.",
      src: "photos/Z6I_0586.JPG",
      aspect: "landscape",
      featuredSpan: "wide",
    },
    {
      id: "mody-road-eve",
      plate: "02",
      title: "Electric Winter Canopy",
      subtitle: "Christmas Eve on Mody Road",
      category: "Street",
      location: "Tsim Sha Tsui, Hong Kong",
      date: "Dec 24, 2026",
      camera: "Nikon Z 6",
      focal: "24mm",
      aperture: "ƒ/4",
      shutter: "1/100s",
      iso: "ISO 250",
      resolution: "4024 × 6048 · 24.3 MP",
      caption:
        "Suspended cobalt snowflakes drifting above a cascade of warm gold lights along Mody Road on Christmas Eve.",
      src: "photos/Z6I_0645.JPG",
      aspect: "portrait",
      featuredSpan: "tall",
    },
    {
      id: "porsche-911",
      plate: "03",
      title: "Stuttgart Study in White",
      subtitle: "Classic Porsche 911 Nose & Crest",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      camera: "Nikon Z 6",
      focal: "70mm",
      aperture: "ƒ/8",
      shutter: "1/100s",
      iso: "ISO 200",
      resolution: "1920 × 1080",
      caption:
        "Pure air-cooled geometry — a gleaming chrome headlamp ring, crisp white bonnet, and the unmistakable Stuttgart crest.",
      src: "photos/Z6I_0463.JPG",
      aspect: "landscape",
      featuredSpan: "standard",
    },
    {
      id: "fairlady-z-rear",
      plate: "04",
      title: "Fairlady Z Script",
      subtitle: "S30 Rear Quarter & Taillamp",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      camera: "Nikon Z 6",
      focal: "37mm",
      aperture: "ƒ/4",
      shutter: "1/100s",
      iso: "ISO 220",
      resolution: "1920 × 1080",
      caption:
        "Cursive chrome typography, gunmetal contours, and faceted crimson glass framed along a bold diagonal line.",
      src: "photos/Z6I_0525.JPG",
      aspect: "landscape",
      featuredSpan: "standard",
    },
    {
      id: "fairlady-z-front",
      plate: "05",
      title: "Two Plus Two",
      subtitle: "Fairlady Z Grille & Headlamp",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      camera: "Nikon Z 6",
      focal: "70mm",
      aperture: "ƒ/4",
      shutter: "1/50s",
      iso: "ISO 180",
      resolution: "1920 × 1080",
      caption:
        "Burnt-orange 2/2 badging tucked behind darkened mesh, glass headlamp coves, and a whisper of classic red in the distance.",
      src: "photos/Z6I_0520.JPG",
      aspect: "landscape",
      featuredSpan: "full",
    },
  ],

  // 6. Interests & Passions
  interests: [
    {
      index: "01",
      title: "Car Photography & Automotive Culture",
      summary:
        "Drawn to timeless coachwork, sculpted badges, motorsport heritage, and how natural light traces curves in metallic paint.",
      details:
        "Instead of stepping back for a standard catalog angle, I love getting close to the craft — chrome headlamp bezels, cursive rear scripts, and reflections that tell you where a car lives.",
      tags: ["Classic Coachwork", "Motorsport", "Detail Studies", "Nikon Z 6"],
      highlights: [
        "Focus: Air-cooled icons, Japanese legends, & Italian GTs",
        "Approach: Tight framing, zero artificial compression, honest light",
      ],
    },
    {
      index: "02",
      title: "Tech & Creative Projects",
      summary:
        "Designing refined digital spaces, tinkering with software, and blending visual sensibility with clean engineering.",
      details:
        "I appreciate tools and websites that feel intentional — fast, tactile, uncluttered, and built with the same attention to detail as a well-engineered machine.",
      tags: ["Web Craft", "Interface Design", "Creative Tech", "Side Projects"],
      highlights: [
        "Current build: Curating this bespoke photographic archive",
        "Obsessed with typography, subtle motion, and raw image fidelity",
      ],
    },
    {
      index: "03",
      title: "Travel & Exploring",
      summary:
        "Wandering city streets from golden hour into midnight, discovering scenic drives, and documenting places with character.",
      details:
        "The best shots rarely happen on a strict schedule. Carrying a camera through unfamiliar alleys, harbor fronts, and weekend meets always turns up something unexpected.",
      tags: ["Night Streets", "Coastal Drives", "Urban Walks", "Field Notes"],
      highlights: [
        "Favorite hours: Late golden hour & neon-lit evenings",
        "Always chasing atmosphere over postcards",
      ],
    },
  ],

  // 7. About & Atelier Dossier
  about: {
    eyebrow: "03 — The Atelier",
    heading: "Built with patience, framed with intent.",
    paragraphs: [
      "I'm Herman — a hobbyist photographer and creative technologist drawn to automotive design, crisp optics, and atmospheric street light. Every photograph in this archive is presented without extra compression so textures, paint flake, and shadows stay exactly as captured.",
      "This site serves as both a living gallery and a quiet journal of my interests. As I shoot new rolls and build new projects, they'll find a home right here.",
    ],
    dossierTitle: "Studio Dossier",
    dossierStamp: "REV · DEC 2026",
    dossier: [
      { label: "Photographer", value: "Herman" },
      { label: "Based in", value: "Hong Kong" },
      { label: "Camera Body", value: "Nikon Z 6" },
      { label: "Optics", value: "24–70mm ƒ/4" },
      { label: "Subjects", value: "Cars · Night Streets" },
      { label: "Fidelity", value: "Original Uncompressed JPG" },
    ],
  },

  // 8. Contact & Social Links
  contact: {
    eyebrow: "04 — Correspondence",
    heading: "Let's talk cars, cameras, or ideas.",
    subtext:
      "Always glad to connect with fellow enthusiasts, photographers, and builders.",
    email: "hello@example.com", // Replace with your email anytime
    socials: [
      { label: "GitHub", href: "https://github.com/SauberC45" },
      { label: "Instagram", href: "https://instagram.com/your-username" },
      { label: "X / Twitter", href: "https://x.com/your-username" },
    ],
  },
};
