"use client";

/* Aggregates all the global interactive bits so RootLayout (server component)
   can import a single client child instead of three. Order doesn't matter —
   none of them depend on each other. */

import { CommandPalette } from "./CommandPalette";
import { CustomCursor } from "./CustomCursor";
import { ConsoleEgg } from "./ConsoleEgg";

export function InteractiveLayer() {
  return (
    <>
      <CommandPalette />
      <CustomCursor />
      <ConsoleEgg />
    </>
  );
}
