/* =========================================================================
   SYED FAREED UL HASSAN — UNIFIED SITE CONFIGURATION (site-config.js)
   Single Source of Truth shared by index.html and admin.html.
   Public Supabase anon key ONLY — never place service_role keys or
   admin emails/passwords in this public file.
   ========================================================================= */

// 1. SUPABASE PUBLIC CONFIG & SHARED KEYS
const SUPABASE_URL      = 'https://pxlpfhagbkbafxgcpcyl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB4bHBmaGFnYmtiYWZ4Z2NwY3lsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NDcxMjEsImV4cCI6MjEwODQyMzEyMX0.fLsjVzsqy16qe9wsYsF9KStaVKNm9cZDiInf5gsM3ek';
const SETTINGS_ID       = 'main';
const STORAGE_BUCKET    = 'portfolio';
const FEED_FUNCTION     = 'social-feed';
const CACHE_KEY         = 'sfh_site_cfg_v5';
const DEFAULT_TEMPLATE  = 'dennis';

// 2. SHARED TEMPLATES, THEMES & GOOGLE FONTS REGISTRY
const TEMPLATE_LIST = [
  'dennis', 'editorial-light', 'gold-noir', 'cyber-wave', 'crimson-poster',
  'obsidian-amber', 'octagon', 'forest-amber', 'midnight-horizon', 'nordic-slate'
];

const THEME_PRESETS = {
  'obsidian-cobalt':  { name: 'Obsidian Cobalt',    mode: 'dark',  primary: '#3b82f6', secondary: '#60a5fa', bg: '#090b10', bg2: '#10131c', card: '#151924', text: '#f3f5f9', muted: '#98a2b3' },
  'studio-dennis':    { name: 'Dennis Studio',      mode: 'dark',  primary: '#455ce9', secondary: '#6b7ff2', bg: '#141517', bg2: '#1c1d20', card: '#222429', text: '#f8fafc', muted: '#a1a6b3' },
  'executive-gold':   { name: 'Noir & Amber Gold',  mode: 'dark',  primary: '#f59e0b', secondary: '#fbbf24', bg: '#0c0c0d', bg2: '#141416', card: '#1b1b1e', text: '#f8f9fa', muted: '#a1a1aa' },
  'crimson-poster':   { name: 'Matte Black Crimson',mode: 'dark',  primary: '#dc2626', secondary: '#ef4444', bg: '#09090b', bg2: '#121012', card: '#191618', text: '#fafafa', muted: '#a1a1aa' },
  'amber-forge':      { name: 'Slate Burnt Amber',  mode: 'dark',  primary: '#ea580c', secondary: '#f59e0b', bg: '#0b0e14', bg2: '#121620', card: '#181d2a', text: '#f8fafc', muted: '#94a3b8' },
  'emerald-steel':    { name: 'Carbon Emerald',     mode: 'dark',  primary: '#10b981', secondary: '#34d399', bg: '#070d0b', bg2: '#0d1714', card: '#12201c', text: '#f0fdf4', muted: '#94a8a0' },
  'titanium-cyan':    { name: 'Titanium Cyan',      mode: 'dark',  primary: '#0ea5e9', secondary: '#38bdf8', bg: '#070b11', bg2: '#0d141f', card: '#131d2b', text: '#f0f9ff', muted: '#94a3b8' },
  'midnight-indigo':  { name: 'Midnight Indigo',    mode: 'dark',  primary: '#6366f1', secondary: '#818cf8', bg: '#080a14', bg2: '#101324', card: '#161a30', text: '#f5f7ff', muted: '#9ca3c4' },
  'stealth-silver':   { name: 'Stealth Silver',     mode: 'dark',  primary: '#e5e7eb', secondary: '#9ca3af', bg: '#09090b', bg2: '#121215', card: '#1a1a1f', text: '#fafafa', muted: '#a1a1aa' },
  'warm-bronze':      { name: 'Espresso Bronze',    mode: 'dark',  primary: '#c27832', secondary: '#e2a866', bg: '#0e0b09', bg2: '#17120f', card: '#201915', text: '#faf7f2', muted: '#a89f96' },
  'navy-coral':       { name: 'Navy & Coral Red',   mode: 'dark',  primary: '#ef5350', secondary: '#f87171', bg: '#1f2235', bg2: '#252940', card: '#2b304a', text: '#f8fafc', muted: '#a5adc6' },
  'nordic-terracotta':{ name: 'Nordic Terracotta',  mode: 'dark',  primary: '#f06c4e', secondary: '#fb923c', bg: '#2b2e3b', bg2: '#232631', card: '#313545', text: '#f5f7fa', muted: '#a6adbf' },
  'forest-gold':      { name: 'Forest & Amber',     mode: 'light', primary: '#f5a623', secondary: '#d98a12', bg: '#ffffff', bg2: '#f5f7f5', card: '#ffffff', text: '#1a241d', muted: '#526056' },
  'alabaster-ink':    { name: 'Alabaster & Ink',    mode: 'light', primary: '#18181b', secondary: '#b45309', bg: '#f9f8f6', bg2: '#f1efe9', card: '#ffffff', text: '#141416', muted: '#52525b' },
  'slate-corporate':  { name: 'Corporate Slate',    mode: 'light', primary: '#1d4ed8', secondary: '#0284c7', bg: '#f8fafc', bg2: '#eff4fa', card: '#ffffff', text: '#0f172a', muted: '#475569' }
};

