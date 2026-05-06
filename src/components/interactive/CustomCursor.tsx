"use client";

/* Custom cursor — DESIGN_SPEC.md §5.
   - 6px white dot follows the pointer with a rAF spring lag.
   - Grows to a 32px ring when hovering [data-cursor="hover"] elements.
     Ring uses mix-blend-mode: difference so it reads on any background.
   - Hidden on touch devices and when prefers-reduced-motion is set.
   - Hidden on text input fields (the OS caret handles those).
   - Pointer is also hidden via CSS `cursor: none` when this is active.
*/

import { useEffect, useRef, useState } from "react";

const SPRING = 0.18; // 0..1, higher = snappier
const RING_SIZE = 32;
const DOT_SIZE = 6;

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  /* Decide whether to render the cursor at all. */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqCoarse = window.matchMedia("(pointer: coarse)");
    const update = () => setEnabled(!mqReduced.matches && !mqCoarse.matches);
    update();
    mqReduced.addEventListener("change", update);
    mqCoarse.addEventListener("change", update);
    return () => {
      mqReduced.removeEventListener("change", update);
      mqCoarse.removeEventListener("change", update);
    };
  }, []);

  /* When enabled, hide the native cursor by adding a class to <html>. */
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("custom-cursor-on");
    return () => {
      document.documentElement.classList.remove("custom-cursor-on");
    };
  }, [enabled]);

  /* Track pointer position and walk a rAF loop to spring the ring. The dot
     snaps to the cursor (no lag); only the ring lags, which gives the
     classic two-element feel. */
  useEffect(() => {
    if (!enabled) return;

    let raf = 0;

    const onMove = (e: PointerEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - DOT_SIZE / 2}px, ${e.clientY - DOT_SIZE / 2}px, 0)`;
      }

      /* Determine hover/text-input state from the element under the pointer. */
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const isInput =
        t.tagName === "INPUT" ||
        t.tagName === "TEXTAREA" ||
        (t as HTMLElement).isContentEditable;
      setHidden(isInput);
      const inHover = !!t.closest('[data-cursor="hover"]');
      setHovering(inHover);
    };

    const tick = () => {
      const tgt = targetRef.current;
      const pos = ringPosRef.current;
      pos.x += (tgt.x - pos.x) * SPRING;
      pos.y += (tgt.y - pos.y) * SPRING;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x - RING_SIZE / 2}px, ${pos.y - RING_SIZE / 2}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    /* Hide cursor when the pointer leaves the window. */
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringScale = hovering ? 1 : 0.45;
  const ringOpacity = hidden ? 0 : 1;
  const dotOpacity = hidden || hovering ? 0 : 1;

  return (
    <>
      <div
        ref={dotRef}
        data-cursor-dot
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: "50%",
          background: "#fff",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: dotOpacity,
          transition: "opacity 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
      <div
        ref={ringRef}
        data-cursor-ring
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: RING_SIZE,
          height: RING_SIZE,
          borderRadius: "50%",
          border: "1.5px solid #fff",
          pointerEvents: "none",
          zIndex: 9999,
          mixBlendMode: "difference",
          opacity: ringOpacity,
          /* Only animate scale + opacity here; transform is set by rAF. */
          transition:
            "opacity 150ms cubic-bezier(0.16, 1, 0.3, 1), border-color 150ms",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            transform: `scale(${ringScale})`,
            transition: "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </div>
    </>
  );
}
