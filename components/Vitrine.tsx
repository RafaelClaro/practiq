"use client";

import { useEffect, useRef, useState } from "react";
import { calmo, tocar } from "@/components/animacao";
import IconeWhatsApp from "@/components/IconeWhatsApp";
import { site, waLink } from "@/content/site";

const servicos = [
  { id: "agente", cta: "oferta_agente", slug: "agente-de-atendimento", aba: "Atendimento", dor: "“Não dou conta de responder”", nome: "Agente de atendimento", texto: "Responde, agenda e confirma pelo WhatsApp, integrado à sua agenda.", botao: "Pedir proposta do agente", mensagem: "Olá, Rafael! Não dou conta de responder. Quero uma proposta do agente de atendimento.", fluxo: [["Responde", 1400], ["Marca", 4200], ["Reconhece a exceção", 4200], ["Chama você", 5600]] },
  { id: "lembrete", cta: "oferta_lembrete", slug: "confirmacao-e-lembrete", aba: "Lembrete", dor: "“Meus clientes faltam”", nome: "Confirmação e lembrete", texto: "Mensagem antes do horário, com opção de confirmar ou remarcar.", botao: "Pedir proposta de lembrete", mensagem: "Olá, Rafael! Meus clientes faltam. Quero uma proposta de confirmação e lembrete.", fluxo: [["Lembra", 300], ["Cliente responde", 1500], ["Libera o horário", 3500], ["Avisa você", 5600]] },
  { id: "combo", cta: "oferta_site", slug: "site-com-automacao", aba: "Site", dor: "“Não me encontram”", nome: "Site + automação", texto: "Um site feito sob medida pro seu negócio, com o Agente Practiq atendendo e agendando por ele.", botao: "Pedir proposta de site", mensagem: "Olá, Rafael! Quero uma proposta de site + automação.", fluxo: [["Digita o endereço", 400], ["Escolhe o serviço", 3800], ["Agente conversa", 5300], ["Horário marcado", 7900]] },
] as const;

const ramos = {
  salao: { aba: "Salão", nome: "Seu salão", frase: "Cor e corte no seu tempo", servicos: ["Corte", "Coloração", "Escova"], escolhido: 1, oferta: "Vi que você quer coloração. Tenho sábado às 11h, marco?", marcado: "Agendado: coloração, sábado 11h" },
  clinica: { aba: "Clínica", nome: "Sua clínica", frase: "Consultas com hora marcada", servicos: ["Consulta", "Retorno", "Exames"], escolhido: 0, oferta: "Quer uma consulta? Tenho quinta às 15h, reservo?", marcado: "Agendado: consulta, quinta 15h" },
  estudio: { aba: "Estúdio", nome: "Seu estúdio", frase: "Aulas em turmas pequenas", servicos: ["Pilates", "Funcional", "Alongar"], escolhido: 0, oferta: "Curtiu o Pilates? Tem aula experimental terça às 19h, reservo?", marcado: "Agendado: experimental, terça 19h" },
};
type Ramo = keyof typeof ramos;
const ordem = Object.keys(ramos) as Ramo[];

const lembretes = [
  ["09h", "Marina, corte", 1500, "ok", "Confirmou"],
  ["10h30", "Carlos, barba", 2500, "ok", "Confirmou"],
  ["14h", "Júlia, coloração", 3500, "troca", "Remarcou para sexta"],
  ["16h", "Renato, corte", 4500, "alerta", "Sem resposta"],
] as const;

function CenaAtendimento() {
  return (
    <div className="palco noite pontos">
      <span className="status">Fora do expediente, 22h47</span>
      <div className="msg cliente some" data-t="300">Oi, desculpa a hora! Vocês abrem sábado?</div>
      <div className="msg agente some" data-t="1400">Imagina! Sou o Agente Practiq. Abrimos sim, e tenho 9h ou 11h.</div>
      <div className="msg cliente some" data-t="2900">11h. Consigo levar minha filha pra cortar junto?</div>
      <div className="msg agente some" data-t="4200">Seu horário das 11h está guardado. O da sua filha eu vou confirmar com a Ana, tá?</div>
      <div className="aviso some" data-t="5600">
        <b>Precisa de você</b>
        <span>Encaixe no sábado, 11h: mãe e filha</span>
        <em>Responder</em>
      </div>
    </div>
  );
}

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