const TEMPLATE_DEFAULT_THEME = {
  'dennis': 'studio-dennis',
  'editorial-light': 'alabaster-ink',
  'gold-noir': 'executive-gold',
  'cyber-wave': 'midnight-indigo',
  'crimson-poster': 'crimson-poster',
  'obsidian-amber': 'amber-forge',
  'octagon': 'titanium-cyan',
  'forest-amber': 'forest-gold',
  'midnight-horizon': 'navy-coral',
  'nordic-slate': 'nordic-terracotta'
};

const FONTS = [
  'Outfit', 'Inter', 'Poppins', 'Montserrat', 'Space Grotesk', 'Sora',
  'Plus Jakarta Sans', 'Manrope', 'Raleway', 'Playfair Display', 'DM Sans',
  'Urbanist', 'Lexend', 'Rubik', 'Nunito', 'Lora', 'Roboto', 'Open Sans',
  'Syne', 'Bebas Neue'
];

const FONT_WEIGHTS = {
  'Outfit': '400;500;600;700;800',
  'Inter': '400;500;600;700',
  'Poppins': '400;500;600;700;800',
  'Montserrat': '400;500;600;700;800',
  'Space Grotesk': '400;500;600;700',
  'Sora': '400;500;600;700;800',
  'Plus Jakarta Sans': '400;500;600;700;800',
  'Manrope': '400;500;600;700;800',
  'Raleway': '400;500;600;700;800',
  'Playfair Display': 'ital,wght@0,600;0,700;1,500',
  'DM Sans': '400;500;600;700',
  'Urbanist': '400;500;600;700;800',
  'Lexend': '400;500;600;700',
  'Rubik': '400;500;600;700',
  'Nunito': '400;500;600;700;800',
  'Lora': '400;500;600;700',
  'Roboto': '400;500;700',
  'Open Sans': '400;500;600;700',
  'Syne': '500;600;700;800',
  'Bebas Neue': '400'
};

// 3. BUILT-IN SECTIONS REGISTRY
const SECTION_LABELS = {
  hero:       'Hero',
  marquee:    'Scrolling Marquee',
  stats:      'Stats Counter',
  about:      'About Me',
  services:   'Core Services',
  skills:     'Skills & Tools',
  experience: 'Professional Experience',
  education:  'Education & Certifications',
  highlights: 'Value Pillars',
  social:     'Social Feed',
  contact:    'Contact'
};

const DEFAULT_ORDER = [
  'marquee', 'stats', 'about', 'services', 'skills',
  'experience', 'education', 'highlights', 'social', 'contact'
];

