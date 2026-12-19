import { STYLE_PRESETS } from '../data/presets';
import type {
  IndustryOption,
  LogoBackground,
  LogoConcept,
  LogoFormState,
  LogoLayout,
  StylePreset,
  StylePresetId,
} from '../types/logo';

type SymbolKey =
  | 'leaf'
  | 'rocket'
  | 'bolt'
  | 'star'
  | 'diamond'
  | 'shield'
  | 'crown'
  | 'house'
  | 'cup'
  | 'heart'
  | 'book'
  | 'mountain'
  | 'wave'
  | 'globe'
  | 'flame'
  | 'code'
  | 'bag'
  | 'prism';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function slugifyBusinessName(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'brand';
}

function getRelativeLuminance(hex: string): number {
  const normalized = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return 0.3;
  const r = parseInt(normalized.slice(0, 2), 16) / 255;
  const g = parseInt(normalized.slice(2, 4), 16) / 255;
  const b = parseInt(normalized.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function extractRequestedLetter(symbolIdea: string, businessName: string): string {
  const letterMatch = symbolIdea.match(/\b(?:letter|initial|monogram)\s+([a-zA-Z0-9])\b/i);
  if (letterMatch?.[1]) {
    return letterMatch[1].toUpperCase();
  }
  const singleChar = symbolIdea.trim().match(/^([a-zA-Z0-9]{1,2})$/);
  if (singleChar?.[1]) {
    return singleChar[1].toUpperCase();
  }
  const words = businessName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase();
  }
  return (words[0]?.[0] ?? 'N').toUpperCase();
}

export function normalizeSymbolConcept(symbolIdea: string, industry: IndustryOption): {
  symbolKey: SymbolKey;
  label: string;
} {
  const text = symbolIdea.toLowerCase();

  const keywordMap: Array<[RegExp, SymbolKey, string]> = [
    [/(leaf|plant|tree|eco|green|herb|nature|botanical|forest|organic|flower)/, 'leaf', 'Botanical Leaf'],
    [/(rocket|space|launch|orbit|shuttle|astro|nova|comet|planet)/, 'rocket', 'Orbital Arrow'],
    [/(bolt|lightning|flash|electric|energy|power|spark|charge|volt)/, 'bolt', 'Kinetic Bolt'],
    [/(star|sparkle|north|constellation|galaxy|stellar)/, 'star', 'North Star'],
    [/(diamond|gem|jewel|crystal|facet|luxury|prism)/, 'diamond', 'Faceted Gem'],
    [/(shield|secure|guard|vault|safe|trust|lock|defense)/, 'shield', 'Heritage Shield'],
    [/(crown|royal|king|queen|crest|imperial|elite|regal)/, 'crown', 'Crest Crown'],
    [/(house|home|roof|estate|building|arch|property|villa|tower)/, 'house', 'Architectural Roof'],
    [/(coffee|cup|tea|cafe|mug|drink|bistro|food|fork|kitchen|bakery|chef)/, 'cup', 'Craft Vessel'],
    [/(heart|care|love|health|pulse|wellness|fitness|gym|medical|clinic)/, 'heart', 'Vitality Mark'],
    [/(book|learn|edu|school|academy|pen|studio|read|page)/, 'book', 'Open Folio'],
    [/(mountain|peak|summit|alp|trail|ridge|climb|camp)/, 'mountain', 'Summit Peak'],
    [/(wave|ocean|water|sea|river|aqua|flow|drop|stream)/, 'wave', 'Flow Wave'],
    [/(globe|world|earth|planet|atlas|network|connect)/, 'globe', 'Meridian Sphere'],
    [/(flame|fire|heat|ember|ignite|torch)/, 'flame', 'Clean Flame'],
    [/(code|tech|chip|ai|data|bot|pixel|circuit|cloud|app|cyber)/, 'code', 'Modular Nodes'],
    [/(bag|shop|store|retail|cart|commerce|box|package)/, 'bag', 'Commerce Emblem'],
  ];

  for (const [pattern, key, label] of keywordMap) {
    if (pattern.test(text)) {
      return { symbolKey: key, label };
    }
  }

  const industryDefaultMap: Record<IndustryOption, { symbolKey: SymbolKey; label: string }> = {
    Technology: { symbolKey: 'code', label: 'Modular Nodes' },
    'Restaurant & Food': { symbolKey: 'cup', label: 'Craft Vessel' },
    'Fashion & Beauty': { symbolKey: 'diamond', label: 'Faceted Gem' },
    'Health & Fitness': { symbolKey: 'heart', label: 'Vitality Mark' },
    'Real Estate': { symbolKey: 'house', label: 'Architectural Roof' },
    Education: { symbolKey: 'book', label: 'Open Folio' },
    Finance: { symbolKey: 'shield', label: 'Trust Shield' },
    'Creative Agency': { symbolKey: 'star', label: 'Studio Star' },
    'Retail & E-commerce': { symbolKey: 'bag', label: 'Commerce Emblem' },
    Other: { symbolKey: 'prism', label: 'Geometric Prism' },
  };

  return industryDefaultMap[industry];
}

function renderSymbolPath(symbolKey: SymbolKey, color: string, accent: string): string {
  // Coordinates centered around (0, 0) in a roughly -28..28 box
  switch (symbolKey) {
    case 'leaf':
      return `
        <path d="M-16 14 C-18 -8, 2 -22, 20 -20 C22 -2, 8 18, -16 14 Z" fill="${color}" />
        <path d="M-14 12 C-4 4, 6 -4, 15 -14" stroke="${accent}" stroke-width="3.2" stroke-linecap="round" fill="none" />
      `;
    case 'rocket':
      return `
        <path d="M0 -24 C10 -14, 13 -2, 11 10 L0 18 L-11 10 C-13 -2, -10 -14, 0 -24 Z" fill="${color}" />
        <circle cx="0" cy="-4" r="4.5" fill="${accent}" />
        <path d="M-11 4 L-20 14 L-10 14 Z M11 4 L20 14 L10 14 Z" fill="${accent}" />
      `;
    case 'bolt':
      return `
        <path d="M4 -24 L-16 2 L-2 2 L-6 24 L16 -4 L2 -4 Z" fill="${color}" />
        <circle cx="14" cy="-16" r="4" fill="${accent}" />
      `;
    case 'star':
      return `
        <path d="M0 -24 L6.5 -6.5 L24 0 L6.5 6.5 L0 24 L-6.5 6.5 L-24 0 L-6.5 -6.5 Z" fill="${color}" />
        <circle cx="0" cy="0" r="4.5" fill="${accent}" />
      `;
    case 'diamond':
      return `
        <polygon points="0,-24 22,0 0,24 -22,0" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round" />
        <polygon points="0,-13 12,0 0,13 -12,0" fill="${accent}" />
      `;
    case 'shield':
      return `
        <path d="M0 -23 L20 -15 V2 C20 13, 10 21, 0 25 C-10 21, -20 13, -20 2 V-15 Z" fill="${color}" />
        <path d="M-7 0 L-2 6 L9 -6" stroke="${accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      `;
    case 'crown':
      return `
        <path d="M-22 14 L-24 -8 L-10 4 L0 -16 L10 4 L24 -8 L22 14 Z" fill="${color}" stroke-linejoin="round" />
        <rect x="-20" y="17" width="40" height="5" rx="2.5" fill="${accent}" />
      `;
    case 'house':
      return `
        <path d="M-22 2 L0 -20 L22 2" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M-14 2 V18 H14 V2" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <rect x="-4" y="6" width="8" height="12" rx="1.5" fill="${accent}" />
      `;
    case 'cup':
      return `
        <path d="M-16 -6 H12 V8 C12 16, 6 21, -2 21 C-10 21, -16 16, -16 8 Z" fill="${color}" />
        <path d="M12 -2 H18 C22 -2, 22 9, 18 9 H12" stroke="${color}" stroke-width="3.5" fill="none" />
        <path d="M-7 -18 C-7 -13, -3 -13, -3 -10 M3 -19 C3 -14, 7 -14, 7 -10" stroke="${accent}" stroke-width="3" stroke-linecap="round" fill="none" />
      `;
    case 'heart':
      return `
        <path d="M0 20 C-14 10, -22 1, -22 -9 C-22 -17, -15 -22, -8 -22 C-3 -22, 0 -18, 0 -15 C0 -18, 3 -22, 8 -22 C15 -22, 22 -17, 22 -9 C22 1, 14 10, 0 20 Z" fill="${color}" />
        <path d="M-10 -2 H-4 L-1 -8 L3 5 L6 -2 H11" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      `;
    case 'book':
      return `
        <path d="M-21 -14 C-12 -18, -3 -16, 0 -11 C3 -16, 12 -18, 21 -14 V15 C12 11, 3 13, 0 18 C-3 13, -12 11, -21 15 Z" fill="${color}" />
        <line x1="0" y1="-11" x2="0" y2="18" stroke="${accent}" stroke-width="3" />
      `;
    case 'mountain':
      return `
        <polygon points="-24,18 -4,-18 14,18" fill="${color}" />
        <polygon points="0,18 13,-8 25,18" fill="${accent}" opacity="0.92" />
      `;
    case 'wave':
      return `
        <path d="M-22 -4 C-14 -14, -4 -14, 2 -4 C8 6, 16 6, 22 -4" stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none" />
        <path d="M-22 10 C-14 0, -4 0, 2 10 C8 20, 16 20, 22 10" stroke="${accent}" stroke-width="5" stroke-linecap="round" fill="none" />
      `;
    case 'globe':
      return `
        <circle cx="0" cy="0" r="20" stroke="${color}" stroke-width="4" fill="none" />
        <ellipse cx="0" cy="0" rx="9" ry="20" stroke="${accent}" stroke-width="3" fill="none" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="${color}" stroke-width="3" />
      `;
    case 'flame':
      return `
        <path d="M2 -23 C14 -12, 19 -1, 16 10 C13 19, 5 23, -2 23 C-12 23, -18 15, -18 5 C-18 -5, -10 -12, -4 -17 C-4 -10, 0 -7, 2 -23 Z" fill="${color}" />
        <path d="M0 2 C5 7, 6 14, 0 18 C-6 14, -5 7, 0 2 Z" fill="${accent}" />
      `;
    case 'code':
      return `
        <rect x="-20" y="-20" width="16" height="16" rx="4" fill="${color}" />
        <rect x="4" y="-20" width="16" height="16" rx="8" fill="${accent}" />
        <rect x="-20" y="4" width="16" height="16" rx="8" fill="${accent}" />
        <rect x="4" y="4" width="16" height="16" rx="4" fill="${color}" />
      `;
    case 'bag':
      return `
        <path d="M-18 -6 H18 L20 20 H-20 Z" rx="4" fill="${color}" />
        <path d="M-9 -6 V-13 C-9 -19, 9 -19, 9 -13 V-6" stroke="${accent}" stroke-width="4" stroke-linecap="round" fill="none" />
      `;
    case 'prism':
    default:
      return `
        <polygon points="0,-23 22,16 -22,16" fill="${color}" />
        <polygon points="0,-8 12,16 -12,16" fill="${accent}" />
      `;
  }
}

function getStylePreset(id: StylePresetId): StylePreset {
  return STYLE_PRESETS.find((s) => s.id === id) ?? STYLE_PRESETS[0];
}

function formatDisplayText(name: string, style: StylePreset): string {
  const trimmed = name.trim();
  if (style.textTransform === 'uppercase') return trimmed.toUpperCase();
  if (style.textTransform === 'lowercase') return trimmed.toLowerCase();
  return trimmed;
}

function computeTextSizing(name: string, maxWidth: number, baseSize: number): number {
  const len = name.trim().length;
  if (len <= 10) return baseSize;
  const approxCharWidth = 0.62;
  const estimated = maxWidth / (len * approxCharWidth);
  return Math.max(18, Math.min(baseSize, Math.floor(estimated)));
}

function resolveColorsForBackground(
  primary: string,
  accent: string,
  background: LogoBackground
): {
  bgRect: string;
  inkColor: string;
  taglineColor: string;
  markPrimary: string;
  markAccent: string;
  contrastFill: string;
} {
  const primaryLum = getRelativeLuminance(primary);
  const accentLum = getRelativeLuminance(accent);

  if (background === 'Dark') {
    return {
      bgRect: `<rect width="100%" height="100%" fill="#0F172A" />`,
      inkColor: '#F8FAFC',
      taglineColor: '#94A3B8',
      markPrimary: primaryLum < 0.08 ? '#F8FAFC' : primary,
      markAccent: accentLum < 0.08 ? '#CBD5E1' : accent,
      contrastFill: '#0F172A',
    };
  }

  if (background === 'White') {
    return {
      bgRect: `<rect width="100%" height="100%" fill="#FFFFFF" />`,
      inkColor: primaryLum < 0.35 ? primary : '#0F172A',
      taglineColor: '#64748B',
      markPrimary: primary,
      markAccent: accent,
      contrastFill: '#FFFFFF',
    };
  }

  // Transparent background: omit bgRect completely, keep clean dark-friendly high-contrast ink
  return {
    bgRect: '',
    inkColor: primaryLum < 0.35 ? primary : '#0F172A',
    taglineColor: '#475569',
    markPrimary: primary,
    markAccent: accent,
    contrastFill: '#FFFFFF',
  };
}

function renderMarkVariant(
  variantIndex: number,
  initials: string,
  symbolKey: SymbolKey,
  markPrimary: string,
  markAccent: string,
  contrastFill: string,
  style: StylePreset,
  gradId: string
): { markup: string; shapeLabel: string; conceptTitle: string } {
  const isOrnate = style.cornerStyle === 'ornate';
  const isSharp = style.cornerStyle === 'sharp';
  const rx = isSharp ? 6 : style.cornerStyle === 'pill' ? 28 : 18;

  switch (variantIndex % 6) {
    case 0: {
      // Concept 1: Monogram badge (rounded square / sharp square / pill)
      return {
        conceptTitle: 'Monogram Crest',
        shapeLabel: isSharp ? 'Structured Square' : 'Rounded Squircle',
        markup: `
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${markPrimary}" />
              <stop offset="100%" stop-color="${markAccent}" />
            </linearGradient>
          </defs>
          <rect x="-42" y="-42" width="84" height="84" rx="${rx}" fill="url(#${gradId})" />
          ${
            isOrnate
              ? `<rect x="-36" y="-36" width="72" height="72" rx="${Math.max(4, rx - 4)}" fill="none" stroke="${contrastFill}" stroke-opacity="0.45" stroke-width="1.5" />`
              : ''
          }
          <text x="0" y="13" text-anchor="middle" fill="#FFFFFF" font-family="${escapeXml(style.fontFamily)}" font-size="${initials.length > 1 ? 34 : 40}" font-weight="700" letter-spacing="0.03em">${escapeXml(initials)}</text>
        `,
      };
    }
    case 1: {
      // Concept 2: Pure symbolic emblem in subtle ring/frame
      return {
        conceptTitle: 'Iconic Symbol',
        shapeLabel: 'Vector Emblem',
        markup: `
          <circle cx="0" cy="0" r="42" fill="${markPrimary}" fill-opacity="0.1" stroke="${markPrimary}" stroke-width="3" />
          <g transform="scale(1.12)">
            ${renderSymbolPath(symbolKey, markPrimary, markAccent)}
          </g>
        `,
      };
    }
    case 2: {
      // Concept 3: Hexagonal prism mark
      return {
        conceptTitle: 'Hexagon Mark',
        shapeLabel: 'Geometric Hexagon',
        markup: `
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${markPrimary}" />
              <stop offset="100%" stop-color="${markAccent}" />
            </linearGradient>
          </defs>
          <polygon points="0,-45 39,-22.5 39,22.5 0,45 -39,22.5 -39,-22.5" fill="url(#${gradId})" />
          <polygon points="0,-34 29,-17 29,17 0,34 -29,17 -29,-17" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5" />
          <g transform="scale(0.85)">
            ${renderSymbolPath(symbolKey, '#FFFFFF', markAccent === markPrimary ? '#E2E8F0' : '#FFFFFF')}
          </g>
        `,
      };
    }
    case 3: {
      // Concept 4: Circular seal with monogram + accent arc
      return {
        conceptTitle: 'Circular Seal',
        shapeLabel: 'Double-Ring Badge',
        markup: `
          <circle cx="0" cy="0" r="42" fill="none" stroke="${markPrimary}" stroke-width="4" />
          <circle cx="0" cy="0" r="33" fill="none" stroke="${markAccent}" stroke-width="1.75" stroke-dasharray="${isOrnate ? '4 3' : 'none'}" />
          <text x="0" y="12" text-anchor="middle" fill="${markPrimary}" font-family="${escapeXml(style.fontFamily)}" font-size="${initials.length > 1 ? 30 : 36}" font-weight="700">${escapeXml(initials)}</text>
          <circle cx="0" cy="-33" r="4.5" fill="${markAccent}" />
        `,
      };
    }
    case 4: {
      // Concept 5: Abstract interlocking geometric duo-tone
      return {
        conceptTitle: 'Interlocking Arcs',
        shapeLabel: 'Abstract Duo-Tone',
        markup: `
          <circle cx="-13" cy="0" r="27" fill="${markPrimary}" fill-opacity="0.92" />
          <circle cx="13" cy="0" r="27" fill="${markAccent}" fill-opacity="0.82" />
          <path d="M0 -23.5 A27 27 0 0 1 0 23.5 A27 27 0 0 1 0 -23.5 Z" fill="#FFFFFF" fill-opacity="0.28" />
        `,
      };
    }
    case 5:
    default: {
      // Concept 6: Architectural shield / kinetic diamond frame
      return {
        conceptTitle: 'Diamond Crest',
        shapeLabel: 'Rotated Crest',
        markup: `
          <g transform="rotate(45)">
            <rect x="-31" y="-31" width="62" height="62" rx="${isSharp ? 4 : 12}" fill="${markPrimary}" />
            <rect x="-24" y="-24" width="48" height="48" rx="${isSharp ? 2 : 8}" fill="none" stroke="${markAccent}" stroke-width="2.5" />
          </g>
          <text x="0" y="11" text-anchor="middle" fill="#FFFFFF" font-family="${escapeXml(style.fontFamily)}" font-size="${initials.length > 1 ? 26 : 32}" font-weight="700">${escapeXml(initials)}</text>
        `,
      };
    }
  }
}

export function buildSingleLogoSvg(options: {
  businessName: string;
  tagline: string;
  styleId: StylePresetId;
  primaryColor: string;
  accentColor: string;
  industry: IndustryOption;
  symbolIdea: string;
  layout: LogoLayout;
  background: LogoBackground;
  variantIndex: number;
  uid: string;
}): {
  svgMarkup: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  shapeLabel: string;
  conceptTitle: string;
  styleName: string;
} {
  const style = getStylePreset(options.styleId);
  const displayTitle = formatDisplayText(options.businessName, style);
  const safeTitle = escapeXml(displayTitle);
  const trimmedTagline = options.tagline.trim();
  const safeTagline = escapeXml(trimmedTagline.toUpperCase());
  const initials = extractRequestedLetter(options.symbolIdea, options.businessName);
  const { symbolKey, label: symbolLabel } = normalizeSymbolConcept(
    options.symbolIdea,
    options.industry
  );

  const colors = resolveColorsForBackground(
    options.primaryColor,
    options.accentColor,
    options.background
  );

  const gradId = `lg_${options.uid}`;
  const mark = renderMarkVariant(
    options.variantIndex,
    initials,
    symbolKey,
    colors.markPrimary,
    colors.markAccent,
    colors.contrastFill,
    style,
    gradId
  );

  let viewBoxWidth = 640;
  let viewBoxHeight = 240;
  let bodyContent = '';

  if (options.layout === 'Icon + Name') {
    viewBoxWidth = 640;
    viewBoxHeight = 240;
    const fontSize = computeTextSizing(displayTitle, 380, 44);
    const titleY = trimmedTagline ? 114 : 134;
    const taglineY = titleY + 34;

    bodyContent = `
      <g transform="translate(106, 120)">
        ${mark.markup}
      </g>
      <text
        x="184"
        y="${titleY}"
        fill="${colors.inkColor}"
        font-family="${escapeXml(style.fontFamily)}"
        font-size="${fontSize}"
        font-weight="${style.fontWeight}"
        letter-spacing="${style.letterSpacing}"
      >${safeTitle}</text>
      ${
        trimmedTagline
          ? `<text x="186" y="${taglineY}" fill="${colors.taglineColor}" font-family="'DM Sans', system-ui, sans-serif" font-size="15" font-weight="500" letter-spacing="0.16em">${safeTagline}</text>`
          : ''
      }
    `;
  } else if (options.layout === 'Stacked') {
    viewBoxWidth = 540;
    viewBoxHeight = 340;
    const fontSize = computeTextSizing(displayTitle, 460, 42);
    const titleY = 232;
    const taglineY = 268;

    bodyContent = `
      <g transform="translate(270, 114) scale(1.12)">
        ${mark.markup}
      </g>
      <text
        x="270"
        y="${titleY}"
        text-anchor="middle"
        fill="${colors.inkColor}"
        font-family="${escapeXml(style.fontFamily)}"
        font-size="${fontSize}"
        font-weight="${style.fontWeight}"
        letter-spacing="${style.letterSpacing}"
      >${safeTitle}</text>
      ${
        trimmedTagline
          ? `<text x="270" y="${taglineY}" text-anchor="middle" fill="${colors.taglineColor}" font-family="'DM Sans', system-ui, sans-serif" font-size="14" font-weight="500" letter-spacing="0.18em">${safeTagline}</text>`
          : ''
      }
    `;
  } else if (options.layout === 'Monogram') {
    viewBoxWidth = 480;
    viewBoxHeight = 350;
    const fontSize = computeTextSizing(displayTitle, 400, 28);
    const titleY = 276;
    const taglineY = 306;

    bodyContent = `
      <g transform="translate(240, 134) scale(1.42)">
        ${mark.markup}
      </g>
      <text
        x="240"
        y="${titleY}"
        text-anchor="middle"
        fill="${colors.inkColor}"
        font-family="${escapeXml(style.fontFamily)}"
        font-size="${fontSize}"
        font-weight="${style.fontWeight}"
        letter-spacing="0.12em"
      >${safeTitle}</text>
      ${
        trimmedTagline
          ? `<text x="240" y="${taglineY}" text-anchor="middle" fill="${colors.taglineColor}" font-family="'DM Sans', system-ui, sans-serif" font-size="13" font-weight="500" letter-spacing="0.18em">${safeTagline}</text>`
          : ''
      }
    `;
  } else {
    // Wordmark only
    viewBoxWidth = 640;
    viewBoxHeight = 220;
    const fontSize = computeTextSizing(displayTitle, 540, 52);
    const titleY = trimmedTagline ? 104 : 118;
    const accentRuleY = titleY + 20;
    const taglineY = accentRuleY + 28;
    const variantOffsets = [96, 140, 72, 120, 160, 84];
    const ruleHalfWidth = variantOffsets[options.variantIndex % variantOffsets.length];

    bodyContent = `
      <text
        x="320"
        y="${titleY}"
        text-anchor="middle"
        fill="${colors.inkColor}"
        font-family="${escapeXml(style.fontFamily)}"
        font-size="${fontSize}"
        font-weight="${style.fontWeight}"
        letter-spacing="${style.letterSpacing}"
      >${safeTitle}</text>
      <defs>
        <linearGradient id="${gradId}_wm" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${colors.markPrimary}" />
          <stop offset="100%" stop-color="${colors.markAccent}" />
        </linearGradient>
      </defs>
      <rect x="${320 - ruleHalfWidth}" y="${accentRuleY}" width="${ruleHalfWidth * 2}" height="4" rx="2" fill="url(#${gradId}_wm)" />
      ${
        trimmedTagline
          ? `<text x="320" y="${taglineY}" text-anchor="middle" fill="${colors.taglineColor}" font-family="'DM Sans', system-ui, sans-serif" font-size="14" font-weight="500" letter-spacing="0.2em">${safeTagline}</text>`
          : ''
      }
    `;
  }

  const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBoxWidth} ${viewBoxHeight}" width="${viewBoxWidth}" height="${viewBoxHeight}" role="img" aria-label="${safeTitle} logo">${colors.bgRect}${bodyContent}</svg>`;

  const shapeLabel =
    options.variantIndex % 6 === 1 || options.variantIndex % 6 === 2
      ? `${mark.shapeLabel} (${symbolLabel})`
      : mark.shapeLabel;

  return {
    svgMarkup,
    viewBoxWidth,
    viewBoxHeight,
    shapeLabel,
    conceptTitle: mark.conceptTitle,
    styleName: style.name,
  };
}

