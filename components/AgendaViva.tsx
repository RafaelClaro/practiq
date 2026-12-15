"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const SERVICOS = [
  { nome: "Atendimento online", duracao: "45 min" },
  { nome: "Atendimento presencial", duracao: "60 min" },
  { nome: "Retorno", duracao: "30 min" },
];
const HORARIOS = [
  { dia: "Quinta", horas: ["14h", "16h"] },
  { dia: "Sexta", horas: ["10h", "15h"] },
];

/** Topo: o cliente marca sozinho pelo link. Avança sozinho até o visitante tocar. */
export default function AgendaViva() {
  const [passo, setPasso] = useState(0);
  const [servico, setServico] = useState(SERVICOS[0].nome);
  const [marcado, setMarcado] = useState("Quinta 16h");
  const [manual, setManual] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.3 });
    io.observe(raiz.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visivel || manual) return;
    const t = window.setTimeout(() => setPasso((passo + 1) % 4), passo === 3 ? 6000 : 2600);
    return () => clearTimeout(t);
  }, [passo, manual, visivel]);

  const tocarEm = (n: number) => {
    setManual(true);
    setPasso(n);
  };

  return (
    <div className="demo" ref={raiz}>
      <div className="painel telefone">
        <div className="telefone-topo">
          <span className="status">Seu link de agendamento</span>
          <button type="button" onClick={() => { setManual(false); setPasso(0); }}>Recomeçar</button>
        </div>

        {passo === 0 && (
          <div className="tela-agenda bio">
            <i aria-hidden="true">SN</i>
            <b>Seu Negócio</b>
            <span>Atendimento com hora marcada</span>
            <button type="button" className="link-bio" onClick={() => tocarEm(1)}>Agende seu horário aqui</button>
            <small>É o link que vai na bio do seu Instagram</small>
          </div>
        )}
        {passo === 1 && (
          <div className="tela-agenda">
            <p>Escolha o serviço</p>
            {SERVICOS.map((s) => (
              <button key={s.nome} type="button" className="opcao" onClick={() => { setServico(s.nome); tocarEm(2); }}>
                <b>{s.nome}</b> <span>{s.duracao}</span>
              </button>
            ))}
          </div>
        )}
        {passo === 2 && (
          <div className="tela-agenda">
            <p>Escolha o horário</p>
            {HORARIOS.map(({ dia, horas }) => (
              <div key={dia} className="linha-horas">
                <span>{dia}</span>
                {horas.map((h) => (
                  <button key={h} type="button" className="opcao" onClick={() => { setMarcado(`${dia} ${h}`); tocarEm(3); }}>{h}</button>
                ))}
              </div>
            ))}
          </div>
        )}
        {passo === 3 && (
          <div className="tela-agenda bio" role="status">
            <i className="certo" aria-hidden="true">✓</i>
            <b>Agendado!</b>
            <span>{servico}</span>
            <span>{marcado}</span>
            <small>Sem conversa e sem espera</small>
          </div>
        )}
        <a className="testar" href={site.demoAgenda} target="_blank" rel="noopener">Testar a agenda de verdade</a>
      </div>

      <div className="painel agenda" role="group" aria-label="Agenda de exemplo">
        <div className="painel-titulo">Sua agenda</div>
        {HORARIOS.map(({ dia, horas }) => (
          <div key={dia}>
            <p className="dia">{dia}</p>
            {horas.map((h) => {
              const on = passo === 3 && marcado === `${dia} ${h}`;
              return (
                <div key={h} className={on ? "slot marcado" : "slot"}>
                  <b>{h}</b> <span>{on ? "agendado" : "livre"}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
