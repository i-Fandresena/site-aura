import { Bot, Cloud, Code2, Globe2, Megaphone, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ICONS: LucideIcon[] = [Globe2, Smartphone, Code2, Bot, Cloud, Megaphone];

export function Technology() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} id="technology" data-scene="technology" className="relative flex min-h-[100svh] scroll-mt-24 items-center bg-surface/45 px-5 py-20 backdrop-blur-[2px] sm:py-24 lg:px-10">
      <div className="pointer-events-auto mx-auto w-full max-w-[1320px]">
        <div data-reveal="scroll"><SectionLabel index={t.technology.index} title={t.technology.label} /></div>
        <div className="mt-7 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <h2 data-reveal="scroll" className="max-w-xl text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-5xl">
            {t.technology.heading}
          </h2>
          <p data-reveal="scroll" className="max-w-xl rounded-xl bg-background/75 p-2 text-base leading-7 text-muted-foreground backdrop-blur-sm lg:justify-self-end">
            {t.technology.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {t.technology.services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <div key={service.title} data-reveal="scroll">
              <GlassPanel interactive className="group min-h-52 p-6 sm:p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-signal-soft text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{service.copy}</p>
              </GlassPanel>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
