import { ArrowUpRight } from "lucide-react";

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-6 items-center gap-0.5 text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
    >
      {children}
      <ArrowUpRight className="size-3" />
    </a>
  );
}
