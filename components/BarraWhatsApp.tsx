"use client";

import { useEffect, useState } from "react";
import IconeWhatsApp from "@/components/IconeWhatsApp";
import { waLink } from "@/content/site";

declare global {
  interface Window {
    va?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Botão fixo no celular e registro do evento whatsapp_click por origem. */
export default function BarraWhatsApp() {
  const [oculto, setOculto] = useState(true);

  useEffect(() => {
    const visiveis = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
      setOculto(visiveis.size > 0);
    });
    document
      .querySelectorAll('[data-cta="hero"],[data-cta="calculadora"],[data-cta^="oferta"],[data-cta="processo"],[data-cta="final"]')
      .forEach((el) => io.observe(el));

    const registrar = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-cta]");
      if (!a) return;
      const data = { origem: a.dataset.cta };
      window.va?.("event", { name: "whatsapp_click", data });
      window.gtag?.("event", "whatsapp_click", data);
    };
    document.addEventListener("click", registrar);

    return () => {
      io.disconnect();
      document.removeEventListener("click", registrar);
    };
  }, []);

  return (
    <a
      className="barra btn btn--green"
      hidden={oculto}
      data-cta="barra_celular"
      target="_blank"
      rel="noopener"
      href={waLink("Olá, Rafael! Vi o site da Practiq e quero conversar.")}
    >
      <IconeWhatsApp />
      Falar no WhatsApp
    </a>
  );
}
