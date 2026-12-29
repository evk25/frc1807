import type { ReactNode } from 'react';
import { assetUrl } from '../lib/assets';

interface PageHeroProps {
  image: string;
  imageAlt: string;
  imagePosition?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  tall?: boolean;
}

/**
 * Full-bleed photographic page hero with multi-stop editorial scrim gradient
 * for guaranteed text contrast on both mobile and desktop.
 */
export default function PageHero({
  image,
  imageAlt,
  imagePosition = 'object-center',
  title,
  subtitle,
  actions,
  tall = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex w-full items-end overflow-hidden border-b border-white/10 bg-black text-white ${
        tall
          ? 'min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]'
          : 'min-h-[320px] sm:min-h-[380px] lg:min-h-[430px]'
      }`}
    >
      {/* Background Photograph */}
      <img
        src={assetUrl(image)}
        alt={imageAlt}
        className={`absolute inset-0 h-full w-full object-cover ${imagePosition}`}
      />

      {/* Multi-stop Directional Scrim Gradient for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-r from-black/80 via-black/40 to-transparent lg:block"
      />

      {/* Foreground Copy anchored bottom-left */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
        <div className="max-w-3xl">
          <div className="mb-4 h-1 w-12 bg-[#FB0102]" />
          <h1 className="font-display text-4xl leading-[1.06] tracking-tight text-white drop-shadow-xs sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base lg:text-lg">
              {subtitle}
            </p>
          )}
          {actions && <div className="mt-7">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
