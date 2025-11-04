// src/components/Header.jsx
import { Link } from "react-router-dom";
import logo from "../assets/kk-logo.png";
import "../styles/header.css";

export default function Header() {
  return (
    <header className="kk-header">
      <Link to="/" className="kk-logo-link">
        <img src={logo} alt="Kreative Kornerr logo" className="kk-logo-img" />
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <a href="#art">Art</a>
        <a href="#lifestyle">Lifestyle</a>
        <a href="#music">Music</a>
        <a href="#sports">Sports</a>
        <a href="#style">Style</a>
        <a href="#contact">Get In Touch</a>
      </nav>
    </header>
  );
}