export function generateLogoConcepts(form: LogoFormState, shuffleSeed = 0): LogoConcept[] {
  const variantOrder = [0, 1, 2, 3, 4, 5].map((i) => (i + shuffleSeed) % 6);

  return variantOrder.map((variantIdx, idx) => {
    const uid = `${Date.now().toString(36)}_${shuffleSeed}_${idx}`;
    const built = buildSingleLogoSvg({
      businessName: form.businessName.trim() || 'Nova Studio',
      tagline: form.tagline,
      styleId: form.style,
      primaryColor: form.primaryColor,
      accentColor: form.accentColor,
      industry: form.industry,
      symbolIdea: form.symbolIdea,
      layout: form.layout,
      background: form.background,
      variantIndex: variantIdx,
      uid,
    });

    return {
      id: `concept-${idx + 1}-${variantIdx}-${shuffleSeed}`,
      title: built.conceptTitle,
      shapeLabel: built.shapeLabel,
      styleName: built.styleName,
      svgMarkup: built.svgMarkup,
      viewBoxWidth: built.viewBoxWidth,
      viewBoxHeight: built.viewBoxHeight,
      primaryColor: form.primaryColor,
      accentColor: form.accentColor,
      background: form.background,
      layout: form.layout,
    };
  });
}

export function downloadSvgLogo(concept: LogoConcept, businessName: string): void {
  const slug = slugifyBusinessName(businessName);
  const blob = new Blob([concept.svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${slug}-logo.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function downloadPngLogo(concept: LogoConcept, businessName: string): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly even if fonts API rejects
    }
  }

  const slug = slugifyBusinessName(businessName);
  const targetWidth = 1024;
  const targetHeight = Math.round((targetWidth * concept.viewBoxHeight) / concept.viewBoxWidth);

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (concept.background === 'White') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else if (concept.background === 'Dark') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else {
    ctx.clearRect(0, 0, targetWidth, targetHeight);
  }

  const encodedSvg = encodeURIComponent(concept.svgMarkup);
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodedSvg}`;

  await new Promise<void>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Canvas PNG export failed'));
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${slug}-logo.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        resolve();
      }, 'image/png');
    };
    img.onerror = () => reject(new Error('Unable to rasterize SVG'));
    img.src = dataUrl;
  });
}

export function downloadDataUrlPng(imageDataUrl: string, businessName: string): void {
  const slug = slugifyBusinessName(businessName);
  const link = document.createElement('a');
  link.href = imageDataUrl;
  link.download = `${slug}-ai-logo.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
