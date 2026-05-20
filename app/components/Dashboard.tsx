"use client";
import { useState } from "react";
import {
  LayoutDashboard, Users, Package, CreditCard, Settings,
  TrendingUp, Activity, BarChart2, Bell, Search, ChevronRight
} from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Users" },
  { icon: Package, label: "Products" },
  { icon: CreditCard, label: "Billing" },
  { icon: Settings, label: "Settings" },
];

const METRICS = [
  { label: "Total Users", value: "2,847", delta: "+12%", icon: Users, color: "var(--teal)" },
  { label: "MRR", value: "$14.2K", delta: "+8%", icon: TrendingUp, color: "#f0883e" },
  { label: "Active Now", value: "134", delta: "+3%", icon: Activity, color: "#a371f7" },
  { label: "Avg. Session", value: "6m 42s", delta: "+0.8%", icon: BarChart2, color: "#56d364" },
];

const USERS = [
  { name: "Rahul Sharma", email: "rahul@co.in", plan: "Pro", status: "Active", since: "Jan 2026" },
  { name: "Priya Kapoor", email: "priya@co.in", plan: "Starter", status: "Pending", since: "May 2026" },
  { name: "Arjun Mehta", email: "arjun@co.in", plan: "Enterprise", status: "Active", since: "Oct 2025" },
  { name: "Sneha Patel", email: "sneha@co.in", plan: "Pro", status: "Active", since: "Mar 2026" },
];

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <section id="demo" style={{ padding: "0 24px 80px", maxWidth: 1080, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{
          fontSize: "0.68rem", letterSpacing: "2.5px", color: "var(--teal)",
          textTransform: "uppercase", fontWeight: 600, marginBottom: 10,
        }}>Live Demo</p>
        <h2 style={{
          fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700,
          letterSpacing: "-1px",
        }}>
          NINA embedded in your{" "}
          <span style={{ color: "var(--teal)" }}>product</span>
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 8 }}>
          Click the teal button in the bottom-right corner to talk to NINA →
        </p>
      </div>

      {/* Browser Chrome */}
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 18, overflow: "hidden",
        boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
      }}>
        {/* Topbar */}
        <div style={{
          background: "var(--surface2)", borderBottom: "1px solid var(--border)",
          padding: "12px 18px", display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff5f57","#febc2e","#28c840"].map(c => (
              <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div style={{
            flex: 1, background: "var(--bg)", border: "1px solid var(--border)",
            borderRadius: 7, padding: "5px 12px", fontSize: "0.72rem",
            color: "var(--muted)", textAlign: "center", maxWidth: 320, margin: "0 auto",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <div style={{ width: 7, height: 7, background: "#3fb950", borderRadius: "50%", flexShrink: 0 }} />
            app.yoursaas.com — AgenQ SDK Active
          </div>
        </div>

        {/* App Layout */}
        <div style={{ display: "flex", minHeight: 480 }}>
          {/* Sidebar */}
          <div style={{
            width: 210, background: "#0a0e18",
            borderRight: "1px solid var(--border)", padding: "16px 0", flexShrink: 0,
          }}>
            <div style={{
              padding: "4px 16px 18px", fontWeight: 700, fontSize: "0.95rem",
              color: "var(--teal)", borderBottom: "1px solid var(--border)", marginBottom: 10,
            }}>
              YourSaaS ↗
            </div>
            {NAV.map(({ icon: Icon, label }) => (
              <div
                key={label}
                onClick={() => setActiveNav(label)}
                style={{
                  padding: "9px 12px", margin: "2px 8px",
                  display: "flex", alignItems: "center", gap: 9,
                  borderRadius: 7, cursor: "pointer", fontSize: "0.82rem",
                  background: activeNav === label ? "var(--teal-glow)" : "transparent",
                  color: activeNav === label ? "var(--teal)" : "var(--muted)",
                  transition: "all 0.15s", fontWeight: activeNav === label ? 500 : 400,
                }}
                onMouseEnter={e => {
                  if (activeNav !== label) {
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
                    (e.currentTarget as HTMLDivElement).style.color = "var(--text)";
                  }
                }}
                onMouseLeave={e => {
                  if (activeNav !== label) {
                    (e.currentTarget as HTMLDivElement).style.background = "transparent";
                    (e.currentTarget as HTMLDivElement).style.color = "var(--muted)";
                  }
                }}
              >
                <Icon size={15} />
                {label}
                {activeNav === label && <ChevronRight size={12} style={{ marginLeft: "auto", opacity: 0.5 }} />}
              </div>
            ))}
          </div>

          {/* Main */}
          <div style={{ flex: 1, padding: "24px", overflow: "auto" }}>
            {/* Top Row */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24,
            }}>
              <div>
                <h3 style={{ fontWeight: 600, fontSize: "1.1rem" }}>Dashboard</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.75rem", marginTop: 2 }}>
                  Thursday, May 21, 2026
                </p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{
                  background: "var(--surface2)", border: "1px solid var(--border)",
                  borderRadius: 7, padding: "6px 12px", display: "flex",
                  alignItems: "center", gap: 6, cursor: "pointer",
                }}>
                  <Search size={13} color="var(--muted)" />
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Search…</span>
                </div>
                <div style={{
                  background: "var(--surface2)", border: "1px solid var(--border)",
                  borderRadius: 7, padding: "6px 10px", cursor: "pointer", position: "relative",
                }}>
                  <Bell size={15} color="var(--muted)" />
                  <div style={{
                    position: "absolute", top: 5, right: 5, width: 6, height: 6,
                    background: "var(--teal)", borderRadius: "50%",
                  }} />
                </div>
              </div>
            </div>

            {/* Metric Cards */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 12, marginBottom: 20,
            }}>
              {METRICS.map(m => (
                <div key={m.label} style={{
                  background: "var(--surface2)", border: "1px solid var(--border)",
                  borderRadius: 10, padding: "14px 16px",
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(99,210,190,0.25)"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "flex-start" }}>
                    <p style={{ fontSize: "0.7rem", color: "var(--muted)", fontWeight: 500 }}>{m.label}</p>
                    <m.icon size={13} color={m.color} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "1.3rem", letterSpacing: "-0.5px" }}>{m.value}</div>
                  <div style={{ fontSize: "0.68rem", color: "#3fb950", marginTop: 3 }}>↑ {m.delta} this period</div>
                </div>
              ))}
            </div>

            {/* Users Table */}
            <div style={{
              background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10,
              overflow: "hidden",
            }}>
              <div style={{
                padding: "12px 16px", borderBottom: "1px solid var(--border)",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>Recent Users</span>
                <span style={{ fontSize: "0.72rem", color: "var(--teal)", cursor: "pointer" }}>View all →</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", padding: "9px 16px", background: "rgba(255,255,255,0.02)" }}>
                {["User","Plan","Status"].map(h => (
                  <span key={h} style={{ fontSize: "0.68rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>{h}</span>
                ))}
              </div>
              {USERS.map((u, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "2fr 1fr 1fr",
                  padding: "10px 16px",
                  borderTop: "1px solid var(--border)",
                  fontSize: "0.8rem", alignItems: "center",
                  transition: "background 0.15s", cursor: "pointer",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "transparent"}
                >
                  <div>
                    <div style={{ fontWeight: 500 }}>{u.name}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--muted)" }}>{u.email}</div>
                  </div>
                  <span style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{u.plan}</span>
                  <span style={{
                    display: "inline-block", padding: "2px 8px", borderRadius: 4,
                    fontSize: "0.68rem", fontWeight: 600,
                    background: u.status === "Active" ? "rgba(99,210,190,0.1)" : "rgba(240,136,62,0.1)",
                    color: u.status === "Active" ? "var(--teal)" : "var(--accent)",
                    border: `1px solid ${u.status === "Active" ? "rgba(99,210,190,0.2)" : "rgba(240,136,62,0.2)"}`,
                  }}>
                    {u.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
