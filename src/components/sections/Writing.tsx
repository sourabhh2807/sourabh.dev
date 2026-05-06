"use client";

/* Writing — DESIGN_SPEC.md §4.
   Two-column layout: featured DRAFT post (left) + /now panel (right).
*/

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useOnScreen } from "@/lib/use-on-screen";
import { easeOutExpo } from "@/lib/motion";

const NOW_ENTRIES: { date: string; line: React.ReactNode }[] = [
  {
    date: "Apr '26",
    line: (
      <>
        Shipping <strong>NUCLEUS v2</strong> — Strategist agent that
        auto-repurposes long-form content into Shorts.
      </>
    ),
  },
  {
    date: "Mar '26",
    line: (
      <>
        Studying for <strong>CKA</strong> — 40% through Killer.sh labs,
        targeting cert by June.
      </>
    ),
  },
  {
    date: "Feb '26",
    line: (
      <>
        Expanded homelab to <strong>3-node k3s cluster</strong> on old laptops.
        Zero cloud spend.
      </>
    ),
  },
];

export function Writing() {
  const reduced = useReducedMotion();
  const [headerRef, headerVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id="writing"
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
          <p className="eyebrow">— WRITING</p>
          <h2 className="h-section">What I&apos;m thinking about</h2>
        </motion.div>

        {/* 2-column layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Featured post — cols 1-7 */}
          <article
            className="rounded-xl backdrop-blur-xl lg:col-span-7"
            style={{
              background: "var(--surface-glass)",
              border: "1px solid var(--border)",
              padding: 32,
            }}
          >
            <span
              data-mono
              className="inline-flex items-center gap-1.5 rounded-full uppercase tracking-[0.1em]"
              style={{
                fontSize: 11,
                padding: "5px 10px",
                color: "var(--warning)",
                border: "1px solid var(--warning)",
                background: "rgba(245, 158, 11, 0.06)",
              }}
            >
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--warning)" }}
              />
              Draft · Publishing soon
            </span>

            <h3
              className="mt-5 font-semibold text-primary"
              style={{
                fontSize: 24,
                letterSpacing: "-0.02em",
                lineHeight: 1.3,
              }}
            >
              Building a 6-agent YouTube Shorts pipeline that runs itself
            </h3>

            <p
              className="mt-3 text-muted"
              style={{ fontSize: 14, lineHeight: 1.65, maxWidth: 560 }}
            >
              How NUCLEUS coordinates a Researcher, Analyst, Tracker,
              Strategist, Creator, and Upgrader to ship a daily Short
              without me touching it. The honest version, including the
              two weeks where Edge TTS broke and nothing shipped.
            </p>

            <a
              href="#"
              data-cursor="hover"
              data-mono
              className="mt-6 inline-flex items-center gap-1.5 transition-colors duration-200"
              style={{
                fontSize: 13,
                color: "var(--accent-purple-light)",
              }}
            >
              Read when published →
            </a>
          </article>

          {/* /now panel — cols 8-12 */}
          <div className="lg:col-span-5">
            <h3
              data-mono
              className="text-primary"
              style={{
                fontSize: 32,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              /now
            </h3>
            <p
              data-mono
              className="mt-2 text-muted"
              style={{ fontSize: 11, letterSpacing: "0.06em" }}
            >
              Updated May 2026
            </p>

            <ul className="mt-6 flex flex-col">
              {NOW_ENTRIES.map((entry, i) => (
                <li
                  key={i}
                  className="flex flex-col gap-1 py-4"
                  style={{
                    borderTop: i === 0 ? "none" : "1px solid var(--border)",
                  }}
                >
                  <span
                    data-mono
                    className="uppercase tracking-[0.1em]"
                    style={{ fontSize: 11, color: "var(--text-dim)" }}
                  >
                    {entry.date}
                  </span>
                  <p
                    className="text-primary"
                    style={{ fontSize: 14, lineHeight: 1.55 }}
                  >
                    {entry.line}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
