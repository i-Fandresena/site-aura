import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AuraLogo } from "@/components/aura/AuraLogo";
import { LanguageToggle } from "@/components/aura/LanguageToggle";
import { ThemeToggle } from "@/components/aura/ThemeToggle";
import { useLanguage } from "@/i18n/LanguageContext";

const LINKS = [
  { key: "projects", href: "#projects" },
  { key: "technology", href: "#technology" },
  { key: "process", href: "#process" },
  { key: "team", href: "#team" },
] as const;

export function HudNav() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header data-floating-nav="true" className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="relative w-full max-w-[1320px]">
        <div className="flex h-[70px] items-center justify-between gap-4 rounded-full border border-hairline bg-background/88 px-4 shadow-xl shadow-primary/10 backdrop-blur-2xl sm:px-6">
          <a href="#top" aria-label="AURA" onClick={() => setMenuOpen(false)} className="shrink-0">
            <AuraLogo />
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {LINKS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex xl:gap-3">
            <LanguageToggle className="border-transparent bg-transparent px-2 shadow-none" />
            <ThemeToggle className="border-transparent bg-transparent px-2 shadow-none" />
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-signal xl:px-5"
            >
              {t.nav.contact}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-hairline text-foreground lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="absolute inset-x-0 top-[calc(100%+0.75rem)] rounded-3xl border border-hairline bg-background/95 px-5 py-5 shadow-2xl shadow-primary/10 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {LINKS.map(({ key, href }) => (
                <a
                  key={key}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium hover:bg-muted"
                >
                  {t.nav[key]}
                </a>
              ))}
              <div className="mt-3 flex items-center justify-between border-t border-hairline pt-4">
                <div className="flex items-center gap-2">
                  <LanguageToggle />
                  <ThemeToggle />
                </div>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  {t.nav.contact}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
