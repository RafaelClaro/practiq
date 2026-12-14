"use client";

import { useEffect } from "react";
import IconeWhatsApp from "@/components/IconeWhatsApp";
import { waLink } from "@/content/site";

declare global {
  interface Window {
    va?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Botão flutuante do WhatsApp e registro do evento whatsapp_click por origem. */
export default function BarraWhatsApp() {
  useEffect(() => {
    const registrar = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-cta]");
      if (!a) return;
      const data = { origem: a.dataset.cta };
      window.va?.("event", { name: "whatsapp_click", data });
      window.gtag?.("event", "whatsapp_click", data);
    };
    document.addEventListener("click", registrar);

    return () => document.removeEventListener("click", registrar);
  }, []);

  return (
    <a
      className="zap"
      data-cta="flutuante"
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      href={waLink("Olá, Rafael! Vi o site da Practiq e quero conversar.")}
    >
      <IconeWhatsApp />
    </a>
  );
}
