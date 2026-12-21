export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: 'ml' | 'web' | 'mobile' | 'tool' | 'fullstack';
  live?: string;
  github?: string;
  image: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'scan-bodypart',
    title: 'Body Part Recognition in Medical Scans',
    description: 'ResNet-18 classifier for X-ray, CT & MRI scans with confidence scoring, label-mismatch flags & human-in-the-loop review',
    longDescription: 'Built in a team of two for the Middlesex and Shealth AI Hackathon (Dec 2026). A computer-vision web app that reads the scan image itself — not the file\'s text label — to identify the body part (X-ray) or body region (CT and MRI), shows prediction confidence, flags labels that disagree with the image, keeps a demo worklist, and requires human confirmation on every answer (routing unsure cases for decision). Uses one ImageNet-pretrained ResNet-18 fine-tuned per modality with Python, PyTorch, Streamlit, and Docker. Held-out test macro-F1: X-ray 0.979 (183 images), CT 0.994 (270 slices, 16 people; 13/16 whole scans exact), MRI 0.975 (341 axial slices, 36 scans; 27/36 exact). Research demo, not a medical device; CT/MRI labels were derived from organ masks and built with AI coding assistance.',
    tech: ['Python', 'PyTorch', 'ResNet-18', 'Streamlit', 'Docker', 'Computer Vision'],
    category: 'ml',
    live: 'https://scan-bodypart.streamlit.app/',
    github: 'https://github.com/masterultron/shealth-bodypart-demo',
    image: '/projects/scan-bodypart.png',
    featured: true,
  },
  {
    id: 'solar-sizer',
    title: 'The Solar Sizer',
    description: 'Solar sizing and quoting tool for Nigerian installers, built on NASA satellite data',
    longDescription: 'A web app that helps solar installers in Nigeria size off-grid systems correctly and quote customers in minutes. Installers pick appliances from a 47-item Nigerian catalogue; the app sizes panels, batteries, inverter and charge controller for the worst month using 10 years of NASA POWER satellite data, then generates a PDF quote in naira. A day-by-day simulation over 3,653 days showed that sizing on the sunniest month leaves 13% of demand unmet, against 0.8% for the app\'s design. Now being field-tested with an installer in Kaduna.',
    tech: ['Python', 'Streamlit', 'pandas', 'NASA POWER API', 'fpdf2', 'Matplotlib'],
    category: 'tool',
    live: 'https://the-solar-sizer-ng.streamlit.app/',
    github: 'https://github.com/masterultron/kaduna-solar-sizer',
    image: '/projects/solar-sizer.png',
    featured: true,
  },
  {
    id: 'nasibi',
    title: 'Nasībī: Multi-Tenant AI Concierge',
    description: 'Embeddable multi-tenant AI assistant with citation guardrails, tool actions & orb widget',
    longDescription: 'Nasībī is a plain-Node.js multi-tenant LLM service and embeddable orb chat widget powered by Gemini. It enforces code-level citation and refusal guardrails, auto-routes between library Q&A and validated host-app tool actions via a postMessage bridge, and supports an open standalone chat mode. Live-embedded in My Ramadan Companion for guided Islamic Q&A and in-app actions, and originally deployed in English, Arabic (RTL) and French on Aurum Estates, a demo luxury property website.',
    tech: ['Node.js', 'JavaScript', 'Gemini API', 'Embeddable Widget', 'Tool Use', 'i18n / RTL'],
    category: 'fullstack',
    live: 'https://legacy-property-demo-site.netlify.app/',
    image: '/projects/nasibi.png',
    featured: true,
  },

  {
    id: 'brickstrade',
    title: 'BricksTrade Property Developer',
    description: 'Cinematic real-estate brochure site with crossfade slideshow',
    longDescription: 'An editorial, cinematic brochure website for a real-estate developer, featuring a full-screen crossfade project slideshow, smart-scroll navigation, scroll-reveal animations via Framer Motion (with reduced-motion support), and a serverless EmailJS-powered contact form — no backend required.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'Wouter', 'EmailJS'],
    category: 'web',
    live: 'https://www.brickstrade.com.ng',
    github:  'https://github.com/masterultron/BricksTrade',
    image: '/projects/brickstrade.png',
    featured: true,
  },

  {
    id: 'ajoke-gold',
    title: 'Ajoke Gold International',
    description: 'Luxury jewelry e-commerce with Supabase catalog, /admin dashboard, auto gold-price sync & Stripe + PayPal',
    longDescription: 'A full-stack luxury jewelry e-commerce platform for a UAE-based brand. Powered by a Supabase-backed 495-item catalog, a mobile-friendly /admin dashboard (product CRUD, stock/featured toggles, Supabase Storage photo uploads, and order management), automated daily gold-price sync with multi-currency AED/USD/NGN pricing, server-verified Stripe + PayPal checkout via Netlify Functions, and idempotent order notifications through Resend.',
    tech: ['React', 'TypeScript', 'Vite', 'Supabase', 'Netlify Functions', 'Stripe', 'PayPal API', 'Resend', 'Tailwind'],
    category: 'fullstack',
    live: 'https://www.ajokegoldinternational.com',
    github: 'https://github.com/masterultron/AjokeGold',
    image: '/projects/ajoke-gold.png',
    featured: true,
  },
  {
    id: 'whisperbox',
    title: 'WhisperBox',
    description: 'End-to-end encrypted messaging app with Web Crypto API',
    longDescription: 'A secure messaging application where the server never sees plaintext. Built with Next.js, RSA-OAEP key exchange, AES-GCM encryption, and IndexedDB for private key storage.',
    tech: ['Next.js', 'TypeScript', 'Web Crypto API', 'WebSocket', 'IndexedDB'],
    category: 'fullstack',
    live: 'https://covert-whisperbox.netlify.app',
    github: 'https://github.com/masterultron/WhisperBox',
    image: '/projects/whisperbox.png',
    featured: true,
  },
  {
    id: 'fal360',
    title: 'FaL360 ERP',
    description: 'Enterprise Resource Management Laravel + Inertia',
    longDescription: 'A full ERP system with multiple modules for FaLGates Limited built with Laravel, Inertia.js, and React. Features weighbridge operations, stock receipts, bin management.',
    tech: ['Laravel', 'React', 'Inertia.js', 'TypeScript', 'Tailwind'],
    category: 'fullstack',
    live: 'https://360.falgates.com',
    github: 'https://github.com/falgatesops-maker/Fal360-Backend',
    image: '/projects/fal360.png',
    featured: false,
  },
  {
    id: 'ai-summarizer',
    title: 'AI Page Summarizer',
    description: 'Chrome extension that summarizes any webpage using AI',
    longDescription: 'A Manifest V3 Chrome extension that extracts page content and summarizes it using Google Gemini. Features caching, dark mode, and secure API key storage.',
    tech: ['Chrome Extension', 'JavaScript', 'Google Gemini', 'Manifest V3'],
    category: 'tool',
    github: 'https://github.com/masterultron/AI-Page-Summarizer',
    image: '/projects/ai-summarizer.png',
    featured: true,
  },
  {
    id: 'ramadan-companion',
    title: 'My Ramadan Companion',
    description: 'Offline-first Ramadan 2027 PWA with 91 referenced duas, calendar planner, adhkar counter & Nasībī AI guide',
    longDescription: 'A 100% offline-first Progressive Web App built with React 19, Vite, Framer Motion and Workbox. Features a Midnight Sanctuary UI with personalized onboarding and Home/Today navigation, 91 authentic duas across 8 Ramadan-moment chapters, a 30-day calendar & errands planner with .ics export, a tactile Adhkar counter, 30-Juz Khatam tracker, 30 daily Seerah reflections, and an embedded Nasībī AI guide wired to live in-app actions.',
    tech: ['React 19', 'Vite', 'PWA', 'Framer Motion', 'JavaScript', 'Nasībī AI'],
    category: 'web',
    live: 'https://my-ramadan-companion.netlify.app',
    github: 'https://github.com/masterultron/my-ramadan-companion',
    image: '/projects/ramadan.png',
    featured: true,
  },

];