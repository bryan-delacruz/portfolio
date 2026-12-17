/**
 * Sección numerada con encabezado editorial: índice a la izquierda (3 de 12 columnas)
 * y título grande a la derecha, sobre una línea fina.
 */
export function Section({
  id,
  index,
  title,
  lead,
  children,
}: {
  id: string;
  index: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-24 sm:py-32">
      <header className="reveal mb-14 grid gap-4 border-t border-foreground/20 pt-6 sm:mb-20 lg:grid-cols-12 lg:gap-8">
        {/* Rótulo decorativo: el título ya lo anuncia el h2. */}
        <p aria-hidden className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground lg:col-span-3 lg:pt-3">
          <span className="text-brand">{index}</span>
          <span> — </span>
          {title}
        </p>
        <div className="lg:col-span-9">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] text-balance sm:text-6xl">{title}</h2>
          {lead && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">{lead}</p>
          )}
        </div>
      </header>
      {children}
    </section>
  );
}
