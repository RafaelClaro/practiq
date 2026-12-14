"use client";

import { useEffect, useRef, useState } from "react";
import { calmo } from "@/components/animacao";

const HORARIOS = [
  { dia: "Quinta", horas: ["14h", "16h"] },
  { dia: "Sexta", horas: ["10h", "15h"] },
];

/** Conversa de exemplo no topo: acontece sozinha, e o visitante pode responder no lugar do cliente. */
export default function ConversaViva() {
  const rolo = useRef<HTMLDivElement>(null);
  const escolhas = useRef<HTMLDivElement>(null);
  const estado = useRef<HTMLSpanElement>(null);
  const recomecar = useRef<() => void>(() => {});
  const [marcado, setMarcado] = useState<string | null>(null);

  useEffect(() => {
    const lista = rolo.current!;
    const opcoesEl = escolhas.current!;
    const status = estado.current!;
    let timers: number[] = [];
    let vez = 0;
    let mexeu = false;

    const depois = (ms: number, fn: () => void) => {
      const v = vez;
      timers.push(window.setTimeout(() => v === vez && fn(), ms));
    };
    const balao = (de: "cliente" | "agente", texto: string) => {
      const d = document.createElement("div");
      d.className = `msg ${de}`;
      d.textContent = texto;
      lista.appendChild(d);
      lista.scrollTo({ top: lista.scrollHeight, behavior: calmo() ? "auto" : "smooth" });
    };
    const agente = (texto: string, seguir?: () => void) => {
      const t = document.createElement("div");
      t.className = "digitando";
      t.append(...[0, 1, 2].map(() => document.createElement("i")));
      depois(500, () => {
        lista.appendChild(t);
        lista.scrollTop = lista.scrollHeight;
        status.textContent = "digitando...";
      });
      depois(500 + Math.min(2200, 500 + texto.length * 18), () => {
        t.remove();
        status.textContent = "online agora";
        balao("agente", texto);
        if (seguir) depois(900, seguir);
      });
    };
    // se ninguém tocar, a conversa segue com a primeira opção
    const escolher = (opcoes: string[], seguir: (r: string) => void) => {
      let feito = false;
      const vai = (texto: string) => {
        if (feito) return;
        feito = true;
        opcoesEl.replaceChildren();
        balao("cliente", texto);
        seguir(texto);
      };
      const dica = document.createElement("small");
      dica.textContent = "Responda como se fosse o cliente:";
      const botoes = opcoes.map((o) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = o;
        b.onclick = () => {
          mexeu = true;
          vai(o);
        };
        return b;
      });
      opcoesEl.replaceChildren(dica, ...botoes);
      depois(mexeu ? 6000 : 3200, () => vai(opcoes[0]));
    };

    const fim = () => {
      if (!mexeu) depois(7000, conversa);
    };
    function conversa() {
      vez++;
      timers.forEach(clearTimeout);
      timers = [];
      lista.replaceChildren();
      opcoesEl.replaceChildren();
      setMarcado(null);
      depois(600, () => {
        balao("cliente", "Oi, boa tarde! Consegue me encaixar na quinta? 🙏");
        agente("Boa tarde! Aqui é o Agente Practiq. Consigo sim: quinta tenho 14h ou 16h. Qual fica melhor pra você?", () =>
          escolher(["16h, saio do trabalho 15h30", "14h é perfeito"], (r) => {
            const h = r.startsWith("14") ? "14h" : "16h";
            setMarcado(`Quinta ${h}`);
            agente(`Marcado, quinta às ${h}. Na quarta eu te mando um lembrete, pra não correr o risco de esquecer 😉`, () =>
              escolher(["Ai, surgiu uma reunião 😕 dá pra ser sexta?", "Fechado, obrigada!"], (r2) => {
                if (r2.startsWith("Fechado")) return agente("Eu que agradeço. Até quinta! 👋", fim);
                agente("Sem problema, acontece. Na sexta tenho 10h ou 15h.", () =>
                  escolher(["15h me salva!", "Pode ser 10h"], (r3) => {
                    const n = r3.startsWith("15") ? "15h" : "10h";
                    setMarcado(`Sexta ${n}`);
                    agente(`Prontinho: sexta às ${n}. A quinta eu já liberei pra outra pessoa. Até lá!`, fim);
                  })
                );
              })
            );
          })
        );
      });
    }

    recomecar.current = () => {
      mexeu = false;
      conversa();
    };
    // no celular a conversa fica abaixo da dobra: só começa quando aparece na tela
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      conversa();
    }, { threshold: 0.3 });
    io.observe(lista);
    return () => {
      io.disconnect();
      vez++;
      timers.forEach(clearTimeout);
      lista.replaceChildren();
      opcoesEl.replaceChildren();
    };
  }, []);

  return (
    <div className="demo" id="vivo">
      <div className="painel conversa">
        <div className="contato">
          <i className="avatar-marca" aria-hidden="true"><em className="pingo">ı</em></i>
          <div>
            <b>Agente Practiq</b>
            <span ref={estado}>online agora</span>
          </div>
          <button type="button" onClick={() => recomecar.current()}>Recomeçar</button>
        </div>
        <div className="rolo" ref={rolo} aria-live="polite" />
        <div className="escolhas" ref={escolhas} />
      </div>
      <div className="painel agenda" role="group" aria-label="Agenda de exemplo">
        <div className="painel-titulo">Sua agenda</div>
        {HORARIOS.map(({ dia, horas }) => (
          <div key={dia}>
            <p className="dia">{dia}</p>
            {horas.map((h) => {
              const on = marcado === `${dia} ${h}`;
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
