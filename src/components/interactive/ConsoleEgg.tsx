"use client";

/* Console egg — DESIGN_SPEC.md §7.
   Logs an ASCII banner once on mount. The strict-mode double-mount in dev
   would trigger this twice; we guard with a window-level flag so it
   always fires exactly once per page load. */

import { useEffect } from "react";
import { socials } from "@/content/nav";

const BANNER = String.raw`
   ███████╗ ██████╗ ██╗   ██╗██████╗  █████╗ ██████╗ ██╗  ██╗
   ██╔════╝██╔═══██╗██║   ██║██╔══██╗██╔══██╗██╔══██╗██║  ██║
   ███████╗██║   ██║██║   ██║██████╔╝███████║██████╔╝███████║
   ╚════██║██║   ██║██║   ██║██╔══██╗██╔══██║██╔══██╗██╔══██║
   ███████║╚██████╔╝╚██████╔╝██║  ██║██║  ██║██████╔╝██║  ██║
   ╚══════╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝
`;

export function ConsoleEgg() {
  useEffect(() => {
    const w = window as unknown as { __sourabhEgg?: boolean };
    if (w.__sourabhEgg) return;
    w.__sourabhEgg = true;

    /* Use one log call per logical line so the styled message stays
       readable in DevTools. */
    console.log(
      `%c${BANNER}`,
      "color: #A855F7; font-family: ui-monospace, SFMono-Regular, monospace; line-height: 1;"
    );
    console.log(
      `%cif you're reading this, hire me — %c${socials.email}`,
      "color: #888; font-family: ui-monospace, monospace;",
      "color: #A855F7; font-family: ui-monospace, monospace; font-weight: 600;"
    );
    console.log(
      `%cgithub: %c${socials.github}`,
      "color: #888; font-family: ui-monospace, monospace;",
      "color: #EDEDED; font-family: ui-monospace, monospace;"
    );
  }, []);

  return null;
}
