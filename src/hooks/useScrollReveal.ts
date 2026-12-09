import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Stagger section copy into view while leaving the scroll-driven 3D scene free to move. */
export function useScrollReveal<T extends HTMLElement>() {
  const sectionRef = useRef<T>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const intro = section.querySelectorAll<HTMLElement>('[data-reveal="intro"]');
      const scrollItems = section.querySelectorAll<HTMLElement>('[data-reveal="scroll"]');

      if (intro.length) {
        gsap.fromTo(
          intro,
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        );
      }

      if (scrollItems.length) {
        gsap.fromTo(
          scrollItems,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return sectionRef;
}
