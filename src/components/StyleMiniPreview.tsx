import type { StylePresetId } from '../types/logo';

interface StyleMiniPreviewProps {
  styleId: StylePresetId;
  primaryColor: string;
  accentColor: string;
}

export function StyleMiniPreview({
  styleId,
  primaryColor,
  accentColor,
}: StyleMiniPreviewProps) {
  switch (styleId) {
    case 'minimal':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="20"
            height="20"
            rx="5"
            fill="none"
            stroke={primaryColor}
            strokeWidth="2.2"
          />
          <circle cx="14" cy="14" r="4" fill={accentColor} />
        </svg>
      );
    case 'modern-tech':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="9" height="9" rx="2.5" fill={primaryColor} />
          <rect x="16" y="4" width="9" height="9" rx="4.5" fill={accentColor} />
          <rect x="4" y="15" width="9" height="9" rx="4.5" fill={accentColor} />
          <rect x="16" y="15" width="9" height="9" rx="2.5" fill={primaryColor} />
        </svg>
      );
    case 'luxury-gold':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <polygon
            points="18,3 30,14 18,25 6,14"
            fill="none"
            stroke={primaryColor}
            strokeWidth="2"
          />
          <polygon points="18,8 24,14 18,20 12,14" fill={accentColor} />
        </svg>
      );
    case 'bold':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="28" height="20" rx="3" fill={primaryColor} />
          <path d="M11 19V9h6.5a3 3 0 0 1 0 6H11m6.5-1a3 3 0 0 1 0 6H11" stroke="#fff" strokeWidth="2.4" fill="none" />
        </svg>
      );
    case 'playful':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <circle cx="13" cy="14" r="9" fill={primaryColor} />
          <circle cx="23" cy="14" r="9" fill={accentColor} fillOpacity="0.85" />
        </svg>
      );
    case 'vintage':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <circle cx="18" cy="14" r="10.5" fill="none" stroke={primaryColor} strokeWidth="2" />
          <circle
            cx="18"
            cy="14"
            r="7.5"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeDasharray="2.5 2"
          />
          <circle cx="18" cy="14" r="2.5" fill={primaryColor} />
        </svg>
      );
    case 'geometric':
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <polygon points="18,3 29,9.5 29,18.5 18,25 7,18.5 7,9.5" fill={primaryColor} />
          <polygon points="18,8 24,18 12,18" fill={accentColor} />
        </svg>
      );
    case 'elegant-serif':
    default:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
          <text
            x="18"
            y="20"
            textAnchor="middle"
            fill={primaryColor}
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="20"
            fontWeight="700"
          >
            Aa
          </text>
          <line x1="8" y1="24" x2="28" y2="24" stroke={accentColor} strokeWidth="1.8" />
        </svg>
      );
  }
}
