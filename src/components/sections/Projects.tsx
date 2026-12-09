import { ArrowUpRight, LayoutTemplate, Smartphone, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionLabel } from "@/components/aura/primitives";
import { useLanguage } from "@/i18n/LanguageContext";

const ICONS: LucideIcon[] = [LayoutTemplate, Smartphone, Workflow];

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-24 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <SectionLabel index={t.projects.index} title={t.projects.label} />
        <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-5xl">
            {t.projects.heading}
          </h2>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">{t.projects.note}</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {t.projects.items.map((project, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <article key={project.id} className="group rounded-3xl border border-hairline bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 sm:p-5">
                <div className={`relative flex h-56 items-center justify-center overflow-hidden rounded-2xl ${i === 0 ? "bg-signal-soft" : i === 1 ? "bg-cyan-soft" : "bg-surface"}`}>
                  <div className="absolute inset-5 rounded-xl border border-foreground/10" />
                  <div className="absolute left-8 top-8 flex gap-1.5">
                    <span className="size-2 rounded-full bg-signal" />
                    <span className="size-2 rounded-full bg-cyan" />
                    <span className="size-2 rounded-full bg-muted-foreground/30" />
                  </div>
                  <div className="relative flex size-20 items-center justify-center rounded-[1.75rem] bg-card text-signal shadow-lg shadow-primary/5 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-9" strokeWidth={1.5} />
                  </div>
                  <span className="absolute bottom-8 right-8 rounded-full border border-hairline bg-card px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    {project.category}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 px-2 pb-3 pt-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-signal uppercase">
                      {t.projects.exampleLabel} 0{i + 1}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.name}</h3>
                  </div>
                  <span aria-hidden="true" className="mt-1 flex size-10 items-center justify-center rounded-full border border-hairline text-muted-foreground transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <p className="px-2 pb-3 text-sm leading-6 text-muted-foreground">{project.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
