"use client";

import { useEffect, useState } from "react";
import type { UI } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const sectionIds = ["experience", "projects", "skills", "education", "contact"] as const;
type SectionId = (typeof sectionIds)[number];

/** Sección visible en la franja central del viewport (scrollspy con IntersectionObserver). */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      // Solo cuenta lo que cruza una línea a ~40% del alto: una sección activa a la vez.
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    // Arriba del todo (hero) no hay sección activa.
    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return active;
}

export function NavLinks({
  nav,
  variant,
  onNavigate,
}: {
  nav: UI["nav"];
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const active = useActiveSection();

  if (variant === "mobile") {
    return (
      <ol className="flex flex-col">
        {sectionIds.map((id, i) => (
          <li key={id} className="border-b border-border">
            <a
              href={`#${id}`}
              onClick={onNavigate}
              aria-current={active === id ? "location" : undefined}
              className="flex items-baseline gap-4 py-5 text-3xl font-semibold tracking-tight transition-colors hover:text-brand aria-[current]:text-brand"
            >
              <span className="font-mono text-xs font-normal text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              {nav[id]}
            </a>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className="flex items-center gap-7">
      {sectionIds.map((id) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "relative py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground",
              // Línea fina bajo la sección activa y en hover (sin cambiar el color: el texto mantiene su contraste sobre el vidrio).
              "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300",
              "hover:after:scale-x-100 aria-[current]:after:scale-x-100 motion-reduce:after:transition-none",
            )}
          >
            {nav[id]}
          </a>
        </li>
      ))}
    </ul>
  );
}
