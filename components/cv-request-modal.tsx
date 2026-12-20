"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Check, FileText, Loader2, Send, X } from "lucide-react";
import { getFormToken, requestCv, type CvRequestState } from "@/app/[lang]/actions";
import { buttonOutline, buttonPrimary, iconButton } from "@/components/ui/button-styles";
import type { Locale, UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const field =
  "w-full border border-border bg-transparent px-3 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 hover:border-foreground/40 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand";

export function CvRequestModal({ lang, t, label }: { lang: Locale; t: UI["cvRequest"]; label: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState("");
  const [state, action, pending] = useActionState<CvRequestState, FormData>(requestCv, { status: "idle" });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      getFormToken().then(setToken, () => {});
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(buttonOutline, "h-12 px-5 text-sm")}
      >
        <FileText className="size-4" />
        {label}
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        aria-labelledby="cv-request-title"
        className="m-auto w-[min(100%-2rem,30rem)] border border-border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">PDF · {lang.toUpperCase()}</p>
              <h2 id="cv-request-title" className="mt-1.5 text-xl font-semibold tracking-tight">
                {t.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.subtitle}</p>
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

          {state.status === "success" ? (
            <div className="mt-6 flex items-start gap-3 border border-brand/40 bg-brand/5 p-4" role="status">
              <Check className="mt-0.5 size-5 shrink-0 text-brand" />
              <div>
                <p className="font-medium">
                  {state.deliveryMode === "queued" ? t.successQueuedTitle : t.successSentTitle}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {state.deliveryMode === "queued" ? t.successQueuedBody : t.successSentBody}
                </p>
              </div>
            </div>
          ) : (
            <form action={action} className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {t.emailLabel}
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  placeholder={t.emailPlaceholder}
                  defaultValue={state.values?.email}
                  className={field}
                />
              </label>

              <label className="grid gap-2 text-sm">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {t.companyLabel}
                </span>
                <input
                  name="company"
                  type="text"
                  maxLength={120}
                  autoComplete="organization"
                  placeholder={t.companyPlaceholder}
                  defaultValue={state.values?.company}
                  className={field}
                />
              </label>

              {/* Honeypot invisible + token HMAC emitido al abrir el modal */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <input type="hidden" name="token" value={token} />
              <input type="hidden" name="lang" value={lang} />

              <div className="mt-1 flex flex-col gap-3">
                <button type="submit" disabled={pending} className={cn(buttonPrimary, "h-11 w-full px-5 text-sm")}>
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
          )}
        </div>
      </dialog>
    </>
  );
}
