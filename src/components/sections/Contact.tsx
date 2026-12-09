import { Mail, MessageCircle } from "lucide-react";
import { SectionLabel, StatusTag } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";

export function Contact() {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      data-scene="contact"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden py-24"
    >
      <div className="pointer-events-auto relative z-10 mx-auto w-full max-w-[1400px] px-5 lg:px-10">
        <SectionLabel index={t.contact.index} title={t.contact.label} />

        <div className="glass-panel mt-8 rounded-3xl px-6 py-14 text-center sm:px-14">
          <StatusTag label={t.contact.channelOpen} tone="signal" />
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl leading-tight font-bold sm:text-5xl">
            {t.contact.heading}
          </h2>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-2">
            <a
              href={`mailto:${t.contact.emailAddress}`}
              className="glass-panel group flex items-center gap-4 rounded-2xl px-5 py-5 transition-colors hover:border-signal/50 sm:px-7"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-signal/30 bg-signal-soft text-signal transition-shadow group-hover:shadow-[0_0_20px_-4px_var(--signal)]">
                <Mail className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  {t.contact.emailLabel}
                </span>
                <span className="mt-1 block break-all font-mono text-sm text-foreground">
                  {t.contact.emailAddress}
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/261386423449"
              target="_blank"
              rel="noreferrer"
              className="glass-panel group flex items-center gap-4 rounded-2xl px-5 py-5 transition-colors hover:border-signal/50 sm:px-7"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-signal/30 bg-signal-soft text-signal transition-shadow group-hover:shadow-[0_0_20px_-4px_var(--signal)]">
                <MessageCircle className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  {t.contact.whatsappLabel}
                </span>
                <span className="mt-1 block font-mono text-sm text-foreground">
                  {t.contact.whatsappNumber}
                </span>
              </span>
            </a>
          </div>

          <p className="mt-4 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
            {t.contact.note}
          </p>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-hairline py-8 sm:flex-row">
          <p className="font-display text-sm font-bold tracking-[0.2em] neon-text">
            AURA<span className="text-foreground">++</span>
          </p>

          <p className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
            {t.contact.footerNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
