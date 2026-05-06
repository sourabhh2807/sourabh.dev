"use client";

/* WaveCityDash — DESIGN_SPEC.md §4 (WaveCity illustration).
   Stylized SaaS dashboard mockup. Sidebar nav, 3 stat cards, leads table.
   Counter on TOTAL LEADS ticks up every 6s to feel alive. */

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const NAV = [
  { label: "Dashboard", active: true },
  { label: "Leads", active: false },
  { label: "Properties", active: false },
  { label: "Analytics", active: false },
];

const LEADS = [
  { name: "Rohan M.", city: "Noida", status: "hot" },
  { name: "Anjali K.", city: "Gurgaon", status: "warm" },
  { name: "Priya S.", city: "Delhi", status: "new" },
  { name: "Vikram T.", city: "Faridabad", status: "hot" },
  { name: "Neha R.", city: "Noida", status: "warm" },
] as const;

const STATUS_STYLES: Record<
  (typeof LEADS)[number]["status"],
  { color: string; bg: string }
> = {
  hot: { color: "#10B981", bg: "rgba(16, 185, 129, 0.12)" },
  warm: { color: "#F59E0B", bg: "rgba(245, 158, 11, 0.12)" },
  new: { color: "#A855F7", bg: "rgba(168, 85, 247, 0.12)" },
};

export function WaveCityDash() {
  const reduced = useReducedMotion();
  const [totalLeads, setTotalLeads] = useState(247);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setTotalLeads((n) => n + Math.round(Math.random() * 2 + 1));
    }, 6000);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-xl"
      style={{
        background: "#070707",
        border: "1px solid var(--border)",
        fontFamily: "var(--font-jetbrains)",
        color: "var(--text-primary)",
      }}
    >
      {/* macOS-style top chrome */}
      <div
        className="flex items-center gap-1.5 border-b px-3"
        style={{
          height: 26,
          borderColor: "var(--border)",
          background: "rgba(255, 255, 255, 0.02)",
        }}
      >
        <span className="h-2 w-2 rounded-full" style={{ background: "#3a3a3a" }} />
        <span className="h-2 w-2 rounded-full" style={{ background: "#3a3a3a" }} />
        <span className="h-2 w-2 rounded-full" style={{ background: "#3a3a3a" }} />
        <span className="ml-3 text-[10px]" style={{ color: "var(--text-dim)" }}>
          wavecity-projects.netlify.app/dashboard
        </span>
      </div>

      <div className="grid h-[calc(100%-26px)]" style={{ gridTemplateColumns: "112px 1fr" }}>
        {/* Sidebar */}
        <aside
          className="flex flex-col gap-1 border-r p-3"
          style={{ borderColor: "var(--border)", background: "rgba(255, 255, 255, 0.015)" }}
        >
          <div
            className="mb-3 text-[10px] uppercase tracking-[0.12em]"
            style={{ color: "var(--text-dim)" }}
          >
            wavecity
          </div>
          {NAV.map((n) => (
            <div
              key={n.label}
              className="rounded px-2 py-1.5 text-[11px]"
              style={{
                background: n.active ? "rgba(168, 85, 247, 0.12)" : "transparent",
                color: n.active ? "var(--accent-purple-light)" : "var(--text-muted)",
                fontWeight: n.active ? 600 : 400,
              }}
            >
              {n.label}
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="flex flex-col gap-3 p-3">
          {/* 3 stat cards */}
          <div className="grid grid-cols-3 gap-2">
            <Stat label="Total Leads" value={totalLeads.toString()} accent="primary" />
            <Stat label="Hot Leads" value="38" accent="green" />
            <Stat label="This Week" value="+12" accent="purple" />
          </div>

          {/* Leads table */}
          <div
            className="flex-1 overflow-hidden rounded border"
            style={{ borderColor: "var(--border)" }}
          >
            <div
              className="grid border-b px-2 py-1.5 text-[9px] uppercase tracking-[0.12em]"
              style={{
                gridTemplateColumns: "1.4fr 1fr 1fr",
                borderColor: "var(--border)",
                color: "var(--text-dim)",
              }}
            >
              <span>Name</span>
              <span>City</span>
              <span>Status</span>
            </div>
            {LEADS.map((row, i) => (
              <div
                key={i}
                className="grid items-center px-2 py-1.5 text-[10px]"
                style={{
                  gridTemplateColumns: "1.4fr 1fr 1fr",
                  borderTop: i === 0 ? "none" : "1px solid var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <span style={{ color: "var(--text-primary)" }}>{row.name}</span>
                <span>{row.city}</span>
                <span>
                  <span
                    className="inline-block rounded-full px-1.5 py-0.5 text-[9px] uppercase tracking-[0.08em]"
                    style={{
                      color: STATUS_STYLES[row.status].color,
                      background: STATUS_STYLES[row.status].bg,
                    }}
                  >
                    {row.status}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "primary" | "green" | "purple";
}) {
  const color =
    accent === "green"
      ? "var(--live-green)"
      : accent === "purple"
        ? "var(--accent-purple-light)"
        : "var(--text-primary)";
  return (
    <div
      className="rounded p-2"
      style={{ background: "rgba(255, 255, 255, 0.025)", border: "1px solid var(--border)" }}
    >
      <div
        className="text-[8px] uppercase tracking-[0.12em]"
        style={{ color: "var(--text-dim)" }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 18,
          fontWeight: 600,
          color,
          fontVariantNumeric: "tabular-nums",
          marginTop: 2,
        }}
      >
        {value}
      </div>
    </div>
  );
}
