"use client";

/* Nav — DESIGN_SPEC.md §4.
   Fixed top, 56px tall, blurred bg, 1px bottom border.
   Left:  sourabh.dev brand (mono 14px, weight 500)
   Center: WORK · STACK · WRITING · CONTACT (mono 12px uppercase, gap 48px)
   Right: ⌘K chip (mono 12px, padding 6px 12px, border)

   Mobile (<768px):
     - center links collapse to a hamburger button
     - tapping opens a full-screen overlay with the same items stacked
*/

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { navItems } from "@/content/nav";
import { easeOutExpo } from "@/lib/motion";

const KEY_LABEL_DEFAULT = "⌘K"; // ⌘K — looks right for most readers

export function Nav() {
  const [open, setOpen] = useState(false);
  const [keyLabel, setKeyLabel] = useState(KEY_LABEL_DEFAULT);

  /* Show "Ctrl K" on non-Mac after mount (SSR can't read navigator). */
  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    if (!isMac) setKeyLabel("Ctrl K");
  }, []);

  /* Close mobile overlay on route hash change. */
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  /* Lock body scroll while overlay is open. */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50"
        style={{
          height: 56,
          background: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between"
          style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
        >
          {/* LEFT — brand */}
          <a
            href="#top"
            data-cursor="hover"
            data-mono
            className="text-primary transition-colors duration-200"
            style={{ fontSize: 14, fontWeight: 500 }}
          >
            sourabh.dev
          </a>

          {/* CENTER — desktop links */}
          <nav
            aria-label="Primary"
            className="hidden items-center md:flex"
            style={{ gap: 48 }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="hover"
                data-mono
                className="uppercase text-muted transition-colors duration-200 hover:text-primary"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.12em",
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* RIGHT — ⌘K chip + mobile hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-cursor="hover"
              data-mono
              aria-label="Open command palette"
              className="hidden items-center rounded-md text-muted transition-colors duration-200 hover:text-primary md:inline-flex"
              style={{
                fontSize: 12,
                padding: "6px 12px",
                border: "1px solid var(--border)",
              }}
              onClick={() => {
                /* Command palette is wired in a later pass. For now,
                   dispatch a global event that CommandPalette will listen
                   to once it lands. */
                window.dispatchEvent(new CustomEvent("toggle-command-palette"));
              }}
            >
              {keyLabel}
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-primary md:hidden"
              style={{ border: "1px solid var(--border)" }}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseGlyph /> : <BurgerGlyph />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-overlay"
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            style={{
              background: "var(--surface-elevated)",
              paddingTop: 56,
            }}
          >
            <nav
              aria-label="Mobile primary"
              className="flex flex-col items-center justify-center gap-8 px-6 pt-16"
            >
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  data-mono
                  className="uppercase text-primary"
                  style={{
                    fontSize: 28,
                    letterSpacing: "0.08em",
                    fontWeight: 500,
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: easeOutExpo,
                    delay: 0.05 + i * 0.04,
                  }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BurgerGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="2" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
