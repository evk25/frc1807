import { useEffect, useState, type ReactNode } from 'react';
import { assetUrl } from '../lib/assets';

export interface HeroSlide {
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

interface PageHeroProps {
  image: string;
  imageAlt: string;
  imagePosition?: string;
  slides?: HeroSlide[];
  cycleMs?: number;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  tall?: boolean;
}

/**
 * Full-bleed photographic page hero with editorial left-bar title framing
 * and optional smooth crossfading background slides.
 */
export default function PageHero({
  image,
  imageAlt,
  imagePosition = 'object-center',
  slides,
  cycleMs = 11000,
  title,
  subtitle,
  actions,
  tall = false,
}: PageHeroProps) {
  const allSlides: HeroSlide[] =
    slides && slides.length > 0 ? slides : [{ image, imageAlt, imagePosition }];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (allSlides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % allSlides.length);
    }, cycleMs);

    return () => window.clearInterval(timer);
  }, [allSlides.length, cycleMs]);

  return (
    <section
      className={`relative flex w-full items-end overflow-hidden bg-[#111111] text-white ${
        tall
          ? 'min-h-[540px] sm:min-h-[680px] lg:min-h-[calc(100svh-72px)]'
          : 'min-h-[300px] sm:min-h-[360px] lg:min-h-[400px]'
      }`}
    >
      {/* Crossfading Background Photographs */}
      {allSlides.map((slide, idx) => (
        <img
          key={slide.image}
          src={assetUrl(slide.image)}
          alt={slide.imageAlt}
          aria-hidden={idx !== activeIndex}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            slide.imagePosition ?? 'object-center'
          } ${idx === activeIndex ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}

      {/* Clean Editorial Scrim — tall Home hero keeps upper photo bright & darkens sharply where the text starts */}
      {tall ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_44%,rgba(0,0,0,0.58)_62%,rgba(0,0,0,0.88)_78%,rgba(0,0,0,0.94)_100%)]"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/25 to-transparent lg:block"
          />
        </>
      )}

      {/* Foreground Copy anchored bottom-left with Team 254–inspired left accent bar */}
      <div
        className={`container-editorial relative z-10 flex flex-col justify-between gap-6 pt-24 lg:flex-row lg:items-end ${
          tall ? 'pb-5 sm:pb-7 lg:pb-8' : 'pb-10 sm:pb-14 lg:pb-16'
        }`}
      >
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

        {/* Minimal Architectural Slide Indicators */}
        {allSlides.length > 1 && (
          <div
            className="flex items-center gap-2 self-start lg:self-end"
            role="tablist"
            aria-label="Hero background slides"
          >
            {allSlides.map((slide, idx) => (
              <button
                key={slide.image}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show photo ${idx + 1} of ${allSlides.length}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#FB0102]'
                    : 'w-4 bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
