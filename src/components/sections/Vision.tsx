import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Vision() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="vision"
      data-scene="vision"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-between bg-background/25 py-24 backdrop-blur-[1px] sm:py-28"
    >
      {/* Headline sits top-left, deliberately narrow — the alien horizon fills
          the rest of the frame instead of hiding behind the text block. */}
      <div className="pointer-events-auto relative z-10 mx-auto w-full max-w-[1320px] px-5 lg:px-10">
        <div data-reveal="scroll"><SectionLabel index={t.vision.index} title={t.vision.label} /></div>
        <h2 data-reveal="scroll" className="mt-6 max-w-lg rounded-xl bg-background/75 p-2 text-3xl leading-tight font-semibold tracking-[-0.045em] backdrop-blur-sm sm:text-5xl">
          {t.vision.heading}
        </h2>
        <p data-reveal="scroll" className="mt-4 max-w-lg rounded-xl bg-background/75 p-2 text-sm leading-relaxed text-muted-foreground backdrop-blur-sm">
          {t.vision.body}
        </p>
      </div>

      {/* The three pillars land along the bottom edge, split toward the
          corners so the horizon stays visible through the middle. */}
      <div className="pointer-events-auto relative z-10 mx-auto grid w-full max-w-[1320px] gap-4 px-5 sm:grid-cols-3 lg:px-10">
        {t.vision.pillars.map((pillar, i) => (
          <div key={pillar.title} data-reveal="scroll">
          <GlassPanel
            interactive
            className={`p-6 ${i === 1 ? "sm:translate-y-4" : ""}`}
          >
            <h3 className="font-display text-lg font-bold tracking-wide text-signal">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
          </GlassPanel>
          </div>
        ))}
      </div>
    </section>
  );
}
