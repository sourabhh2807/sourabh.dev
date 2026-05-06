"use client";

/* Tiny SVG sparkline. No charting lib (per prompt rule).
   - Smooth path via Catmull-Rom → cubic-bezier conversion (one pass, no deps).
   - Subtle gradient fill under the line.
   - When `data` changes, the path animates smoothly via CSS transition on the
     `d` attribute (modern browsers support animated path morphs when the
     point count is constant — which it is here). */

import { useId, useMemo } from "react";

type Props = {
  data: number[];
  width?: number;
  height?: number;
  color: string;
  /** Opacity of the gradient fill under the line (0–1). */
  fillOpacity?: number;
  strokeWidth?: number;
  className?: string;
};

/** Convert a polyline into a smooth path using Catmull-Rom → cubic Bézier.
   t = 0.5 gives a balanced "centripetal-ish" feel without overshoot. */
function smoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  const t = 0.5;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const cp1x = p1.x + ((p2.x - p0.x) / 6) * t * 2;
    const cp1y = p1.y + ((p2.y - p0.y) / 6) * t * 2;
    const cp2x = p2.x - ((p3.x - p1.x) / 6) * t * 2;
    const cp2y = p2.y - ((p3.y - p1.y) / 6) * t * 2;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export function Sparkline({
  data,
  width = 60,
  height = 16,
  color,
  fillOpacity = 0.18,
  strokeWidth = 1.25,
  className,
}: Props) {
  const gradId = useId();

  const { linePath, fillPath } = useMemo(() => {
    if (data.length === 0) return { linePath: "", fillPath: "" };
    const min = Math.min(...data);
    const max = Math.max(...data);
    const span = max - min || 1;
    /* Pad 1px top + bottom so the stroke isn't clipped at extremes. */
    const padY = 1;
    const usableH = height - padY * 2;
    const pts = data.map((v, i) => ({
      x: data.length === 1 ? width / 2 : (i / (data.length - 1)) * width,
      y: padY + (1 - (v - min) / span) * usableH,
    }));
    const line = smoothPath(pts);
    const fill = `${line} L ${pts[pts.length - 1].x} ${height} L ${pts[0].x} ${height} Z`;
    return { linePath: line, fillPath: fill };
  }, [data, width, height]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={fillOpacity} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path
        d={fillPath}
        fill={`url(#${gradId})`}
        style={{ transition: "d 800ms cubic-bezier(0.16, 1, 0.3, 1)" }}
      />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: "d 800ms cubic-bezier(0.16, 1, 0.3, 1)" }}
      />
    </svg>
  );
}
