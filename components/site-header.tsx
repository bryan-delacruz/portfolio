import Link from "next/link";
import { Globe, Mail } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonPrimary, iconButton } from "@/components/ui/button-styles";
import { localePath, type Locale, type UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader({ lang, t }: { lang: Locale; t: UI }) {
  const other: Locale = lang === "es" ? "en" : "es";

  return (
    // Barra flotante de vidrio esmerilado: separada de los bordes, translúcida y con desenfoque del contenido de atrás.
    // Sobre el vidrio todo va en color de texto pleno (no el gris secundario) para mantener 4.5:1 aunque pase sobre una captura oscura.
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-lg border border-foreground/10 bg-background/75 pl-4 pr-2 shadow-[0_12px_32px_-16px_rgb(15_23_36/0.35)] backdrop-blur-xl backdrop-saturate-150 sm:pl-5">
        <Link
          href={localePath(lang)}
          className="font-mono text-sm font-semibold tracking-tight transition-opacity hover:opacity-70"
        >
          bryandelacruz<span className="text-brand">.</span>dev
        </Link>

        <nav aria-label={t.menu.label} className="hidden lg:block">
          <NavLinks nav={t.nav} variant="desktop" />
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={localePath(other)}
            hrefLang={other}
            className={cn(iconButton, "h-10 min-w-10 grid-flow-col gap-1.5 rounded-md px-2.5 font-mono text-xs uppercase text-foreground")}
            lang={other}
          >
            {/* WCAG 2.5.3: el nombre accesible empieza con el texto visible ("es"/"en") y suma el idioma completo. */}
            <Globe className="size-4" aria-hidden />
            {other}
            <span className="sr-only"> · {t.switchLang}</span>
          </Link>
          <ThemeToggle label={t.toggleTheme} />
          {/* CTA siempre visible: reclutadores y clientes llegan al contacto desde cualquier punto. */}
          <a href="#contact" className={cn(buttonPrimary, "ml-1 hidden h-10 rounded-md px-4 text-xs sm:inline-flex")}>
            <Mail className="size-4" aria-hidden />
            {t.ctaContact}
          </a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}
