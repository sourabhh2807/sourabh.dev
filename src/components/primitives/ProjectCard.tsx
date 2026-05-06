"use client";

/* ProjectCard — DESIGN_SPEC.md §3 (grid), §4 (Project card).
   - 12-col row, alternating sides every other project (text/illustration swap).
   - Left/text: huge muted number, h3 name, description, tag pills, links row.
   - Right/illustration: floating glass card with border-purple, hover lift.
   - Hover signals (entire row): card lifts 4px, border-purple → 60%, illustration
     animation speeds up via CSS var --hover-rate (illustrations read this).
   - Reveal-on-scroll: opacity + 8px translate-up, 600ms, stagger via parent.
*/

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useOnScreen } from "@/lib/use-on-screen";
import { easeOutExpo } from "@/lib/motion";
import { GithubMark } from "./SocialMarks";

type Props = {
  project: Project;
  index: number; // 0-based, used for alternating sides
  illustration: React.ReactNode;
};

export function ProjectCard({ project, index, illustration }: Props) {
  const reduced = useReducedMotion();
  const [ref, visible] = useOnScreen<HTMLDivElement>({ threshold: 0.15 });

  /* Alternate sides: even = text left/illustration right, odd = swap. */
  const flip = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      data-cursor="hover"
      className="project-card group relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, ease: easeOutExpo }}
    >
      {/* TEXT COLUMN — cols 1-5 (or 8-12 when flipped) */}
      <div
        className={`flex flex-col gap-5 lg:col-span-5 ${
          flip ? "lg:col-start-8 lg:row-start-1" : ""
        }`}
      >
        <div
          aria-hidden="true"
          data-mono
          className="select-none leading-none"
          style={{
            fontSize: "clamp(96px, 12vw, 180px)",
            fontWeight: 600,
            color: "var(--text-extra-dim)",
            letterSpacing: "-0.04em",
          }}
        >
          {project.num}
        </div>

        <h3
          className="font-semibold text-primary"
          style={{
            fontSize: "clamp(24px, 3vw, 32px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          {project.name}
        </h3>

        <p
          className="text-muted"
          style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 480 }}
        >
          {project.description}
        </p>

        {/* Tag pills (max 3 per spec) */}
        <ul className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              data-mono
              className="rounded-full"
              style={{
                fontSize: 11,
                padding: "4px 10px",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Links row */}
        <div
          data-mono
          className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1"
          style={{ fontSize: 13 }}
        >
          <a
            href={project.links.caseStudy}
            data-cursor="hover"
            className="link-row text-muted transition-colors duration-200 hover:text-primary"
          >
            View case study →
          </a>
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="link-row inline-flex items-center gap-1.5 text-muted transition-colors duration-200 hover:text-primary"
            >
              <GithubMark size={13} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="link-row inline-flex items-center gap-1.5 text-muted transition-colors duration-200 hover:text-primary"
            >
              Live
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* ILLUSTRATION COLUMN — cols 7-12 (or 1-6 when flipped) */}
      <div
        className={`flex justify-center lg:col-span-6 ${
          flip
            ? "lg:col-start-1 lg:row-start-1"
            : "lg:col-start-7"
        }`}
      >
        <div
          className="illustration-frame relative w-full overflow-hidden rounded-2xl backdrop-blur-xl transition-all duration-300"
          style={{
            background: "var(--surface-glass)",
            border: "1px solid rgba(168, 85, 247, 0.3)",
            padding: 0,
            maxWidth: 580,
            aspectRatio: "29 / 21", // 580 / 420
          }}
        >
          <div className="absolute inset-0 p-8">{illustration}</div>
        </div>
      </div>

      <style jsx>{`
        /* Hover state on the entire row affects the illustration frame too. */
        .project-card:hover .illustration-frame {
          transform: translateY(-4px);
          border-color: rgba(168, 85, 247, 0.6);
        }
        /* Illustration components can read --hover-rate to speed up their
           internal animations (e.g. NucleusGraph data pulses). */
        .project-card {
          --hover-rate: 1;
        }
        .project-card:hover {
          --hover-rate: 0.6;
        }
        @media (prefers-reduced-motion: reduce) {
          .project-card:hover .illustration-frame {
            transform: none;
          }
        }
      `}</style>
    </motion.div>
  );
}
