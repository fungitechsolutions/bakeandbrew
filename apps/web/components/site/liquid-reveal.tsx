"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import {
  createLiquidRenderer,
  TRAIL_POINTS,
  type LiquidRenderer,
} from "./liquid-reveal-gl";

const POINT_LIFE = 1.5; // seconds
const POINT_EVERY = POINT_LIFE / TRAIL_POINTS;
const IDLE_AFTER = 1.6; // seconds without the cursor before the trail lets go
const MAX_DPR = 1.75;

// A travelling cut-out only makes the trip where the layout has room for it.
const TRAVEL_QUERY = "(min-width: 64rem)";

type TrailPoint = { x: number; y: number; born: number };

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** True once neither the element nor a parent is still fading in. */
function isSettled(element: HTMLElement) {
  for (let el: HTMLElement | null = element; el; el = el.parentElement) {
    if (Number(getComputedStyle(el).opacity) < 0.99) return false;
  }
  return true;
}

function loadImage(src: string) {
  const image = new window.Image();
  image.src = src;
  return image.decode().then(() => image);
}

/**
 * A cut-out that turns into another one wherever the cursor goes (see
 * cutouts.ts for the images). The canvas fills the nearest positioned
 * ancestor, so the trail can run past the cut-out; `canvasClassName` moves it.
 *
 * The base is a plain image until the canvas has drawn, so it paints before
 * hydration. Without WebGL, or with reduced motion, it stays a still.
 *
 * With `travelTo`, scrolling carries the cut-out on large screens to the
 * element with that id, which holds the same cut-out in a LiquidReveal of its
 * own. That one stays hidden until the traveller lands on it and hands over.
 * The canvas then has to be fixed (`canvasClassName`), as the cut-out leaves
 * its section.
 */
