import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Hero } from "@/components/sections/Hero";
import { HudNav } from "@/components/hud/HudNav";
import { SectionSkeleton } from "@/components/sections/SectionSkeleton";
import { fr } from "@/i18n/locales/fr";

const Technology = lazy(() =>
  import("@/components/sections/Technology").then((m) => ({ default: m.Technology })),
);
const Projects = lazy(() =>
  import("@/components/sections/Projects").then((m) => ({ default: m.Projects })),
);
const Process = lazy(() =>
  import("@/components/sections/Process").then((m) => ({ default: m.Process })),
);
const Team = lazy(() => import("@/components/sections/Team").then((m) => ({ default: m.Team })));
const Contact = lazy(() =>
  import("@/components/sections/Contact").then((m) => ({ default: m.Contact })),
);

const { title, description } = fr.meta;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <HudNav />
      <main>
        <Hero />
        <Suspense fallback={<SectionSkeleton />}>
          <Technology />
          <Projects />
          <Process />
          <Team />
          <Contact />
        </Suspense>
      </main>
    </div>
  );
}
