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
 * Full-bleed photographic page hero with editorial left-bar title framing
 * and clean multi-stop scrim for crisp legibility on mobile and desktop.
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
      className={`relative flex w-full items-end overflow-hidden bg-[#111111] text-white ${
        tall
          ? 'min-h-[540px] sm:min-h-[680px] lg:min-h-[calc(100svh-72px)]'
          : 'min-h-[300px] sm:min-h-[360px] lg:min-h-[400px]'
      }`}
    >
      <img
        src={assetUrl(image)}
        alt={imageAlt}
        className={`absolute inset-0 h-full w-full object-cover ${imagePosition}`}
      />

      {/* Clean Editorial Scrim */}
      <div
        aria-hidden="true"
        className={
          tall
            ? 'absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent'
            : 'absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20'
        }
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/25 to-transparent lg:block"
      />

      {/* Foreground Copy anchored bottom-left with Team 254–inspired left accent bar */}
      <div className="container-editorial relative z-10 pt-24 pb-10 sm:pb-14 lg:pb-16">
        <div className="max-w-3xl border-l-4 border-[#FB0102] pl-5 sm:pl-6">
          <h1 className="font-display text-3xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base lg:text-[1.0625rem]">
              {subtitle}
            </p>
          )}
          {actions && <div className="mt-6">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
