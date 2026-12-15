"use client";

import { useEffect, useRef, useState } from "react";
import { tocar } from "@/components/animacao";
import CenaAgenda from "@/components/CenaAgenda";
import CenaSite, { ordemDosTipos, type TipoDeSite } from "@/components/CenaSite";
import ConversaViva from "@/components/ConversaViva";
import IconeWhatsApp from "@/components/IconeWhatsApp";
import { site, waLink } from "@/content/site";

const servicos = [
  { id: "agente", cta: "oferta_agente", slug: "agente-de-ia", aba: "Agente de IA", dor: "“Não dou conta de responder”", nome: "Agente de IA para atendimento e automação", texto: "Atende seus clientes, agenda, lembra e automatiza outras tarefas do seu dia, no WhatsApp ou em outros canais, chamando você quando precisa de gente.", botao: "Pedir proposta do agente", mensagem: "Olá, Rafael! Quero uma proposta de agente de IA e automação para o meu negócio.", fluxo: [["Atende", 0], ["Agenda", 0], ["Lembra", 0], ["Outras automações", 0]] },
  { id: "site", cta: "oferta_site", slug: "site-completo", aba: "Site", dor: "“Não me encontram”", nome: "Site completo", texto: "Site institucional sob medida, com seus serviços, sua história, onde fica e como falar com você. Agente de IA, se quiser.", botao: "Pedir proposta de site", mensagem: "Olá, Rafael! Quero uma proposta de site completo.", fluxo: [["Digita o endereço", 400], ["Conhece você", 2700], ["Vê o que oferece", 3300], ["Entra em contato", 6200]] },
  { id: "agenda", cta: "oferta_agenda", slug: "agenda-online", aba: "Agenda", dor: "“Marcar horário comigo dá trabalho”", nome: "Agenda Practiq", texto: "Um link pro seu Instagram: o cliente escolhe serviço, dia e horário sozinho. Não precisa de WhatsApp nem de IA.", botao: "Quero a minha agenda", mensagem: "Olá, Rafael! Quero a Agenda Practiq para o meu negócio.", fluxo: [["Escolhe o serviço", 1100], ["Dia e horário", 2800], ["Informa o contato", 5600], ["Confirmado", 8200]] },
] as const;

const lembretes = [
  ["09h", "Marina, corte", 1500, "ok", "Confirmou"],
  ["10h30", "Carlos, barba", 2500, "ok", "Confirmou"],
  ["14h", "Júlia, coloração", 3500, "troca", "Remarcou para sexta"],
  ["16h", "Renato, corte", 4500, "alerta", "Sem resposta"],
] as const;

function CenaLembrete() {
  return (
    <div className="palco noite pontos">
      <span className="status">Véspera, 18h: lembretes da agenda de amanhã</span>
      <ul className="lista">
        {lembretes.map(([hora, nome, t, cls, final]) => (
          <li key={hora}>
            <time>{hora}</time>
            <span>{nome}</span>
            <mark className={cls} data-t={t}><i>Lembrete enviado</i><i>{final}</i></mark>
          </li>
        ))}
      </ul>
      <div className="resultado some" data-t="5600">
        <p><b>14h voltou a ficar livre</b> Você ainda tem um dia para preencher.</p>
        <p><b>16h pede atenção</b> Vale uma ligação antes de amanhã.</p>
      </div>
    </div>
  );
}

