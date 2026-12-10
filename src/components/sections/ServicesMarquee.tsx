import { Fragment } from "react";
import { Marquee } from "@/components/aura/Marquee";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Large-type band of the service names between the intro and the journey.
 * Decorative (the services are listed properly in their own section), so it
 * is hidden from assistive tech. It carries no `data-scene`, so the camera
 * path simply measures around it.
 */
export function ServicesMarquee() {
  const { t } = useLanguage();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 border-y border-hairline bg-background/85 py-5 backdrop-blur-md sm:py-7"
    >
      <Marquee pauseOnHover={false}>
        {t.technology.services.map((service, i) => (
          <Fragment key={service.title}>
            <span
              className={`px-6 font-display text-4xl leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap sm:px-10 sm:text-6xl lg:text-7xl ${
                i % 2 === 0 ? "text-foreground" : "text-signal"
              }`}
            >
              {service.title}
            </span>
            <svg viewBox="0 0 48 48" className="size-7 shrink-0 text-cyan sm:size-10" fill="none">
              <path
                d="M24 4v40M4 24h40M10 10l28 28M38 10 10 38"
                stroke="currentColor"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </svg>
          </Fragment>
        ))}
      </Marquee>
    </div>
  );
}
