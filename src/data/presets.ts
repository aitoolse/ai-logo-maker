import type {
  ColourPalette,
  FaqItem,
  IndustryOption,
  LogoBackground,
  LogoLayout,
  StylePreset,
} from '../types/logo';

export const INDUSTRIES: IndustryOption[] = [
  'Technology',
  'Restaurant & Food',
  'Fashion & Beauty',
  'Health & Fitness',
  'Real Estate',
  'Education',
  'Finance',
  'Creative Agency',
  'Retail & E-commerce',
  'Other',
];

export const LAYOUTS: LogoLayout[] = [
  'Icon + Name',
  'Stacked',
  'Monogram',
  'Wordmark only',
];

export const BACKGROUNDS: LogoBackground[] = ['Transparent', 'White', 'Dark'];

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    tagline: 'Clean Swiss balance',
    description:
      'Stripped-back vector geometry with generous whitespace, single-weight strokes, and crisp neutral letterforms.',
    bestFor: 'Architecture practices, SaaS products, design consultancies, and modern retail.',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    fontWeight: 600,
    letterSpacing: '0.02em',
    textTransform: 'none',
    cornerStyle: 'rounded',
  },
  {
    id: 'modern-tech',
    name: 'Modern Tech',
    tagline: 'Precision & momentum',
    description:
      'Forward-leaning geometric angles, modular marks, and tight neo-grotesque typography engineered for digital screens.',
    bestFor: 'Software startups, AI platforms, cloud tools, fintech, and developer products.',
    fontFamily: "'Outfit', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
    textTransform: 'none',
    cornerStyle: 'rounded',
  },
  {
    id: 'luxury-gold',
    name: 'Luxury Gold',
    tagline: 'Refined prestige',
    description:
      'High-contrast editorial serifs paired with fine crest framing and wide letter-spacing for timeless authority.',
    bestFor: 'Boutique hospitality, jewellery, private wealth, bespoke fashion, and real estate.',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontWeight: 700,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    cornerStyle: 'ornate',
  },
  {
    id: 'bold',
    name: 'Bold',
    tagline: 'High-impact stance',
    description:
      'Heavy-weight display letterforms and solid high-contrast silhouettes designed to command attention at any scale.',
    bestFor: 'Fitness studios, sports gear, logistics, street food, and consumer electronics.',
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
    fontWeight: 800,
    letterSpacing: '-0.025em',
    textTransform: 'uppercase',
    cornerStyle: 'sharp',
  },
  {
    id: 'playful',
    name: 'Playful',
    tagline: 'Friendly & approachable',
    description:
      'Soft pill curves, buoyant icon proportions, and warm open letterforms that feel welcoming and energetic.',
    bestFor: 'EdTech apps, bakeries, pet care, indie cafes, and family-friendly consumer brands.',
    fontFamily: "'Outfit', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: '0em',
    textTransform: 'none',
    cornerStyle: 'pill',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    tagline: 'Heritage badge craft',
    description:
      'Classic emblem framing with subtle double rings and heritage typography that honours craft and longevity.',
    bestFor: 'Coffee roasters, barbershops, artisan bakeries, distilleries, and heritage workshops.',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 700,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    cornerStyle: 'ornate',
  },
  {
    id: 'geometric',
    name: 'Geometric',
    tagline: 'Mathematical symmetry',
    description:
      'Constructed exclusively from pure circles, triangles, and hexagons paired with clean uppercase structure.',
    bestFor: 'Engineering firms, analytics platforms, creative agencies, and Web3 infrastructure.',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: '0.09em',
    textTransform: 'uppercase',
    cornerStyle: 'sharp',
  },
  {
    id: 'elegant-serif',
    name: 'Elegant Serif',
    tagline: 'Editorial sophistication',
    description:
      'Graceful serif proportions paired with delicate linework and understated emblems for cultural and lifestyle brands.',
    bestFor: 'Skincare lines, publishing houses, bridal studios, salons, and wine bars.',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 600,
    letterSpacing: '0.03em',
    textTransform: 'none',
    cornerStyle: 'rounded',
  },
];

