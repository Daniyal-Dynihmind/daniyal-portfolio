// Case study content. Edit text here to update the portfolio.
// Note: Spice Route is a demo project built to showcase skills.
export const caseStudies = [
    {
    id: 'diyariq-proptech',
    title: 'DiyarIQ — UAE AI PropTech Platform',
    category: 'Full-Stack SaaS · AI · WebGL',
    summary:
      'A multi-emirate UAE real-estate marketplace and property management SaaS featuring 3D WebGL glass themes, Python FastAPI AI proxy, Supabase PostgreSQL RLS, 6-language RTL localization, interactive maps and voice search.',
    tags: ['React', 'Python FastAPI', 'PostgreSQL / RLS', 'Three.js GLSL', 'Gemini AI', '6 Languages (RTL)'],
    image: 'https://images.pexels.com/photos/2044434/pexels-photo-2044434.jpeg?auto=compress&cs=tinysrgb&w=1000',
    live: 'https://diyariq-web.vercel.app/',
    code: 'https://github.com/Daniyal-Dynihmind/diyariq-overview',
    problem:
      'UAE real-estate agencies and landlords manage listings, WhatsApp inquiries, Ejari/Tawtheeq leases, post-dated cheques (PDCs), and maintenance tickets across fragmented spreadsheets and portals, while international tenants struggle with language barriers and hidden upfront move-in costs.',
    goals: [
      'Unify a luxury multi-emirate marketplace (Dubai, Abu Dhabi, Sharjah, Ajman) with a secure role-based operations dashboard',
      'Automate UAE-specific calculations: Ejari, Tawtheeq, Municipality fees, PDC cheque splits, and investor mortgage/ROI yield',
      'Deliver 6-language localization (English, Arabic RTL, Russian, Chinese, Korean, Urdu RTL) with localized currency formatting',
      'Protect sensitive documents and AI API keys using zero-trust backend and database security',
    ],
    approach:
      'Architected a 3-tier system: a React + Tailwind + Three.js GLSL frontend, a private Python FastAPI serverless API on Vercel housing the Gemini AI proxy and UAE valuation engine, and Supabase PostgreSQL with Row Level Security (RLS), automatic role-based Unique ID triggers (DQ-OWN / DQ-TNT / DQ-AGN / DQ-PRP), and an encrypted private storage vault.',
    features: [
      '3 custom Three.js WebGL living glass themes (Golden Sunset, Living Lunar Phases, Emerald Lounge)',
      'Multi-emirate marketplace with Rent, Buy, Holiday, Off-Plan, interactive Leaflet Map (Dark/Satellite/Street), inline photo carousels & video tours',
      'Dual smart calculators (Emirate-aware Move-In Cost vs Mortgage & Net ROI Yield) + side-by-side market comparison',
      'Operations Command Center: Recharts analytics, multi-photo/video Listing Studio, AI bilingual copywriter (EN+AR), auto-PDC lease engine, AI maintenance emergency triage, and 60s signed-URL private document vault',
      'Diyar Voice & instant 0ms site-wide command engine controlling search, filters, map/grid, themes, currency, languages and auth',
    ],
    challenges: [
      {
        problem: 'Supabase Auth signup failed with "Database error saving new user" and "permission denied for sequence" when auto-generating role-based Unique IDs.',
        solution:
          'Refactored PostgreSQL trigger functions with SECURITY DEFINER, explicit SET search_path = public, and scoped sequence USAGE grants while blocking public admin role escalation.',
      },
      {
        problem: 'Multi-pass WebGL glass shaders and heavy 28px backdrop-filter blurs caused stuttering on mobile devices, and lowering to mediump caused coordinate NaN black screens.',
        solution:
          'Rewrote the shader into a single-pass highp sin-free GPU hash algorithm with adaptive mobile DPR/30 FPS pacing, GPU transform animations, and responsive mobile blur budgets—achieving smooth 60 FPS scrolling without changing desktop visuals.',
      },
      {
        problem: 'Voice recognition deactivated instantly on Android Chrome, repeated commands via speaker echo, and caused lag on manual typing.',
        solution:
          'Built a hybrid engine: 0ms local command parsing for instant manual typing and direct site controls (login, logout, map, themes), mobile single-shot auto-retry with chime feedback and interim transcript capture, plus a 2.5s deduplication guard.',
      },
      {
        problem: 'Exposing AI keys in frontend bundles is insecure, and CartoDB dark map tiles triggered API-key errors.',
        solution:
          'Moved Gemini AI calls into a private Python FastAPI serverless backend with CORS allowlisting and rate limiting, and switched maps to zero-key OpenStreetMap Dark CSS styling + Esri Satellite imagery.',
      },
    ],
    results: [
      'Deployed live full-stack architecture (React Frontend + Python FastAPI Serverless API + Supabase PostgreSQL) on Vercel at $0 portfolio hosting cost',
      '100% private commercial repositories with public interactive live demo, Swagger API docs (/docs), and executive documentation',
      'Full 6-language UI, card, calculator and currency localization tested across desktop and mobile devices',
    ],
  },
  {
    id: 'spice-route',
    title: 'Spice Route Restaurant',
    category: 'Restaurant Website',
    summary: 'A modern restaurant website with a digital menu, cart, WhatsApp ordering and table reservations.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    live: 'https://spice-route-restaurant-tan.vercel.app/',
    code: 'https://github.com/Daniyal-Dynihmind/spice-route-restaurant',
    problem:
      'Most local restaurants rely on printed menus and phone calls. Guests cannot browse dishes easily, and the restaurant misses online orders and reservations.',
    goals: [
      'Show a clear, attractive digital menu on any device',
      'Let guests order through WhatsApp with one click',
      'Accept table reservations with proper validation',
      'Load fast and look premium on mobile',
    ],
    approach:
      'I built a single-page React app with Vite. Menu data lives in one file, so the owner can change dishes and prices without touching the layout. Framer Motion adds smooth entrance and hover animations.',
    features: [
      'Category tabs and live search with animated cards',
      'Cart with quantity controls and a WhatsApp order message',
      'Reservation form with validation and a success message',
      'Gallery with a full-screen lightbox and keyboard controls',
    ],
    challenges: [
      {
        problem: 'Dish images were not loading consistently during development.',
        solution: 'I tested several image sources and used a stable CDN with clear sizing, so cards keep a consistent layout.',
      },
      {
        problem: 'The cart needed to stay in sync with the menu and the floating button.',
        solution: 'Cart state lives in the top-level App component and is passed down, so every part of the page sees the same data.',
      },
    ],
    results: [
      'Complete single-page website with 7 menu items, 4 categories and a working reservation flow',
      'Fully responsive layout tested on mobile and desktop',
      'Deployed on Vercel with a live link and public source code',
    ],
  },
  {
    id: 'glow-studio',
    title: 'Glow Studio Booking',
    category: 'Booking System',
    summary: 'An online booking system for a salon with live time slots, overlap protection and an admin dashboard.',
    tags: ['JavaScript', 'LocalStorage', 'Admin Panel'],
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80',
    live: 'https://glow-studio-booking-mu.vercel.app/',
    code: 'https://github.com/Daniyal-Dynihmind/glow-studio-booking',
    problem:
      'Salons often manage appointments through phone calls and paper diaries. This leads to double bookings and missed appointments.',
    goals: [
      'Show only free time slots to customers',
      'Prevent double bookings, including long services',
      'Give the owner one dashboard to manage bookings',
      'Let the owner change prices without editing code',
    ],
    approach:
      'I built a booking engine that generates slots from opening hours and slot length, then removes any slot that overlaps an existing booking. The admin dashboard reads the same data and lets the owner update statuses and prices.',
    features: [
      'Service selection with price and duration',
      'Live time slots with past and booked slots disabled automatically',
      'Overlap check for services longer than one slot',
      'Admin dashboard with search, status filter and summary cards',
    ],
    challenges: [
      {
        problem: 'A 2-hour service could overlap with the next booking even when the start time looked free.',
        solution: 'The slot engine checks the full duration of each service against every existing booking, not just the start time.',
      },
      {
        problem: 'Service price changes had to appear on the customer page without a rebuild.',
        solution: 'The admin saves overrides to storage, and the booking page loads them on start.',
      },
    ],
    results: [
      'Customers can book 24/7 without calling the salon',
      'Double bookings are blocked by the overlap engine',
      'Owner can update services and see revenue from one dashboard',
    ],
  },
]