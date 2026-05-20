"use client";
import { ArrowDown, Copy, Check } from "lucide-react";
import { useState } from "react";

const CODE_SNIPPET = `import AgenQ from '@agenq/sdk'

AgenQ.init({
  apiKey: 'sk-aq-••••••••••••',
  assistantName: 'NINA',
})`;

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "100px 24px 60px", textAlign: "center", position: "relative",
      overflow: "hidden",
    }}>
      {/* Background glow blobs */}
      <div style={{
        position: "absolute", width: 700, height: 700, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,210,190,0.07) 0%, transparent 65%)",
        top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        pointerEvents: "none",
      }} className="animate-glow" />
      <div style={{
        position: "absolute", width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(240,136,62,0.05) 0%, transparent 70%)",
        top: "25%", right: "15%", pointerEvents: "none",
      }} />

      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 7,
        background: "var(--teal-glow)", border: "1px solid rgba(99,210,190,0.25)",
        padding: "5px 14px", borderRadius: 30,
        fontSize: "0.72rem", color: "var(--teal)", letterSpacing: "0.8px",
        textTransform: "uppercase", fontWeight: 600, marginBottom: 28,
        animation: "slide-up 0.5s ease both",
      }}>
        <span style={{
          width: 6, height: 6, background: "var(--teal)", borderRadius: "50%",
          animation: "glow-pulse 2s ease infinite",
        }} />
        Frontend SDK · Live Demo
      </div>

      {/* Heading */}
      <h1 style={{
        fontSize: "clamp(2.6rem, 6vw, 4.8rem)",
        fontWeight: 700, lineHeight: 1.08, letterSpacing: "-2px",
        maxWidth: 800, marginBottom: 20,
        animation: "slide-up 0.5s 0.08s ease both",
      }}>
        Your product's{" "}
        <span style={{
          color: "var(--teal)",
          background: "linear-gradient(135deg, #63d2be, #2a9d8f)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          AI brain
        </span>
        ,<br /> one line of code away.
      </h1>

      <p style={{
        fontSize: "1.05rem", color: "var(--muted)", maxWidth: 520,
        lineHeight: 1.75, fontWeight: 400, marginBottom: 44,
        animation: "slide-up 0.5s 0.16s ease both",
      }}>
        NINA lives inside your SaaS. She onboards users, answers questions, and executes
        workflows — 24/7, without a support ticket.
      </p>

      {/* CTA Buttons */}
      <div style={{
        display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap",
        marginBottom: 52, animation: "slide-up 0.5s 0.24s ease both",
      }}>
        <button
          onClick={() => document.querySelector("#demo")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            background: "var(--teal)", color: "#000", border: "none",
            padding: "12px 26px", borderRadius: 8, fontWeight: 600,
            fontSize: "0.9rem", cursor: "pointer", transition: "all 0.2s",
            display: "flex", alignItems: "center", gap: 7,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "#7ee8d6";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--teal)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
          }}
        >
          Try Live Demo <ArrowDown size={15} />
        </button>
        <button style={{
          background: "transparent", color: "var(--text)",
          border: "1px solid var(--border)", padding: "12px 26px",
          borderRadius: 8, fontWeight: 400, fontSize: "0.9rem", cursor: "pointer",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--teal)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--teal)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
          }}
        >
          View Docs →
        </button>
      </div>

      {/* Code Snippet */}
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 12, padding: "18px 22px", maxWidth: 440, width: "100%",
        textAlign: "left", position: "relative",
        animation: "slide-up 0.5s 0.32s ease both",
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: 12,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff5f57","#febc2e","#28c840"].map(c => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <button onClick={handleCopy} style={{
            background: "var(--surface2)", border: "1px solid var(--border)",
            color: copied ? "var(--teal)" : "var(--muted)",
            padding: "3px 10px", borderRadius: 5, fontSize: "0.7rem",
            cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
            transition: "color 0.2s",
          }}>
            {copied ? <><Check size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
          </button>
        </div>
        <pre style={{ fontFamily: "monospace", fontSize: "0.82rem", lineHeight: 1.7 }}>
          <span style={{ color: "var(--muted)" }}>// </span>
          <span style={{ color: "#79c0ff" }}>install: </span>
          <span style={{ color: "#f0883e" }}>npm i @agenq/sdk</span>{"\n\n"}
          <span style={{ color: "#ff7b72" }}>import </span>
          <span style={{ color: "var(--text)" }}>AgenQ </span>
          <span style={{ color: "#ff7b72" }}>from </span>
          <span style={{ color: "#a5d6ff" }}>&apos;@agenq/sdk&apos;</span>{"\n\n"}
          <span style={{ color: "#d2a8ff" }}>AgenQ</span>
          <span style={{ color: "var(--text)" }}>.init</span>
          <span style={{ color: "var(--muted)" }}>({"{"}</span>{"\n"}
          {"  "}<span style={{ color: "#79c0ff" }}>apiKey</span>
          <span style={{ color: "var(--muted)" }}>: </span>
          <span style={{ color: "#a5d6ff" }}>&apos;sk-aq-••••••••&apos;</span>
          <span style={{ color: "var(--muted)" }}>,</span>{"\n"}
          {"  "}<span style={{ color: "#79c0ff" }}>assistantName</span>
          <span style={{ color: "var(--muted)" }}>: </span>
          <span style={{ color: "#a5d6ff" }}>&apos;NINA&apos;</span>{"\n"}
          <span style={{ color: "var(--muted)" }}>{"})"}  </span>
          <span style={{ color: "#3fb950" }}>// ✓ NINA is live</span>
        </pre>
      </div>
    </section>
  );
}