// 4. SUPPORTED SOCIAL PLATFORMS (Backward-compatible with existing backups)
const SOCIAL_PLATFORMS = {
  linkedin:  { name: 'LinkedIn',         icon: 'fa-brands fa-linkedin-in', color: '#0a66c2', ph: 'https://linkedin.com/in/username',       feed: false },
  facebook:  { name: 'Facebook',         icon: 'fa-brands fa-facebook-f',  color: '#1877f2', ph: 'https://facebook.com/pagename',          feed: true  },
  instagram: { name: 'Instagram',        icon: 'fa-brands fa-instagram',   color: '#e4405f', ph: 'https://instagram.com/username',         feed: true  },
  youtube:   { name: 'YouTube',          icon: 'fa-brands fa-youtube',     color: '#ff0033', ph: 'https://youtube.com/@handle',            feed: true  },
  tiktok:    { name: 'TikTok',           icon: 'fa-brands fa-tiktok',      color: '#fe2c55', ph: 'https://tiktok.com/@username',           feed: true  },
  x:         { name: 'X (Twitter)',      icon: 'fa-brands fa-x-twitter',   color: '#8b8b8b', ph: 'https://x.com/username',                 feed: false },
  github:    { name: 'GitHub',           icon: 'fa-brands fa-github',      color: '#8b8b8b', ph: 'https://github.com/username',            feed: false },
  whatsapp:  { name: 'WhatsApp Channel', icon: 'fa-brands fa-whatsapp',    color: '#25d366', ph: 'https://whatsapp.com/channel/...',       feed: false },
  fiverr:    { name: 'Fiverr',           icon: 'fa-solid fa-briefcase',    color: '#1dbf73', ph: 'https://fiverr.com/username',            feed: false },
  upwork:    { name: 'Upwork',           icon: 'fa-solid fa-laptop-code',  color: '#14a800', ph: 'https://upwork.com/freelancers/...',     feed: false },
  website:   { name: 'Website / Blog',   icon: 'fa-solid fa-globe',        color: '#3b82f6', ph: 'https://yourwebsite.com',                feed: false }
};

// Extra legacy platform aliases for backward-compatible JSON backup rendering
const SOCIAL_ALIASES = {
  twitter:   { name: 'X / Twitter', icon: 'fa-brands fa-x-twitter',  color: '#8b8b8b' },
  threads:   { name: 'Threads',     icon: 'fa-brands fa-threads',    color: '#8b8b8b' },
  telegram:  { name: 'Telegram',    icon: 'fa-brands fa-telegram',   color: '#26a5e4' },
  pinterest: { name: 'Pinterest',   icon: 'fa-brands fa-pinterest-p',color: '#e60023' },
  snapchat:  { name: 'Snapchat',    icon: 'fa-brands fa-snapchat',   color: '#f7d400' },
  medium:    { name: 'Medium',      icon: 'fa-brands fa-medium',     color: '#8b8b8b' },
  behance:   { name: 'Behance',     icon: 'fa-brands fa-behance',    color: '#1769ff' },
  dribbble:  { name: 'Dribbble',    icon: 'fa-brands fa-dribbble',   color: '#ea4c89' },
  discord:   { name: 'Discord',     icon: 'fa-brands fa-discord',    color: '#5865f2' }
};

