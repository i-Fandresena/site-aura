import { Search, PenTool, Code2, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ICONS: LucideIcon[] = [Search, PenTool, Code2, Rocket];

export function Process() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} id="process" data-scene="process" className="relative flex min-h-[100svh] scroll-mt-24 items-center bg-surface/45 px-5 py-20 backdrop-blur-[2px] sm:py-24 lg:px-10">
      <div className="pointer-events-auto mx-auto w-full max-w-[1320px]">
        <div data-reveal="scroll"><SectionLabel index={t.process.index} title={t.process.label} /></div>
        <div className="mt-7 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <h2 data-reveal="scroll" className="max-w-xl text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-5xl">
            {t.process.heading}
          </h2>
          <p data-reveal="scroll" className="max-w-xl rounded-xl bg-background/75 p-2 text-base leading-7 text-muted-foreground backdrop-blur-sm lg:justify-self-end">
            {t.process.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {t.process.steps.map((step, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <div key={step.title} data-reveal="scroll">
              <GlassPanel className="min-h-52 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-signal-soft text-signal">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.copy}</p>
              </GlassPanel>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
