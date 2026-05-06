"use client";

/* 84-day commit heatmap — 12 cols × 7 rows (weeks × days), GitHub-style.
   Spec §4 (Live Ops Card): cell 12×12, gap 3px, rounded 2px, 4 green shades.
   Counts are seeded from a deterministic PRNG so SSR and CSR match exactly
   (no hydration mismatch from Math.random). */

import { useMemo } from "react";

const COLS = 12;
const ROWS = 7;
const TOTAL = COLS * ROWS; // 84

/* 4 shades of green per spec, lightest → brightest. */
const SHADES = [
  "rgba(16, 185, 129, 0.08)", // empty / very low
  "rgba(16, 185, 129, 0.28)",
  "rgba(16, 185, 129, 0.55)",
  "rgba(16, 185, 129, 0.95)",
];

/* Tiny mulberry32 PRNG — deterministic seeded RNG that returns [0, 1). */
function mulberry32(seed: number) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Props = {
  /** Stable seed so SSR + CSR render identical squares. */
  seed?: number;
  cell?: number;
  gap?: number;
};

export function CommitHeatmap({ seed = 28071, cell = 12, gap = 3 }: Props) {
  const cells = useMemo(() => {
    const rng = mulberry32(seed);
    return Array.from({ length: TOTAL }, (_, i) => {
      const r = rng();
      /* Weight toward lower bins so the heatmap reads like real commit history,
         not noise. ~35% empty, ~35% low, ~20% mid, ~10% bright. */
      let bin: 0 | 1 | 2 | 3;
      if (r < 0.35) bin = 0;
      else if (r < 0.7) bin = 1;
      else if (r < 0.9) bin = 2;
      else bin = 3;
      return { i, bin };
    });
  }, [seed]);

  const w = COLS * cell + (COLS - 1) * gap;
  const h = ROWS * cell + (ROWS - 1) * gap;

  return (
    <div>
      <p
        data-mono
        className="mb-2 uppercase tracking-[0.12em] text-muted"
        style={{ fontSize: 10 }}
      >
        84-day commit activity
      </p>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label="84 days of commit activity, intensity from low to high"
      >
        {cells.map(({ i, bin }) => {
          const col = Math.floor(i / ROWS);
          const row = i % ROWS;
          return (
            <rect
              key={i}
              x={col * (cell + gap)}
              y={row * (cell + gap)}
              width={cell}
              height={cell}
              rx={2}
              ry={2}
              fill={SHADES[bin]}
            />
          );
        })}
      </svg>
    </div>
  );
}
