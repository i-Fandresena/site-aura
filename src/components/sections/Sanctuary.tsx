import { MessageCircle, ShieldCheck, RefreshCw } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ICONS = [MessageCircle, ShieldCheck, RefreshCw];

export function Sanctuary() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="sanctuary"
      data-scene="sanctuary"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center bg-background/20 py-20 backdrop-blur-[1px] sm:py-24"
    >
      <div className="pointer-events-auto relative z-10 mx-auto grid w-full max-w-[1320px] gap-10 px-5 lg:grid-cols-[1fr_360px] lg:px-10">
        {/* The island sits low in the frame, so the headline stays up top and
            the ritual cards stack down the right edge instead of crossing it. */}
        <div className="max-w-md">
          <div data-reveal="scroll"><SectionLabel index={t.sanctuary.index} title={t.sanctuary.label} /></div>
          <h2 data-reveal="scroll" className="mt-6 max-w-xl rounded-xl bg-background/75 p-2 text-3xl leading-tight font-semibold tracking-[-0.045em] backdrop-blur-sm sm:text-5xl">
            {t.sanctuary.heading}
          </h2>
          <p data-reveal="scroll" className="mt-4 max-w-xl rounded-xl bg-background/75 p-2 text-sm leading-relaxed text-muted-foreground backdrop-blur-sm">{t.sanctuary.body}</p>
        </div>

        <div className="flex flex-col gap-4 lg:mt-2">
          {t.sanctuary.rituals.map((ritual, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <div key={ritual.title} data-reveal="scroll">
              <GlassPanel interactive className="p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-cyan/30 bg-cyan-soft text-cyan">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="font-display text-base font-bold tracking-wide">{ritual.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ritual.copy}</p>
              </GlassPanel>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
