import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath, locales, ui } from "@/lib/i18n";
import { profile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { RootBody } from "@/components/root-body";
import "../globals.css";

const descriptions = {
  en: `Portfolio of ${profile.name}, ${ui.en.role}. I ship production web apps and AI systems end to end with React, Next.js, TypeScript, Node.js, Python, LLMs, RAG and agents.`,
  es: `Portafolio de ${profile.name}, ${ui.es.role}. Construyo apps web de producción y sistemas de IA de punta a punta con React, Next.js, TypeScript, Node.js, Python, LLMs, RAG y agentes.`,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const title = `${profile.name} — ${ui[lang].role}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: descriptions[lang],
    applicationName: profile.name,
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    alternates: {
      canonical: localePath(lang),
      languages: { en: localePath("en"), es: localePath("es"), "x-default": "/" },
    },
    openGraph: {
      title,
      description: descriptions[lang],
      url: localePath(lang),
      siteName: `${profile.name} · ${ui[lang].portfolio}`,
      locale: lang === "es" ? "es_PE" : "en_US",
      alternateLocale: lang === "es" ? "en_US" : "es_PE",
      type: "profile",
      firstName: profile.givenName,
      lastName: profile.familyName,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: descriptions[lang],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} suppressHydrationWarning>
      <RootBody>{children}</RootBody>
    </html>
  );
}
