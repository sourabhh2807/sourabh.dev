"use client";

/* HomelabChart — DESIGN_SPEC.md §4 (Homelab illustration).
   Grafana panel mock with 3 line series and a "3 nodes · all healthy" pill.
   - Title: Infrastructure · 24h Overview
   - Subtitle: Grafana · Live ●
   - Three series: Uptime (green ~100), CPU (purple ~34), Mem (blue ~58)
   - Y-axis labels: 100 / 75 / 50 / 25
   - Series animate-draw on first visibility (stroke-dashoffset trick).
*/

import { useId, useMemo } from "react";

const VB_W = 460;
const VB_H = 240;
const PAD_L = 38;
const PAD_R = 16;
const PAD_T = 16;
const PAD_B = 28;

const PLOT_W = VB_W - PAD_L - PAD_R;
const PLOT_H = VB_H - PAD_T - PAD_B;

const SERIES = [
  { label: "Uptime", color: "#10B981", values: gen(99.97, 0.4, 24, 7) },
  { label: "CPU", color: "#A855F7", values: gen(34, 8, 24, 11) },
  { label: "Mem", color: "#60A5FA", values: gen(58, 6, 24, 13) },
];

/* Deterministic series generator: mulberry32 + sine wobble around `mid`. */
function gen(mid: number, amp: number, n: number, seed: number) {
  let s = seed;
  const rng = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: n }, (_, i) => {
    const wobble = Math.sin(i * 0.7) * (amp * 0.3) + (rng() - 0.5) * amp;
    return mid + wobble;
  });
}

function pathFor(values: number[]): string {
  const min = 0;
  const max = 100;
  const span = max - min;
  return values
    .map((v, i) => {
      const x = PAD_L + (i / (values.length - 1)) * PLOT_W;
      const y = PAD_T + (1 - (v - min) / span) * PLOT_H;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export function HomelabChart() {
  const gradId = useId();

  const paths = useMemo(
    () => SERIES.map((s) => ({ ...s, d: pathFor(s.values) })),
    []
  );

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden rounded-xl"
      style={{
        background: "#0A0A0A",
        border: "1px solid var(--border)",
        fontFamily: "var(--font-jetbrains)",
        padding: 16,
      }}
    >
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <div>
          <div
            className="text-[12px]"
            style={{ color: "var(--text-primary)", fontWeight: 600 }}
          >
            Infrastructure · 24h Overview
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[10px]">
            <span style={{ color: "var(--text-dim)" }}>Grafana</span>
            <span style={{ color: "var(--text-dim)" }}>·</span>
            <span style={{ color: "var(--live-green)" }}>Live</span>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: "var(--live-green)" }}
            />
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] uppercase tracking-[0.1em]"
          style={{
            color: "var(--live-green)",
            background: "rgba(16, 185, 129, 0.08)",
            border: "1px solid var(--live-green)",
          }}
        >
          <span className="h-1 w-1 rounded-full" style={{ background: "var(--live-green)" }} />
          3 nodes · all healthy
        </span>
      </div>

      {/* Chart */}
      <div className="relative flex-1">
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          role="img"
          aria-label="24-hour homelab metrics: uptime, CPU, and memory"
        >
          <defs>
            {paths.map((p, i) => (
              <linearGradient key={i} id={`${gradId}-${i}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={p.color} stopOpacity="0.18" />
                <stop offset="100%" stopColor={p.color} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>

          {/* Y-axis grid + labels */}
          {[100, 75, 50, 25].map((v) => {
            const y = PAD_T + (1 - v / 100) * PLOT_H;
            return (
              <g key={v}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={VB_W - PAD_R}
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 8}
                  y={y}
                  textAnchor="end"
                  dominantBaseline="central"
                  fill="var(--text-dim)"
                  fontSize="9"
                >
                  {v}
                </text>
              </g>
            );
          })}

          {/* Series — fill underneath */}
          {paths.map((p, i) => (
            <path
              key={`fill-${i}`}
              d={`${p.d} L ${PAD_L + PLOT_W} ${PAD_T + PLOT_H} L ${PAD_L} ${PAD_T + PLOT_H} Z`}
              fill={`url(#${gradId}-${i})`}
            />
          ))}
          {/* Series — line (animated draw) */}
          {paths.map((p, i) => (
            <path
              key={`line-${i}`}
              d={p.d}
              fill="none"
              stroke={p.color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 2000,
                strokeDashoffset: 2000,
                animation: `homelab-draw 2s cubic-bezier(0.16, 1, 0.3, 1) ${
                  i * 0.2
                }s forwards`,
              }}
            />
          ))}
        </svg>

        <style jsx>{`
          @keyframes homelab-draw {
            to {
              stroke-dashoffset: 0;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            path {
              animation: none !important;
              stroke-dashoffset: 0 !important;
            }
          }
        `}</style>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]">
        {SERIES.map((s) => {
          const last = s.values[s.values.length - 1];
          return (
            <span
              key={s.label}
              className="inline-flex items-center gap-1.5"
              style={{ color: "var(--text-muted)" }}
            >
              <span
                className="inline-block h-2 w-2 rounded-sm"
                style={{ background: s.color }}
              />
              {s.label} {last.toFixed(s.label === "Uptime" ? 2 : 0)}
              {s.label === "Uptime" ? "%" : "%"}
            </span>
          );
        })}
      </div>
    </div>
  );
}
