export type IndustryOption =
  | 'Technology'
  | 'Restaurant & Food'
  | 'Fashion & Beauty'
  | 'Health & Fitness'
  | 'Real Estate'
  | 'Education'
  | 'Finance'
  | 'Creative Agency'
  | 'Retail & E-commerce'
  | 'Other';

export type StylePresetId =
  | 'minimal'
  | 'modern-tech'
  | 'luxury-gold'
  | 'bold'
  | 'playful'
  | 'vintage'
  | 'geometric'
  | 'elegant-serif';

export type PaletteId =
  | 'royal-purple'
  | 'emerald'
  | 'sunset'
  | 'ocean'
  | 'charcoal-gold'
  | 'rose'
  | 'forest'
  | 'mono-black'
  | 'custom';

export type LogoLayout =
  | 'Icon + Name'
  | 'Stacked'
  | 'Monogram'
  | 'Wordmark only';

export type LogoBackground = 'Transparent' | 'White' | 'Dark';

export interface StylePreset {
  id: StylePresetId;
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  fontFamily: string;
  fontWeight: number;
  letterSpacing: string;
  textTransform: 'none' | 'uppercase' | 'lowercase';
  cornerStyle: 'sharp' | 'rounded' | 'pill' | 'ornate';
}

export interface ColourPalette {
  id: Exclude<PaletteId, 'custom'>;
  name: string;
  primary: string;
  accent: string;
  communicates: string;
  bestFor: string;
}

export interface LogoFormState {
  businessName: string;
  tagline: string;
  industry: IndustryOption;
  symbolIdea: string;
  style: StylePresetId;
  paletteId: PaletteId;
  primaryColor: string;
  accentColor: string;
  layout: LogoLayout;
  background: LogoBackground;
}

export interface LogoConcept {
  id: string;
  title: string;
  shapeLabel: string;
  styleName: string;
  svgMarkup: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  primaryColor: string;
  accentColor: string;
  background: LogoBackground;
  layout: LogoLayout;
}

export type ApiConfigState = 'initial' | 'not-configured' | 'configured';

export interface FaqItem {
  question: string;
  answer: string;
}
