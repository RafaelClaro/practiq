"use client";

import { useEffect } from "react";

/** O cabeçalho fica escuro quando a seção embaixo dele é escura. */
export default function TemaCabecalho() {
  useEffect(() => {
    document.body.classList.add("seq");
    const header = document.querySelector<HTMLElement>(".header");
    const tema = () => {
      if (!header) return;
      const y = header.offsetHeight + 2;
      const atual = [...document.querySelectorAll("main > section, footer")].find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      header.classList.toggle("noite", !!atual && atual.classList.contains("noite"));
    };
    addEventListener("scroll", tema, { passive: true });
    tema();
    return () => removeEventListener("scroll", tema);
  }, []);
  return null;
}
