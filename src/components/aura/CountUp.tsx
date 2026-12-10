import { useEffect, useRef, useState } from "react";

/**
 * A number that counts up once when it scrolls into view. Server-rendered
 * with its final value so it reads correctly before hydration and for
 * reduced-motion visitors.
 */
export function CountUp({
  value,
  duration = 1400,
  pad = 2,
  className,
}: {
  value: number;
  duration?: number;
  /** Zero-pad to this many digits ("06"). */
  pad?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    setDisplay(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * value));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className} aria-label={String(value)}>
      <span aria-hidden="true" className="tabular-nums">
        {String(display).padStart(pad, "0")}
      </span>
    </span>
  );
}
