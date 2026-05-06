"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

type Options = {
  /** spec §5: threshold 0.15 */
  threshold?: number;
  /** Stop observing after first reveal (default true — sections only animate in). */
  once?: boolean;
  rootMargin?: string;
};

/* IntersectionObserver hook. Returns [ref, isVisible].
   Disconnects after first hit when `once` is true to avoid GC pressure
   on long pages and to prevent re-triggering reveal animations. */
export function useOnScreen<T extends Element>({
  threshold = 0.15,
  once = true,
  rootMargin = "0px",
}: Options = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, rootMargin]);

  return [ref, visible];
}
