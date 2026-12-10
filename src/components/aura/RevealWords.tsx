import { cn } from "@/lib/utils";

/**
 * Splits a line into words that rise out of their own masks one after the
 * other — pure CSS, so it starts with the first paint instead of waiting
 * for JavaScript. The full sentence stays readable to screen readers.
 */
export function RevealWords({
  text,
  className,
  delay = 0,
  step = 0.07,
}: {
  text: string;
  className?: string;
  /** Seconds before the first word. */
  delay?: number;
  /** Seconds between words. */
  step?: number;
}) {
  const words = text.split(" ");

  return (
    <span className={cn("block", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="word-mask">
              <span className="word-rise" style={{ animationDelay: `${delay + i * step}s` }}>
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
