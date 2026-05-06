"use client";

/* Live Ops Card — DESIGN_SPEC.md §4.
   Layout (top → bottom):
     1. Header     LIVE ● + sourabh-homelab
     2. Headshot   200×280, centered, vignette
     3. Pill       AVAILABLE JUNE 2026
     4. Metrics    2×2 with inline sparklines
     5. Heatmap    84-day commit activity
   All metrics jitter ±2% every 4s (spec §5). prefers-reduced-motion
   freezes the values and hides the pulsing dot animation.
*/

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Sparkline } from "./Sparkline";
import { CommitHeatmap } from "./CommitHeatmap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type MetricKey = "uptime" | "reqMin" | "p95" | "deploy";

const SPARK_LEN = 24;

/* Seeded baseline series so the initial paint matches between SSR and CSR.
   These will smoothly drift after mount via the jitter loop. */
const BASE: Record<MetricKey, number[]> = {
  uptime: [
    99.93, 99.95, 99.94, 99.96, 99.97, 99.97, 99.98, 99.96, 99.97, 99.97,
    99.98, 99.97, 99.96, 99.97, 99.97, 99.98, 99.97, 99.96, 99.97, 99.98,
    99.97, 99.97, 99.98, 99.97,
  ],
  reqMin: [
    132, 138, 141, 137, 145, 142, 148, 144, 139, 146, 144, 150, 147, 143,
    140, 144, 149, 146, 142, 147, 144, 141, 145, 144,
  ],
  p95: [
    101, 96, 98, 95, 92, 94, 97, 91, 89, 93, 95, 90, 92, 95, 93, 91, 96,
    94, 92, 90, 95, 93, 92, 93,
  ],
  deploy: [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 1],
};

const COLORS: Record<MetricKey, string> = {
  uptime: "var(--spark-uptime)",
  reqMin: "var(--spark-requests)",
  p95: "var(--spark-latency)",
  deploy: "var(--spark-deploy)",
};

/** Push a new value, drop the oldest. Maintains constant length so the
    Sparkline path morph stays smooth (same point count). */
function shift(series: number[], next: number): number[] {
  return [...series.slice(1), next];
}

/** Bound x to [min, max]. */
function clamp(x: number, min: number, max: number) {
  return Math.max(min, Math.min(max, x));
}

export function LiveOpsCard() {
  const [series, setSeries] = useState(BASE);
  const reduced = useReducedMotion();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (reduced) return;
    intervalRef.current = setInterval(() => {
      setSeries((prev) => {
        /* ±2% jitter on the latest value, with metric-specific clamps so
           uptime never drops below 99.5%, latency stays in a believable
           range, etc. (spec §5). */
        const lastUptime = prev.uptime[prev.uptime.length - 1];
        const lastReq = prev.reqMin[prev.reqMin.length - 1];
        const lastP95 = prev.p95[prev.p95.length - 1];
        const lastDeploy = prev.deploy[prev.deploy.length - 1];

        const jitter = (v: number) => v * (1 + (Math.random() - 0.5) * 0.04);
        return {
          uptime: shift(prev.uptime, clamp(jitter(lastUptime), 99.5, 100)),
          reqMin: shift(prev.reqMin, clamp(Math.round(jitter(lastReq)), 100, 200)),
          p95: shift(prev.p95, clamp(Math.round(jitter(lastP95)), 70, 120)),
          /* Deploy series is binary-ish (0/1) — flip occasionally. */
          deploy: shift(prev.deploy, Math.random() < 0.4 ? 1 - lastDeploy : lastDeploy),
        };
      });
    }, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [reduced]);

  const uptimeNow = series.uptime[series.uptime.length - 1];
  const reqNow = series.reqMin[series.reqMin.length - 1];
  const p95Now = series.p95[series.p95.length - 1];

  return (
    <div
      data-cursor="hover"
      className="group relative w-full max-w-[360px] rounded-2xl bg-[var(--surface-glass)] p-6 backdrop-blur-xl transition-all duration-200"
      style={{
        border: "1px solid var(--border-purple)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <span className="relative inline-flex h-2.5 w-2.5">
          {!reduced && (
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full"
              style={{ background: "var(--live-green-glow)" }}
            />
          )}
          <span
            className="relative inline-flex h-2.5 w-2.5 rounded-full"
            style={{
              background: "var(--live-green)",
              boxShadow: "0 0 12px var(--live-green-glow)",
            }}
          />
        </span>
        <span
          data-mono
          className="uppercase tracking-[0.12em] text-primary"
          style={{ fontSize: 11, fontWeight: 600 }}
        >
          Live
        </span>
        <span data-mono className="text-dim" style={{ fontSize: 13 }}>
          ·
        </span>
        <span data-mono className="text-muted" style={{ fontSize: 13 }}>
          sourabh-homelab
        </span>
      </div>

      {/* Headshot */}
      <div className="relative mx-auto mt-5 h-[280px] w-[200px] overflow-hidden rounded-xl">
        <Image
          src="/images/sourabh.png"
          alt="Sourabh Singh"
          fill
          sizes="200px"
          priority
          className="object-cover"
        />
        {/* Subtle vignette per spec §4 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 30%, transparent 50%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>

      {/* AVAILABLE pill */}
      <div className="mt-4 flex justify-center">
        <span
          data-mono
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 uppercase tracking-[0.1em]"
          style={{
            fontSize: 11,
            color: "var(--live-green)",
            border: "1px solid var(--live-green)",
            background: "rgba(16, 185, 129, 0.06)",
          }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--live-green)" }}
          />
          Available June 2026
        </span>
      </div>

      {/* 2×2 metrics grid */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <Metric
          label="Uptime"
          value={`${uptimeNow.toFixed(2)}%`}
          spark={series.uptime}
          color={COLORS.uptime}
        />
        <Metric
          label="Req/min"
          value={`${reqNow}`}
          spark={series.reqMin}
          color={COLORS.reqMin}
        />
        <Metric
          label="P95 Latency"
          value={`${p95Now}ms`}
          spark={series.p95}
          color={COLORS.p95}
        />
        <Metric
          label="Last Deploy"
          value="2h ago"
          spark={series.deploy}
          color={COLORS.deploy}
        />
      </div>

      {/* Heatmap */}
      <div className="mt-6">
        <CommitHeatmap />
      </div>
    </div>
  );
}

type MetricProps = {
  label: string;
  value: string;
  spark: number[];
  color: string;
};

function Metric({ label, value, spark, color }: MetricProps) {
  return (
    <div className="flex flex-col gap-1">
      <span
        data-mono
        className="uppercase tracking-[0.12em] text-muted"
        style={{ fontSize: 10 }}
      >
        {label}
      </span>
      <span
        data-mono
        className="text-primary"
        style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.1 }}
      >
        {value}
      </span>
      <Sparkline data={spark} color={color} width={80} height={18} />
    </div>
  );
}
