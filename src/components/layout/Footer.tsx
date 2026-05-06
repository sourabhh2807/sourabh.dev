"use client";

/* Footer — DESIGN_SPEC.md §4.
   - 48px tall, 1px top border
   - mono 11px text-dim
   - Left: © 2026 Sourabh Singh · Last deploy: just now
   - Right: ↑ Top (smooth-scroll to top)
   - (Removed konami hint per spec §12) */

import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer
      className="w-full"
      style={{
        height: 48,
        borderTop: "1px solid var(--border)",
      }}
    >
      <div
        className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between"
        style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
      >
        <p data-mono className="text-dim" style={{ fontSize: 11 }}>
          © {year} Sourabh Singh · Last deploy: just now
        </p>

        <a
          href="#top"
          data-cursor="hover"
          data-mono
          className="text-dim transition-colors duration-200 hover:text-primary"
          style={{ fontSize: 11 }}
        >
          ↑ Top
        </a>
      </div>
    </footer>
  );
}
