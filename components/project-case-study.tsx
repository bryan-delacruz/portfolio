"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Lock, X } from "lucide-react";
import { iconButton } from "@/components/ui/button-styles";
import { Tags } from "@/components/ui/tags";
import { TextLink } from "@/components/ui/text-link";
import type { Project } from "@/lib/content";
import type { Locale, UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ProjectCaseStudy({
  project,
  lang,
  t,
  demoLabel,
  codeLabel,
  privateCodeLabel,
}: {
  project: Project;
  lang: Locale;
  t: UI["caseStudy"];
  demoLabel: string;
  codeLabel: string;
  privateCodeLabel: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const study = project.caseStudy;
  const headingId = `case-study-${project.name.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
      >
        <BookOpen className="size-3.5" />
        {t.trigger}
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        aria-labelledby={headingId}
        className="m-auto max-h-[88vh] w-[min(100%-2rem,44rem)] overflow-y-auto border border-border bg-background p-0 font-sans text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
                {t.trigger} · {project.year}
              </p>
              <h2 id={headingId} className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{project.tagline[lang]}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className={cn(iconButton, "size-9 shrink-0")}
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Métricas clave */}
          <dl className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
            {study.metrics.map((m) => (
              <div key={m.value + m.label.en} className="border border-border p-3 sm:p-4">
                <dt className="font-mono text-[10px] uppercase leading-snug tracking-[0.1em] text-muted-foreground">
                  {m.label[lang]}
                </dt>
                <dd className="mt-1.5 text-lg font-semibold tracking-tight text-foreground sm:text-2xl">{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-6 text-sm leading-relaxed">
            <section>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.problem}</h3>
              <p className="mt-2 text-pretty text-foreground/90">{study.problem[lang]}</p>
            </section>

            <section>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.architecture}</h3>
              <ul className="mt-2.5 space-y-2 text-foreground/90">
                {study.architecture.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                    <span className="text-pretty">{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.tradeoffs}</h3>
              <ul className="mt-2.5 space-y-2 text-muted-foreground">
                {study.tradeoffs.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/30" aria-hidden />
                    <span className="text-pretty">{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <Tags items={project.stack} className="mt-6 border-t border-border pt-5" />

          <div className="mt-5 flex flex-wrap items-center gap-6 font-mono text-xs">
            {project.demo && <TextLink href={project.demo}>{demoLabel}</TextLink>}
            {project.repo ? (
              <TextLink href={project.repo}>{codeLabel}</TextLink>
            ) : (
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Lock className="size-3" />
                {privateCodeLabel}
              </span>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