// 5. LIVE DEFAULT PORTFOLIO DATA (Syed Fareed Ul Hassan)
const DEFAULTS = {
  seo: {
    title: 'Syed Fareed Ul Hassan | Career Expert & Physics Educator',
    description: 'Portfolio of Syed Fareed Ul Hassan — Career Expert, Physics Educator and Online Instructor based in Sargodha, Punjab, Pakistan.'
  },
  theme: {
    template: DEFAULT_TEMPLATE,
    preset: 'studio-dennis',
    customColors: false,
    primary: '#455ce9',
    secondary: '#6b7ff2',
    bg: '#141517',
    bg2: '#1c1d20',
    card: '#222429',
    text: '#f8fafc',
    muted: '#a1a6b3',
    radius: 16,
    glow: 32,
    fontHeading: 'Plus Jakarta Sans',
    fontBody: 'Inter'
  },
  animations: {
    enabled: true,
    typewriter: true,
    typeSpeed: 85,
    marquee: true,
    marqueeSpeed: 28,
    counters: true,
    preloader: true,
    scrollProgress: true
  },
  visuals: {
    iconTheme: 'match',         // 'match' | 'solid' | 'soft' | 'outline' | 'dark-pill' | 'mono' | 'custom'
    iconFg: '',
    iconBg: '',
    iconSize: 'medium',         // 'small' | 'medium' | 'large'
    graphicScale: 100,          // 80..125 (%)
    customBoxColors: false,
    boxBg: '',
    boxBorder: '',
    portraitSize: 'medium',     // 'small' | 'medium' | 'large'
    belowPortraitSize: 'small', // 'small' | 'medium' | 'large'
    showYearsBadge: true,
    showFloatBadge: true,
    headingScale: 100,          // 80..125 (%)
    bodyScale: 100,             // 85..120 (%)
    smallTextScale: 100         // 85..120 (%)
  },
  nav: { cta: 'Book a Consultation' },
  profile: {
    firstName: 'Syed Fareed',
    lastName: 'Ul Hassan',
    brand: 'Syed Fareed',
    initials: 'SFH',
    hello: "Hello, I'm",
    badge: 'Available for Consultations',
    posterWatermark: 'PORTFOLIO',
    roles: ['Career Expert', 'Physics Educator', 'Online Quran Instructor', 'Resume Strategist'],
    intro: 'Helping professionals land interviews with sharp, targeted resumes and guiding students to mastery in Physics and Quranic studies.',
    photoUrl: 'https://pxlpfhagbkbafxgcpcyl.supabase.co/storage/v1/object/public/portfolio/photo/1795450743582-yvajc.webp',
    cvUrl: '',
    preferBuiltinCv: false,
    yearsExp: '4+',
    yearsLabel: 'Years Experience',
    floatBadge: 'BS Physics',
    email: 'fareedulhassan0@gmail.com',
    phone: '03205335188',
    whatsapp: '923205335188',
    linkedin: 'https://www.linkedin.com/in/syed-fareed-ul-hassan-898844286',
    location: 'Sargodha, Punjab, Pakistan',
    availability: 'Available On-Site & Remote Worldwide',
    timezone: 'Asia/Karachi',
    aboutTag: 'Career Expert · Physics Educator · Mentor',
    aboutTitle: 'Turning complex career histories into standout resumes and simplifying Physics & Quranic learning.',
    aboutText1: 'With a BS in Physics from the University of Sargodha and certified training in Office Management and Amazon Virtual Assistance, I combine analytical precision with clear, personal mentorship.',
    aboutText2: 'At Pixely Careers, I craft ATS-ready career documents while teaching secondary Physics and 1-on-1 online Quran recitation.',
    cvSummary: 'Career services professional and Physics educator with experience in resume strategy, secondary-level Physics instruction, and online Quran teaching.'
  },
  sections: {
    hero:       { show: true, nav: 'Home' },
    marquee:    { show: true },
    stats:      { show: true },
    about:      { show: true, nav: 'About', kicker: 'Profile', title: 'About', accent: 'Me', sub: '' },
    services:   { show: true, nav: 'Services', kicker: 'Expertise', title: 'Core', accent: 'Services', sub: 'Click any service to inquire directly.' },
    skills:     { show: true, nav: 'Skills', kicker: 'Capabilities', title: 'Skills &', accent: 'Tools', sub: '' },
    experience: { show: true, nav: 'Experience', kicker: 'Track Record', title: 'Professional', accent: 'Experience', sub: '' },
    education:  { show: true, nav: 'Education', kicker: 'Credentials', title: 'Education &', accent: 'Certifications', sub: '' },
    highlights: { show: true, nav: '', kicker: 'Why Me', title: 'How I Deliver', accent: 'Results', sub: '' },
    social:     { show: false, nav: '', kicker: 'Updates', title: 'Latest', accent: 'Posts', sub: '', maxItems: 6 },
    contact:    { show: true, nav: 'Contact', kicker: 'Connect', title: 'Start a', accent: 'Conversation', sub: 'Submit an inquiry below or connect directly on WhatsApp.' }
  },
  order: DEFAULT_ORDER.slice(),
  customSections: [],
  marquee: ['Career Strategy', 'ATS Resume Design', 'Physics Mastery', 'Online Quran Teaching', 'Interview Positioning', 'Virtual Operations'],
  stats: [
    { icon: 'fa-solid fa-briefcase', value: '4', suffix: '+', label: 'Years Experience' },
    { icon: 'fa-solid fa-chalkboard-user', value: '4', suffix: '', label: 'Core Roles' },
    { icon: 'fa-solid fa-layer-group', value: '3', suffix: '', label: 'Specialties' },
    { icon: 'fa-solid fa-certificate', value: '2', suffix: '', label: 'Certifications' }
  ],
  services: [
    { icon: 'fa-solid fa-file-pen', title: 'Resume Review & Career Guidance', desc: 'ATS-friendly structuring, crisp wording, and strategic alignment with your target roles.', tag: 'Career Services', backNote: '' },
    { icon: 'fa-solid fa-atom', title: 'Physics Instruction & Exam Prep', desc: 'Secondary & FSc Physics coaching built on core laws and step-by-step numericals.', tag: 'Education', backNote: '' },
    { icon: 'fa-solid fa-book-quran', title: 'Online Quran Instruction', desc: 'Patient 1-on-1 online lessons focused on Tajweed accuracy and consistent progress.', tag: 'Remote Learning', backNote: '' },
    { icon: 'fa-solid fa-laptop-file', title: 'Office Admin & Amazon VA', desc: 'Structured documentation, correspondence, and reliable remote e-commerce operations.', tag: 'Operations', backNote: '' }
  ],
  skills: [
    { name: 'Resume Strategy & ATS Optimization', percent: 96, category: 'Career' },
    { name: 'Client Consultation & Positioning', percent: 94, category: 'Career' },
    { name: 'Physics Concepts & Numericals', percent: 95, category: 'Education' },
    { name: 'Online Quran & Tajweed Teaching', percent: 94, category: 'Education' },
    { name: 'Office Administration & Docs', percent: 91, category: 'Operations' },
    { name: 'Amazon Virtual Assistance', percent: 88, category: 'Operations' }
  ],
  competencies: ['Resume Strategy', 'Career Guidance', 'Client Communication', 'Physics Instruction', 'Exam Preparation', 'Online Quran Teaching', 'Office Administration', 'Amazon Virtual Assistance'],
  experience: [
    { role: 'Career Expert', company: 'Pixely Careers', period: '2025 – Present', type: 'Career Strategy', icon: 'fa-solid fa-briefcase', current: true, points: ['Craft targeted, ATS-ready resumes aligned with each applicant’s target roles.', 'Conduct 1-on-1 reviews to sharpen narrative clarity and recruiter impact.'] },
    { role: 'Online Quran Instructor', company: 'Independent Global Instruction', period: '2024 – 2026', type: 'Remote Education', icon: 'fa-solid fa-book-quran', current: false, points: ['Delivered tailored 1-on-1 online Quran lessons adapted to each learner’s pace.', 'Guided Tajweed pronunciation and structured weekly recitation milestones.'] },
    { role: 'Physics Educator', company: 'Islamic Suffah High School', period: '2023 – 2024', type: 'Secondary Education', icon: 'fa-solid fa-atom', current: false, points: ['Taught secondary Physics emphasizing scientific concepts and numericals.', 'Built clear worked examples and classroom assessments.'] },
    { role: 'Physics Instructor', company: 'Ahmed Science Academy', period: '2022 – 2023', type: 'Exam Prep', icon: 'fa-solid fa-flask', current: false, points: ['Led exam-focused Physics sessions covering theory and problem-solving.', 'Supported revision with guided worked solutions and feedback.'] }
  ],
  education: [
    { degree: 'BS in Physics', institute: 'University of Sargodha', period: '2022 – 2026', location: 'Sargodha, PK', desc: 'Classical & modern physics, mathematical methods, and analytical instruction.' },
    { degree: 'FSc (Pre-Engineering)', institute: 'Govt. Central Model Higher Secondary School', period: '2020 – 2022', location: 'Sargodha, PK', desc: '' },
    { degree: 'Matriculation (Science)', institute: 'Govt. High School, Sultanabad', period: '2018 – 2020', location: 'Sargodha, PK', desc: '' }
  ],
  certifications: [
    { title: 'Amazon Virtual Assistant', org: 'University of Sargodha', year: 'Certified', icon: 'fa-brands fa-amazon', desc: 'Store operations, product research, and remote VA workflows.' },
    { title: 'Office Management', org: 'I-CET Academy', year: '2021', icon: 'fa-solid fa-folder-tree', desc: 'Office administration, document preparation, and correspondence.' }
  ],
  highlights: [
    { icon: 'fa-solid fa-bullseye', title: 'Outcome-Focused Precision', text: 'Every resume and lesson is engineered for measurable results—from interviews to higher grades.', tag: 'Results Driven', backNote: '' },
    { icon: 'fa-solid fa-layer-group', title: 'Effortless Clarity', text: 'Complex Physics formulas and scattered career histories turned into clean, structured roadmaps.', tag: 'Structured Approach', backNote: '' },
    { icon: 'fa-solid fa-handshake', title: 'Dedicated 1-on-1 Support', text: 'Direct personal attention, clear milestones, and reliable communication at every step.', tag: 'Personal Mentorship', backNote: '' }
  ],
  socials: {
    showHero: true,
    showFooter: true,
    showContact: true,
    floatingBar: true,
    platforms: {
      linkedin:  { enabled: true,  url: 'https://www.linkedin.com/in/syed-fareed-ul-hassan-898844286', feed: false },
      facebook:  { enabled: true,  url: 'https://www.facebook.com/profile.php?id=100083141644668', feed: false, mode: 'plugin', pageId: '' },
      instagram: { enabled: false, url: '', feed: false },
      youtube:   { enabled: false, url: '', feed: false, channelId: '' },
      tiktok:    { enabled: false, url: '', feed: false },
      x:         { enabled: false, url: '', feed: false },
      github:    { enabled: false, url: '', feed: false },
      whatsapp:  { enabled: false, url: '', feed: false },
      fiverr:    { enabled: false, url: '', feed: false },
      upwork:    { enabled: false, url: '', feed: false },
      website:   { enabled: false, url: '', feed: false }
    },
    posts: []
  },
  contact: {
    formTitle: 'Send a Direct Message',
    formSub: 'Saved securely and delivered straight to my Gmail inbox.',
    gmailTo: 'fareedulhassan0@gmail.com',
    saveToSupabase: true,
    sendGmail: true,
    whatsappButton: true,
    successMsg: "Thank you! Your message has been received — I'll respond shortly."
  },
  footer: {
    tagline: 'Career Expert · Physics Educator',
    text: 'All Rights Reserved.'
  }
};

