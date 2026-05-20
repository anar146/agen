"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  X, Send, MessageCircle, Sparkles, Minimize2, Maximize2,
  RotateCcw, ThumbsUp, ThumbsDown, Copy, Check,
  Volume2, VolumeX, Moon, Sun, Paperclip, Smile, BookOpen
} from "lucide-react";

// ── TYPES ──────────────────────────────────────────────────────────────────
type Role = "nina" | "user" | "system";
type Message = {
  id: string;
  role: Role;
  text: string;
  timestamp: Date;
  liked?: boolean | null;
  copied?: boolean;
};

// ✅ Export so Steps.tsx can import it
export type StepInfo = {
  num: string;
  title: string;
  desc: string;
  code: string;
};

// ── KNOWLEDGE BASE ─────────────────────────────────────────────────────────
const KB: Record<string, string> = {
  "how do i add a new user?":
    "To add a new user:\n1. Go to **Users** in the sidebar\n2. Click **Invite User** (top right)\n3. Enter email & assign a role\n4. Hit **Send Invite** ✅\n\nThey'll receive a setup email instantly!",
  "how do i upgrade my plan?":
    "Upgrading is super easy 🚀\n\n1. Click **Billing** in the sidebar\n2. Select **Change Plan**\n3. Pick Pro or Enterprise\n4. Confirm payment\n\nUpgrade takes effect instantly with zero downtime!",
  "where is billing settings?":
    "Billing is in the left sidebar — look for the 💳 icon.\n\nYou'll find:\n• Current plan & usage\n• Payment methods\n• Invoice history\n• Plan upgrade options",
  "how do i export my data?":
    "Data export is on Pro+ plans:\n\n1. Go to **Settings → Data**\n2. Choose CSV, JSON, or Excel\n3. Select date range\n4. Click **Export** 📥\n\nFile downloads immediately!",
  "how do i reset my password?":
    "To reset your password:\n\n1. Click your **Profile** (top right)\n2. Go to **Security**\n3. Click **Change Password**\n4. Enter current + new password\n5. Save changes 🔒",
  "how do i delete a user?":
    "To remove a user:\n\n1. Go to **Users** in sidebar\n2. Find the user → click **···** menu\n3. Select **Remove User**\n4. Confirm the action\n\n⚠️ This action cannot be undone.",
  "what plans are available?":
    "We have 3 plans:\n\n**Starter** — Free\n• Up to 5 users\n• Basic analytics\n\n**Pro** — $29/mo\n• Unlimited users\n• Advanced analytics\n• Data export\n\n**Enterprise** — Custom\n• SSO, SLA, dedicated support",
  "how do i contact support?":
    "You can reach support via:\n\n• **Live Chat** — click the chat icon (bottom right)\n• **Email** — support@yoursaas.com\n• **Docs** — docs.yoursaas.com\n\nResponse time: < 2 hours on Pro+ 🎯",
};

// ── STEP AUTO-EXPLAIN RESPONSES ────────────────────────────────────────────
const STEP_ICONS: Record<string, string> = {
  "01": "📦", "02": "⚡", "03": "🧠", "04": "🚀",
};

function buildStepReply(step: StepInfo): string {
  const icon = STEP_ICONS[step.num] ?? "📌";
  return (
    `**Step ${step.num} — ${step.title}** ${icon}\n\n` +
    `${step.desc}\n\n` +
    `**Here's the code for this step:**\n\`${step.code}\`\n\n` +
    `Hover over the next step whenever you're ready, or ask me anything about this one!`
  );
}

const QUICK = [
  { label: "➕ Add user",       q: "How do I add a new user?" },
  { label: "⬆️ Upgrade plan",  q: "How do I upgrade my plan?" },
  { label: "💳 Billing",        q: "Where is billing settings?" },
  { label: "📤 Export data",    q: "How do I export my data?" },
  { label: "🔒 Reset password", q: "How do I reset my password?" },
  { label: "🗑️ Delete user",   q: "How do I delete a user?" },
  { label: "📋 View plans",     q: "What plans are available?" },
  { label: "🆘 Support",        q: "How do I contact support?" },
];

