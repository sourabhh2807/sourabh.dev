"use client";

/* Command palette — DESIGN_SPEC.md §7.
   - Cmd+K (Mac) or Ctrl+K (others) opens the modal.
   - Also opens via the global "toggle-command-palette" CustomEvent
     (dispatched by the Nav chip).
   - ESC closes.
   - Mono input. Commands: whoami, about, projects, stack, contact, help.
   - Unknown command: "command not found: try 'help'"
   - Tab/↑↓ to walk through suggestions, Enter to fire.
*/

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";

type Command = {
  name: string;
  description: string;
  /** Returns optional inline output to display under the input. */
  run: () => string | void;
};

const ME =
  "Sourabh Singh — DevOps · MLOps · AI Engineer. Delhi NCR. Available June 2026.";

function scrollTo(hash: string) {
  const el = document.querySelector(hash);
  if (el && "scrollIntoView" in el) {
    (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.hash = hash;
  }
}

const COMMANDS: Command[] = [
  {
    name: "whoami",
    description: "About me, in one line",
    run: () => ME,
  },
  {
    name: "about",
    description: "Scroll to the top",
    run: () => {
      scrollTo("#top");
    },
  },
  {
    name: "projects",
    description: "Jump to Work",
    run: () => {
      scrollTo("#work");
    },
  },
  {
    name: "stack",
    description: "Jump to Stack",
    run: () => {
      scrollTo("#stack");
    },
  },
  {
    name: "writing",
    description: "Jump to Writing",
    run: () => {
      scrollTo("#writing");
    },
  },
  {
    name: "contact",
    description: "Jump to Contact",
    run: () => {
      scrollTo("#contact");
    },
  },
  {
    name: "help",
    description: "List all commands",
    run: () =>
      "Commands: whoami · about · projects · stack · writing · contact · help",
  },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Filter as user types. Matches if name starts with the query OR contains it. */
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (c) => c.name.startsWith(q) || c.name.includes(q)
    );
  }, [query]);

  const reset = useCallback(() => {
    setQuery("");
    setOutput(null);
    setHighlight(0);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    /* Reset on next tick so closing animation doesn't see new state. */
    setTimeout(reset, 200);
  }, [reset]);

  const fire = useCallback(
    (name: string) => {
      const cmd = COMMANDS.find((c) => c.name === name);
      if (!cmd) {
        setOutput(`command not found: try 'help'`);
        return;
      }
      const result = cmd.run();
      if (typeof result === "string") {
        setOutput(result);
      } else {
        /* Side-effect (scroll) — close the palette. */
        close();
      }
    },
    [close]
  );

  /* Global keydown: Cmd+K / Ctrl+K toggles. ESC closes when open. */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isToggle = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isToggle) {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (e.key === "Escape" && open) {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, close]);

  /* Listen for the Nav chip's custom event. */
  useEffect(() => {
    const opener = () => setOpen((v) => !v);
    window.addEventListener("toggle-command-palette", opener);
    return () => window.removeEventListener("toggle-command-palette", opener);
  }, []);

  /* Focus the input when the modal opens, and lock body scroll. */
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [open]);

  /* Reset highlight when matches list changes. */
  useEffect(() => {
    setHighlight(0);
  }, [query]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, matches.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = matches[highlight];
      if (target) fire(target.name);
      else if (query.trim()) fire(query.trim());
    } else if (e.key === "Tab") {
      e.preventDefault();
      const target = matches[highlight];
      if (target) setQuery(target.name);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmdk-backdrop"
          className="fixed inset-0 z-[60] flex items-start justify-center"
          style={{
            paddingTop: "18vh",
            background: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: easeOutExpo }}
          onClick={close}
        >
          <motion.div
            key="cmdk-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-[90vw] max-w-[560px] overflow-hidden rounded-xl"
            style={{
              background: "var(--surface-elevated)",
              border: "1px solid var(--border-strong)",
              boxShadow:
                "0 20px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(168, 85, 247, 0.1)",
            }}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center gap-2 px-4"
              style={{
                borderBottom: "1px solid var(--border)",
                height: 48,
              }}
            >
              <span data-mono style={{ color: "var(--accent-purple)", fontSize: 14 }}>
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                spellCheck={false}
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOutput(null);
                }}
                onKeyDown={onKeyDown}
                placeholder="type a command (try 'help')"
                data-mono
                className="flex-1 bg-transparent text-primary outline-none placeholder:text-dim"
                style={{ fontSize: 14 }}
              />
              <kbd
                data-mono
                style={{
                  fontSize: 10,
                  color: "var(--text-dim)",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  padding: "2px 6px",
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Results / output */}
            <div className="max-h-[50vh] overflow-y-auto">
              {output ? (
                <div
                  data-mono
                  className="px-4 py-3 text-muted"
                  style={{ fontSize: 13, lineHeight: 1.5 }}
                >
                  <span style={{ color: "var(--accent-purple)" }}>→</span>{" "}
                  {output}
                </div>
              ) : (
                <ul className="py-1.5">
                  {matches.length === 0 ? (
                    <li
                      data-mono
                      className="px-4 py-2 text-muted"
                      style={{ fontSize: 13 }}
                    >
                      no matches
                    </li>
                  ) : (
                    matches.map((c, i) => (
                      <li key={c.name}>
                        <button
                          type="button"
                          data-mono
                          onMouseEnter={() => setHighlight(i)}
                          onClick={() => fire(c.name)}
                          className="flex w-full items-center justify-between px-4 py-2 text-left transition-colors duration-150"
                          style={{
                            background:
                              highlight === i
                                ? "rgba(168, 85, 247, 0.1)"
                                : "transparent",
                            color: "var(--text-primary)",
                            fontSize: 13,
                          }}
                        >
                          <span>{c.name}</span>
                          <span style={{ color: "var(--text-dim)", fontSize: 12 }}>
                            {c.description}
                          </span>
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
