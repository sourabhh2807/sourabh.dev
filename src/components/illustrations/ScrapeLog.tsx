"use client";

/* ScrapeLog — DESIGN_SPEC.md §4 (LinkedIn Tool illustration).
   macOS-window terminal showing streaming log lines.
   - Title bar with traffic-light dots + "linkedin-scraper · python3"
   - Top-right: SQLite ✓ N rows green chip
   - Streaming lines reveal one at a time, then loop
   - Status keywords colored: green=success, orange=warning, purple=action
   - Blinking cursor at the bottom
*/

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type LogPart = { text: string; color?: string };
type LogLine = LogPart[];

const C = {
  green: "#10B981",
  orange: "#F59E0B",
  purple: "#A855F7",
  dim: "#555555",
  muted: "#888888",
  primary: "#EDEDED",
};

/* The full log script. Each line is shown after the previous one settles. */
const SCRIPT: LogLine[] = [
  [
    { text: "$ ", color: C.dim },
    { text: "python scraper.py --target ", color: C.green },
    { text: '"DevOps Engineer"', color: C.orange },
    { text: " --location ", color: C.green },
    { text: '"Bangalore"', color: C.orange },
  ],
  [
    { text: "[00:01] ", color: C.dim },
    { text: "Booting Playwright (chromium)…", color: C.muted },
  ],
  [
    { text: "[00:03] ", color: C.dim },
    { text: "Scraping page 1/8…", color: C.purple },
  ],
  [
    { text: "[00:06] ", color: C.dim },
    { text: "✓ ", color: C.green },
    { text: "12 profiles parsed", color: C.muted },
  ],
  [
    { text: "[00:09] ", color: C.dim },
    { text: "Scraping page 2/8…", color: C.purple },
  ],
  [
    { text: "[00:14] ", color: C.dim },
    { text: "Rate limit detected — backing off 30s", color: C.orange },
  ],
  [
    { text: "[00:45] ", color: C.dim },
    { text: "Scraping page 3/8…", color: C.purple },
  ],
  [
    { text: "[00:49] ", color: C.dim },
    { text: "✓ ", color: C.green },
    { text: "11 profiles parsed → SQLite", color: C.muted },
  ],
];

export function ScrapeLog() {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(reduced ? SCRIPT.length : 1);
  const [rows, setRows] = useState(24);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduced) return;
    /* Reveal next line after a small varying delay; loop forever. */
    const tick = () => {
      timerRef.current = setTimeout(
        () => {
          setShown((n) => {
            const next = n + 1;
            if (next > SCRIPT.length) {
              /* Loop: reset after a pause and keep going. */
              setRows((r) => r + 11);
              return 1;
            }
            return next;
          });
          tick();
        },
        900 + Math.random() * 700
      );
    };
    tick();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [reduced]);

  const visibleLines = SCRIPT.slice(0, shown);

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden rounded-xl"
      style={{
        background: "#0B0B0B",
        border: "1px solid var(--border)",
        fontFamily: "var(--font-jetbrains)",
      }}
    >
      {/* macOS title bar */}
      <div
        className="flex items-center justify-between border-b px-3"
        style={{ height: 28, borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#FF5F57" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#28C840" }} />
        </div>
        <span className="text-[11px]" style={{ color: C.muted }}>
          linkedin-scraper · python3
        </span>
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px]"
          style={{
            color: C.green,
            background: "rgba(16, 185, 129, 0.08)",
            border: `1px solid ${C.green}`,
          }}
        >
          <span className="h-1 w-1 rounded-full" style={{ background: C.green }} />
          SQLite ✓ {rows} rows
        </span>
      </div>

      {/* Body */}
      <div
        className="flex-1 overflow-hidden p-3 leading-relaxed"
        style={{ fontSize: 11, color: C.primary }}
      >
        {visibleLines.map((line, i) => (
          <div key={`${shown}-${i}`} className="whitespace-pre">
            {line.map((part, j) => (
              <span key={j} style={{ color: part.color ?? C.primary }}>
                {part.text}
              </span>
            ))}
          </div>
        ))}
        {/* Blinking cursor on the next line */}
        <div className="whitespace-pre">
          <span style={{ color: C.dim }}>$ </span>
          <span
            aria-hidden="true"
            className="inline-block align-middle"
            style={{
              width: 7,
              height: 12,
              background: C.primary,
              animation: reduced ? "none" : "scrape-blink 1s step-end infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes scrape-blink {
          0%,
          50% {
            opacity: 1;
          }
          50.01%,
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
