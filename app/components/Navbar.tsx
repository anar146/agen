"use client";
import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        height: "60px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(6,9,16,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 28, height: 28, background: "var(--teal)", borderRadius: 7,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Zap size={15} color="#000" fill="#000" />
        </div>
        <span style={{ fontWeight: 700, fontSize: "1rem", letterSpacing: "-0.3px" }}>
          Agen<span style={{ color: "var(--teal)" }}>Q</span>
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          background: "var(--teal-glow)", border: "1px solid var(--teal-dark)",
          color: "var(--teal)", padding: "4px 12px", borderRadius: 20,
          fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.8px",
          textTransform: "uppercase",
        }}>
          SDK Demo
        </span>
      </div>
    </nav>
  );
}
