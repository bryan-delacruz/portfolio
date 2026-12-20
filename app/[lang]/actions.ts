"use server";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import { Resend } from "resend";
import { profile } from "@/lib/content";
import { allowCvRequest, allowSend, checkFormToken, issueFormToken } from "@/lib/contact-guard";
import { isLocale, type Locale } from "@/lib/i18n";

export type ContactState = {
  status: "idle" | "success" | "error";
  /** Clave del mensaje de error en ui[lang].contactForm.errors */
  error?: "invalid" | "unavailable" | "failed" | "rateLimited";
  /** Lo que escribió el visitante, para no perderlo si hay error (React resetea el form tras el action). */
  values?: { name: string; email: string; message: string; interest: string };
};

export type CvRequestState = {
  status: "idle" | "success" | "error";
  /** "sent" cuando se envía el PDF directo al solicitante; "queued" cuando Resend aún usa onboarding@resend.dev. */
  deliveryMode?: "sent" | "queued";
  error?: "invalid" | "unavailable" | "failed" | "rateLimited";
  values?: { email: string; company: string };
};

/** Tipo de colaboración que elige el visitante (opcional); la etiqueta va en el asunto del correo. */
const INTERESTS = { fulltime: "Full time", contract: "Contract", consulting: "Consulting", chat: "Chat" } as const;
const isInterest = (v: string): v is keyof typeof INTERESTS => v in INTERESTS;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CV_FILES: Record<Locale, { filename: string }> = {
  en: { filename: "Bryan_De_La_Cruz_CV_EN.pdf" },
  es: { filename: "Bryan_De_La_Cruz_CV_ES.pdf" },
};

