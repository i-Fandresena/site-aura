import { SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Timeline() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="timeline"
      data-scene="timeline"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center bg-background/25 py-20 backdrop-blur-[1px] sm:py-24"
    >
      {/* Kept to the left third on purpose — the skyline runs the full width
          of the frame, and a full-bleed timeline column would cover it. */}
      <div className="pointer-events-auto relative z-10 mx-auto w-full max-w-[1320px] px-5 lg:px-10">
        <div className="max-w-xl">
          <div data-reveal="scroll"><SectionLabel index={t.timeline.index} title={t.timeline.label} /></div>
          <h2 data-reveal="scroll" className="mt-6 rounded-xl bg-background/75 p-2 text-3xl leading-tight font-semibold tracking-[-0.045em] backdrop-blur-sm sm:text-5xl">
            {t.timeline.heading}
          </h2>

          <div className="relative mt-12 border-l border-hairline pl-6">
            {t.timeline.milestones.map((m, i) => (
              <div
                key={`${m.date}-${m.title}`}
                data-reveal="scroll"
                className={cn("relative pb-10 last:pb-0", i === 0 && "pt-0")}
              >
                <span className="absolute top-1 -left-[calc(1.5rem+5px)] size-2.5 rounded-full border border-signal bg-signal shadow-[0_0_10px_var(--signal)]" />
                <p className="font-mono text-xs tracking-[0.25em] text-signal">{m.date}</p>
                <h3 className="mt-2 font-display text-lg font-bold tracking-wide">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
