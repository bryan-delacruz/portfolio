import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { profile } from "@/lib/content";
import { isLocale, ui } from "@/lib/i18n";
import { profilePageJsonLd } from "@/lib/seo";

export const dynamicParams = false;

// Orden de las secciones numeradas: el índice ("01", "02"…) sale de la posición.
const sections = [Experience, Projects, Skills, Education, Contact];

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd(lang)).replace(/</g, "\\u003c") }}
      />
      <SiteHeader lang={lang} t={t} />

      <main>
        {/* El hero va a sangre completa; el resto de secciones dentro del contenedor. */}
        <Hero lang={lang} />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {sections.map((SectionContent, i) => (
            <SectionContent key={i} lang={lang} index={String(i + 1).padStart(2, "0")} />
          ))}
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>{t.footer}</p>
        </div>
      </footer>
    </>
  );
}
