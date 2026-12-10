import { Mail, MessageCircle } from "lucide-react";
import { SectionLabel, StatusTag } from "@/components/aura/primitives";
import { AuraLogo } from "@/components/aura/AuraLogo";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Contact() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <footer
      id="contact"
      data-scene="contact"
      ref={sectionRef}
      className="relative flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden bg-primary px-5 py-20 text-primary-foreground sm:py-24 lg:px-10"
    >
      <div className="pointer-events-auto relative z-10 mx-auto w-full max-w-[1320px]">
        <div data-reveal="scroll" className="text-primary-foreground [&_span]:text-primary-foreground/65 [&_span.text-signal]:text-signal">
          <SectionLabel index={t.contact.index} title={t.contact.label} />
        </div>

        <div data-reveal="scroll" className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] px-5 py-12 text-center sm:px-10 sm:py-16">
          <StatusTag label={t.contact.channelOpen} tone="signal" className="text-signal" />
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-5xl">
            {t.contact.heading}
          </h2>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-2">
            <a
              href={`mailto:${t.contact.emailAddress}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 transition-colors hover:border-signal/60 hover:bg-white/[0.08] sm:px-7"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <Mail className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-[0.16em] text-primary-foreground/60 uppercase">
                  {t.contact.emailLabel}
                </span>
                <span className="mt-1 block break-all text-sm font-medium text-primary-foreground">
                  {t.contact.emailAddress}
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/261386423449"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 transition-colors hover:border-signal/60 hover:bg-white/[0.08] sm:px-7"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <MessageCircle className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-[0.16em] text-primary-foreground/60 uppercase">
                  {t.contact.whatsappLabel}
                </span>
                <span className="mt-1 block text-sm font-medium text-primary-foreground">
                  {t.contact.whatsappNumber}
                </span>
              </span>
            </a>
          </div>

          <p className="mt-5 text-xs text-primary-foreground/60">
            {t.contact.note}
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/15 py-8 sm:flex-row">
          <AuraLogo className="[&>span:last-child]:text-primary-foreground [&_svg]:text-primary-foreground" />

          <p className="text-xs text-primary-foreground/60">
            {t.contact.footerNote}
          </p>
        </div>

        <p
          aria-hidden="true"
          data-reveal="scroll"
          className="pointer-events-none -mb-6 text-center font-display text-[26vw] leading-[0.8] font-extrabold tracking-[-0.06em] text-primary-foreground/[0.08] select-none sm:-mb-10 lg:text-[19rem]"
        >
          AURA
        </p>
      </div>
    </footer>
  );
}