export default function Vitrine() {
  const [atual, setAtual] = useState(0);
  const [tipo, setTipo] = useState<TipoDeSite>("empresa");
  const [agente, setAgente] = useState(false);
  const [modo, setModo] = useState<"atendimento" | "lembretes">("atendimento");
  const tipoManual = useRef(false);
  const cartoes = useRef<(HTMLElement | null)[]>([]);
  const toque = useRef(0);
  const ir = (n: number) => setAtual((n + 3) % 3);

  // link próprio de cada serviço (/#agenda-online, /#site-completo, /#agente-de-ia) abre o cartão certo
  useEffect(() => {
    const peloLink = () => {
      const i = servicos.findIndex((s) => `#${s.slug}` === location.hash);
      if (i >= 0) setAtual(i);
    };
    const inicio = requestAnimationFrame(peloLink);
    addEventListener("hashchange", peloLink);
    return () => {
      cancelAnimationFrame(inicio);
      removeEventListener("hashchange", peloLink);
    };
  }, []);

  useEffect(() => {
    cartoes.current.forEach((c, i) => {
      if (i !== atual) c?.querySelectorAll("[data-t]").forEach((e) => e.classList.add("on"));
    });
    const ativo = cartoes.current[atual];
    // o site tem o próprio relógio, abaixo
    if (!ativo || atual === 1) return;
    return tocar(ativo, servicos[atual].id === "agenda" ? 11500 : 7800);
  }, [atual, modo]);

  useEffect(() => {
    const cartao = cartoes.current[1];
    if (atual !== 1 || !cartao) return;
    const parar = tocar(cartao);
    const giro = window.setInterval(() => {
      if (tipoManual.current) tocar(cartao);
      else setTipo((t) => ordemDosTipos[(ordemDosTipos.indexOf(t) + 1) % ordemDosTipos.length]);
    }, 11500);
    return () => {
      parar();
      clearInterval(giro);
    };
  }, [atual, tipo, agente]);

  const escolherTipo = (t: TipoDeSite) => {
    tipoManual.current = true;
    setTipo(t);
  };

  return (
    <>
      <div className="controles">
        <div className="abas" role="group" aria-label="Escolher serviço">
          {servicos.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === atual} onClick={() => ir(i)}>{s.aba}</button>
          ))}
        </div>
        <div className="setas">
          <button type="button" aria-label="Serviço anterior" onClick={() => ir(atual - 1)}>‹</button>
          <button type="button" aria-label="Próximo serviço" onClick={() => ir(atual + 1)}>›</button>
        </div>
      </div>
      <div
        className="carrossel"
        onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - toque.current;
          if (Math.abs(d) > 45) ir(atual + (d < 0 ? 1 : -1));
        }}
      >
        {servicos.map((s, i) => {
          let pos = i - atual;
          if (pos > 1) pos -= 3;
          if (pos < -1) pos += 3;
          const { price, deadline } = site.offers[s.id];
          return (
            <article
              key={s.id}
              id={s.slug}
              data-id={s.id}
              className="cartao"
              data-pos={pos}
              aria-label={s.nome}
              ref={(el) => { cartoes.current[i] = el; }}
              onClick={() => { if (i !== atual) ir(i); }}
            >
              <div className="dentro" inert={pos !== 0}>
                {s.id === "agenda" && <CenaAgenda />}
                {s.id === "site" && <CenaSite tipo={tipo} escolher={escolherTipo} agente={agente} ligarAgente={() => setAgente(!agente)} />}
                {s.id === "agente" && (
                  <>
                    <div className="modos" role="group" aria-label="Exemplo do agente">
                      <button type="button" aria-pressed={modo === "atendimento"} onClick={() => setModo("atendimento")}>Atendimento</button>
                      <button type="button" aria-pressed={modo === "lembretes"} onClick={() => setModo("lembretes")}>Lembretes</button>
                    </div>
                    {modo === "atendimento" ? <ConversaViva ativa={i === atual} /> : <CenaLembrete />}
                  </>
                )}
                <p className="dor">{s.dor}</p>
                <h3>{s.nome}</h3>
                <p className="desc">{s.texto}</p>
                {price && <p className="desc"><strong>A partir de {price}</strong></p>}
                {deadline && <p className="desc">Entrega em {deadline}</p>}
                <div className="fluxo">{s.fluxo.map(([nome, t]) => <span key={nome} data-t={t}>{nome}</span>)}</div>
                <div className="botoes">
                  <a className="btn btn--green" data-cta={s.cta} href={waLink(s.mensagem)} target="_blank" rel="noopener">
                    <IconeWhatsApp />
                    {s.botao}
                  </a>
                  {s.id === "agenda" && <a className="btn btn--line" href={site.demoAgenda} target="_blank" rel="noopener">Testar agora</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
