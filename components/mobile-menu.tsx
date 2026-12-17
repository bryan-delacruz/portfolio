"use client";

import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { NavLinks } from "@/components/nav-links";
import type { UI } from "@/lib/i18n";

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
        className="grid size-10 place-items-center text-foreground lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <dialog
        ref={dialog}
        aria-label={t.menu.label}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground backdrop:bg-background lg:hidden"
      >
        <div className="flex h-full flex-col px-5">
          <div className="flex h-16 items-center justify-end">
            <button type="button" onClick={close} aria-label={t.menu.close} className="grid size-10 place-items-center">
              <X className="size-5" />
            </button>
          </div>
          <nav aria-label={t.menu.label} className="mt-4">
            <NavLinks nav={t.nav} variant="mobile" onNavigate={close} />
          </nav>
          <a
            href="#contact"
            onClick={close}
            className="mt-auto mb-8 inline-flex h-12 items-center justify-center bg-foreground text-sm font-medium text-background"
          >
            {t.ctaContact}
          </a>
        </div>
      </dialog>
    </>
  );
}
