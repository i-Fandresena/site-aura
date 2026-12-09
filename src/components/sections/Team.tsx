import { Code2, ExternalLink } from "lucide-react";
import { GlassPanel, SectionLabel } from "@/components/aura/primitives";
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

export function Team() {
  const { t } = useLanguage();
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="team"
      ref={sectionRef}
      data-scene="team"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center px-5 py-20 sm:py-24 lg:px-10"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-[1320px]">
        <div data-reveal="scroll"><SectionLabel index={t.team.index} title={t.team.label} /></div>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 data-reveal="scroll" className="max-w-2xl rounded-xl bg-background/75 p-2 text-3xl leading-tight font-semibold tracking-[-0.045em] backdrop-blur-sm sm:text-5xl">
            {t.team.heading}
          </h2>
          <p data-reveal="scroll" className="max-w-sm rounded-xl bg-background/75 p-2 text-sm leading-6 text-muted-foreground backdrop-blur-sm">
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
      </div>
    </section>
  );
}
