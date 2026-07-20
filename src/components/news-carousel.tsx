"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/lib/types";

const AUTOPLAY_MS = 5000;

const CATS: Record<string, { label: string; cls: string }> = {
  news: { label: "Berita", cls: "badge-news" },
  announcement: { label: "Pengumuman", cls: "badge-announcement" },
  campaign: { label: "Promo", cls: "badge-campaign" },
};

function mapCat(name?: string | null): string {
  if (!name) return "news";
  const v = name.toLowerCase();
  if (v.includes("pengumuman") || v.includes("announcement")) return "announcement";
  if (v.includes("promo") || v.includes("campaign") || v.includes("iklan")) return "campaign";
  return "news";
}

type SlidePos = "prev" | "main" | "next" | "next2";

const GRID_MAP: Record<number, string> = {
  1: "1fr",
  2: "5.5fr 3fr",
  3: "1fr 5.5fr 3fr",
  4: "1fr 5.5fr 3fr 1fr",
};

export function NewsCarousel({
  articles,
}: {
  articles: NewsArticle[];
}) {
  const total = articles.length;
  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pauseHover, setPauseHover] = useState(false);
  const [pauseFocus, setPauseFocus] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const slideAt = (i: number) => ((i % total) + total) % total;
  const goTo = useCallback((i: number) => setCurr(slideAt(i)), [total]);
  const next = useCallback(() => goTo(curr + 1), [curr, goTo]);
  const prev = useCallback(() => goTo(curr - 1), [curr, goTo]);
  const shouldRun = playing && !pauseHover && !pauseFocus;

  useEffect(() => {
    if (!shouldRun || total < 2) return;
    timer.current = setInterval(next, AUTOPLAY_MS);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [shouldRun, next, total]);

  if (total === 0) return null;

  const positions: { idx: number; pos: SlidePos }[] = [];
  if (total >= 3) positions.push({ idx: slideAt(curr - 1), pos: "prev" });
  positions.push({ idx: curr, pos: "main" });
  if (total >= 2) positions.push({ idx: slideAt(curr + 1), pos: "next" });
  if (total >= 4) positions.push({ idx: slideAt(curr + 2), pos: "next2" });

  const colTemplate = GRID_MAP[positions.length] ?? "1fr";
  const togglePlay = () => setPlaying((v) => !v);

  return (
    <section className="news-carousel-wrap">
      <div className="shell">
        <div
          className="news-carousel"
          onMouseEnter={() => setPauseHover(true)}
          onMouseLeave={() => setPauseHover(false)}
          onFocus={() => setPauseFocus(true)}
          onBlur={() => setPauseFocus(false)}
        >
          <div className="news-track" style={{ gridTemplateColumns: colTemplate }}>
            {positions.map(({ idx, pos }) => {
              const a = articles[idx];
              const active = pos === "main";
              const imgUrl = a.featured_media?.url;
              const ck = mapCat(a.category?.name);
              const cm = CATS[ck];

              if (pos === "main") {
                return (
                  <div key={a.slug} className="news-main-col" aria-hidden={false}>
                    <div className="news-slide-media-frame">
                      {imgUrl ? (
                        <img alt="" className="news-slide-img" src={imgUrl} />
                      ) : (
                        <div className="news-slide-ph" />
                      )}
                    </div>
                    <div className="news-slide-body">
                      <span className={`badge ${cm.cls}`}>{cm.label}</span>
                      <h3 className="news-slide-title">
                        <Link href={`/berita/${a.slug}`}>{a.title}</Link>
                      </h3>
                      <time className="news-slide-date">
                        {formatDate(a.published_at)}
                      </time>
                    </div>
                  </div>
                );
              }

              const showBody = pos === "next";
              return (
                <div
                  key={a.slug}
                  className={`news-slide news-slide-${pos}${active ? " news-slide-active" : ""}`}
                  aria-hidden={!active}
                  onClick={pos === "next" ? () => goTo(curr + 1) : undefined}
                  role={pos === "next" ? "button" : undefined}
                  tabIndex={pos === "next" ? 0 : undefined}
                  onKeyDown={pos === "next" ? (e) => { if (e.key === "Enter" || e.key === " ") goTo(curr + 1); } : undefined}
                >
                  <div className="news-slide-media">
                    {imgUrl ? (
                      <img alt="" className="news-slide-img" src={imgUrl} />
                    ) : (
                      <div className="news-slide-ph" />
                    )}
                  </div>
                  {showBody ? (
                    <div className="news-slide-body news-slide-body-sm">
                      <h3 className="news-slide-title news-title-sm">{a.title}</h3>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <button
            aria-label="Sebelumnya"
            className="news-arrow news-arrow-prev"
            onClick={prev}
            type="button"
          >
            <Icon name="chevron" size={22} />
          </button>
          <button
            aria-label="Berikutnya"
            className="news-arrow news-arrow-next"
            onClick={next}
            type="button"
          >
            <Icon name="chevron" size={22} />
          </button>
        </div>

        <div className="news-controls" role="tablist" aria-label="Navigasi berita">
          <div className="news-dots">
            {articles.map((a, i) => (
              <button
                key={a.slug}
                aria-label={`Ke berita ${i + 1} dari ${total}`}
                aria-selected={i === curr}
                className={`news-dot${i === curr ? " news-dot-active" : ""}`}
                onClick={() => goTo(i)}
                role="tab"
                type="button"
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            aria-label={playing ? "Jeda putar otomatis" : "Mulai putar otomatis"}
            className="news-play-btn"
            onClick={togglePlay}
            type="button"
          >
            <Icon name={playing ? "stop" : "play"} size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
