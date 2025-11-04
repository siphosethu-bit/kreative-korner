// src/components/TrendingModal.jsx
import React, { useMemo, useRef, useState } from "react";
import "../styles/trending.css";                           // styles for this modal  :contentReference[oaicite:0]{index=0}
import fireVideo from "../assets/trending-fire.mp4";       // your local video  :contentReference[oaicite:1]{index=1}

export default function TrendingModal({ open, onClose, items: incoming }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);

  // Use incoming items when provided; otherwise demo content
  const items = useMemo(
    () =>
      incoming && incoming.length
        ? incoming
        : [
            {
              id: 1,
              img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
              title: "WAV Festival is bringing the vibe to Cape Town",
              excerpt:
                "A cultural fusion of music, art, and street style set to take over the city.",
            },
            {
              id: 2,
              img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
              title: "Johnnie Walker x AFRO Exchange: Marble Circus",
              excerpt:
                "Luxury meets experimentation in this bold showcase of culture and craftsmanship.",
            },
            {
              id: 3,
              img: "https://images.unsplash.com/photo-1606229365485-93a3b8d57f05?q=80&w=1600&auto=format&fit=crop",
              title: "Honor 400 & 400 Pro: A new era of AI for Mzansi",
              excerpt:
                "Tech meets creativity as next-gen phones redefine digital storytelling.",
            },
            {
              id: 4,
              img: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1600&auto=format&fit=crop",
              title: "Africa’s hottest stars deliver a dancefloor banger",
              excerpt: "Amapiano evolves again with a track lighting up the streets.",
            },
          ],
    [incoming]
  );

  if (!open) return null;

  const scrollNext = () => {
    setIndex((i) => Math.min(i + 1, items.length - 1));
    trackRef.current?.scrollBy({
      left: trackRef.current.clientWidth / 2,
      behavior: "smooth",
    });
  };

  const scrollPrev = () => {
    setIndex((i) => Math.max(i - 1, 0));
    trackRef.current?.scrollBy({
      left: -trackRef.current.clientWidth / 2,
      behavior: "smooth",
    });
  };

  return (
    <div className="trend-overlay" role="dialog" aria-modal="true">
      <div className="trend-modal">
        {/* 🔥 Background video behind everything */}
        <video
          className="trend-bg"
          src={fireVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="trend-bg-overlay" />

        {/* Header */}
        <div className="trend-header">
          <div>
            <h3 className="trend-title">Trending now</h3>
            <p className="trend-sub">What the culture is talking about</p>
          </div>
          <button
            className="trend-close"
            aria-label="Close trending"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Carousel viewport */}
        <div className="trend-viewport">
          <button
            className="trend-nav trend-nav--left"
            onClick={scrollPrev}
            aria-label="Previous"
          >
            ‹
          </button>

          <div className="trend-track" ref={trackRef}>
            {items.map((it) => (
              <article key={it.id} className="trend-card">
                <div className="trend-card-media">
                  <img src={it.img} alt={it.title} loading="lazy" />
                  {/* Dark strip that holds text, like your previous pane */}
                  <div className="trend-card-meta">
                    <h4 className="trend-card-title">{it.title}</h4>
                    <p className="trend-card-excerpt">{it.excerpt}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="trend-nav trend-nav--right"
            onClick={scrollNext}
            aria-label="Next"
          >
            ›
          </button>
        </div>

        {/* Footer */}
        <div className="trend-footer">
          <button className="enter-btn" onClick={onClose}>
            Enter site
          </button>
        </div>
      </div>
    </div>
  );
}
