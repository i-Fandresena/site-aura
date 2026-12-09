import { Code2, ExternalLink } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";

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
    href: "https://lnkd.in/eFRd9-r8",
  },
];

export function Team() {
  const { t } = useLanguage();

  return (
    <section
      id="team"
      data-scene="team"
      className="relative flex min-h-screen scroll-mt-24 items-center py-24"
    >
      <div className="pointer-events-auto relative z-10 mx-auto w-full max-w-[1400px] px-5 lg:px-10">
        <SectionLabel index={t.team.index} title={t.team.label} />

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl font-display text-3xl leading-tight font-bold sm:text-5xl">
            {t.team.heading}
          </h2>
          <p className="max-w-sm font-mono text-xs leading-relaxed tracking-wide text-muted-foreground">
            {t.team.body}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member) => (
            <GlassPanel key={member.name} interactive className="group flex h-full flex-col p-7">
              <span className="flex size-11 items-center justify-center rounded-xl border border-signal/30 bg-signal-soft text-signal transition-shadow group-hover:shadow-[0_0_20px_-4px_var(--signal)]">
                <Code2 className="size-5" />
              </span>

              <p className="mt-6 font-mono text-[10px] tracking-[0.18em] text-cyan uppercase">
                {t.team.role}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-wide">{member.name}</h3>

              <a
                href={member.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-signal uppercase transition-colors hover:text-foreground"
              >
                {t.team.profileLink}
                <ExternalLink className="size-3.5" />
              </a>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
