"use client";

/* Hero — DESIGN_SPEC.md §3 (grid), §2 (typography), §5 (motion).
   - 12-col grid: text cols 1-7, Live Ops Card cols 8-12 on desktop.
   - Mobile: text stacks above card.
   - Hero name reveals char-by-char: each char is masked with overflow-hidden
     and slides up from y:100%. Words are grouped in nowrap containers so
     line-breaks only happen between words, never mid-word.
   - Tagline highlights "production infrastructure" + "AI agents".
   - prefers-reduced-motion: characters appear instantly, no slide.
*/

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { LiveOpsCard } from "@/components/primitives/LiveOpsCard";
import { GithubMark, LinkedInMark } from "@/components/primitives/SocialMarks";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { socials } from "@/content/nav";
import { easeOutExpo } from "@/lib/motion";

const NAME = "Sourabh Singh";

export function Hero() {
  const reduced = useReducedMotion();

  /* Build the name as word-grouped nowrap spans, each char animated with
     a continuous 30ms stagger across the whole name. */
  const nameNodes: ReactNode[] = [];
  {
    const words = NAME.split(" ");
    let i = -1;
    words.forEach((word, wi) => {
      nameNodes.push(
        <span
          key={`w-${wi}`}
          style={{ whiteSpace: "nowrap", display: "inline-block" }}
        >
          {word.split("").map((ch) => {
            i++;
            const charDelay = 0.2 + i * 0.03;
            return (
              <span
                key={`c-${i}`}
                aria-hidden="true"
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  verticalAlign: "bottom",
                }}
              >
                <motion.span
                  style={{ display: "inline-block" }}
                  initial={reduced ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: easeOutExpo,
                    delay: charDelay,
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
        </span>
      );
      if (wi < words.length - 1) {
        nameNodes.push(<span key={`s-${wi}`}> </span>);
      }
    });
  }

  const taglineDelay = 0.2 + NAME.length * 0.03 + 0.1;
  const ctasDelay = 0.2 + NAME.length * 0.03 + 0.25;
  const statusDelay = 0.2 + NAME.length * 0.03 + 0.4;

  return (
    <section
      id="top"
      className="relative w-full"
      style={{
        paddingInline: "clamp(24px, 5vw, 80px)",
        paddingBlock: "clamp(120px, 18vh, 200px)",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
        {/* TEXT COLUMN — cols 1-7 */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <motion.p
            className="eyebrow"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            — DEVOPS · MLOPS · AI ENGINEER
          </motion.p>

          <h1
            aria-label={NAME}
            className="font-semibold text-primary"
            style={{
              fontSize: "clamp(56px, 7vw, 112px)",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {nameNodes}
          </h1>

          <motion.p
            className="max-w-xl text-primary"
            style={{
              fontSize: "clamp(20px, 2vw, 28px)",
              lineHeight: 1.4,
              fontWeight: 400,
            }}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: taglineDelay }}
          >
            I run{" "}
            <span style={{ fontWeight: 600, color: "var(--accent-purple-light)" }}>
              production infrastructure
            </span>{" "}
            and ship{" "}
            <span style={{ fontWeight: 600, color: "var(--accent-purple-light)" }}>
              AI agents
            </span>{" "}
            on top of it.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: ctasDelay }}
          >
            <a
              href="#work"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-primary transition-colors duration-200"
              style={{
                background: "var(--accent-purple)",
                fontFamily: "var(--font-jetbrains)",
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              View work
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="/resume.pdf"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-primary transition-colors duration-200 hover:bg-[rgba(255,255,255,0.04)]"
              style={{
                border: "1px solid var(--border-strong)",
                fontFamily: "var(--font-jetbrains)",
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              Resume
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-cursor="hover"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:text-primary hover:border-[var(--border-purple)]"
              style={{ border: "1px solid var(--border-strong)" }}
            >
              <GithubMark size={16} aria-hidden="true" />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-cursor="hover"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:text-primary hover:border-[var(--border-purple)]"
              style={{ border: "1px solid var(--border-strong)" }}
            >
              <LinkedInMark size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            data-mono
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted"
            style={{ fontSize: 12 }}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: statusDelay }}
          >
            <span>Delhi NCR</span>
            <span className="text-dim">·</span>
            <span>Open to remote (US/EU)</span>
            <span className="text-dim">·</span>
            <span>
              <span style={{ color: "var(--live-green)" }}>●</span>{" "}
              Available June 2026
            </span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Live Ops Card */}
        <motion.div
          className="flex justify-center lg:col-span-5 lg:justify-end"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.4 }}
        >
          <LiveOpsCard />
        </motion.div>
      </div>
    </section>
  );
}
