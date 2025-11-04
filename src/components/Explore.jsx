// src/components/Explore.jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "../styles/explore.css";

// Put your video at: src/assets/explore-bg.mp4
import bgVideo from "../assets/Trending-Now-BG.mp4";

const FEATURES = [
  {
    id: "wav",
    title: "Get Ready, Cape Town! WAV Festival is Bringing the Vibe!",
    img: "/images/wav.jpg",
    tags: ["Art", "Creative", "Events", "Lifestyle", "Music", "News", "People"],
    author: "Senamiso Ndlovu",
    date: "Oct 22, 2025",
  },
  {
    id: "afro-exchange",
    title:
      "Johnnie Walker Ignites the Luxurious Marble Circus with AFRO EXCHANGE: A Celebration of Culture and Experimentation",
    img: "/images/afro-exchange.jpg",
    tags: ["Events", "Lifestyle", "Music"],
    author: "Senamiso Ndlovu",
    date: "Oct 21, 2025",
  },
  {
    id: "hot-stars",
    title: "Africa’s Hottest Stars Deliver a Dancefloor Banger",
    img: "/images/hot-stars.jpg",
    tags: ["Music", "People"],
    author: "KK Editorial",
    date: "Oct 17, 2025",
  },
  {
    id: "absa",
    title:
      "ABSA L’Atelier 2025: A Canvas of African Dreams Unfolds at Nirox Sculpture Park",
    img: "/images/absa.jpg",
    tags: ["Creative", "Events", "News", "People"],
    author: "Senamiso Ndlovu",
    date: "Oct 13, 2025",
  },
  {
    id: "honor",
    title: "Honor 400 & 400 Pro: Ushering in a New Era of AI for Mzansi",
    img: "/images/honor.jpg",
    tags: ["Technology", "Creative", "Lifestyle"],
    author: "Senamiso Ndlovu",
    date: "Aug 27, 2025",
  },
  {
    id: "yx25",
    title:
      "YX25 Festival Sells Out: Dreams Don’t Sleep, and Neither Do the Fans!",
    img: "/images/yx25.jpg",
    tags: ["Creative", "Events", "News"],
    author: "Senamiso Ndlovu",
    date: "Sep 30, 2025",
  },
];

export default function Explore() {
  const videoRef = useRef(null);

  // Respect users who prefer reduced motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <section className="explore-page">
      {/* Background video */}
      <video
        ref={videoRef}
        className="explore-bg-video"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay for readability */}
      <div className="explore-overlay" />

      {/* Foreground content */}
      <div className="explore-content">
        <div className="explore__header">
          <h2>Trending now</h2>
          <p>What the culture is talking about</p>
        </div>

        <div className="explore__grid">
          {FEATURES.map((card, i) => (
            <motion.article
              key={card.id}
              className="x-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -4 }}
            >
              <div className="x-card__media">
                <img src={card.img} alt={card.title} loading="lazy" />
                <div className="x-card__glow" />
              </div>

              <div className="x-card__meta">
                <div className="x-card__tags">
                  {card.tags.slice(0, 3).map((t) => (
                    <span key={t} className="kk-chip kk-chip--tiny">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="x-card__title">{card.title}</h3>
                <p className="x-card__byline">
                  By <span>{card.author}</span> • {card.date}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