const EMOJIS = ["😊","👍","🚀","💡","🔥","✅","❓","😅"];

// ── HELPERS ────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);

function formatText(text: string) {
  return text.split("\n").map((line, i, arr) => {
    const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g).map((p, j) => {
      if (p.startsWith("**") && p.endsWith("**"))
        return <strong key={j} style={{ color: "var(--teal)", fontWeight: 600 }}>{p.slice(2, -2)}</strong>;
      if (p.startsWith("`") && p.endsWith("`"))
        return (
          <code key={j} style={{
            background: "rgba(99,210,190,0.12)", borderRadius: 4,
            padding: "1px 5px", fontFamily: "monospace", fontSize: "0.78em",
            color: "#aac8ff", border: "1px solid rgba(99,210,190,0.18)",
          }}>{p.slice(1, -1)}</code>
        );
      return <span key={j}>{p}</span>;
    });
    return <span key={i}>{parts}{i < arr.length - 1 && <br />}</span>;
  });
}

function timeStr(d: Date) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────
// ✅ Accept activeStep prop from parent (page.tsx)
export default function NinaWidget({ activeStep }: { activeStep?: StepInfo | null }) {
  const [open, setOpen]           = useState(false);
  const [expanded, setExpanded]   = useState(false);
  const [darkMode, setDarkMode]   = useState(true);
  const [soundOn, setSoundOn]     = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [input, setInput]         = useState("");
  const [typing, setTyping]       = useState(false);
  const [unread, setUnread]       = useState(0);
  const [showQuick, setShowQuick] = useState(true);
  const [messages, setMessages]   = useState<Message[]>([{
    id: uid(), role: "nina", timestamp: new Date(),
    text: "Hey! 👋 I'm **NINA**, your AI product assistant.\n\nHover over any step in the guide and I'll explain it for you — or ask me anything directly!",
  }]);

  const bottomRef  = useRef<HTMLDivElement>(null);
  const inputRef   = useRef<HTMLInputElement>(null);
  const audioCtx   = useRef<AudioContext | null>(null);
  // ✅ Track last explained step to avoid duplicate triggers
  const lastStepRef = useRef<string | null>(null);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Focus input on open
  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // ✅ CORE FEATURE — Watch activeStep and auto-explain it via NINA
  useEffect(() => {
    if (!activeStep) return;
    // Avoid re-explaining the same step on re-renders
    if (lastStepRef.current === activeStep.num) return;
    lastStepRef.current = activeStep.num;

    // Open widget + clear quick actions
    setOpen(true);
    setShowQuick(false);

    // Add a "system" banner so user knows which step NINA is reading
    const banner: Message = {
      id: uid(),
      role: "system",
      timestamp: new Date(),
      text: `Step ${activeStep.num}: ${activeStep.title}`,
    };
    setMessages(prev => [...prev, banner]);
    setTyping(true);

    // Simulate NINA "reading" the step then replying
    const delay = 850 + Math.random() * 450;
    const timer = setTimeout(() => {
      setTyping(false);
      const ninaMsg: Message = {
        id: uid(),
        role: "nina",
        text: buildStepReply(activeStep),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, ninaMsg]);
      playBeep();
    }, delay);

    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStep]);

  // Soft beep via Web Audio API
  const playBeep = useCallback(() => {
    if (!soundOn) return;
    try {
      if (!audioCtx.current) audioCtx.current = new AudioContext();
      const ctx = audioCtx.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 880;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start(); osc.stop(ctx.currentTime + 0.25);
    } catch {}
  }, [soundOn]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setInput("");
    setShowEmoji(false);
    setShowQuick(false);

    const userMsg: Message = { id: uid(), role: "user", text: trimmed, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      const reply = KB[trimmed.toLowerCase()] ||
        "Great question! 🤔 I'm not sure about that specific topic yet, but I can help with:\n\n• **Navigation** — finding any feature\n• **Users** — adding, removing, roles\n• **Billing** — plans, payments, invoices\n• **Data** — export, settings, security\n\nTry one of the quick options below, or ask me something else!";

      const ninaMsg: Message = { id: uid(), role: "nina", text: reply, timestamp: new Date() };
      setMessages(prev => [...prev, ninaMsg]);
      playBeep();
      if (!open) setUnread(u => u + 1);
    }, 1000 + Math.random() * 700);
  };

  const clearChat = () => {
    lastStepRef.current = null; // ✅ Reset so steps can re-trigger after clear
    setMessages([{
      id: uid(), role: "nina", timestamp: new Date(),
      text: "Chat cleared! 🧹 I'm ready to help again. What would you like to know?",
    }]);
    setShowQuick(true);
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setMessages(prev => prev.map(m => m.id === id ? { ...m, copied: true } : m));
    setTimeout(() => setMessages(prev => prev.map(m => m.id === id ? { ...m, copied: false } : m)), 2000);
  };

  const likeMessage = (id: string, val: boolean) => {
    setMessages(prev => prev.map(m =>
      m.id === id ? { ...m, liked: m.liked === val ? null : val } : m
    ));
  };

  const panelW  = expanded ? 420 : 340;
  const panelH  = expanded ? 580 : 480;
  const bg      = darkMode ? "var(--surface)" : "#f0f4f8";
  const textCol = darkMode ? "var(--text)" : "#1a202c";
  const mutedCol= darkMode ? "var(--muted)" : "#64748b";
  const borderC = darkMode ? "rgba(99,210,190,0.2)" : "rgba(99,210,190,0.4)";
  const inputBg = darkMode ? "var(--bg)" : "#e8edf2";

  return (
    <>
      {/* ── LAUNCHER ── */}
      <div
        onClick={() => setOpen(o => !o)}
        title="Chat with NINA"
        style={{
          position: "fixed", bottom: 28, right: 28,
          width: 56, height: 56, borderRadius: "50%",
          background: open
            ? (darkMode ? "var(--surface2)" : "#e2e8f0")
            : "linear-gradient(135deg, var(--teal), var(--teal-dark))",
          border: open ? `1px solid ${borderC}` : "none",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", zIndex: 9999,
          boxShadow: open ? "none" : "0 4px 24px rgba(99,210,190,0.45)",
          transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        }}
        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1.1)"}
        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"}
      >
        {open
          ? <X size={20} color={mutedCol} />
          : <MessageCircle size={22} color="#000" fill="#000" />
        }
        {!open && unread > 0 && (
          <div style={{
            position: "absolute", top: -4, right: -4,
            minWidth: 18, height: 18, background: "#f85149",
            borderRadius: 9, border: "2px solid var(--bg)",
            fontSize: "0.65rem", fontWeight: 700, color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "0 4px",
          }}>{unread}</div>
        )}
        {!open && unread === 0 && (
          <div style={{
            position: "absolute", top: -1, right: -1,
            width: 13, height: 13, background: "#3fb950",
            borderRadius: "50%", border: "2px solid var(--bg)",
          }} />
        )}
      </div>

      {/* ── CHAT PANEL ── */}
      {open && (
        <div style={{
          position: "fixed",
          bottom: 96, right: 28,
          width: panelW, maxHeight: panelH,
          background: bg,
          border: `1px solid ${borderC}`,
          borderRadius: 20, overflow: "hidden",
          zIndex: 9998,
          boxShadow: "0 20px 70px rgba(0,0,0,0.65)",
          display: "flex", flexDirection: "column",
          animation: "slide-up 0.35s cubic-bezier(0.34,1.56,0.64,1) both",
          transition: "width 0.3s ease, max-height 0.3s ease",
          fontFamily: "inherit",
          color: textCol,
        }}>

          {/* ── HEADER ── */}
          <div style={{
            padding: "12px 14px",
            background: darkMode
              ? "linear-gradient(135deg, rgba(99,210,190,0.12), rgba(42,157,143,0.05))"
              : "linear-gradient(135deg, rgba(99,210,190,0.2), rgba(42,157,143,0.08))",
            borderBottom: `1px solid ${darkMode ? "rgba(99,210,190,0.12)" : "rgba(99,210,190,0.25)"}`,
            display: "flex", alignItems: "center", gap: 10, flexShrink: 0,
          }}>
            <div style={{
              width: 40, height: 40,
              background: "linear-gradient(135deg, var(--teal), var(--teal-dark))",
              borderRadius: "50%", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "1.05rem", fontWeight: 800,
              color: "#000", flexShrink: 0, position: "relative",
            }}>
              N
              <div style={{
                position: "absolute", bottom: 0, right: 0,
                width: 10, height: 10, background: "#3fb950",
                borderRadius: "50%", border: "2px solid " + bg,
              }} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontWeight: 700, fontSize: "0.92rem",
                display: "flex", alignItems: "center", gap: 5, color: textCol,
              }}>
                NINA <Sparkles size={11} color="var(--teal)" />
              </div>
              <div style={{ fontSize: "0.67rem", color: "var(--teal)", display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{
                  width: 5, height: 5, background: "#3fb950",
                  borderRadius: "50%", animation: "glow-pulse 2s ease infinite",
                }} />
                AI Product Assistant · Online
              </div>
            </div>

            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <button onClick={() => setSoundOn(s => !s)} title={soundOn ? "Mute" : "Unmute"}
                style={iconBtn(darkMode)}>
                {soundOn ? <Volume2 size={13} color="var(--teal)" /> : <VolumeX size={13} color={mutedCol} />}
              </button>
              <button onClick={() => setDarkMode(d => !d)} title="Toggle theme"
                style={iconBtn(darkMode)}>
                {darkMode ? <Sun size={13} color={mutedCol} /> : <Moon size={13} color={mutedCol} />}
              </button>
              <button onClick={() => setExpanded(e => !e)} title={expanded ? "Collapse" : "Expand"}
                style={iconBtn(darkMode)}>
                {expanded ? <Minimize2 size={13} color={mutedCol} /> : <Maximize2 size={13} color={mutedCol} />}
              </button>
              <button onClick={clearChat} title="Clear chat"
                style={iconBtn(darkMode)}>
                <RotateCcw size={13} color={mutedCol} />
              </button>
              <button onClick={() => setOpen(false)} title="Close"
                style={{ ...iconBtn(darkMode), marginLeft: 2 }}>
                <X size={14} color={mutedCol} />
              </button>
            </div>
          </div>

          {/* ── MESSAGES ── */}
          <div style={{
            flex: 1, overflowY: "auto", padding: "12px 12px 4px",
            display: "flex", flexDirection: "column", gap: 12,
          }}>
            {messages.map((m) => {
              // ✅ "system" messages render as a pill/banner (step reading indicator)
              if (m.role === "system") {
                return (
                  <div key={m.id} style={{
                    alignSelf: "center",
                    display: "flex", alignItems: "center", gap: 6,
                    background: darkMode ? "rgba(99,210,190,0.08)" : "rgba(99,210,190,0.14)",
                    border: `1px solid ${darkMode ? "rgba(99,210,190,0.2)" : "rgba(99,210,190,0.3)"}`,
                    borderRadius: 20, padding: "5px 12px",
                    fontSize: "0.65rem", color: "var(--teal)", fontWeight: 600,
                    letterSpacing: "0.3px",
                    animation: "slide-up 0.2s ease both",
                  }}>
                    <BookOpen size={10} color="var(--teal)" />
                    📖 Reading — {m.text}
                  </div>
                );
              }

              return (
                <div key={m.id} style={{
                  alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "90%", display: "flex", flexDirection: "column",
                  gap: 3,
                }}>
                  {m.role === "nina" && (
                    <span style={{
                      fontSize: "0.6rem", color: "var(--teal)", fontWeight: 700,
                      letterSpacing: "0.8px", textTransform: "uppercase",
                    }}>NINA</span>
                  )}
                  <div style={{
                    background: m.role === "nina"
                      ? (darkMode ? "rgba(99,210,190,0.09)" : "rgba(99,210,190,0.15)")
                      : (darkMode ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"),
                    border: m.role === "nina"
                      ? `1px solid ${darkMode ? "rgba(99,210,190,0.2)" : "rgba(99,210,190,0.35)"}`
                      : `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)"}`,
                    borderRadius: m.role === "nina" ? "4px 14px 14px 14px" : "14px 4px 14px 14px",
                    padding: "9px 12px", fontSize: "0.8rem", lineHeight: 1.65,
                    color: textCol, wordBreak: "break-word",
                  }}>
                    {formatText(m.text)}
                  </div>

                  <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                  }}>
                    <span style={{ fontSize: "0.6rem", color: mutedCol }}>{timeStr(m.timestamp)}</span>
                    {m.role === "nina" && (
                      <>
                        <button onClick={() => likeMessage(m.id, true)} title="Helpful"
                          style={reactBtn(m.liked === true)}>
                          <ThumbsUp size={10} />
                        </button>
                        <button onClick={() => likeMessage(m.id, false)} title="Not helpful"
                          style={reactBtn(m.liked === false, true)}>
                          <ThumbsDown size={10} />
                        </button>
                        <button onClick={() => copyMessage(m.id, m.text)} title="Copy"
                          style={reactBtn(false)}>
                          {m.copied ? <Check size={10} color="var(--teal)" /> : <Copy size={10} />}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {typing && (
              <div style={{ alignSelf: "flex-start", display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontSize: "0.6rem", color: "var(--teal)", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase" }}>NINA</span>
                <div style={{
                  background: darkMode ? "rgba(99,210,190,0.09)" : "rgba(99,210,190,0.15)",
                  border: `1px solid ${darkMode ? "rgba(99,210,190,0.18)" : "rgba(99,210,190,0.3)"}`,
                  borderRadius: "4px 14px 14px 14px",
                  padding: "11px 14px", display: "flex", gap: 5, alignItems: "center",
                }}>
                  {[0, 0.18, 0.36].map((d, i) => (
                    <div key={i} style={{
                      width: 6, height: 6, background: "var(--teal)", borderRadius: "50%",
                      animation: `typing-dot 1.2s ${d}s ease infinite`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* ── QUICK BUTTONS ── */}
          {showQuick && (
            <div style={{
              padding: "10px 12px 4px",
              display: "flex", flexWrap: "wrap", gap: 5, flexShrink: 0,
              borderTop: `1px solid ${darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)"}`,
            }}>
              <div style={{ width: "100%", fontSize: "0.63rem", color: mutedCol, marginBottom: 4, fontWeight: 600, letterSpacing: "0.5px" }}>
                QUICK ACTIONS
              </div>
              {QUICK.map(q => (
                <button key={q.label} onClick={() => sendMessage(q.q)}
                  style={{
                    background: darkMode ? "rgba(99,210,190,0.07)" : "rgba(99,210,190,0.12)",
                    border: `1px solid ${darkMode ? "rgba(99,210,190,0.18)" : "rgba(99,210,190,0.3)"}`,
                    color: "var(--teal)", padding: "4px 10px", borderRadius: 20,
                    fontSize: "0.68rem", cursor: "pointer", transition: "all 0.15s",
                    fontFamily: "inherit", whiteSpace: "nowrap",
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "rgba(99,210,190,0.2)"}
                  onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = darkMode ? "rgba(99,210,190,0.07)" : "rgba(99,210,190,0.12)"}
                >
                  {q.label}
                </button>
              ))}
            </div>
          )}

          {/* ── INPUT AREA ── */}
          <div style={{
            padding: "10px 12px",
            borderTop: `1px solid ${darkMode ? "rgba(99,210,190,0.08)" : "rgba(99,210,190,0.18)"}`,
            flexShrink: 0,
          }}>
            {showEmoji && (
              <div style={{
                display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap",
                background: darkMode ? "var(--bg)" : "#e8edf2",
                padding: "8px", borderRadius: 10,
                border: `1px solid ${darkMode ? "var(--border)" : "rgba(0,0,0,0.08)"}`,
                animation: "slide-up 0.2s ease both",
              }}>
                {EMOJIS.map(em => (
                  <button key={em} onClick={() => { setInput(i => i + em); setShowEmoji(false); inputRef.current?.focus(); }}
                    style={{
                      background: "none", border: "none", fontSize: "1.1rem",
                      cursor: "pointer", padding: "2px 4px", borderRadius: 5,
                      transition: "transform 0.1s",
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.3)"}
                    onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"}
                  >{em}</button>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
              <button onClick={() => setShowEmoji(s => !s)} title="Emoji"
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: 4, borderRadius: 6, flexShrink: 0,
                  color: showEmoji ? "var(--teal)" : mutedCol,
                  transition: "color 0.15s",
                }}>
                <Smile size={16} />
              </button>

              <button title="Attach file (coming soon)"
                style={{
                  background: "none", border: "none", cursor: "not-allowed",
                  padding: 4, borderRadius: 6, flexShrink: 0,
                  color: mutedCol, opacity: 0.5,
                }}>
                <Paperclip size={15} />
              </button>

              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
                }}
                placeholder="Ask NINA anything…"
                style={{
                  flex: 1, background: inputBg,
                  border: `1px solid ${darkMode ? "var(--border)" : "rgba(0,0,0,0.1)"}`,
                  borderRadius: 9, padding: "8px 12px",
                  color: textCol, fontFamily: "inherit",
                  fontSize: "0.8rem", outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => (e.target as HTMLInputElement).style.borderColor = "rgba(99,210,190,0.45)"}
                onBlur={e => (e.target as HTMLInputElement).style.borderColor = darkMode ? "var(--border)" : "rgba(0,0,0,0.1)"}
              />

              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                title="Send (Enter)"
                style={{
                  width: 35, height: 35,
                  background: input.trim() ? "var(--teal)" : (darkMode ? "rgba(99,210,190,0.15)" : "rgba(99,210,190,0.2)"),
                  border: "none", borderRadius: 9, cursor: input.trim() ? "pointer" : "default",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s", flexShrink: 0,
                }}
                onMouseEnter={e => { if (input.trim()) (e.currentTarget as HTMLButtonElement).style.background = "#7ee8d6"; }}
                onMouseLeave={e => { if (input.trim()) (e.currentTarget as HTMLButtonElement).style.background = "var(--teal)"; }}
              >
                <Send size={14} color={input.trim() ? "#000" : mutedCol} />
              </button>
            </div>

            <div style={{ fontSize: "0.6rem", color: mutedCol, marginTop: 6, textAlign: "center", opacity: 0.7 }}>
              Powered by <span style={{ color: "var(--teal)", fontWeight: 600 }}>AgenQ</span> · Press Enter to send
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── STYLE HELPERS ──────────────────────────────────────────────────────────
function iconBtn(dark: boolean): React.CSSProperties {
  return {
    background: "none", border: "none", cursor: "pointer",
    padding: "4px", borderRadius: 6,
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "background 0.15s",
    color: dark ? "var(--muted)" : "#64748b",
  };
}

function reactBtn(active: boolean, down = false): React.CSSProperties {
  return {
    background: active
      ? (down ? "rgba(248,81,73,0.15)" : "rgba(99,210,190,0.15)")
      : "none",
    border: "none", cursor: "pointer", padding: "2px 4px", borderRadius: 5,
    color: active
      ? (down ? "#f85149" : "var(--teal)")
      : "var(--muted)",
    display: "flex", alignItems: "center",
    transition: "all 0.15s",
    fontSize: "0.65rem",
  };
}