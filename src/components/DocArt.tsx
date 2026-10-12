/**
 * Bespoke SVG banner art for the static doc pages. Each scene is drawn from
 * the same visual vocabulary as the app itself (grid, nodes, signal lines) so
 * the pages feel part of the product rather than pasted-on decoration.
 */

export type DocArtVariant = "privacy" | "terms" | "guide";

/** Shared backdrop: perspective grid + drifting signal line. */
function Backdrop({ id }: { id: string }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 720 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${id}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M40 0H0v40"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="720" height="200" fill={`url(#${id}-grid)`} opacity="0.5" />
      <path
        d="M0 150 C 90 150 110 120 180 120 S 290 150 360 150 470 96 540 96 650 132 720 132"
        fill="none"
        stroke={`url(#${id}-fade)`}
        strokeWidth="2"
      />
    </svg>
  );
}

export function DocArt({ variant }: { variant: DocArtVariant }) {
  if (variant === "privacy") {
    return (
      <div className="relative h-full w-full">
        <Backdrop id="privacy" />
        {/* Padlock built from the app's own grid tiles */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 720 200"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g transform="translate(468 44)">
            <rect
              x="0"
              y="52"
              width="112"
              height="86"
              rx="16"
              fill="var(--primary)"
              opacity="0.14"
            />
            <rect
              x="0"
              y="52"
              width="112"
              height="86"
              rx="16"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
            />
            <path
              d="M22 52 V30 a34 34 0 0 1 68 0 V52"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="56" cy="88" r="12" fill="var(--primary)" />
            <path
              d="M50 96 h12 l3 24 h-18 Z"
              fill="var(--primary)"
            />
          </g>
          {/* floating data tiles being "locked" */}
          <g opacity="0.75">
            <rect x="120" y="58" width="34" height="34" rx="8" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="164" y="74" width="34" height="34" rx="8" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.5" />
            <rect x="208" y="58" width="34" height="34" rx="8" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="150" y="118" width="34" height="34" rx="8" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="194" y="118" width="34" height="34" rx="8" fill="var(--primary)" opacity="0.2" stroke="var(--primary)" strokeWidth="1.5" />
            <circle cx="106" cy="132" r="5" fill="var(--primary)" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === "terms") {
    return (
      <div className="relative h-full w-full">
        <Backdrop id="terms" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 720 200"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* stacked contract sheets */}
          <g transform="translate(96 34)">
            <rect x="14" y="10" width="120" height="150" rx="12" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" opacity="0.55" />
            <rect x="7" y="5" width="120" height="150" rx="12" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" opacity="0.8" />
            <rect x="0" y="0" width="120" height="150" rx="12" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
            <rect x="16" y="18" width="64" height="8" rx="4" fill="var(--primary)" opacity="0.7" />
            <rect x="16" y="38" width="88" height="6" rx="3" fill="var(--border)" />
            <rect x="16" y="52" width="88" height="6" rx="3" fill="var(--border)" />
            <rect x="16" y="66" width="66" height="6" rx="3" fill="var(--border)" />
            <rect x="16" y="86" width="88" height="6" rx="3" fill="var(--border)" />
            <rect x="16" y="100" width="52" height="6" rx="3" fill="var(--border)" />
            {/* signature flourish */}
            <path
              d="M18 132 c 10 -16 18 10 28 -4 s 16 -12 26 2 18 -6 30 -12"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
          {/* agreement seal */}
          <g transform="translate(268 74)">
            <circle r="40" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeDasharray="4 7" />
            <circle r="28" fill="var(--primary)" opacity="0.12" />
            <path
              d="M-11 1 l8 8 16 -18"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          {/* balance beam, right side */}
          <g transform="translate(540 46)" opacity="0.9">
            <rect x="44" y="0" width="6" height="104" rx="3" fill="var(--border)" />
            <rect x="0" y="104" width="94" height="6" rx="3" fill="var(--border)" />
            <path d="M18 22 H 76" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
            <circle cx="18" cy="22" r="14" fill="var(--card)" stroke="var(--primary)" strokeWidth="2.5" />
            <circle cx="76" cy="22" r="14" fill="var(--card)" stroke="var(--border)" strokeWidth="2.5" />
            <path d="M18 22 l-10 16 h20 Z" fill="var(--primary)" opacity="0.35" />
            <path d="M76 22 l-10 16 h20 Z" fill="var(--border)" opacity="0.5" />
            <circle cx="47" cy="8" r="5" fill="var(--primary)" />
          </g>
        </svg>
      </div>
    );
  }

  /* guide — the skill-tree trail */
  return (
    <div className="relative h-full w-full">
      <Backdrop id="guide" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 720 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* trail of nodes: mastered → training → locked */}
        <path
          d="M96 140 C 180 140 190 84 276 84 S 384 132 470 132 560 70 640 70"
          fill="none"
          stroke="var(--border)"
          strokeWidth="2.5"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
        <g>
          {/* mastered */}
          <circle cx="96" cy="140" r="20" fill="var(--primary)" />
          <path d="M87 140 l7 7 14 -15" fill="none" stroke="var(--primary-foreground)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* mastered */}
          <circle cx="276" cy="84" r="20" fill="var(--primary)" />
          <path d="M267 84 l7 7 14 -15" fill="none" stroke="var(--primary-foreground)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* in training */}
          <circle cx="470" cy="132" r="20" fill="var(--card)" stroke="var(--primary)" strokeWidth="3.5" />
          <circle cx="470" cy="132" r="7" fill="var(--primary)" />
          {/* locked */}
          <circle cx="640" cy="70" r="20" fill="var(--card)" stroke="var(--border)" strokeWidth="2.5" />
          <rect x="633" y="68" width="14" height="11" rx="2.5" fill="none" stroke="var(--muted-foreground)" strokeWidth="2" />
          <path d="M636 68 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke="var(--muted-foreground)" strokeWidth="2" />
        </g>
        {/* tier markers */}
        <g fill="var(--muted-foreground)" fontSize="11" fontWeight="700" fontFamily="inherit">
          <text x="88" y="176" textAnchor="middle">T1</text>
          <text x="268" y="50" textAnchor="middle">T2</text>
          <text x="462" y="168" textAnchor="middle">T3</text>
          <text x="648" y="40" textAnchor="middle">T4</text>
        </g>
        {/* rep counter chip */}
        <g transform="translate(392 40)">
          <rect x="0" y="0" width="88" height="30" rx="15" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="16" cy="15" r="5" fill="var(--primary)" />
          <text x="30" y="20" fill="var(--foreground)" fontSize="13" fontWeight="700" fontFamily="inherit">+2 PR</text>
        </g>
      </svg>
    </div>
  );
}
