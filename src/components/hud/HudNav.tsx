import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AuraLogo } from "@/components/aura/AuraLogo";
import { LanguageToggle } from "@/components/aura/LanguageToggle";
import { ThemeToggle } from "@/components/aura/ThemeToggle";
import { useLanguage } from "@/i18n/LanguageContext";

const LINKS = [
  { key: "technology", href: "#technology" },
  { key: "projects", href: "#projects" },
  { key: "process", href: "#process" },
  { key: "team", href: "#team" },
] as const;

export function HudNav() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 lg:px-10">
        <a href="#top" aria-label="AURA" onClick={() => setMenuOpen(false)}>
          <AuraLogo />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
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

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle className="border-transparent bg-transparent px-2 shadow-none" />
          <ThemeToggle className="border-transparent bg-transparent px-2 shadow-none" />
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-signal"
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
          className="inline-flex size-11 items-center justify-center rounded-full border border-hairline text-foreground lg:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="absolute inset-x-0 top-full border-b border-hairline bg-background px-5 py-5 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[1320px] flex-col gap-1">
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
    </header>
  );
}
