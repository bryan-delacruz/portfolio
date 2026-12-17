import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { localePath, type Locale, type UI } from "@/lib/i18n";

export function SiteHeader({ lang, t }: { lang: Locale; t: UI }) {
  const other: Locale = lang === "es" ? "en" : "es";

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={localePath(lang)} className="font-mono text-sm font-semibold tracking-tight">
          bryandelacruz<span className="text-brand">.</span>dev
        </Link>

        <nav aria-label={t.menu.label} className="hidden lg:block">
          <NavLinks nav={t.nav} variant="desktop" />
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={localePath(other)}
            hrefLang={other}
            className="grid h-10 min-w-10 place-items-center px-2 font-mono text-xs uppercase text-muted-foreground transition-colors hover:text-foreground"
            aria-label={t.switchLang}
          >
            {other}
          </Link>
          <ThemeToggle label={t.toggleTheme} />
          {/* CTA siempre visible: reclutadores y clientes llegan al contacto desde cualquier punto. */}
          <a
            href="#contact"
            className="ml-2 hidden h-9 items-center bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-85 sm:inline-flex"
          >
            {t.ctaContact}
          </a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}
