"use client";

import { useActionState, useEffect, useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { getFormToken, sendContact, type ContactState } from "@/app/[lang]/actions";
import type { UI } from "@/lib/i18n";
import { buttonPrimary } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

const field =
  "w-full border border-border bg-transparent px-3 py-2.5 text-base outline-none transition-colors placeholder:text-muted-foreground/70 hover:border-foreground/40 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand";

export function ContactForm({ t }: { t: UI["contactForm"] }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  // Token firmado por el servidor al montar: con él mide el tiempo de llenado y descarta bots.
  const [token, setToken] = useState("");

  useEffect(() => {
    getFormToken().then(setToken, () => {});
  }, []);

  if (state.status === "success") {
    return (
      <div className="flex items-start gap-3 border border-brand/40 bg-brand/5 p-5" role="status">
        <Check className="mt-0.5 size-5 shrink-0 text-brand" />
        <div>
          <p className="font-medium">{t.successTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t.successBody}</p>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.name}</span>
        <input name="name" defaultValue={state.values?.name} required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.email}</span>
        <input name="email" type="email" defaultValue={state.values?.email} required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="grid gap-2 text-sm sm:col-span-2">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.interest}</span>
        <select name="interest" defaultValue={state.values?.interest ?? ""} className={cn(field, "h-12 bg-background")}>
          {(Object.keys(t.interestOptions) as (keyof typeof t.interestOptions)[]).map((key) => (
            <option key={key} value={key === "none" ? "" : key}>
              {t.interestOptions[key]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm sm:col-span-2">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{t.message}</span>
        <textarea
          name="message"
          defaultValue={state.values?.message}
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder={t.messagePlaceholder}
          className={`${field} resize-y`}
        />
      </label>

      {/* Honeypot: invisible para personas, los bots lo llenan. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <input type="hidden" name="token" value={token} />

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className={cn(buttonPrimary, "h-12 px-6 text-sm")}
        >
          {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          {pending ? t.sending : t.submit}
        </button>
        {state.status === "error" && state.error && (
          <p className="text-sm text-destructive" role="alert">
            {t.errors[state.error]}
          </p>
        )}
      </div>
    </form>
  );
}
