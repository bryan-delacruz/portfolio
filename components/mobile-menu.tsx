"use client";

import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { NavLinks } from "@/components/nav-links";
import type { UI } from "@/lib/i18n";
import { buttonPrimary, iconButton } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

/**
 * Menú de pantalla completa para mobile. Usa <dialog> modal: el navegador atrapa el foco,
 * cierra con Esc y devuelve el foco al botón al cerrar.
 */
export function MobileMenu({ t }: { t: UI }) {
  const dialog = useRef<HTMLDialogElement>(null);

  const open = () => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={t.menu.open}
        aria-haspopup="dialog"
        className={cn(iconButton, "size-10 rounded-md text-foreground lg:hidden")}
      >
        <Menu className="size-5" />
      </button>

      <dialog
        ref={dialog}
        aria-label={t.menu.label}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-background/80 p-0 text-foreground backdrop-blur-2xl backdrop-saturate-150 backdrop:bg-transparent lg:hidden"
      >
        <div className="flex h-full flex-col px-5">
          <div className="flex h-[68px] items-end justify-end pb-1">
            <button type="button" onClick={close} aria-label={t.menu.close} className={cn(iconButton, "size-10 rounded-md text-foreground")}>
              <X className="size-5" />
            </button>
          </div>
          <nav aria-label={t.menu.label} className="mt-4">
            <NavLinks nav={t.nav} variant="mobile" onNavigate={close} />
          </nav>
          <a
            href="#contact"
            onClick={close}
            className={cn(buttonPrimary, "mb-8 mt-auto h-12 text-sm")}
          >
            {t.ctaContact}
          </a>
        </div>
      </dialog>
    </>
  );
}