export const COLOUR_PALETTES: ColourPalette[] = [
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    primary: '#7C3AED',
    accent: '#2563EB',
    communicates: 'Imagination, modern intelligence, and creative confidence.',
    bestFor: 'AI products, creative studios, SaaS platforms, and design tools.',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    primary: '#059669',
    accent: '#84CC16',
    communicates: 'Vitality, sustainable growth, wellness, and financial clarity.',
    bestFor: 'Health apps, clean-tech, organic food brands, and eco startups.',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    primary: '#F97316',
    accent: '#EC4899',
    communicates: 'Warmth, optimism, creative energy, and bold momentum.',
    bestFor: 'Food & beverage, lifestyle apps, media agencies, and fitness.',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    primary: '#0284C7',
    accent: '#06B6D4',
    communicates: 'Reliability, clarity, calm precision, and global scale.',
    bestFor: 'Cloud software, healthcare, finance, logistics, and education.',
  },
  {
    id: 'charcoal-gold',
    name: 'Charcoal Gold',
    primary: '#111827',
    accent: '#D4AF37',
    communicates: 'Timeless authority, craftsmanship, and understated luxury.',
    bestFor: 'Real estate, legal practices, jewellery, and hospitality.',
  },
  {
    id: 'rose',
    name: 'Rose',
    primary: '#E11D48',
    accent: '#FB7185',
    communicates: 'Passion, boutique charm, confidence, and human connection.',
    bestFor: 'Beauty & skincare, fashion boutiques, florists, and bakeries.',
  },
  {
    id: 'forest',
    name: 'Forest',
    primary: '#166534',
    accent: '#A3E635',
    communicates: 'Grounded trust, heritage craft, and outdoor freshness.',
    bestFor: 'Landscape architecture, outdoor gear, farms, and craft beverages.',
  },
  {
    id: 'mono-black',
    name: 'Mono Black',
    primary: '#111827',
    accent: '#6B7280',
    communicates: 'Architectural discipline, clarity, and timeless versatility.',
    bestFor: 'Editorial studios, fashion labels, galleries, and architecture.',
  },
];

export const LOGO_DESIGN_TIPS = [
  {
    title: 'Keep one clear idea',
    body: 'The strongest logos combine a single recognizable symbol with clean typography. Avoid cramming multiple icons or complex scenes into one mark.',
  },
  {
    title: 'Test at 24px favicon size',
    body: 'Shrink your concept mentally to a browser tab or mobile app icon. Simple geometric silhouettes stay legible while tiny details turn muddy.',
  },
  {
    title: 'Prioritize contrast first',
    body: 'A mark should work cleanly in pure black on white before relying on gradients. Always preview both light and dark backgrounds.',
  },
  {
    title: 'Check trademark availability',
    body: 'Before adopting any generated logo commercially, run a trademark and domain search in your target country and industry class.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is this tool strictly for business logos?',
    answer:
      'Yes. Every output is restricted to a clean brand mark paired with your exact business name and optional tagline on a solid or transparent background—never photos, mockups, scenes, or decorative posters.',
  },
  {
    question: 'Should I download PNG or SVG?',
    answer:
      'Download SVG when you need infinite scalability for websites, print signage, or editing in vector software like Figma or Illustrator. Download the 1024px PNG when you need a ready-to-upload image for social profiles, decks, or storefronts.',
  },
  {
    question: 'How does the transparent background option work?',
    answer:
      'When Transparent is selected, the SVG omits any background rectangle and the 1024px PNG export preserves an alpha channel, allowing you to place your logo cleanly over any website header, photo, or presentation slide.',
  },
  {
    question: 'Can I use these logos commercially?',
    answer:
      'You can export and adapt the instant vector SVG concepts for your projects, though you are responsible for checking trademark, brand name, and domain availability in your jurisdiction before commercial registration. When the optional AI image API is enabled, usage is also subject to the underlying model provider terms.',
  },
  {
    question: 'Why does it say the AI image API is not configured yet?',
    answer:
      'Server-side AI image generation keys are optional and not active in this environment yet. So you never hit a dead end, the tool immediately generates six editable, download-ready vector SVG logo concepts right in your browser.',
  },
  {
    question: 'What business name length works best?',
    answer:
      'Names between 4 and 18 characters (one to three short words) produce the most balanced horizontal and stacked lockups. Longer names up to 40 characters automatically scale down to remain legible without clipping.',
  },
];

export const PORTAL_TOOLS = [
  {
    name: 'Brand Name & Tagline Tools',
    description: 'Explore naming, copy, and creative utilities across the AiToolsE suite.',
    href: 'https://aitoolse.com/',
  },
  {
    name: 'All AiToolsE Web Utilities',
    description: 'Browse all free browser-first productivity, design, and developer tools.',
    href: 'https://aitoolse.com/',
  },
  {
    name: 'Request a New Tool',
    description: 'Need a custom utility on the AiToolsE portal? Send us your suggestion.',
    href: 'https://aitoolse.com/contact-us/',
  },
];
