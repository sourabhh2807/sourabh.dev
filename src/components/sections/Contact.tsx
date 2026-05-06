"use client";

/* Contact — DESIGN_SPEC.md §4.
   - Min-height 60vh, centered content
   - Eyebrow "— LET'S BUILD"
   - Massive email line: "hello @ sourabh.dev" with @ in purple
   - On hover, the @ rotates 180° (300ms)
   - 4 social chips (GitHub, LinkedIn, X, YouTube) with mono labels
   - Footer note: 2 lines mono 12px text-muted
*/

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useOnScreen } from "@/lib/use-on-screen";
import { socials } from "@/content/nav";
import { easeOutExpo } from "@/lib/motion";
import {
  GithubMark,
  LinkedInMark,
  XMark,
  YouTubeMark,
} from "@/components/primitives/SocialMarks";

const CHIPS = [
  { label: "GitHub", href: socials.github, Icon: GithubMark },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedInMark },
  { label: "X", href: socials.twitter, Icon: XMark },
  { label: "YouTube", href: socials.youtube, Icon: YouTubeMark },
];

export function Contact() {
  const reduced = useReducedMotion();
  const [ref, visible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });

  /* Split "hello@sourabh.dev" into 3 parts so we can rotate the @ alone. */
  const [emailUser, emailDomain] = socials.email.split("@");

  return (
    <section
      id="contact"
      ref={ref}
      className="relative flex w-full items-center justify-center"
      style={{
        minHeight: "60vh",
        paddingBlock: "clamp(80px, 14vh, 160px)",
      }}
    >
      <div
        className="mx-auto flex w-full max-w-[1280px] flex-col items-center text-center"
        style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
      >
        <motion.p
          className="eyebrow mb-8"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          — LET&apos;S BUILD
        </motion.p>

        {/* Massive email line */}
        <motion.a
          href={`mailto:${socials.email}`}
          data-cursor="hover"
          aria-label={`Email ${socials.email}`}
          className="email-link group inline-flex items-baseline justify-center text-primary transition-colors duration-200 hover:text-accent-light"
          style={{
            fontSize: "clamp(40px, 7vw, 96px)",
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.1 }}
        >
          <span>{emailUser}</span>
          <span
            aria-hidden="true"
            className="email-at inline-block"
            style={{
              color: "var(--accent-purple)",
              transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            @
          </span>
          <span>{emailDomain}</span>
        </motion.a>

        {/* Decorative dot */}
        <motion.span
          aria-hidden="true"
          className="mt-8 inline-block rounded-full"
          style={{
            width: 10,
            height: 10,
            border: "1.5px solid var(--accent-purple)",
          }}
          initial={reduced ? false : { opacity: 0, scale: 0.7 }}
          animate={visible ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.2 }}
        />

        {/* Social chips */}
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-3"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.3 }}
        >
          {CHIPS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              data-mono
              className="inline-flex items-center gap-2 rounded-full text-muted transition-colors duration-200 hover:text-primary"
              style={{
                fontSize: 13,
                padding: "10px 18px",
                border: "1px solid var(--border-strong)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--accent-purple)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border-strong)";
              }}
            >
              <Icon size={14} aria-hidden="true" />
              {label}
            </a>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.div
          data-mono
          className="mt-10 flex flex-col gap-1 text-muted"
          style={{ fontSize: 12, lineHeight: 1.6 }}
          initial={reduced ? false : { opacity: 0 }}
          animate={visible ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.4 }}
        >
          <span>Replies within 24h · Available for full-time + freelance</span>
          <span>IST — comfortable async with US/EU teams</span>
        </motion.div>
      </div>

      <style jsx>{`
        .email-link:hover .email-at {
          transform: rotate(180deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .email-link:hover .email-at {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
