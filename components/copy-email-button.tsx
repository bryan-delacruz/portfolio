"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { buttonOutline } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

// Fallback del mailto: si el visitante no tiene una app de correo configurada, puede copiar la dirección.
export function CopyEmailButton({ email, label, copiedLabel }: { email: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}
      className={cn(buttonOutline, "h-11 px-4 text-sm")}
      aria-live="polite"
    >
      {copied ? <Check className="size-4 text-brand" /> : <Copy className="size-4" />}
      {copied ? copiedLabel : label}
    </button>
  );
}