/** Uma visita completa: endereço digitado, site aberto, serviço escolhido e horário marcado pelo agente. */
function CenaSite({ ramo, escolher }: { ramo: Ramo; escolher: (r: Ramo) => void }) {
  const d = ramos[ramo];
  return (
    <div className="palco noite pontos">
      <span className="status">Um site com a sua cara, e o Agente Practiq dentro</span>
      <div className="ramos" role="group" aria-label="Ver exemplo por ramo">
        {ordem.map((r) => (
          <button key={r} type="button" aria-pressed={r === ramo} onClick={() => escolher(r)}>{ramos[r].aba}</button>
        ))}
      </div>
      <div className="vitrine-site" data-ramo={ramo}>
        <div className="endereco">
          <i /><i /><i />
          <span className="url"><b data-t="400">www.seusite.com.br</b></span>
          <em className="carga" data-t="2100" />
        </div>
        <div className="tela">
          <div className="nova-aba" aria-hidden="true">
            <p>Digite um endereço</p>
          </div>
          <div className="site-aberto" data-t="2700">
            <div className="capa-site"><b>{d.nome}</b><small>{d.frase}</small></div>
            <div className="servicos-site">
              {d.servicos.map((s, i) =>
                i === d.escolhido ? <span key={`${ramo}-${s}`} className="toque" data-t="3800">{s}</span> : <span key={`${ramo}-${s}`}>{s}</span>
              )}
            </div>
            <div className="agente-site some" data-t="4800">
              <p className="topo-agente">Agente Practiq</p>
              <p className="fala meu some" data-t="5300">{d.oferta}</p>
              <p className="fala dele some" data-t="6900">Pode marcar!</p>
              <p className="marcou some" data-t="7900">{d.marcado}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Vitrine() {
  const [atual, setAtual] = useState(0);
  const [ramo, setRamo] = useState<Ramo>("salao");
  const ramoManual = useRef(false);
  const cartoes = useRef<(HTMLElement | null)[]>([]);
  const toque = useRef(0);
  const ir = (n: number) => setAtual((n + 3) % 3);

  useEffect(() => {
    cartoes.current.forEach((c, i) => {
      if (i !== atual) c?.querySelectorAll("[data-t]").forEach((e) => e.classList.add("on"));
    });
    const ativo = cartoes.current[atual];
    // o cartão do site troca de ramo a cada volta, até o visitante escolher um
    if (!ativo || atual === 2) return;
    return tocar(ativo, 7800);
  }, [atual]);

  useEffect(() => {
    const cartao = cartoes.current[2];
    if (atual !== 2 || !cartao) return;
    const parar = tocar(cartao);
    const giro = calmo()
      ? 0
      : window.setInterval(() => {
          if (ramoManual.current) tocar(cartao);
          else setRamo((r) => ordem[(ordem.indexOf(r) + 1) % ordem.length]);
        }, 11500);
    return () => {
      parar();
      clearInterval(giro);
    };
  }, [atual, ramo]);

  const escolherRamo = (r: Ramo) => {
    ramoManual.current = true;
    setRamo(r);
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
              className="cartao"
              data-pos={pos}
              aria-label={s.nome}
              ref={(el) => { cartoes.current[i] = el; }}
              onClick={() => { if (i !== atual) ir(i); }}
            >
              {s.id === "agente" && <CenaAtendimento />}
              {s.id === "lembrete" && <CenaLembrete />}
              {s.id === "combo" && <CenaSite ramo={ramo} escolher={escolherRamo} />}
              <p className="dor">{s.dor}</p>
              <h3>{s.nome}</h3>
              <p className="desc">{s.texto}</p>
              {price && <p className="desc"><strong>A partir de {price}</strong></p>}
              {deadline && <p className="desc">Entrega em {deadline}</p>}
              <div className="fluxo">{s.fluxo.map(([nome, t]) => <span key={nome} data-t={t}>{nome}</span>)}</div>
              <a className="btn btn--green" data-cta={s.cta} href={waLink(s.mensagem)} target="_blank" rel="noopener" tabIndex={pos === 0 ? 0 : -1}>
                <IconeWhatsApp />
                {s.botao}
              </a>
            </article>
          );
        })}
      </div>
    </>
  );
}
