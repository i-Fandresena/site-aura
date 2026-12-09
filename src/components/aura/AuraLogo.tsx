import { cn } from "@/lib/utils";

/** AURA wordmark and custom open-A monogram. */
export function AuraLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="size-10 shrink-0 text-foreground"
      >
        <path
          d="M8.5 38 20.8 10.7a3.5 3.5 0 0 1 6.4 0L39.5 38"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M14.8 28.3h14.1l7.2-7.2"
          stroke="var(--signal)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36.2" cy="20.8" r="2.2" fill="var(--signal)" />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-[0.16em] text-foreground">
        AURA
      </span>
    </span>
  );
}
