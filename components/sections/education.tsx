import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";

export function Education({ lang, index }: { lang: Locale; index: string }) {
  const t = ui[lang];
  const { education } = profile;
  return (
    <Section id="education" index={index} title={t.educationTitle}>
      <div className="reveal grid gap-4 lg:grid-cols-12 lg:gap-8">
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground lg:col-span-3 lg:pt-1.5">{education.years}</p>
        <div className="lg:col-span-9">
          <h3 className="text-xl font-medium tracking-tight text-pretty sm:text-2xl">{education.degree[lang]}</h3>
          <p className="mt-1 text-muted-foreground">
            {education.school} · {education.location[lang]}
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
            {education.ranking.stats.map((stat) => (
              <div key={stat.value} className="border-t border-foreground/20 pt-4">
                <dt className="sr-only">{stat.label[lang]}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{stat.value}</span>
                  <span className="mt-2 block font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-muted-foreground">{stat.label[lang]}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 font-mono text-xs">
            <TextLink href={education.ranking.source}>{t.rankingCaption}</TextLink>
          </p>

          <p className="mt-10 max-w-3xl font-mono text-xs leading-relaxed text-muted-foreground">{profile.certifications[lang]}</p>
        </div>
      </div>
    </Section>
  );
}
