// src/components/SubscribeModal.jsx
import { useEffect, useRef, useState } from "react";
import "../styles/subscribe.css";

// Import your two screenshots (case-sensitive paths/names)
import kkMarkSub from "../assets/KK-Mark-Subscribe.png";
import kkLogoSub from "../assets/KK-Logo-Subscribe.png";

export default function SubscribeModal({ open, onClose }) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const dialogRef = useRef(null);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Basic email validation
  const isValid = /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitting(true);

    // TODO: send to your backend / Mailchimp / etc.
    // await fetch('/api/subscribe', {method:'POST', body: JSON.stringify({email})})

    // Simulate success, then close
    setTimeout(() => {
      setSubmitting(false);
      onClose?.();
      setEmail("");
    }, 700);
  };

  if (!open) return null;

  return (
    <div className="sub-modal__backdrop" onClick={onClose}>
      <div
        className="sub-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        ref={dialogRef}
      >
        {/* Left visual panel */}
        <div className="sub-modal__left">
          <img src={kkMarkSub} alt="" className="sub-modal__image" />
        </div>

        {/* Right form panel */}
        <div className="sub-modal__right">
          <button className="sub-modal__close" onClick={onClose} aria-label="Close">×</button>

          <img src={kkLogoSub} alt="Kreative Kornerr" className="sub-modal__logo" />

          <h3 className="sub-modal__title">Sign up to our newsletter</h3>
          <p className="sub-modal__desc">
            Be the first to know the latest updates.
          </p>

          <form className="sub-modal__form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="sub-modal__input"
              required
            />
            <button
              type="submit"
              className="sub-modal__btn"
              disabled={!isValid || submitting}
            >
              {submitting ? "Subscribing..." : "Subscribe"}
            </button>

            <label className="sub-modal__agree">
              <input type="checkbox" defaultChecked />
              <span>I agree that my submitted data is being collected and stored.</span>
            </label>
          </form>
        </div>
      </div>
    </div>
  );
}
