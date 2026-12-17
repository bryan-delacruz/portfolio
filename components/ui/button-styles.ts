/**
 * Estilos compartidos de botones y links con forma de botón, para que todos los CTA
 * tengan los mismos estados: hover visible, active (presionado), foco y deshabilitado.
 * El tamaño (alto y padding) lo pone cada uso.
 */

/** CTA principal: sólido; en hover toma el acento de marca. */
export const buttonPrimary =
  "inline-flex items-center justify-center gap-2 bg-foreground font-medium text-background transition-[background-color,translate] duration-200 hover:bg-brand active:translate-y-px disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none";

/** CTA secundario con borde: en hover se invierte (relleno con el color del texto). */
export const buttonOutline =
  "inline-flex items-center justify-center gap-2 border border-border font-medium transition-[background-color,border-color,color,translate] duration-200 hover:border-foreground hover:bg-foreground hover:text-background active:translate-y-px motion-reduce:transition-none";

/** Botón de solo ícono (tema, menú, redes): fondo tenue en hover y al presionar. */
export const iconButton =
  "grid place-items-center text-muted-foreground transition-colors duration-200 hover:bg-foreground/[0.06] hover:text-foreground active:bg-foreground/10";
