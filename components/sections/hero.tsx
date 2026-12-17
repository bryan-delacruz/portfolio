import { ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";
import { buttonPrimary, iconButton } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

export function Hero({ lang }: { lang: Locale }) {
  const t = ui[lang];
  return (
    <section>
      {/*
        Banda a sangre completa en navy profundo (clase `dark` local, igual en ambos temas) para que el header de
        vidrio flote sobre algo con cuerpo, al estilo de una consultora. Sube bajo el header con margen negativo.
      */}
      <div className="dark relative -mt-[68px] overflow-hidden border-b border-border bg-background text-foreground">
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-12 lg:gap-8">
          <div className="pb-16 sm:pb-20 lg:col-span-10 lg:pb-28">
            <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {t.available}
            </p>

            {/* Nombre como titular editorial: escala fluida y tracking cerrado. */}
            <h1 className="mt-6 text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-balance">
              {profile.name}
            </h1>
            <p className="mt-8 text-2xl font-medium tracking-tight text-balance sm:text-[2rem] sm:leading-tight">
              {t.headline.lead} <span className="text-muted-foreground">{t.headline.tail}</span>
            </p>
            <p className="mt-6 font-mono text-sm text-brand sm:text-base">
              {t.role.split(" · ").map((part, i) => (
                <span key={part} className="whitespace-nowrap">
                  {i > 0 && " · "}
                  {part}
                </span>
              ))}
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground sm:text-sm">
              <span className="inline-block">{t.stackLine.base}</span>{" "}
              <span className="inline-block text-foreground">{t.stackLine.ai}</span>
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#contact" className={cn(buttonPrimary, "group/cta h-12 px-6 text-sm")}>
                {t.ctaContact}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-foreground/30 underline-offset-[6px] transition-colors hover:text-brand hover:decoration-brand"
              >
                {t.ctaProjects}
              </a>
              <div className="flex items-center gap-1">
                <SocialLink href={profile.github} label="GitHub">
                  <GithubIcon className="size-4" />
                </SocialLink>
                <SocialLink href={profile.linkedin} label="LinkedIn">
                  <LinkedinIcon className="size-4" />
                </SocialLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cifras en franja clara bajo la banda: números grandes sobre líneas finas. */}
      <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-5 pb-8 pt-12 sm:gap-8 sm:px-8 sm:pt-16">
        {t.stats.map((stat) => (
          <div key={stat.label} className="border-t border-foreground/20 pt-4">
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">{stat.value}</span>
              <span className="mt-2 block font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      {/* El resumen va fuera de la banda para que el hero respire; sigue el grid editorial de las secciones. */}
      <div className="mx-auto grid max-w-6xl px-5 pb-8 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl lg:col-span-9 lg:col-start-4">
          {t.intro}
        </p>
      </div>
    </section>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(iconButton, "size-11")}
    >
      {children}
    </a>
  );
}
