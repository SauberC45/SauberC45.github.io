/**
 * ============================================================================
 * HERMAN — PHOTOGRAPHY ARCHIVE & ATELIER METADATA
 * ============================================================================
 * Structured catalogue consumed by `app.js` for the lightbox, hero reel,
 * and `scripts/verify.mjs` integrity checks.
 *
 * Adding new photographs later:
 * 1. Drop your original `.JPG` into `photos/` (strip camera serial/GPS EXIF
 *    before publishing) and generate AVIF/WebP variants in `photos/variants/`.
 * 2. Add the photo entry below AND its corresponding `<article>` in `index.html`
 *    so the gallery works identically with or without JavaScript.
 * 3. Run `node scripts/verify.mjs` to verify dimensions, variants, and privacy.
 */

window.SITE_DATA = {
  siteUrl: "https://sauberc45.github.io/",

  brand: {
    initials: "H",
    name: "Herman",
    wordmark: "HERMAN",
    tagline: "Automotive & Street Photography, Hong Kong",
    location: "Hong Kong",
    footerNote: "Straight-out-of-camera Nikon Z 6 JPEGs · No extra re-compression.",
  },

  hero: {
    eyebrow: "Selected Works · Nikon Z 6 Archive",
    headlineLine1: "Light, Lacquer",
    headlineItalic: "& Quiet Moments.",
    intro:
      "I'm Herman — a photographer and builder in Hong Kong documenting classic coachwork, sculpted emblems, and atmospheric city streets. Responsive previews keep browsing fast; every original JPEG is one click away.",
    featuredIds: ["ferrari-cavallino", "porsche-911", "fairlady-z-rear", "fairlady-z-front"],
  },

  photoCategories: ["Car Photography", "Street"],

  // Photos — dimensions match upright display pixels (post EXIF orientation).
  // Car plates are 1920×1080 Nikon Z 6 HD JPEGs; Street plate is full 24.3 MP (4024×6048).
  photos: [
    {
      id: "ferrari-cavallino",
      plate: "01",
      title: "Grigio & Cavallino",
      subtitle: "Ferrari Rear Deck Study",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      isoDate: "2026-12-20",
      camera: "Nikon Z 6",
      lens: "NIKKOR Z 24–70mm ƒ/4 S",
      focal: "70mm",
      aperture: "ƒ/4",
      shutter: "1/50s",
      iso: "ISO 125",
      width: 1920,
      height: 1080,
      resolution: "1920 × 1080",
      caption:
        "City towers melt across metallic Grigio lacquer as the chrome Prancing Horse catches the late-afternoon glare.",
      src: "photos/Z6I_0586.JPG",
      variantBase: "photos/variants/Z6I_0586",
      widths: [640, 1280, 1920],
      aspect: "landscape",
    },
    {
      id: "mody-road-eve",
      plate: "02",
      title: "Electric Winter Canopy",
      subtitle: "Christmas Eve on Mody Road",
      category: "Street",
      location: "Tsim Sha Tsui, Hong Kong",
      date: "Dec 24, 2026",
      isoDate: "2026-12-24",
      camera: "Nikon Z 6",
      lens: "NIKKOR Z 24–70mm ƒ/4 S",
      focal: "24mm",
      aperture: "ƒ/4",
      shutter: "1/100s",
      iso: "ISO 250",
      width: 4024,
      height: 6048,
      resolution: "4024 × 6048 · 24.3 MP",
      caption:
        "Suspended cobalt snowflakes drifting above a cascade of warm gold lights along Mody Road on Christmas Eve.",
      src: "photos/Z6I_0645.JPG",
      variantBase: "photos/variants/Z6I_0645",
      widths: [640, 1280, 1920, 2560],
      aspect: "portrait",
    },
    {
      id: "porsche-911",
      plate: "03",
      title: "Stuttgart Study in White",
      subtitle: "Classic Porsche 911 Nose & Crest",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      isoDate: "2026-12-20",
      camera: "Nikon Z 6",
      lens: "NIKKOR Z 24–70mm ƒ/4 S",
      focal: "70mm",
      aperture: "ƒ/8",
      shutter: "1/100s",
      iso: "ISO 200",
      width: 1920,
      height: 1080,
      resolution: "1920 × 1080",
      caption:
        "Pure air-cooled geometry — a gleaming chrome headlamp ring, crisp white bonnet, and the unmistakable Stuttgart crest.",
      src: "photos/Z6I_0463.JPG",
      variantBase: "photos/variants/Z6I_0463",
      widths: [640, 1280, 1920],
      aspect: "landscape",
    },
    {
      id: "fairlady-z-rear",
      plate: "04",
      title: "Fairlady Z Script",
      subtitle: "S30 Rear Quarter & Taillamp",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      isoDate: "2026-12-20",
      camera: "Nikon Z 6",
      lens: "NIKKOR Z 24–70mm ƒ/4 S",
      focal: "37mm",
      aperture: "ƒ/4",
      shutter: "1/100s",
      iso: "ISO 220",
      width: 1920,
      height: 1080,
      resolution: "1920 × 1080",
      caption:
        "Cursive chrome typography, gunmetal contours, and faceted crimson glass framed along a bold diagonal line.",
      src: "photos/Z6I_0525.JPG",
      variantBase: "photos/variants/Z6I_0525",
      widths: [640, 1280, 1920],
      aspect: "landscape",
    },
    {
      id: "fairlady-z-front",
      plate: "05",
      title: "Two Plus Two",
      subtitle: "Fairlady Z Grille & Headlamp",
      category: "Car Photography",
      location: "Hong Kong",
      date: "Dec 20, 2026",
      isoDate: "2026-12-20",
      camera: "Nikon Z 6",
      lens: "NIKKOR Z 24–70mm ƒ/4 S",
      focal: "70mm",
      aperture: "ƒ/4",
      shutter: "1/50s",
      iso: "ISO 180",
      width: 1920,
      height: 1080,
      resolution: "1920 × 1080",
      caption:
        "Burnt-orange 2/2 badging tucked behind darkened mesh, glass headlamp coves, and a whisper of classic red in the distance.",
      src: "photos/Z6I_0520.JPG",
      variantBase: "photos/variants/Z6I_0520",
      widths: [640, 1280, 1920],
      aspect: "landscape",
    },
  ],

  // Contact links — only real, verified destinations are published.
  // Add your email or social profiles here once ready (and mirror in index.html):
  //   email: "you@domain.com",
  //   { label: "Instagram", href: "https://instagram.com/your-handle" },
  contact: {
    socials: [
      { label: "GitHub", href: "https://github.com/SauberC45" },
      { label: "Source Archive", href: "https://github.com/SauberC45/SauberC45.github.io" },
    ],
  },
};
