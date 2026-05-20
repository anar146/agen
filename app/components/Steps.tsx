"use client";

// ✅ Import StepInfo type from NinaWidget so types stay in sync
import type { StepInfo } from "./NinaWidget";

// Extend StepInfo locally to allow an `icon` property used by the UI.
interface StepWithIcon extends StepInfo {
  icon: string;
}

const steps: StepWithIcon[] = [
  {
    num: "01",
    icon: "📦",
    title: "Install the SDK",
    desc: "Drop it into any JS/TS project. Works with Next.js, React, Vue, and plain HTML.",
    code: "npm install @agenq/sdk",
  },
  {
    num: "02",
    icon: "⚡",
    title: "Initialize NINA",
    desc: "One function call connects your app to AgenQ's AI backbone.",
    code: "AgenQ.init({ apiKey: 'sk-...' })",
  },
  {
    num: "03",
    icon: "🧠",
    title: "Train on Your Product",
    desc: "Upload docs, URLs, and workflows. NINA understands your product in minutes.",
    code: "AgenQ.train({ docs: [...] })",
  },
  {
    num: "04",
    icon: "🚀",
    title: "NINA Goes Live",
    desc: "Your users now have a 24/7 AI guide inside the product — zero support tickets.",
    code: "AgenQ.launch() // that's it",
  },
];

// ✅ Accept onStepHover prop — parent (page.tsx) passes this down
interface StepsProps {
  onStepHover?: (step: StepInfo) => void;
}

export default function Steps({ onStepHover }: StepsProps) {
  return (
    <section style={{ padding: "60px 24px 80px", maxWidth: 1080, margin: "0 auto" }}>
      <div style={{ marginBottom: 48 }}>
        <p style={{
          fontSize: "0.68rem", letterSpacing: "2.5px", color: "var(--teal)",
          textTransform: "uppercase", fontWeight: 600, marginBottom: 10,
        }}>Integration Guide</p>
        <h2 style={{
          fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700,
          letterSpacing: "-1px", lineHeight: 1.15,
        }}>
          Ship in under{" "}
          <span style={{ color: "var(--teal)" }}>15 minutes</span>
        </h2>

        {/* ✅ Hint text so users know to hover */}
        <p style={{
          marginTop: 10, fontSize: "0.78rem", color: "var(--muted)",
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <span style={{
            display: "inline-block", width: 6, height: 6,
            background: "#3fb950", borderRadius: "50",
            animation: "glow-pulse 2s ease infinite",
          }} />
          Hover over any step — NINA will explain it for you
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: 16,
      }}>
        {steps.map((s, i) => (
          <div
            key={i}
            // ✅ Fire onStepHover when user hovers a step card
            onMouseEnter={() => onStepHover?.(s)}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 14, padding: "24px 22px",
              transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
              cursor: "default", position: "relative", overflow: "hidden",
            }}
            onMouseOverCapture={e => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = "rgba(99,210,190,0.45)";
              el.style.transform = "translateY(-3px)";
              el.style.boxShadow = "0 8px 32px rgba(99,210,190,0.12)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 1,
              background: "linear-gradient(90deg, var(--teal), transparent)",
              opacity: 0.5,
            }} />
            <div style={{
              fontSize: "0.65rem", color: "var(--teal)", letterSpacing: "1.5px",
              fontWeight: 600, marginBottom: 14, opacity: 0.7,
            }}>STEP {s.num}</div>
            <div style={{ fontSize: "1.5rem", marginBottom: 12 }}>{s.icon}</div>
            <h3 style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: 7 }}>{s.title}</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.65, marginBottom: 14 }}>{s.desc}</p>
            <div style={{
              background: "var(--bg)", borderRadius: 7, padding: "8px 12px",
              fontFamily: "monospace", fontSize: "0.72rem", color: "#aac8ff",
              border: "1px solid rgba(255,255,255,0.04)",
            }}>
              {s.code}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}