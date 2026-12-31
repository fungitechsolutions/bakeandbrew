"use client";

import { useEffect, useRef, useState } from "react";

/**
 * State for a horizontal rail that scrolls by swipe or by its own arrow
 * buttons: which end it is at, and how far along it is (0..1).
 */
export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const { scrollLeft, clientWidth, scrollWidth } = element;
      setEdges({
        start: scrollLeft <= 4,
        end: scrollLeft + clientWidth >= scrollWidth - 4,
      });
      setProgress(
        scrollWidth > 0
          ? Math.min(1, (scrollLeft + clientWidth) / scrollWidth)
          : 1,
      );
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  const scroll = (direction: 1 | -1) =>
    ref.current?.scrollBy({
      left: direction * ref.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  return { ref, edges, progress, scroll };
}
