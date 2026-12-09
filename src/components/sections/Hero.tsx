import { ArrowDown, ArrowUpRight, Code2, Layers3, MousePointer2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-5 pb-20 pt-16 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24"
    >
      <div className="pointer-events-none absolute -right-32 top-4 -z-10 size-[32rem] rounded-full bg-signal/10 blur-3xl" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-4 py-2 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            <span className="size-2 rounded-full bg-signal" />
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-8 text-[3.25rem] leading-[0.99] font-semibold tracking-[-0.065em] sm:text-6xl lg:text-[5.35rem]">
            <span className="block">{t.hero.titlePre}</span>
            <span className="mt-1 block text-signal">{t.hero.titleHighlight}</span>
            <span className="mt-1 block">{t.hero.titlePost}</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {t.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-signal"
            >
              {t.hero.ctaPrimary}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#technology"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-6 py-4 text-sm font-semibold transition-colors hover:border-signal/50"
            >
              {t.hero.ctaSecondary}
              <ArrowDown className="size-4" />
            </a>
          </div>

          <p className="mt-8 text-sm font-medium text-muted-foreground">{t.hero.guideIntro}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div className="absolute -left-6 top-14 z-10 hidden items-center gap-3 rounded-2xl border border-hairline bg-card px-4 py-3 shadow-xl sm:flex">
            <span className="flex size-10 items-center justify-center rounded-xl bg-signal-soft text-signal">
              <Layers3 className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold text-foreground">{t.hero.floatingCardTitle}</span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">{t.hero.floatingCardBody}</span>
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-primary p-5 text-primary-foreground shadow-2xl shadow-primary/15 sm:p-7">
            <div className="absolute -right-16 -top-20 size-64 rounded-full border border-white/10" />
            <div className="absolute -right-4 -top-8 size-40 rounded-full border border-white/10" />

            <div className="relative flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-signal text-white">
                  <Code2 className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold tracking-[0.14em]">AURA</span>
                  <span className="block text-[10px] tracking-[0.14em] text-white/60 uppercase">{t.hero.brandDescriptor}</span>
                </span>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1.5 text-[10px] tracking-wider text-white/75 uppercase">
                {t.hero.visualLabel}
              </span>
            </div>

            <div className="relative mt-6 rounded-2xl bg-background p-4 text-foreground sm:p-5">
              <div className="flex items-center gap-1.5 border-b border-hairline pb-3">
                <span className="size-2 rounded-full bg-signal" />
                <span className="size-2 rounded-full bg-cyan" />
                <span className="size-2 rounded-full bg-muted" />
                <span className="ml-auto text-[9px] font-medium tracking-[0.1em] text-muted-foreground uppercase">aura-plus.site</span>
              </div>

              <div className="grid gap-4 pt-5 sm:grid-cols-[1fr_0.82fr]">
                <div className="flex min-h-52 flex-col justify-between rounded-xl bg-surface p-4 sm:min-h-60 sm:p-5">
                  <div>
                    <span className="text-[9px] font-semibold tracking-[0.18em] text-signal uppercase">{t.hero.previewEyebrow}</span>
                    <div className="mt-4 space-y-2">
                      <div className="h-3 w-[82%] rounded-full bg-primary/90" />
                      <div className="h-3 w-[66%] rounded-full bg-primary/90" />
                      <div className="h-2 w-[88%] rounded-full bg-muted-foreground/20" />
                      <div className="h-2 w-[72%] rounded-full bg-muted-foreground/20" />
                    </div>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-signal px-3 py-2 text-[10px] font-semibold text-white">
                    {t.hero.previewCta}
                    <ArrowUpRight className="size-3" />
                  </span>
                </div>

                <div className="grid grid-rows-[1fr_auto] gap-3">
                  <div className="relative flex min-h-32 items-center justify-center overflow-hidden rounded-xl bg-signal-soft sm:min-h-0">
                    <div className="absolute size-28 rounded-full border border-signal/20" />
                    <div className="absolute size-20 rounded-full border border-signal/30" />
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-signal text-white shadow-lg shadow-signal/25">
                      <MousePointer2 className="size-5" />
                    </div>
                    <span className="absolute bottom-3 left-3 text-[9px] font-semibold tracking-[0.16em] text-signal uppercase">{t.hero.experienceLabel}</span>
                  </div>
                  <div className="rounded-xl border border-hairline p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold">{t.hero.previewCardTitle}</span>
                      <ArrowUpRight className="size-3.5 text-signal" />
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      <span className="h-1.5 w-1/3 rounded-full bg-signal" />
                      <span className="h-1.5 w-1/4 rounded-full bg-cyan" />
                      <span className="h-1.5 w-1/5 rounded-full bg-muted" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 text-[10px] font-medium tracking-[0.12em] text-white/70 uppercase">
              {t.hero.capabilities.map((capability, i) => (
                <span key={capability} className="contents">
                  {i > 0 && <span className="text-white/30">/</span>}
                  <span>{capability}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-6 -right-4 z-10 hidden rounded-2xl border border-hairline bg-card px-5 py-4 shadow-xl sm:block">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">{t.hero.locationLabel}</p>
            <p className="mt-1 text-sm font-semibold">Madagascar <span className="text-signal">↗</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
