// HomeFeed.jsx
import React from "react";
import Hero from "./Hero";

export default function HomeFeed() {
  // Home should be JUST the hero section
  return (
    <main id="home" className="home-only">
      <Hero />
    </main>
  );
}
