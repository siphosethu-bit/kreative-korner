// src/components/Hero.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";
import heroVideo from "../assets/home-bg.mp4";
import SubscribeModal from "./SubscribeModal";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section className="hero-section">
      <video className="hero-bg-video" src={heroVideo} autoPlay loop muted playsInline />
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">Kreative Kornerr</h1>
        <p className="hero-tagline">
          Documenting & amplifying South African urban culture Music, Fashion & Art.
        </p>
        <div className="kk-tags">
          <Link to="/explore" className="hero-btn">Explore</Link>
          <button className="hero-btn">Recent Posts</button>
          <button className="hero-btn" onClick={() => setOpen(true)}>Subscribe</button>
        </div>
      </div>

      {/* Modal */}
      <SubscribeModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
