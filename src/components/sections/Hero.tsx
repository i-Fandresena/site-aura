import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { RevealWords } from "@/components/aura/RevealWords";

export function Hero() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="top"
      data-scene="hero"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 py-14 lg:px-10 lg:py-20"
    >
      <div className="pointer-events-none absolute -right-16 top-10 -z-10 size-72 rounded-full bg-signal/10 blur-3xl sm:size-[28rem]" />
      <div className="pointer-events-none absolute right-[18%] top-1/2 -z-10 hidden size-[31rem] -translate-y-1/2 rounded-full border border-signal/15 lg:block" />
      <div className="pointer-events-none absolute right-[23%] top-1/2 -z-10 hidden size-[22rem] -translate-y-1/2 rounded-full border border-cyan/20 lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="pointer-events-auto relative z-10 max-w-3xl">
          <p data-reveal="intro" className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/85 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase backdrop-blur-md">
            <span className="size-2 rounded-full bg-signal" />
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-8 text-[3.15rem] leading-[0.99] font-semibold tracking-[-0.065em] sm:text-6xl lg:text-[5.4rem] xl:text-[5.9rem]">
            <RevealWords text={t.hero.titlePre} delay={0.1} />
            <RevealWords text={t.hero.titleHighlight} delay={0.28} className="mt-1 text-signal" />
            <RevealWords text={t.hero.titlePost} delay={0.46} className="mt-1" />
          </h1>

          <p data-reveal="intro" className="mt-7 max-w-xl text-base leading-7 font-medium text-muted-foreground sm:text-lg sm:leading-8">
            {t.hero.subtitle}
          </p>

          <div data-reveal="intro" className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/10 transition-colors hover:bg-signal"
            >
              {t.hero.ctaPrimary}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#technology"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/85 px-6 py-4 text-sm font-semibold backdrop-blur-md transition-colors hover:border-signal/50"
            >
              {t.hero.ctaSecondary}
              <ArrowDown className="size-4" />
            </a>
          </div>

          <p data-reveal="intro" className="mt-9 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <ChevronDown className="size-4 animate-bounce text-signal" />
            {t.hero.guideIntro}
          </p>
        </div>

        <div aria-hidden="true" className="pointer-events-none relative hidden min-h-[34rem] lg:block">
          <div className="absolute left-[13%] top-[17%] flex animate-float-slow items-center gap-3 rounded-2xl border border-hairline bg-card/90 px-4 py-3 shadow-lg backdrop-blur-md">
            <span className="size-2 rounded-full bg-signal" />
            <span className="text-xs font-semibold">{t.hero.floatingCardTitle}</span>
          </div>
          <div className="absolute bottom-[17%] right-[1%] flex animate-float-slow items-center gap-3 rounded-2xl border border-hairline bg-card/90 px-4 py-3 shadow-lg backdrop-blur-md [animation-delay:1.8s]">
            <span className="flex size-9 items-center justify-center rounded-xl bg-signal text-white">
              <span className="text-xs font-bold tracking-widest">A</span>
            </span>
            <span>
              <span className="block text-xs font-semibold">AURA</span>
              <span className="block text-[10px] text-muted-foreground">{t.hero.brandDescriptor}</span>
            </span>
          </div>
          <div className="absolute bottom-[29%] left-[3%] max-w-36 rounded-2xl border border-hairline bg-background/85 px-4 py-3 text-[10px] font-semibold leading-5 tracking-[0.12em] text-muted-foreground uppercase backdrop-blur-md">
            {t.hero.capabilities[0]}<br />{t.hero.capabilities[1]}<br />{t.hero.capabilities[2]}
          </div>
          <span className="absolute right-[18%] top-[35%] size-3 rounded-full bg-signal shadow-[0_0_22px_var(--signal)]" />
          <span className="absolute right-[11%] top-[59%] size-2 rounded-full bg-cyan" />
        </div>
      </div>
    </section>
  );
}
