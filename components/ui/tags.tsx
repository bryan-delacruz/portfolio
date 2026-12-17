import { TechLogo } from "@/components/tech-logo";
import type { TechName } from "@/lib/tech";
import { cn } from "@/lib/utils";

export function Tags({ items, className }: { items: TechName[]; className?: string }) {
  return (
    // Logos en gris por defecto; recuperan el color de marca al pasar por la lista.
    <ul className={cn("group/tags flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 border border-border px-2 py-1 font-mono text-[11px] text-secondary-foreground"
        >
          <TechLogo
            name={item}
            className="size-3 grayscale transition-[filter] duration-300 group-hover/tags:grayscale-0 motion-reduce:transition-none"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
