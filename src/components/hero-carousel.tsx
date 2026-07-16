"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import type { Media } from "@/lib/types";

export type HeroCarouselSlide = {
  key: string;
  label: string;
  media: Media & { url: string };
};

export function HeroCarousel({
  slides,
}: {
  slides: HeroCarouselSlide[];
}) {
  const [active, setActive] = useState(0);
  const [rotationStopped, setRotationStopped] = useState(false);
  const [motionOverride, setMotionOverride] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<number | null>(null);
  const count = slides.length;
  const activeIndex = count ? active % count : 0;
  const isPaused =
    rotationStopped || (reducedMotion && !motionOverride);

  const move = useCallback(
    (direction: number) => {
      if (count < 2) return;
      setActive((current) => (current + direction + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) setMotionOverride(false);
    };
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (count < 2 || isPaused) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [count, isPaused, move]);

  const stopRotation = () => {
    setRotationStopped(true);
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStart.current = event.changedTouches[0]?.clientX ?? null;
    stopRotation();
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    const end = event.changedTouches[0]?.clientX;
    touchStart.current = null;
    if (start === null || typeof end !== "number") return;
    const distance = end - start;
    if (Math.abs(distance) < 45) return;
    move(distance < 0 ? 1 : -1);
  };

  const toggleRotation = () => {
    if (isPaused) {
      setRotationStopped(false);
      setMotionOverride(true);
      return;
    }

    setRotationStopped(true);
  };

  if (!count) return null;

  return (
    <section
      aria-label="Dokumentasi Desa Sumberarum"
      aria-roledescription="carousel"
      className="hero-carousel"
      onFocusCapture={stopRotation}
      onMouseEnter={stopRotation}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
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
                alt=""
                aria-hidden="true"
                className="hero-carousel-backdrop"
                fill
                priority={index === 0}
                sizes="(max-width: 820px) 100vw, 48vw"
                src={slide.media.url}
              />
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
        <p
          aria-live={isPaused ? "polite" : "off"}
          className="visually-hidden"
        >
          {slides[activeIndex]?.label}
        </p>
      </div>

      {count > 1 ? (
        <div className="hero-carousel-controls">
          <button
            aria-label={isPaused ? "Putar otomatis" : "Jeda putar otomatis"}
            className="hero-carousel-pause"
            onClick={toggleRotation}
            type="button"
          >
            <span aria-hidden="true">{isPaused ? "▶" : "Ⅱ"}</span>
          </button>
          <button
            aria-label="Foto sebelumnya"
            className="hero-carousel-arrow"
            onClick={() => move(-1)}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div className="hero-carousel-dots" role="group" aria-label="Pilih foto">
            {slides.map((slide, index) => (
              <button
                aria-label={`Tampilkan ${slide.label}`}
                aria-pressed={index === activeIndex}
                className="hero-carousel-dot"
                data-active={index === activeIndex}
                key={slide.key}
                onClick={() => setActive(index)}
                type="button"
              />
            ))}
          </div>
          <button
            aria-label="Foto berikutnya"
            className="hero-carousel-arrow"
            onClick={() => move(1)}
            type="button"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      ) : null}
    </section>
  );
}
