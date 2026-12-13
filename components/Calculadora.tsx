"use client";

import { useState } from "react";
import IconeWhatsApp from "@/components/IconeWhatsApp";
import { waLink } from "@/content/site";

const numero = (v: string) => Math.max(0, Number(v) || 0);

function Campo({ id, rotulo, passo, valor, onChange, menos, mais }: {
  id: string; rotulo: string; passo: number; valor: string; onChange: (v: string) => void; menos: string; mais: string;
}) {
  const somar = (d: number) => onChange(String(Math.max(0, numero(valor) + d)));
  return (
    <div>
      <label htmlFor={id}>{rotulo}</label>
      <div className="stepper">
        <button type="button" aria-label={menos} onClick={() => somar(-passo)}>−</button>
        <input id={id} type="number" min="0" inputMode="numeric" value={valor} onChange={(e) => onChange(e.target.value)} />
        <button type="button" aria-label={mais} onClick={() => somar(passo)}>+</button>
      </div>
    </div>
  );
}

export default function Calculadora() {
  const [faltas, setFaltas] = useState("3");
  const [valor, setValor] = useState("80");
  const total = Math.round(numero(faltas) * numero(valor) * 4.33);
  const texto = `R$ ${total.toLocaleString("pt-BR")}`;

  return (
    <div className="calc">
      <div className="calc-campos">
        <Campo id="faltas" rotulo="Horários perdidos por semana" passo={1} valor={faltas} onChange={setFaltas} menos="Diminuir horários perdidos" mais="Aumentar horários perdidos" />
        <Campo id="valor" rotulo="Valor médio do atendimento (R$)" passo={10} valor={valor} onChange={setValor} menos="Diminuir valor" mais="Aumentar valor" />
        <p className="exemplo">Os números iniciais são um exemplo. Troque pelos seus.</p>
      </div>
      <div className="calc-total">
        <p>Fica na mesa, por mês</p>
        <output className="total" aria-live="polite">{texto}</output>
        <p>Automação não zera falta nem fecha toda venda. Ela existe para esse número diminuir.</p>
        <a
          className="btn btn--green"
          data-cta="calculadora"
          target="_blank"
          rel="noopener"
          href={waLink(`Olá, Rafael! Fiz a conta no site da Practiq: perco cerca de ${texto} por mês com horários vazios. Quero conversar.`)}
        >
          <IconeWhatsApp />
          Quero reduzir esse número
        </a>
      </div>
    </div>
  );
}
