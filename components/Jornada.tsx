"use client";

import { useEffect, useRef, useState } from "react";
import { calmo } from "@/components/animacao";

const etapas = [
  { quando: "Hoje mesmo", titulo: "Conversa de 30 minutos", texto: "Você conta como a agenda funciona hoje, por WhatsApp ou vídeo." },
  { quando: "Em até 24h", titulo: "Proposta clara", texto: "Escopo, prazo e valor definidos antes de começar." },
  { quando: "Prazo por serviço", titulo: "Você testa e aprova", texto: "Só entra no ar depois do seu aceite." },
];

const cenas = [
  <div className="etapa-cena" key="conversa">
    <p>Do que vamos falar</p>
    <ul><li>Como seus clientes marcam hoje</li><li>Onde você perde horário</li><li>O que vale automatizar primeiro</li></ul>
  </div>,
  <div className="etapa-cena" key="proposta">
    <p>Sua proposta</p>
    <dl>
      <div><dt>Escopo</dt><dd>O que o sistema faz e o que fica com você</dd></div>
      <div><dt>Prazo</dt><dd>Data de entrega combinada</dd></div>
      <div><dt>Valor</dt><dd>Fechado, antes de começar</dd></div>
    </dl>
  </div>,
  <div className="etapa-cena" key="aceite">
    <p>Antes de ir para o ar</p>
    <ul className="feitos"><li>Você conversa com o seu próprio atendimento</li><li>Pede os ajustes de tom e de regras</li><li>Aprova, e só então os clientes usam</li></ul>
  </div>,
];

/** Como funciona: avança sozinho do 1 ao 3 quando aparece na tela, até o visitante clicar. */
export default function Jornada({ children }: { children: React.ReactNode }) {
  const [passo, setPasso] = useState(0);
  const [manual, setManual] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.4 });
    io.observe(raiz.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visivel || manual || passo === 2 || calmo()) return;
    const t = window.setTimeout(() => setPasso(passo + 1), 3800);
    return () => clearTimeout(t);
  }, [passo, manual, visivel]);

  const irPara = (n: number) => {
    setManual(true);
    setPasso(n);
  };

  return (
    <div className="jornada" ref={raiz}>
      <div className="trilho">
        <span className="progresso" aria-hidden="true"><span style={{ width: `${passo * 50}%` }} /></span>
        {etapas.map((e, i) => (
          <button key={e.titulo} type="button" className={i <= passo ? "feito" : undefined} aria-current={i === passo ? "step" : undefined} onClick={() => irPara(i)}>
            <i>{i + 1}</i>
            <small>{e.quando}</small>
            <b>{e.titulo}</b>
          </button>
        ))}
      </div>
      {etapas.map((e, i) => (
        <div key={e.titulo} className={i === passo ? "etapa ativa" : "etapa"}>
          <div className="etapa-texto"><h3>{e.titulo}</h3><p>{e.texto}</p></div>
          {cenas[i]}
        </div>
      ))}
      <div className="acoes">
        <button type="button" className="btn btn--line avancar" onClick={() => irPara((passo + 1) % 3)}>
          {passo === 2 ? "Ver desde o começo" : "Próximo passo"}
        </button>
        {children}
      </div>
    </div>
  );
}
