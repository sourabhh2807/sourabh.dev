"use client";

/* Metrics bar — DESIGN_SPEC.md §4 (Updated values).
   - 4 equal columns
   - Big mono number clamp(56px, 7vw, 112px), weight 600, text-primary
   - Uppercase mono label 11px, text-muted, 0.12em
   - Count-up on scroll: each number ramps from 0 → target over 1.2s with
     easeOutExpo. Suffix (%, +) stays static.
   - Reduced motion: numbers render at final value immediately.
*/

import { useEffect, useRef, useState } from "react";
import { metrics } from "@/content/metrics";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useOnScreen } from "@/lib/use-on-screen";

const DURATION_MS = 1200;
/* easeOutExpo, matches spec §5 */
const easeOutExpo = (t: number) =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

function useCountUp(target: number, start: boolean, decimals: number) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const elapsed = now - t0;
      const k = Math.min(1, elapsed / DURATION_MS);
      const eased = easeOutExpo(k);
      const v = target * eased;
      /* Round to the metric's decimal precision so e.g. 99.97 doesn't tick
         through 99.9712… nonsense during the ramp. */
      const factor = Math.pow(10, decimals);
      setValue(Math.round(v * factor) / factor);
      if (k < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, start, decimals]);

  return value;
}

export function Metrics() {
  const reduced = useReducedMotion();
  const [ref, visible] = useOnScreen<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section
      aria-label="Selected metrics"
      ref={ref}
      className="relative w-full"
      style={{ paddingBlock: "clamp(80px, 12vh, 140px)" }}
    >
      <div
        className="mx-auto w-full max-w-[1280px]"
        style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
      >
        <div
          className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:gap-x-6"
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "clamp(48px, 6vh, 72px)",
          }}
        >
          {metrics.map((m, i) => (
            <Cell key={i} m={m} start={visible || reduced} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}

type CellProps = {
  m: (typeof metrics)[number];
  start: boolean;
  reduced: boolean;
};

function Cell({ m, start, reduced }: CellProps) {
  const decimals = m.decimals ?? 0;
  const live = useCountUp(m.number, start && !reduced, decimals);
  const display = reduced
    ? m.number.toFixed(decimals)
    : live.toFixed(decimals);

  return (
    <div className="flex flex-col gap-3">
      {/* Tighter clamp than spec's max (128px) — 99.97% is 6 glyphs wide
          and overflows a 4-column grid above ~85px. The smaller cap keeps
          all four metrics on one line at every breakpoint. */}
      <div
        data-mono
        className="whitespace-nowrap"
        style={{
          fontSize: "clamp(44px, 5.2vw, 84px)",
          fontWeight: 600,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: "var(--text-primary)",
        }}
      >
        {display}
        {m.suffix && (
          <span style={{ color: "var(--accent-purple)", fontWeight: 600 }}>
            {m.suffix}
          </span>
        )}
      </div>
      <div
        data-mono
        className="uppercase"
        style={{
          fontSize: 11,
          letterSpacing: "0.12em",
          color: "var(--text-muted)",
        }}
      >
        {m.label}
      </div>
    </div>
  );
}
