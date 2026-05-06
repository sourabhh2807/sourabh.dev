"use client";

/* Work — DESIGN_SPEC.md §4 (project rows) + §3 (grid).
   Header (eyebrow + h2) then 4 ProjectCards alternating sides.
   - Section vertical padding: 160px desktop / 80px mobile.
   - Card vertical gap: 120px desktop / 80px mobile.
*/

import { motion } from "motion/react";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/primitives/ProjectCard";
import { NucleusGraph } from "@/components/illustrations/NucleusGraph";
import { WaveCityDash } from "@/components/illustrations/WaveCityDash";
import { ScrapeLog } from "@/components/illustrations/ScrapeLog";
import { HomelabChart } from "@/components/illustrations/HomelabChart";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useOnScreen } from "@/lib/use-on-screen";
import { easeOutExpo } from "@/lib/motion";

/* Map illustration id → component. Keeps ProjectCard agnostic. */
const ILLUSTRATIONS = {
  NucleusGraph: <NucleusGraph />,
  WaveCityDash: <WaveCityDash />,
  ScrapeLog: <ScrapeLog />,
  HomelabChart: <HomelabChart />,
} as const;

export function Work() {
  const reduced = useReducedMotion();
  const [headerRef, headerVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id="work"
      className="relative w-full"
      style={{
        paddingBlock: "clamp(80px, 14vh, 160px)",
      }}
    >
      <div
        className="mx-auto w-full max-w-[1280px]"
        style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
      >
        {/* Section header */}
        <motion.div
          ref={headerRef}
          className="mb-16 flex flex-col gap-4 lg:mb-20"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <p className="eyebrow">— WORK</p>
          <h2 className="h-section">Things I&apos;ve shipped</h2>
        </motion.div>

        {/* Project rows */}
        <div className="flex flex-col gap-20 lg:gap-[120px]">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.num}
              project={project}
              index={i}
              illustration={ILLUSTRATIONS[project.illustration]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
