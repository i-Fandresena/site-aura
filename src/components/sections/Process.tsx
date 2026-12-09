import { Search, PenTool, Code2, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";

const ICONS: LucideIcon[] = [Search, PenTool, Code2, Rocket];

export function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="scroll-mt-24 bg-surface px-5 py-24 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <SectionLabel index={t.process.index} title={t.process.label} />
        <div className="mt-7 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <h2 className="max-w-xl text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-5xl">
            {t.process.heading}
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            {t.process.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {t.process.steps.map((step, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <GlassPanel key={step.title} className="min-h-56 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-signal-soft text-signal">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.copy}</p>
              </GlassPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
