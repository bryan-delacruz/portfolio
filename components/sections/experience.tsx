import { Section } from "@/components/ui/section";
import { Tags } from "@/components/ui/tags";
import { experience } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";

function formatMonth(value: string, lang: Locale) {
  const [year, month] = value.split("-").map(Number);
  const label = new Date(Date.UTC(year, month - 1)).toLocaleDateString(lang === "es" ? "es-PE" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return label.replace(".", "");
}

export function Experience({ lang, index }: { lang: Locale; index: string }) {
  const t = ui[lang];
  return (
    <Section id="experience" index={index} title={t.experienceTitle} lead={t.experienceLead}>
      <ol className="divide-y divide-border border-b border-border">
        {experience.map((job) => (
          <li key={job.company} className="reveal grid gap-4 py-10 first:pt-0 lg:grid-cols-12 lg:gap-8">
            <div className="font-mono text-xs uppercase tracking-wide text-muted-foreground lg:col-span-3 lg:pt-1.5">
              {formatMonth(job.start, lang)} — {job.end ? formatMonth(job.end, lang) : t.present}
              <span className="mt-1 block normal-case tracking-normal">{job.mode[lang]}</span>
            </div>
            <div className="lg:col-span-9">
              <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                {job.role[lang]} <span className="text-muted-foreground">· {job.company}</span>
              </h3>
              {job.summary && <p className="mt-3 max-w-3xl text-muted-foreground text-pretty">{job.summary[lang]}</p>}
              <ul className="mt-5 max-w-3xl space-y-3">
                {job.highlights.map((item) => (
                  <li key={item.en} className="flex gap-3 text-sm leading-relaxed text-pretty">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-brand" aria-hidden />
                    {item[lang]}
                  </li>
                ))}
              </ul>
              {job.stack && <Tags items={job.stack} className="mt-6" />}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
