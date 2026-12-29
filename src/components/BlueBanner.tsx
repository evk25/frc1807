import { Link } from 'react-router-dom';

export interface BannerItem {
  year: number;
  title: string;
  event: string;
  robotSlug?: string;
}

interface BlueBannerProps {
  banner: BannerItem;
  compact?: boolean;
}

/**
 * Authentic FIRST Robotics Competition Blue Banner (inspired by The Blue Alliance & Team 254/5895)
 */
export function BlueBanner({ banner, compact = false }: BlueBannerProps) {
  const inner = (
    <div
      className={`group relative flex flex-col items-center justify-between text-center text-white transition duration-300 hover:-translate-y-1 ${
        compact ? 'w-[124px] px-2 pt-3 pb-7 sm:w-32 sm:px-2.5' : 'w-[136px] px-2.5 pt-3.5 pb-7 sm:w-40 sm:px-3 sm:pt-4 sm:pb-8'
      }`}
      style={{
        background: 'linear-gradient(180deg, #1055D4 0%, #0B3FA3 78%, #093282 100%)',
        clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.45)',
      }}
    >
      {/* Top Hanging Rod Trim */}
      <div className="absolute top-0 right-0 left-0 h-1.5 bg-white/25" />

      {/* Minimal FIRST Geometric Mark (Circle / Triangle / Square) */}
      <div className="flex items-center gap-1.5 opacity-90">
        <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-white" />
        <span
          className="inline-block h-0 w-0"
          style={{
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderBottom: '9px solid #ffffff',
          }}
        />
        <span className="inline-block h-2.5 w-2.5 border-2 border-white" />
      </div>

      {/* Award Title */}
      <div className="mt-2.5 font-display text-xs tracking-widest text-white uppercase sm:text-sm">
        {banner.title}
      </div>

      {/* Event Name */}
      <div className="mt-1.5 line-clamp-3 text-[11px] leading-snug font-medium text-blue-100">
        {banner.event}
      </div>

      {/* Year */}
      <div className="mt-2 font-mono text-[10px] font-bold tracking-widest text-white/80">
        {banner.year}
      </div>
    </div>
  );

  if (banner.robotSlug) {
    return (
      <Link
        to={`/robots/${encodeURIComponent(banner.robotSlug)}`}
        title={`View ${banner.year} robot`}
        className="inline-block focus:outline-none"
      >
        {inner}
      </Link>
    );
  }

  return inner;
}
