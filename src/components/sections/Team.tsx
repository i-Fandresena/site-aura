import { Code2, ExternalLink } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { CountUp } from "@/components/aura/CountUp";
import { Marquee } from "@/components/aura/Marquee";
import { PARTNERS, type Partner } from "@/config/partners";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const TEAM = [
  {
    name: "ANDRIANIAINA Nambinina Hery Fandresena",
    href: "https://aina-fandresena.aura-plus.site/",
  },
  {
    name: "ANDRIARILALA Herizo Niaina",
    href: "https://herizo-niaina.aura-plus.site/",
  },
  {
    name: "RAKOTONARIVO Dylan Mickaël",
    href: "https://dylanrakotonarivo.com/",
  },
];

function PartnerTile({ partner }: { partner: Partner }) {
  return (
    <div className="mx-2 flex h-20 shrink-0 items-center gap-3 rounded-2xl border border-hairline bg-card/95 px-6 shadow-sm transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-signal/40">
      {partner.logo && (
        <img
          src={partner.logo}
          alt={partner.wide ? partner.name : ""}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={cn(
            partner.wide ? "h-8 w-auto max-w-40 object-contain" : "size-11 rounded-lg object-contain",
            partner.onDark && "box-content rounded-lg bg-[#0c1424] px-3 py-2",
          )}
        />
      )}
      {!partner.wide && (
        <span
          className={
            partner.logo
              ? "text-sm font-semibold tracking-tight whitespace-nowrap text-foreground"
              : "font-display text-lg font-extrabold tracking-[-0.02em] whitespace-nowrap text-foreground"
          }
        >
          {partner.name}
        </span>
      )}
    </div>
  );
}

export function Team() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="team"
      ref={sectionRef}
      data-scene="team"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center py-20 sm:py-24"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-[1320px] px-5 lg:px-10">
        <div data-reveal="scroll"><SectionLabel index={t.team.index} title={t.team.label} /></div>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 data-reveal="scroll" className="max-w-2xl rounded-xl bg-background/75 p-2 text-3xl leading-tight font-semibold tracking-[-0.045em] backdrop-blur-sm sm:text-5xl">
            {t.team.heading}
          </h2>
          <p data-reveal="scroll" className="max-w-sm rounded-xl bg-background/75 p-2 text-base leading-7 font-medium text-muted-foreground backdrop-blur-sm">
            {t.team.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member) => (
            <div key={member.name} data-reveal="scroll">
            <GlassPanel interactive className="group flex h-full flex-col p-7">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-signal-soft text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                <Code2 className="size-5" strokeWidth={1.7} />
              </span>

              <p className="mt-6 text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                {t.team.role}
              </p>
              <h3 className="mt-2 text-lg leading-7 font-semibold tracking-tight">{member.name}</h3>

              <a
                href={member.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-signal transition-colors hover:text-foreground"
              >
                {t.team.profileLink}
                <ExternalLink className="size-3.5" />
              </a>
            </GlassPanel>
            </div>
          ))}
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {t.team.stats.map((stat) => (
            <div
              key={stat.label}
              data-reveal="scroll"
              className="flex items-end gap-4 rounded-2xl border border-hairline bg-card/90 px-6 py-5 backdrop-blur-md"
            >
              <dt className="order-2 pb-1 text-xs leading-5 font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-5xl leading-none font-extrabold tracking-[-0.05em] text-signal sm:text-6xl">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div data-reveal="scroll" className="pointer-events-auto mt-12 w-full">
        <p className="mx-auto mb-5 flex w-full max-w-[1320px] items-center gap-3 px-5 text-[11px] font-semibold tracking-[0.15em] text-muted-foreground uppercase lg:px-10">
          <span className="h-px w-8 bg-signal" />
          {t.team.partnersLabel}
        </p>
        <Marquee slow className="py-2">
          {PARTNERS.map((partner) => (
            <PartnerTile key={partner.name} partner={partner} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
