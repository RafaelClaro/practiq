"use client";

import { useEffect, useRef, useState } from "react";
import { tocar } from "@/components/animacao";


// o agente de IA é o foco: abre primeiro e fica mais tempo na tela
const caminhos = [
  { id: "agente", slug: "agente-de-ia", nome: "Agente de IA e automação", resumo: "Atende seus clientes e automatiza o que se repete", dur: 10000 },
  { id: "site", slug: "site-completo", nome: "Site completo", resumo: "Seu negócio inteiro na internet", dur: 5500 },
  { id: "agenda", slug: "agenda-online", nome: "Agenda Practiq", resumo: "Um link para o cliente marcar sozinho", dur: 5500 },
];

function Previa({ id }: { id: string }) {
  if (id === "agenda")
    return (
      <div className="previa previa-agenda" aria-hidden="true">
        <div className="pa-servico"><b>Atendimento presencial</b><span>60 min</span></div>
        <div className="pa-dias">
          {["Seg 14", "Ter 15", "Qua 16", "Qui 17"].map((d) => <span key={d} className={d === "Ter 15" ? "marca" : undefined} data-t={d === "Ter 15" ? 700 : undefined}>{d}</span>)}
        </div>
        <div className="pa-horas">
          {["09:00", "10:00", "14:00", "16:00"].map((h) => <span key={h} className={h === "14:00" ? "marca" : undefined} data-t={h === "14:00" ? 1700 : undefined}>{h}</span>)}
        </div>
        <div className="pa-ok some" data-t="2700"><i>✓</i><p><b>Agendado para Maria</b><span>Terça, 15, às 14:00</span></p></div>
      </div>
    );
  if (id === "site")
    return (
      <div className="previa previa-site" aria-hidden="true">
        <div className="ps-barra"><i /><i /><i /><span>www.seusite.com.br</span></div>
        <div className="ps-menu"><b>Sua marca</b><span>Serviços</span><span>Sobre</span><span>Contato</span></div>
        <div className="ps-capa some" data-t="500"><p><b>O que você faz, explicado logo de cara</b><em>Fale comigo</em></p></div>
        <div className="ps-blocos some" data-t="1300"><p><i />Serviços</p><p><i />Quem somos</p><p><i />Onde fica</p></div>
      </div>
    );
  return (
    <div className="previa previa-conversa" aria-hidden="true">
      <div className="pc-topo"><i>ı</i><p><b>Practiq</b><span>online</span></p></div>
      <p className="dele some" data-t="300">Vocês têm horário amanhã?</p>
      <p className="meu some" data-t="1300">Tenho às 10h ou 16h. Qual prefere?</p>
      <p className="dele some" data-t="2500">16h!</p>
      <p className="meu some" data-t="3500">Marcado ✓ Te lembro na véspera.</p>
      <div className="pc-chips some" data-t="4800"><span>Atende</span><span>Agenda</span><span>Lembra</span><span>Automatiza</span></div>
    </div>
  );
}

/** Topo da versão B: os três serviços em lista, um aberto por vez. */
export default function TresCaminhos() {
  const [ativo, setAtivo] = useState(0);
  const [manual, setManual] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aberto = raiz.current!.querySelector<HTMLElement>(".caminho.aberto")!;
    const parar = tocar(aberto, manual ? caminhos[ativo].dur + 1000 : undefined);
    const t = manual ? 0 : window.setTimeout(() => setAtivo((ativo + 1) % caminhos.length), caminhos[ativo].dur);
    return () => {
      parar();
      clearTimeout(t);
    };
  }, [ativo, manual]);

  return (
    <div className="caminhos" ref={raiz}>
      {caminhos.map((c, i) => (
        <div key={c.slug} className={(i === ativo ? "caminho aberto " : "caminho ") + c.id}>
          <button type="button" aria-expanded={i === ativo} onClick={() => { setManual(true); setAtivo(i); }}>
            <b>{c.nome}</b>
            <span>{c.resumo}</span>
          </button>
          {i === ativo && (
            <>
              <Previa id={c.id} />
              <a className="ver" href={`#${c.slug}`}>Ver como funciona</a>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
