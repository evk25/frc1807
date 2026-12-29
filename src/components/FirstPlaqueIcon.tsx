/**
 * Mini FIRST Blue Banner SVG icon for the compact Event Winner award card.
 */
export function MiniBlueBannerIcon({ className = 'h-14 w-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FIRST Event Winner Blue Banner"
    >
      <defs>
        <linearGradient id="frcBannerGrad" x1="32" y1="0" x2="32" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#125BE0" />
          <stop offset="80%" stopColor="#0B3FA3" />
          <stop offset="100%" stopColor="#082D78" />
        </linearGradient>
      </defs>
      <path d="M4 2H60V66L32 80L4 66V2Z" fill="url(#frcBannerGrad)" stroke="#072663" strokeWidth="2" />
      <rect x="4" y="2" width="56" height="4" fill="#FFFFFF" fillOpacity="0.28" />
      {/* FIRST mini icon */}
      <circle cx="22" cy="20" r="3.2" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M32 16.5L36 23.2H28L32 16.5Z" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
      <rect x="39" y="17" width="6.2" height="6.2" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="14" y1="30" x2="50" y2="30" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.2"
        fontWeight="800"
        fontFamily="Russo One, Arial Black, sans-serif"
        letterSpacing="0.8"
      >
        WINNER
      </text>
      <text
        x="32"
        y="55"
        textAnchor="middle"
        fill="#BFDBFE"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="Roboto, Arial, sans-serif"
        letterSpacing="0.6"
      >
        FRC 1807
      </text>
    </svg>
  );
}

export type AwardPlaqueVariant =
  | 'engineering'
  | 'inspiration'
  | 'deans'
  | 'industrial'
  | 'creativity'
  | 'entrepreneurship'
  | 'judges';

const plaqueLabels: Record<
  AwardPlaqueVariant,
  { line1: string; line2: string; accent: string }
> = {
  engineering: { line1: 'EXCELLENCE IN', line2: 'ENGINEERING', accent: '#FB0102' },
  inspiration: { line1: 'ENGINEERING', line2: 'INSPIRATION', accent: '#3B82F6' },
  deans: { line1: "FIRST DEAN'S", line2: 'LIST FINALIST', accent: '#F59E0B' },
  industrial: { line1: 'INDUSTRIAL', line2: 'DESIGN', accent: '#10B981' },
  creativity: { line1: 'CREATIVITY', line2: 'AWARD', accent: '#A855F7' },
  entrepreneurship: { line1: 'ENTREPRENEUR', line2: 'SHIP AWARD', accent: '#EC4899' },
  judges: { line1: "JUDGES'", line2: 'AWARD', accent: '#EAB308' },
};

/**
 * Custom vector illustration modeled after a real FIRST Robotics Competition
 * wood-and-brushed-metal award plaque, customizable per award type.
 */
export function FirstPlaqueIcon({
  variant = 'engineering',
  className = 'h-14 w-12',
}: {
  variant?: AwardPlaqueVariant;
  className?: string;
}) {
  const { line1, line2, accent } = plaqueLabels[variant];

  return (
    <svg
      viewBox="0 0 88 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`FIRST ${line1} ${line2} Plaque`}
    >
      {/* Walnut wood outer plaque body with bevel */}
      <rect x="3" y="3" width="82" height="102" rx="4" fill="#5C321A" stroke="#3B1E0D" strokeWidth="3" />
      <rect x="8" y="8" width="72" height="92" rx="2" fill="#734022" stroke="#8C512E" strokeWidth="1.5" />
      {/* Brushed black & gold metal award plate */}
      <rect x="14" y="14" width="60" height="80" rx="1.5" fill="#141416" stroke="#D4AF37" strokeWidth="1.8" />
      <rect x="17" y="17" width="54" height="74" rx="1" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="0.75" />
      {/* Corner brass rivets */}
      <circle cx="19" cy="19" r="1.4" fill="#E6C565" />
      <circle cx="69" cy="19" r="1.4" fill="#E6C565" />
      <circle cx="19" cy="89" r="1.4" fill="#E6C565" />
      <circle cx="69" cy="89" r="1.4" fill="#E6C565" />
      {/* FIRST geometric emblem with award accent */}
      <circle cx="31" cy="31" r="4.8" stroke={accent} strokeWidth="2.2" />
      <path d="M44 25.5L50 36H38L44 25.5Z" stroke="#FFFFFF" strokeWidth="2" fill="none" />
      <rect x="52" y="26" width="9.2" height="9.2" stroke="#3B82F6" strokeWidth="2" />
      {/* Gold divider bar */}
      <line x1="23" y1="43" x2="65" y2="43" stroke="#D4AF37" strokeWidth="1.2" />
      {/* Engraved plate text */}
      <text
        x="44"
        y="54"
        textAnchor="middle"
        fill="#F3D98B"
        fontSize="5.8"
        fontWeight="700"
        fontFamily="Roboto, Arial, sans-serif"
        letterSpacing="0.4"
      >
        {line1}
      </text>
      <text
        x="44"
        y="63"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.1"
        fontWeight="800"
        fontFamily="Roboto, Arial, sans-serif"
        letterSpacing="0.4"
      >
        {line2}
      </text>
      <line x1="28" y1="69" x2="60" y2="69" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.9" />
      <text
        x="44"
        y="79"
        textAnchor="middle"
        fill="#D4AF37"
        fontSize="5.8"
        fontWeight="700"
        fontFamily="Russo One, Arial Black, sans-serif"
        letterSpacing="0.9"
      >
        FRC 1807
      </text>
    </svg>
  );
}
