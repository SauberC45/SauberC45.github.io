/**
 * ============================================================================
 * PERSONAL WEBSITE CONTENT CONFIGURATION
 * ============================================================================
 * Edit this file to customize your website! No HTML or CSS changes required.
 *
 * Quick tips:
 * - Replace placeholder text (like "Your Name") with your own details.
 * - Drop your own .jpg, .png, or .webp photos into the `photos/` folder,
 *   then update the `src` paths below (e.g., "photos/tokyo-sunset.jpg").
 * - Add or remove items in `photos`, `interests`, or `currently` anytime.
 */

window.SITE_DATA = {
  // 1. Identity & Navigation
  brand: {
    initials: "YN",
    name: "Your Name",
    roleTag: "Personal Space · Photography & Curiosities",
    footerNote: "All photographs & notes reserved.",
  },

  // 2. Hero Section
  hero: {
    headline: "Capturing moments, building ideas, and exploring along the way.",
    intro:
      "Hi, I'm Your Name. Welcome to my personal corner of the web — a curated space for my favorite photographs, creative tech experiments, and travel notes.",
    primaryCta: { label: "Explore Photos", href: "#photos" },
    secondaryCta: { label: "My Interests", href: "#interests" },
    featuredPhotoId: "travel-coast", // Matches an `id` from the `photos` list below
  },

  // 3. Photo Gallery Categories (must match `category` values in `photos`)
  photoCategories: ["Travel", "Street", "Everyday / Lifestyle", "Portraits"],

  // 4. Photo Showcase Items
  // Drop your real images into `photos/` and update `src`, `title`, `location`, `meta`, and `caption`.
  photos: [
    {
      id: "travel-coast",
      title: "Golden Hour Coast",
      category: "Travel",
      location: "Coastal Overlook",
      date: "Oct 2026",
      meta: "35mm · f/2.8 · 1/500s · ISO 100",
      caption:
        "Caught the last warm light reflecting off the water right before dusk settled in.",
      src: "photos/travel-coast.svg",
      aspect: "landscape", // "landscape" or "portrait"
    },
    {
      id: "street-rain",
      title: "Rainy Evening Crosswalk",
      category: "Street",
      location: "Downtown District",
      date: "Nov 2026",
      meta: "50mm · f/1.8 · 1/125s · ISO 1600",
      caption:
        "Wet pavement turns ordinary traffic lights into reflections after a sudden shower.",
      src: "photos/street-rain.svg",
      aspect: "landscape",
    },
    {
      id: "portrait-window",
      title: "Soft Window Light",
      category: "Portraits",
      location: "Studio Corner",
      date: "Sep 2026",
      meta: "85mm · f/2.0 · 1/250s · ISO 200",
      caption:
        "Natural north-facing window light makes for the calmest, most honest portraits.",
      src: "photos/portrait-window.svg",
      aspect: "portrait",
    },
    {
      id: "everyday-coffee",
      title: "Morning Pour-Over",
      category: "Everyday / Lifestyle",
      location: "Home Kitchen",
      date: "Dec 2026",
      meta: "35mm · f/2.0 · 1/200s · ISO 400",
      caption:
        "Slow Sunday mornings start with sunlight across the table and a fresh cup of coffee.",
      src: "photos/everyday-coffee.svg",
      aspect: "landscape",
    },
    {
      id: "travel-rooftops",
      title: "Old Town Rooftops",
      category: "Travel",
      location: "Afternoon Walk",
      date: "Aug 2026",
      meta: "50mm · f/5.6 · 1/800s · ISO 100",
      caption:
        "Warm terracotta tiles and quiet alleys discovered by taking a random side street.",
      src: "photos/travel-rooftops.svg",
      aspect: "landscape",
    },
    {
      id: "street-shadows",
      title: "Late Afternoon Shadows",
      category: "Street",
      location: "Historic Quarter",
      date: "Jul 2026",
      meta: "28mm · f/4.0 · 1/1000s · ISO 100",
      caption:
        "Waiting a few minutes for a lone silhouette to step right into the pocket of light.",
      src: "photos/street-shadows.svg",
      aspect: "landscape",
    },
    {
      id: "everyday-desk",
      title: "Desk Setup & Notes",
      category: "Everyday / Lifestyle",
      location: "Workspace",
      date: "Nov 2026",
      meta: "35mm · f/2.8 · 1/160s · ISO 640",
      caption:
        "Where most of my weekend side projects, edits, and half-baked ideas take shape.",
      src: "photos/everyday-desk.svg",
      aspect: "landscape",
    },
    {
      id: "portrait-golden",
      title: "Backlit Silhouette",
      category: "Portraits",
      location: "Hilltop Lookout",
      date: "Oct 2026",
      meta: "50mm · f/2.2 · 1/640s · ISO 100",
      caption:
        "Shooting straight into the sunset for a clean rim light and warm atmospheric haze.",
      src: "photos/portrait-golden.svg",
      aspect: "landscape",
    },
  ],

  // 5. Interests & Passions
  interests: [
    {
      icon: "📷",
      title: "Photography",
      summary:
        "Chasing natural light, candid street scenes, and quiet portraits — mostly on slow weekend walks and trips.",
      details:
        "I love documenting everyday atmosphere rather than staged moments. Lately I've been focusing on minimalist framing, color consistency, and printing favorite shots.",
      tags: ["Street & Travel", "Natural Light", "Color Grading"],
      highlights: [
        "Favorite focal length: 35mm",
        "Goal: Print a small yearly photo zine",
      ],
    },
    {
      icon: "💻",
      title: "Tech & Creative Projects",
      summary:
        "Building small web tools, tinkering with design, and experimenting with new software ideas just for the fun of it.",
      details:
        "I enjoy the intersection of clean design and practical code — crafting lightweight websites, automating little routines, and learning by shipping small prototypes.",
      tags: ["Web Design", "Side Projects", "Creative Coding"],
      highlights: [
        "Current build: This personal website",
        "Always collecting clean UI inspiration",
      ],
    },
    {
      icon: "✈️",
      title: "Travel & Exploring",
      summary:
        "Wandering new neighborhoods on foot, discovering local cafés, and keeping field notes from memorable places.",
      details:
        "Whether it's a long-haul trip or a Saturday detour across town, I like traveling unhurried — camera in hand, no rigid itinerary, and plenty of room for surprises.",
      tags: ["City Walks", "Local Cafés", "Field Notes"],
      highlights: [
        "Best travel habit: Early morning walks before crowds",
        "Always hunting for scenic viewpoints",
      ],
    },
  ],

  // 6. About & "Currently" Snapshot
  about: {
    heading: "A little bit about who I am",
    paragraphs: [
      "I'm a curious builder and hobbyist photographer who likes keeping things simple and intentional. This site is my personal archive — part photo gallery, part journal of the interests that keep me inspired.",
      "Feel free to browse the gallery, check out what I'm into right now, or reach out if we share any hobbies. Everything here is a living work in progress.",
    ],
    currentlyUpdated: "Dec 2026",
    currently: [
      { label: "Based in", value: "Your City" },
      { label: "Shooting with", value: "35mm / Phone Camera" },
      { label: "Building", value: "Personal Site & Photo Log" },
      { label: "Next trip", value: "Somewhere coastal" },
    ],
  },

  // 7. Contact & Social Links
  // Replace the `href` values with your real email and profile URLs!
  contact: {
    heading: "Want to connect?",
    subtext:
      "Always happy to chat about photography, creative projects, travel recommendations, or just say hi.",
    email: "hello@example.com",
    socials: [
      { label: "GitHub", href: "https://github.com/your-username" },
      { label: "Instagram", href: "https://instagram.com/your-username" },
      { label: "X / Twitter", href: "https://x.com/your-username" },
    ],
  },
};
