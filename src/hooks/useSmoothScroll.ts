import { useEffect, useRef, type RefObject } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCENE_COUNT } from "@/config/scenes";
import { setSceneProgressAtScroll } from "./useSceneProgress";

function getSceneStops() {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
  if (scenes.length !== SCENE_COUNT) return [];

  const header = document.querySelector("header");
  const headerHeight =
    header?.getAttribute("data-floating-nav") === "true"
      ? 0
      : (header?.getBoundingClientRect().height ?? 0);
  const stops = scenes.map((section) =>
    Math.max(0, section.getBoundingClientRect().top + window.scrollY - headerHeight),
  );
  stops[0] = 0;
  stops[SCENE_COUNT - 1] = Math.max(
    stops[SCENE_COUNT - 1] ?? 0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  return stops;
}

/**
 * Drives Lenis smooth-scroll and feeds the normalized scroll fraction into
 * the scene progress store every frame. Mount once, near the app root.
 * Lenis's `respectReducedMotion` (on by default) disables easing for users
 * who prefer reduced motion without breaking scroll-driven navigation.
 */
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.1 });
    lenisRef.current = lenis;

    // Section offsets only change when layout does (lazy sections arriving,
    // fonts, resize), so cache them instead of measuring ten sections on
    // every scroll frame.
    let stops: number[] = [];
    let dirty = true;
    const invalidate = () => {
      dirty = true;
    };
    const resizeObserver = new ResizeObserver(invalidate);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", invalidate);

    lenis.on("scroll", (instance) => {
      if (dirty || stops.length === 0) {
        stops = getSceneStops();
        dirty = false;
      }
      setSceneProgressAtScroll(instance.scroll, stops);
    });
    lenis.on("scroll", ScrollTrigger.update);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", invalidate);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}

/** Smoothly scrolls to a DOM node registered via `data-scene`. */
export function scrollToScene(lenisRef: RefObject<Lenis | null>, sceneId: string) {
  const target = document.querySelector<HTMLElement>(`[data-scene="${sceneId}"]`);
  if (!target) return;
  if (lenisRef.current) {
    lenisRef.current.scrollTo(target, { duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
