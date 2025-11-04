// src/App.jsx
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Loader from "./components/Loader";
import Header from "./components/Header";
import HomeFeed from "./components/HomeFeed";
import Explore from "./components/Explore";   // <-- add this

import "./styles/header.css";
import "./styles/home.css";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      <Loader done={ready} />

      <div style={{ opacity: ready ? 1 : 0, transition: "opacity 500ms ease" }}>
        <Header />
        <Routes>
          <Route path="/" element={<HomeFeed />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}