// 6. SHARED UTILITIES (Used by both index.html and admin.html)
function merge(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(over)) return over;
  if (typeof over === 'object' && base && typeof base === 'object' && !Array.isArray(base)) {
    const out = { ...base };
    for (const k in over) {
      if (Object.prototype.hasOwnProperty.call(over, k)) {
        out[k] = merge(base[k], over[k]);
      }
    }
    return out;
  }
  return over;
}

function orderList(c) {
  const customIds = (c && Array.isArray(c.customSections) ? c.customSections : []).map(x => x.id).filter(Boolean);
  const all = [...DEFAULT_ORDER, ...customIds];
  const valid = new Set(all);
  const saved = Array.isArray(c && c.order) ? c.order.filter((id, i, a) => valid.has(id) && a.indexOf(id) === i) : [];
  all.forEach(id => {
    if (saved.includes(id)) return;
    const ci = saved.indexOf('contact');
    if (ci >= 0 && id !== 'contact') saved.splice(ci, 0, id);
    else saved.push(id);
  });
  return saved;
}

/** Strict URL sanitizer: allows https:, http:, mailto:, tel:, or #anchors; blocks javascript:/vbscript:/untrusted data: */
function safeUrl(raw, allowDataImage = false) {
  const u = String(raw || '').trim();
  if (!u) return '';
  if (u.startsWith('#')) return /^#[a-zA-Z0-9_-]+$/.test(u) ? u : '#';
  if (/^(javascript|vbscript|file):/i.test(u)) return '';
  if (/^data:/i.test(u)) {
    return (allowDataImage && /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u)) ? u : '';
  }
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(u)) return 'https://' + u;
  return '';
}

