"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Media } from "@/lib/types";

export type HeroCarouselSlide = {
  key: string;
  label: string;
  media: Media & { url: string };
};

/**
 * A deliberately minimal, timed image rotation. The photographs are the
 * interface: there are no arrows, dots, pause button, or swipe controls.
 */
export function HeroCarousel({
  slides,
}: {
  slides: HeroCarouselSlide[];
}) {
  const [active, setActive] = useState(0);
  const count = slides.length;
  const activeIndex = count ? active % count : 0;

  useEffect(() => {
    if (count < 2) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [count]);

  if (!count) return null;

  return (
    <section
      aria-label="Dokumentasi Desa Sumberarum"
      className="hero-carousel"
    >
      <div className="hero-carousel-stage">
        {slides.map((slide, index) => {
          const visible = index === activeIndex;
          return (
            <div
              aria-hidden={!visible}
              className="hero-carousel-slide"
              data-active={visible}
              key={slide.key}
            >
              <Image
                alt={visible ? slide.media.alt_text || slide.label : ""}
                className="hero-carousel-image"
                fill
                priority={index === 0}
                sizes="(max-width: 820px) 100vw, 48vw"
                src={slide.media.url}
              />
            </div>
          );
        })}
      </div>
      {count > 1 ? (
        <div className="hero-carousel-dots" role="tablist" aria-label="Navigasi slide">
          {slides.map((slide, index) => (
            <button
              aria-label={`Slide ${index + 1}`}
              aria-selected={index === activeIndex}
              className="hero-carousel-dot"
              data-active={index === activeIndex}
              key={slide.key}
              onClick={() => setActive(index)}
              role="tab"
              type="button"
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
