import { Lock } from "lucide-react";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { Section } from "@/components/ui/section";
import { Tags } from "@/components/ui/tags";
import { TextLink } from "@/components/ui/text-link";
import { Thumbnail } from "@/components/ui/thumbnail";
import { featuredProjects, moreProjects, type Project } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Projects({ lang, index }: { lang: Locale; index: string }) {
  const t = ui[lang];
  return (
    <Section id="projects" index={index} title={t.projectsTitle} lead={t.projectsLead}>
      {/* Grid editorial: el primer proyecto ocupa todo el ancho, el resto va en tres columnas. */}
      <div className="grid gap-x-8 gap-y-20 lg:grid-cols-3">
        {featuredProjects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            lang={lang}
            number={`${String(i + 1).padStart(2, "0")} / ${String(featuredProjects.length).padStart(2, "0")}`}
            featured={i === 0}
          />
        ))}
      </div>

      <h3 className="mt-28 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{t.moreProjectsTitle}</h3>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {moreProjects.map((project) => (
          <li
            key={project.name}
            className="reveal group flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="flex min-w-0 items-center gap-4">
              <Thumbnail
                src={project.image}
                alt={`${t.previewAlt} ${project.name}`}
                href={project.demo}
                sizes="112px"
                className="w-24 shrink-0 border border-border sm:w-32"
              />
              <div className="min-w-0">
                <p className="text-lg font-medium tracking-tight">{project.name}</p>
                <p className="text-sm text-muted-foreground">{project.description[lang]}</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:w-60 sm:items-end">
              <Tags items={project.stack} className="sm:justify-end" />
              <div className="flex items-center gap-4 font-mono text-xs">
                {project.demo && <TextLink href={project.demo}>{t.demo}</TextLink>}
                {project.repo && <TextLink href={project.repo}>{t.code}</TextLink>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ProjectCard({
  project,
  lang,
  number,
  featured,
}: {
  project: Project;
  lang: Locale;
  number: string;
  featured: boolean;
}) {
  const t = ui[lang];
  return (
    <article
      className={cn(
        "reveal group flex flex-col",
        // El destacado pone la captura a 8 columnas y el texto a 4 en pantallas grandes.
        featured && "lg:col-span-3 lg:grid lg:grid-cols-12 lg:gap-8",
      )}
    >
      <Thumbnail
        src={project.image}
        alt={`${t.previewAlt} ${project.name}`}
        href={project.demo}
        sizes={featured ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 370px, 100vw"}
        className={cn("border border-border", featured && "lg:col-span-8")}
      />
      <div className={cn("flex flex-1 flex-col pt-7", featured && "lg:col-span-4 lg:pt-0")}>
        <p className="flex items-baseline justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span>{number}</span>
          <span>{project.year}</span>
        </p>
        <h3 className={cn("mt-4 text-2xl font-semibold tracking-tight", featured && "sm:text-4xl")}>{project.name}</h3>
        <p className="mt-2 text-sm text-brand">{project.tagline[lang]}</p>
        <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
          {project.description[lang]}
        </p>
        <Tags items={project.stack} className="mt-6" />
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
          <ProjectCaseStudy
            project={project}
            lang={lang}
            t={t.caseStudy}
            demoLabel={t.demo}
            codeLabel={t.code}
            privateCodeLabel={t.privateCode}
          />
          {project.demo && <TextLink href={project.demo}>{t.demo}</TextLink>}
          {project.repo ? (
            <TextLink href={project.repo}>{t.code}</TextLink>
          ) : (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Lock className="size-3" />
              {t.privateCode}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
