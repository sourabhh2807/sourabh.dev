"use client";

/* Marquee strip — DESIGN_SPEC.md §4.
   - 48px tall, 1px top + bottom border
   - mono 13px, text-muted
   - items separated by 8px purple dots
   - auto-scroll loop ~40s (28s on mobile per spec §8)
   - pause on hover
   - fully driven by CSS @keyframes — no JS animation loop. We render the
     items twice in a row so the translate-(-50%) wraparound is seamless.
   - prefers-reduced-motion freezes the animation (handled in globals.css). */

import { marqueeItems } from "@/content/nav";

export function Marquee() {
  return (
    <div
      className="marquee-strip relative w-full overflow-hidden"
      style={{
        height: 48,
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
      aria-label="Status ticker"
      role="region"
    >
      <div className="marquee-track flex h-full items-center" data-mono>
        {/* Render the items twice — the keyframe translates -50% so the
            second copy lands exactly where the first started. */}
        <MarqueeRow />
        <MarqueeRow ariaHidden />
      </div>

      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0"
        style={{
          width: 80,
          background: "linear-gradient(to right, var(--bg), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0"
        style={{
          width: 80,
          background: "linear-gradient(to left, var(--bg), transparent)",
        }}
      />

      <style jsx>{`
        .marquee-strip:hover .marquee-track {
          animation-play-state: paused;
        }
        .marquee-track {
          width: max-content;
          animation: marquee-loop 40s linear infinite;
        }
        @keyframes marquee-loop {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @media (max-width: 768px) {
          .marquee-track {
            animation-duration: 28s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

function MarqueeRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex h-full items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {marqueeItems.map((item, i) => (
        <span key={i} className="flex h-full items-center">
          <span
            className="whitespace-nowrap text-muted"
            style={{ fontSize: 13, paddingInline: 24 }}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="inline-block rounded-full"
            style={{
              width: 8,
              height: 8,
              background: "var(--accent-purple)",
              opacity: 0.85,
            }}
          />
        </span>
      ))}
    </div>
  );
}
