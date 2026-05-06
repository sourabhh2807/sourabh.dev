"use client";

/* Stack — DESIGN_SPEC.md §4.
   - Header: eyebrow "— STACK" + h2 "Tools I reach for"
   - 3 columns (Infrastructure / AI & Backend / Frontend & Tools)
   - Each column header: green dot + UPPERCASE mono label
   - Items: mono 14px text-primary, 1px border-bottom row separators
   - Hover: row gets a 1px purple underline + tiny ↗ icon reveals
   - Each item links to official docs in a new tab
*/

import { motion } from "motion/react";
import { stack, stackOrder } from "@/content/stack";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useOnScreen } from "@/lib/use-on-screen";
import { easeOutExpo } from "@/lib/motion";

export function Stack() {
  const reduced = useReducedMotion();
  const [headerRef, headerVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id="stack"
      className="relative w-full"
      style={{ paddingBlock: "clamp(80px, 14vh, 160px)" }}
    >
      <div
        className="mx-auto w-full max-w-[1280px]"
        style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
      >
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="mb-16 flex flex-col gap-4 lg:mb-20"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <p className="eyebrow">— STACK</p>
          <h2 className="h-section">Tools I reach for</h2>
        </motion.div>

        {/* 3-column grid (single column < lg per spec §8 mobile rule). */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3"
          style={{ gap: "clamp(40px, 5vw, 64px)" }}
        >
          {stackOrder.map((cat) => (
            <Column key={cat} title={cat} items={stack[cat]} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ColumnProps = {
  title: string;
  items: { name: string; href: string }[];
};

function Column({ title, items }: ColumnProps) {
  return (
    <div className="flex flex-col">
      {/* Category header */}
      <div className="mb-5 flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{
            background: "var(--live-green)",
            boxShadow: "0 0 8px var(--live-green-glow)",
          }}
        />
        <span
          data-mono
          className="uppercase"
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            color: "var(--text-muted)",
            fontWeight: 600,
          }}
        >
          {title}
        </span>
      </div>

      {/* Item rows */}
      <ul style={{ borderTop: "1px solid var(--border)" }}>
        {items.map((item) => (
          <li key={item.name} style={{ borderBottom: "1px solid var(--border)" }}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              data-mono
              className="stack-row group flex items-center justify-between transition-colors duration-200 hover:text-primary"
              style={{
                fontSize: 14,
                color: "var(--text-primary)",
                paddingBlock: 14,
                fontWeight: 400,
              }}
            >
              <span className="stack-row-label relative inline-block">
                {item.name}
                <span
                  aria-hidden="true"
                  className="stack-row-underline absolute left-0 right-0"
                  style={{
                    bottom: -3,
                    height: 1,
                    background: "var(--accent-purple)",
                    transform: "scaleX(0)",
                    transformOrigin: "left center",
                    transition:
                      "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />
              </span>
              <span
                aria-hidden="true"
                className="stack-row-arrow"
                style={{
                  fontSize: 12,
                  color: "var(--accent-purple)",
                  opacity: 0,
                  transform: "translateX(-4px)",
                  transition:
                    "opacity 200ms cubic-bezier(0.16, 1, 0.3, 1), transform 200ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .stack-row:hover :global(.stack-row-underline) {
          transform: scaleX(1) !important;
        }
        .stack-row:hover :global(.stack-row-arrow) {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }
      `}</style>
    </div>
  );
}
