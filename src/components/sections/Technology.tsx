import { Bot, Cloud, Code2, Globe2, Megaphone, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";

const ICONS: LucideIcon[] = [Globe2, Smartphone, Code2, Bot, Cloud, Megaphone];

export function Technology() {
  const { t } = useLanguage();

  return (
    <section id="technology" className="scroll-mt-24 bg-surface px-5 py-24 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <SectionLabel index={t.technology.index} title={t.technology.label} />
        <div className="mt-7 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <h2 className="max-w-xl text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-5xl">
            {t.technology.heading}
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            {t.technology.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {t.technology.services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <GlassPanel key={service.title} interactive className="group min-h-56 p-6 sm:p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-signal-soft text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{service.copy}</p>
              </GlassPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
