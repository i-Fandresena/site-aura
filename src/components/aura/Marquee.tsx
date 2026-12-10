import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal strip. The content is rendered twice and the track
 * slides by exactly half its width, so the loop never shows a seam. The
 * second copy is hidden from assistive tech; with reduced motion the strip
 * stops and wraps (see `styles.css`).
 */
export function Marquee({
  children,
  className,
  groupClassName,
  reverse = false,
  slow = false,
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  groupClassName?: string;
  reverse?: boolean;
  slow?: boolean;
  pauseOnHover?: boolean;
}) {
  const group = cn("flex shrink-0 items-center", groupClassName);

  return (
    <div className={cn("marquee-mask overflow-hidden", pauseOnHover && "marquee-pause", className)}>
      <div
        className={cn(
          "marquee-track",
          slow ? "animate-marquee-slow" : "animate-marquee",
          reverse && "[animation-direction:reverse]",
        )}
      >
        <div className={group}>{children}</div>
        <div className={group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
