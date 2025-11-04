// src/components/CircularText.jsx
import { useEffect } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";
import mark from "../assets/kk-mark.png";
import "../styles/circular-text.css";

const rotationTransition = (duration, from, loop = true) => ({
  from,
  to: from + 360,
  ease: "linear",
  duration,
  type: "tween",
  repeat: loop ? Infinity : 0,
});

const combinedTransition = (duration, from) => ({
  rotate: rotationTransition(duration, from),
  scale: { type: "spring", damping: 20, stiffness: 300 },
});

/**
 * CircularText with a FIXED center mark and a spinning text ring.
 */
export default function CircularText({
  text = "KREATIVE•KORNER•",
  radius = 85,
  fontSize = 18,
  spinDuration = 18,
  onHover = "speedUp",
  className = "",
  centerImageSrc = mark,
  centerSize = 72,
  centerShadow = true,
}) {
  const ring = Array.from(text);

  // Anim controls for the RING ONLY (center image won't rotate)
  const controls = useAnimation();
  const rotation = useMotionValue(0);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const start = rotation.get();
    controls.start({
      rotate: start + (reduced ? 0 : 360),
      scale: 1,
      transition: reduced ? { duration: 0 } : combinedTransition(spinDuration, start),
    });
  }, [spinDuration, controls, rotation, reduced]);

  const handleHoverStart = () => {
    if (!onHover || reduced) return;
    const start = rotation.get();
    let transitionConfig = combinedTransition(spinDuration, start);
    let scaleVal = 1;

    switch (onHover) {
      case "slowDown":
        transitionConfig = combinedTransition(spinDuration * 2, start);
        break;
      case "speedUp":
        transitionConfig = combinedTransition(spinDuration / 4, start);
        break;
      case "pause":
        transitionConfig = {
          rotate: { type: "spring", damping: 20, stiffness: 300 },
          scale: { type: "spring", damping: 20, stiffness: 300 },
        };
        break;
      case "goBonkers":
        transitionConfig = combinedTransition(spinDuration / 20, start);
        scaleVal = 0.9;
        break;
      default:
        break;
    }

    controls.start({
      rotate: start + 360,
      scale: scaleVal,
      transition: transitionConfig,
    });
  };

  const handleHoverEnd = () => {
    if (reduced) return;
    const start = rotation.get();
    controls.start({
      rotate: start + 360,
      scale: 1,
      transition: combinedTransition(spinDuration, start),
    });
  };

  return (
    // Container does NOT rotate; just provides relative positioning
    <div
      className={`circular-text ${className}`}
      style={{
        position: "relative",
        width: radius * 2 + "px",
        height: radius * 2 + "px",
      }}
      aria-label="Kreative Korner rotating ring with fixed center mark"
      role="img"
    >
      {/* Fixed center mark */}
      <img
        src={centerImageSrc}
        alt="Kreative Korner mark"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: `${centerSize}px`,
          height: `${centerSize}px`,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          filter: centerShadow ? "drop-shadow(0 6px 18px rgba(0,0,0,.45))" : "none",
          zIndex: 2,
        }}
      />

      {/* Spinning ring layer (only this rotates) */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          rotate: rotation,
          zIndex: 1,
        }}
        initial={{ rotate: 0 }}
        animate={controls}
        onMouseEnter={handleHoverStart}
        onMouseLeave={handleHoverEnd}
      >
        {ring.map((letter, i) => {
          const angle = (360 / ring.length) * i;
          const transform = `rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)`;
          return (
            <span
              key={`${letter}-${i}`}
              style={{
                transform,
                WebkitTransform: transform,
                fontSize: `${fontSize}px`,
              }}
            >
              {letter}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}