export async function getFormToken() {
  return issueFormToken();
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Una sola línea: sin saltos que rompan el asunto del correo.
  const name = String(formData.get("name") ?? "").replace(/\s+/g, " ").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const rawInterest = String(formData.get("interest") ?? "");
  const interest = isInterest(rawInterest) ? rawInterest : "";
  const values = { name, email, message, interest };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "error", error: "unavailable", values };

  // Honeypot o envío demasiado rápido: a un bot se le responde "enviado" para que no reintente.
  const token = checkFormToken(String(formData.get("token") ?? ""));
  if (formData.get("company") || token === "too-fast") return { status: "success" };
  if (token === "invalid") return { status: "error", error: "failed", values };

  if (!name || name.length > 100 || !EMAIL_RE.test(email) || email.length > 200 || message.length < 10 || message.length > 5000) {
    return { status: "error", error: "invalid", values };
  }

  const forwardedFor = (await headers()).get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  if (!allowSend(ip)) return { status: "error", error: "rateLimited", values };

  // Sin dominio verificado en Resend solo se puede enviar desde onboarding@resend.dev y hacia el correo de la cuenta.
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
    to: process.env.CONTACT_TO_EMAIL ?? profile.email,
    replyTo: email,
    subject: `Portfolio · ${interest ? `${INTERESTS[interest]} · ` : ""}${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  });

  if (error) {
    console.error("Resend:", error);
    return { status: "error", error: "failed", values };
  }
  return { status: "success" };
}

export async function requestCv(_prev: CvRequestState, formData: FormData): Promise<CvRequestState> {
  const email = String(formData.get("email") ?? "").replace(/[\r\n]+/g, "").trim();
  const company = String(formData.get("company") ?? "").replace(/\s+/g, " ").trim();
  const rawLang = String(formData.get("lang") ?? "en");
  const lang: Locale = isLocale(rawLang) ? rawLang : "en";
  const values = { email, company };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "error", error: "unavailable", values };

  // Honeypot ("website") o envío demasiado rápido: respuesta silenciosa para frenar bots.
  const token = checkFormToken(String(formData.get("token") ?? ""));
  if (formData.get("website") || token === "too-fast") return { status: "success", deliveryMode: "sent" };
  if (token === "invalid") return { status: "error", error: "failed", values };

  if (!EMAIL_RE.test(email) || email.length > 200 || company.length > 120) {
    return { status: "error", error: "invalid", values };
  }

  const hdrs = await headers();
  const forwardedFor = hdrs.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const country = hdrs.get("x-vercel-ip-country") ?? "unknown";
  if (!allowCvRequest(ip, email)) return { status: "error", error: "rateLimited", values };

  const resend = new Resend(apiKey);
  const from = (process.env.CV_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>").trim();
  const ownerTo = process.env.CONTACT_TO_EMAIL ?? profile.email;
  const hasVerifiedDomain = !from.toLowerCase().includes("@resend.dev");
  const requestedAt = new Date().toISOString();
  const traceBlock = [
    `Requester: ${email}`,
    company ? `Company / Role: ${company}` : null,
    `Locale: ${lang.toUpperCase()}`,
    `Country: ${country}`,
    `Timestamp (UTC): ${requestedAt}`,
  ]
    .filter(Boolean)
    .join("\n");

  if (hasVerifiedDomain) {
    const cvAsset = CV_FILES[lang];
    let pdfContent: Buffer;
    try {
      pdfContent = await readFile(path.join(process.cwd(), "private", "cv", cvAsset.filename));
    } catch (err) {
      console.error("CV read failed:", err);
      return { status: "error", error: "unavailable", values };
    }

    const cover =
      lang === "es"
        ? `Hola,\n\nGracias por tu interés en mi perfil. Adjunto mi CV actualizado en PDF.\n\nTambién puedes revisar mis proyectos y demos en vivo en https://bryandelacruz.dev/es o responder directamente a este correo para conversar.\n\nUn saludo,\n${profile.name}\n${profile.email}`
        : `Hi,\n\nThanks for your interest in my profile. Please find my updated CV attached as a PDF.\n\nYou can also explore live demos and case studies at https://bryandelacruz.dev or reply directly to this email to connect.\n\nBest regards,\n${profile.name}\n${profile.email}`;

    const subject =
      lang === "es"
        ? `CV — ${profile.shortName} · AI Software Engineer`
        : `Resume / CV — ${profile.shortName} · AI Software Engineer`;

    const { error: sendErr } = await resend.emails.send({
      from,
      to: email,
      replyTo: profile.email,
      subject,
      text: cover,
      attachments: [{ filename: cvAsset.filename, content: pdfContent }],
    });

    if (sendErr) {
      console.error("Resend CV delivery:", sendErr);
      return { status: "error", error: "failed", values };
    }

    // Notificación de trazabilidad para Bryan (no bloquea el éxito si falla el aviso secundario).
    const { error: notifyErr } = await resend.emails.send({
      from,
      to: ownerTo,
      replyTo: email,
      subject: `Portfolio · CV enviado · ${email}${company ? ` · ${company}` : ""}`,
      text: `Se envió automáticamente el CV (${cvAsset.filename}) al solicitante.\n\n${traceBlock}`,
    });
    if (notifyErr) console.error("Resend CV traceability notice:", notifyErr);

    return { status: "success", deliveryMode: "sent" };
  }

  // Fallback cuando Resend sigue en sandbox (onboarding@resend.dev): captura el lead y avisa a Bryan al instante.
  const { error: fallbackErr } = await resend.emails.send({
    from,
    to: ownerTo,
    replyTo: email,
    subject: `Portfolio · Solicitud de CV · ${email}${company ? ` · ${company}` : ""}`,
    text: `Un visitante solicitó tu CV desde bryandelacruz.dev.\n(Verifica bryandelacruz.dev en Resend y configura CV_FROM_EMAIL para que el PDF se envíe automáticamente.)\n\n${traceBlock}`,
  });

  if (fallbackErr) {
    console.error("Resend CV request:", fallbackErr);
    return { status: "error", error: "failed", values };
  }

  return { status: "success", deliveryMode: "queued" };
}
