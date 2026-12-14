const CATEGORY_PALETTES = {
  Programming: {
    bg1: '#1e293b',
    bg2: '#0f172a',
    accent: '#38bdf8',
    soft: '#818cf8',
  },
  Design: {
    bg1: '#4a2c2a',
    bg2: '#2d1b18',
    accent: '#f59e0b',
    soft: '#fb7185',
  },
  'Math & Stats': {
    bg1: '#14332b',
    bg2: '#0b1f1a',
    accent: '#34d399',
    soft: '#a7f3d0',
  },
  Languages: {
    bg1: '#3b2654',
    bg2: '#1f1330',
    accent: '#c084fc',
    soft: '#f472b6',
  },
  Music: {
    bg1: '#451a2b',
    bg2: '#250c17',
    accent: '#fb923c',
    soft: '#fda4af',
  },
  Career: {
    bg1: '#2b241d',
    bg2: '#17130f',
    accent: '#e5a96d',
    soft: '#fcd34d',
  },
};

function renderCategoryArtwork(category, palette) {
  switch (category) {
    case 'Programming':
      return (
        <g>
          <rect
            x="24"
            y="22"
            width="156"
            height="86"
            rx="10"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.18)"
          />
          <circle cx="38" cy="34" r="3.5" fill="#fb7185" />
          <circle cx="50" cy="34" r="3.5" fill="#fbbf24" />
          <circle cx="62" cy="34" r="3.5" fill="#34d399" />
          <rect x="38" y="48" width="64" height="6" rx="3" fill={palette.accent} />
          <rect x="38" y="62" width="110" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
          <rect x="48" y="74" width="88" height="5" rx="2.5" fill={palette.soft} opacity="0.85" />
          <rect x="38" y="86" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
          <path
            d="M222 46 L206 64 L222 82 M250 46 L266 64 L250 82 M240 42 L231 86"
            fill="none"
            stroke={palette.accent}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'Design':
      return (
        <g>
          <circle cx="90" cy="64" r="42" fill={palette.soft} opacity="0.24" />
          <circle cx="145" cy="56" r="34" fill={palette.accent} opacity="0.32" />
          <rect
            x="55"
            y="32"
            width="112"
            height="68"
            rx="10"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.25)"
          />
          <path
            d="M72 82 C95 45, 120 92, 148 48"
            fill="none"
            stroke={palette.accent}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="72" cy="82" r="5" fill="#fff" />
          <circle cx="148" cy="48" r="5" fill="#fff" />
          <rect x="200" y="34" width="62" height="62" rx="12" fill="rgba(255,255,255,0.12)" />
          <circle cx="231" cy="65" r="18" fill={palette.accent} opacity="0.85" />
        </g>
      );
    case 'Math & Stats':
      return (
        <g>
          <line x1="36" y1="98" x2="264" y2="98" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
          <line x1="46" y1="24" x2="46" y2="106" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
          <rect x="66" y="66" width="18" height="32" rx="4" fill={palette.soft} opacity="0.65" />
          <rect x="94" y="48" width="18" height="50" rx="4" fill={palette.accent} opacity="0.8" />
          <rect x="122" y="34" width="18" height="64" rx="4" fill={palette.soft} opacity="0.9" />
          <rect x="150" y="54" width="18" height="44" rx="4" fill={palette.accent} opacity="0.7" />
          <path
            d="M188 86 Q216 26 254 44"
            fill="none"
            stroke={palette.accent}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="254" cy="44" r="5" fill="#fff" />
        </g>
      );
    case 'Languages':
      return (
        <g>
          <rect
            x="38"
            y="26"
            width="124"
            height="58"
            rx="14"
            fill="rgba(255,255,255,0.14)"
            stroke="rgba(255,255,255,0.22)"
          />
          <rect x="56" y="44" width="76" height="7" rx="3.5" fill={palette.accent} />
          <rect x="56" y="58" width="54" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
          <rect
            x="136"
            y="54"
            width="126"
            height="54"
            rx="14"
            fill={palette.accent}
            opacity="0.25"
            stroke={palette.accent}
          />
          <rect x="156" y="72" width="84" height="6" rx="3" fill="#fff" opacity="0.85" />
          <rect x="156" y="85" width="58" height="6" rx="3" fill={palette.soft} />
        </g>
      );
    case 'Music':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((row) => (
            <line
              key={row}
              x1="28"
              y1={36 + row * 14}
              x2="272"
              y2={36 + row * 14}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
            />
          ))}
          <circle cx="94" cy="78" r="14" fill={palette.accent} />
          <line x1="106" y1="78" x2="106" y2="30" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
          <circle cx="158" cy="64" r="14" fill={palette.soft} />
          <line x1="170" y1="64" x2="170" y2="20" stroke={palette.soft} strokeWidth="4" strokeLinecap="round" />
          <path d="M106 30 L170 20" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <rect x="210" y="42" width="8" height="44" rx="4" fill={palette.accent} opacity="0.8" />
          <rect x="226" y="30" width="8" height="68" rx="4" fill={palette.soft} opacity="0.85" />
          <rect x="242" y="48" width="8" height="32" rx="4" fill="#fff" opacity="0.7" />
        </g>
      );
    default:
      // Career
      return (
        <g>
          <rect
            x="56"
            y="42"
            width="108"
            height="64"
            rx="12"
            fill="rgba(255,255,255,0.12)"
            stroke={palette.accent}
            strokeWidth="2"
          />
          <path
            d="M90 42 L90 30 C90 26, 94 24, 98 24 L122 24 C126 24, 130 26, 130 30 L130 42"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
          />
          <line x1="56" y1="68" x2="164" y2="68" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <circle cx="226" cy="56" r="26" fill={palette.accent} opacity="0.25" />
          <path
            d="M214 56 L223 65 L240 46"
            fill="none"
            stroke={palette.accent}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
  }
}

export default function OfferPictorial({ category, duration, offerId }) {
  const palette = CATEGORY_PALETTES[category] || CATEGORY_PALETTES.Career;
  const gradId = `pict-grad-${offerId}`;

  return (
    <div className="offer-pictorial">
      <svg
        viewBox="0 0 300 128"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.bg1} />
            <stop offset="100%" stopColor={palette.bg2} />
          </linearGradient>
        </defs>
        <rect width="300" height="128" fill={`url(#${gradId})`} />
        <circle cx="270" cy="18" r="56" fill={palette.accent} opacity="0.14" />
        <circle cx="24" cy="116" r="44" fill={palette.soft} opacity="0.12" />
        {renderCategoryArtwork(category, palette)}
      </svg>
      <span className="pictorial-duration-pill">{duration} min</span>
    </div>
  );
}