function parseMedia(raw) {
  let u = String(raw || '').trim();
  if (!u) return null;
  const ifr = u.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if (ifr) u = ifr[1].replace(/&amp;/g, '&');
  if (/^(javascript|vbscript):/i.test(u)) return null;

  let m;
  if ((m = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/))) {
    return { pl: 'youtube', kind: 'iframe', src: `https://www.youtube.com/embed/${m[1]}?rel=0`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, url: `https://www.youtube.com/watch?v=${m[1]}`, play: true };
  }
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
    return { pl: 'vimeo', kind: 'iframe', src: `https://player.vimeo.com/video/${m[1]}`, thumb: '', url: `https://vimeo.com/${m[1]}`, play: true };
  }
  if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]+)/))) {
    const t = m[1].startsWith('reel') ? 'reel' : m[1];
    return { pl: 'instagram', kind: 'iframe', src: `https://www.instagram.com/${t}/${m[2]}/embed/captioned/`, thumb: '', url: `https://www.instagram.com/${t}/${m[2]}/`, h: 560 };
  }
  if ((m = u.match(/tiktok\.com\/(?:@[\w.-]+\/video|embed(?:\/v2)?)\/(\d+)/))) {
    return { pl: 'tiktok', kind: 'iframe', src: `https://www.tiktok.com/embed/v2/${m[1]}`, thumb: '', url: safeUrl(u), h: 680 };
  }
  if (/^https?:\/\/(www\.)?facebook\.com\/plugins\//i.test(u)) {
    return { pl: 'facebook', kind: 'iframe', src: u, thumb: '', url: safeUrl(u), h: 520 };
  }
  if (/^https?:\/\/(www\.|m\.)?(facebook\.com|fb\.watch)\//i.test(u)) {
    const vid = /\/videos?\/|\/reel\/|\/watch|fb\.watch/i.test(u);
    return { pl: 'facebook', kind: 'iframe', src: `https://www.facebook.com/plugins/${vid ? 'video' : 'post'}.php?href=${encodeURIComponent(u)}&show_text=true&width=500`, thumb: '', url: safeUrl(u), h: vid ? 440 : 540 };
  }
  if ((m = u.match(/linkedin\.com\/embed\/feed\/update\/(urn:li:\w+:\d+)/))) {
    return { pl: 'linkedin', kind: 'iframe', src: `https://www.linkedin.com/embed/feed/update/${m[1]}`, thumb: '', url: safeUrl(u), h: 560 };
  }
  if ((m = u.match(/linkedin\.com\/.*?(activity|share|ugcPost)[-:](\d{10,25})/))) {
    return { pl: 'linkedin', kind: 'iframe', src: `https://www.linkedin.com/embed/feed/update/urn:li:${m[1]}:${m[2]}`, thumb: '', url: safeUrl(u), h: 560 };
  }
  if (/\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(u) && /^https?:\/\//i.test(u)) {
    return { pl: 'upload', kind: 'video', src: u, thumb: '', url: u, play: true };
  }
  if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u) || (/^https?:\/\//i.test(u) && (/\.(png|jpe?g|gif|webp|avif)(\?|#|$)/i.test(u) || /supabase\.co\/storage\/v1\/object\/public\/|images\.unsplash\.com|googleusercontent\.com|i\.ytimg\.com/i.test(u)))) {
    return { pl: 'upload', kind: 'image', src: u, thumb: u, url: u };
  }
  const clean = safeUrl(u);
  return clean ? { pl: 'link', kind: 'link', src: clean, thumb: '', url: clean } : null;
}
