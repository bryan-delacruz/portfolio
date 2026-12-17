import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Section } from "@/components/ui/section";
import { profile } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";
import { buttonOutline } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

const outlineButton = cn(buttonOutline, "h-11 px-4 text-sm");

export function Contact({ lang, index }: { lang: Locale; index: string }) {
  const t = ui[lang];
  return (
    <Section id="contact" index={index} title={t.contactTitle} lead={t.contactLead}>
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="reveal lg:col-span-6">
          <ContactForm t={t.contactForm} />
        </div>

        <div className="reveal lg:col-span-5 lg:col-start-8">
          {/* Modalidades de colaboración: para reclutadores y para clientes de proyecto o consultoría. */}
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{t.engagement.title}</h3>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {t.engagement.items.map((item) => (
              <li key={item.title} className="py-4">
                <p className="font-semibold tracking-tight">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>

          {/* Contacto directo: el email en grande como cierre de la página. */}
          <h3 className="mt-12 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{t.contactAlt}</h3>
          <a
            href={`mailto:${profile.email}`}
            className="group/mail mt-5 inline-flex items-start gap-3 text-2xl font-semibold tracking-tight [overflow-wrap:anywhere] transition-colors hover:text-brand sm:text-3xl lg:text-xl xl:text-2xl"
          >
            <Mail className="mt-1.5 size-5 shrink-0 sm:mt-2" />
            <span className="underline decoration-foreground/25 underline-offset-[6px] group-hover/mail:decoration-brand">
              {profile.email}
            </span>
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmailButton email={profile.email} label={t.copyEmail} copiedLabel={t.copiedEmail} />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={outlineButton}>
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={outlineButton}>
              <GithubIcon className="size-4" />
              GitHub
            </a>
          </div>
          <p className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" />
            {profile.location}
          </p>
        </div>
      </div>
    </Section>
  );
}
