/** "Reduzir movimento": as cenas continuam acontecendo em sequência, só sem deslizar (ver globals.css). */
export const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Acende em sequência os elementos com data-t (milissegundos). Devolve a função que cancela. */
export function tocar(el: HTMLElement, repetirEm?: number) {
  let timers: number[] = [];
  const rodar = () => {
    const itens = el.querySelectorAll<HTMLElement>("[data-t]");
    itens.forEach((i) => i.classList.remove("on"));
    timers = [...itens].map((i) => window.setTimeout(() => i.classList.add("on"), Number(i.dataset.t)));
    if (repetirEm) timers.push(window.setTimeout(rodar, repetirEm));
  };
  rodar();
  return () => timers.forEach(clearTimeout);
}