export function LiquidReveal({
  base,
  reveal,
  label,
  idle = "rest",
  rings = false,
  trailSize = 0.21,
  still = "base",
  preload = false,
  travelTo,
  className,
  canvasClassName,
}: {
  base: string;
  reveal: string;
  /** Describes the picture for screen readers. */
  label: string;
  /**
   * With no cursor, "drift" keeps the trail moving by itself; "rest" shows
   * the base alone. Touch screens always drift, as nothing can hover there.
   */
  idle?: "drift" | "rest";
  /** Draw contour rings around the cut-out. */
  rings?: boolean;
  /** Trail radius, as a share of the cut-out's width. */
  trailSize?: number;
  /** The still version: the base alone, or half and half. */
  still?: "base" | "split";
  preload?: boolean;
  /** Id of the element the cut-out travels to on scroll. */
  travelTo?: string;
  className?: string;
  canvasClassName?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Off in the server render; it is decided in the browser.
  const reduceMotion = usePrefersReducedMotion(false);
  const [state, setState] = useState<"loading" | "live" | "failed">("loading");

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (reduceMotion || !canvas || !stage) return;

    const drifts =
      idle === "drift" || window.matchMedia("(hover: none)").matches;
    const slot = travelTo ? document.getElementById(travelTo) : null;
    const wide = window.matchMedia(TRAVEL_QUERY);
    let renderer: LiquidRenderer | null = null;
    let started = false;
    let disposed = false;
    let visible = false;
    let frameId = 0;
    let cursor: { x: number; y: number; at: number } | null = null;
    let lastPoint = 0;
    let lastFrame = 0;
    const head = { x: 0, y: 0, placed: false };
    const points: TrailPoint[] = [];
    const trail = new Float32Array(TRAIL_POINTS * 3);

    const frame = (ms: number) => {
      frameId = 0;
      if (!renderer) return;
      const now = ms / 1000;
      const elapsed = Math.min(now - lastFrame, 0.1);
      lastFrame = now;
      const box = canvas.getBoundingClientRect();
      const square = stage.getBoundingClientRect();
      let size = square.width;
      let x = square.left - box.left;
      let y = square.top - box.top;
      let turn = 0;
      let travelled = 0; // 0 at home, 1 at the slot
      let landed = false;

      if (slot && wide.matches) {
        const goal = slot.getBoundingClientRect();
        // The trip ends when the slot reaches the middle of the screen, so
        // the cut-out stays about mid-screen while the page moves under it.
        const end =
          window.scrollY + goal.top + goal.height / 2 - window.innerHeight / 2;
        travelled = Math.min(1, Math.max(0, window.scrollY / Math.max(1, end)));
        landed = travelled === 1 && isSettled(slot);
        slot.style.visibility = landed ? "" : "hidden";
        // Straight down first, past the heading, then across.
        const across = smoothstep(0.72, 1, travelled);
        x = mix(x, goal.left - box.left, across);
        y = mix(y, goal.top - box.top, travelled);
        // Shrink around the centre, not the top left corner.
        const shrunk = mix(size, goal.width, smoothstep(0.05, 0.65, travelled));
        x += (mix(size, goal.width, across) - shrunk) / 2;
        y += (mix(size, goal.width, travelled) - shrunk) / 2;
        size = shrunk;
        turn = -2 * Math.PI * smoothstep(0.3, 1, travelled);
      } else if (slot) {
        slot.style.visibility = "";
      }

      const following = cursor !== null && now - cursor.at < IDLE_AFTER;
      let target: { x: number; y: number } | null = null;
      if (cursor && following) {
        target = { x: cursor.x - box.left, y: cursor.y - box.top };
      } else if (drifts) {
        target = {
          x: x + size * (0.5 + 0.34 * Math.sin(now * 0.9)),
          y: y + size * (0.5 + 0.27 * Math.sin(now * 1.43 + 0.8)),
        };
      }

      if (target) {
        // Time based, so it feels the same at 60 and 120 Hz.
        const ease = head.placed
          ? 1 - Math.exp(-elapsed * (following ? 20 : 3.7))
          : 1;
        head.x += (target.x - head.x) * ease;
        head.y += (target.y - head.y) * ease;
        head.placed = true;
        if (now - lastPoint >= POINT_EVERY) {
          lastPoint = now;
          points.unshift({ x: head.x, y: head.y, born: now });
          points.length = Math.min(points.length, TRAIL_POINTS);
        }
      } else {
        head.placed = false;
      }

      // Each point swells quickly, then drains away; all of them run dry as
      // the cut-out lands.
      const reach = 1 - smoothstep(0.75, 0.97, travelled);
      trail.fill(0);
      let alive = false;
      points.forEach((point, i) => {
        const age = (now - point.born) / POINT_LIFE;
        if (age >= 1) return;
        alive = true;
        const swell =
          Math.min(1, Math.max(0, age) / 0.12) * (1 - age * age);
        trail.set([point.x, point.y, size * trailSize * swell * reach], i * 3);
      });

      renderer.draw({
        width: box.width,
        height: box.height,
        dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR),
        time: now,
        rings: rings ? 1 - smoothstep(0.1, 0.55, travelled) : 0,
        turn,
        // Landed: the slot shows its own, so park this one out of sight.
        stage: { x: landed ? -1e5 : x, y, size },
        trail,
      });

      // At rest there is nothing to animate until the cursor comes back.
      if (!landed && (target || alive)) play();
    };

    const play = () => {
      if (!frameId && renderer && visible) {
        frameId = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };
    const fail = () => {
      stop();
      renderer = null;
      if (slot) slot.style.visibility = "";
      if (!disposed) setState("failed");
    };
    const start = () => {
      if (started) return;
      started = true;
      Promise.all([loadImage(base), loadImage(reveal)])
        .then(([baseImage, revealImage]) => {
          if (disposed) return;
          renderer = createLiquidRenderer(canvas, baseImage, revealImage);
          if (!renderer) return fail();
          play();
          setState("live");
        })
        .catch(fail);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!visible) return;
      const box = canvas.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      ) {
        // Off a small cut-out: let its trail drain now, not after a pause.
        if (!drifts) cursor = null;
        return;
      }
      cursor = {
        x: event.clientX,
        y: event.clientY,
        at: performance.now() / 1000,
      };
      play();
    };

    const onScreen = new Set<Element>();
    const seen = new Set<Element>();
    // Load when it gets close; draw only while it's on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) seen.add(entry.target);
          else seen.delete(entry.target);
        });
        visible = seen.size > 0;
        if (!visible) return stop();
        start();
        play();
      },
      { rootMargin: "200px" },
    );
    // A fixed canvas is always on screen; its section and slot are not.
    if (slot) {
      onScreen.add(stage).add(slot);
    } else {
      onScreen.add(canvas);
    }
    onScreen.forEach((element) => observer.observe(element));
    const resize = new ResizeObserver(play);
    resize.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("webglcontextlost", fail);
    if (slot) window.addEventListener("scroll", play, { passive: true });

    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("webglcontextlost", fail);
      window.removeEventListener("scroll", play);
      if (slot) slot.style.visibility = "";
      renderer?.dispose();
      setState("loading");
    };
  }, [reduceMotion, base, reveal, idle, rings, trailSize, travelTo]);

  const live = state === "live" && !reduceMotion;
  const split = still === "split" && (reduceMotion || state === "failed");

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 size-full",
          canvasClassName,
          !live && "invisible",
        )}
      />
      <div
        ref={stageRef}
        role="img"
        aria-label={label}
        className={cn("pointer-events-none relative aspect-square", className)}
      >
        {/* Unoptimized so the canvas reuses this same download. */}
        <Image
          src={base}
          alt=""
          fill
          preload={preload}
          unoptimized
          className={cn(live && "invisible")}
          style={split ? { clipPath: "inset(0 50% 0 0)" } : undefined}
        />
        {split ? (
          <Image
            src={reveal}
            alt=""
            fill
            unoptimized
            style={{ clipPath: "inset(0 0 0 50%)" }}
          />
        ) : null}
      </div>
    </>
  );
}
