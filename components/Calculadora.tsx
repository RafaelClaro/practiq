"use client";

import { useState } from "react";
import { waLink } from "@/content/site";

export default function Calculadora() {
  const [faltas, setFaltas] = useState("3");
  const [valor, setValor] = useState("80");
  const total = Math.round(
    Math.max(0, Number(faltas) || 0) * Math.max(0, Number(valor) || 0) * 4.33
  );
  const texto = `R$ ${total.toLocaleString("pt-BR")}`;

  return (
    <div className="row">
      <div className="card card--form">
        <label>
          Horários perdidos por semana
          <input type="number" min="0" inputMode="numeric" value={faltas} onChange={(e) => setFaltas(e.target.value)} />
        </label>
        <label>
          Valor médio do atendimento (R$)
          <input type="number" min="0" inputMode="numeric" value={valor} onChange={(e) => setValor(e.target.value)} />
        </label>
        <p className="card-hint">Os números iniciais são um exemplo. Troque pelos seus.</p>
      </div>
      <div className="card card--result">
        <span className="k">Fica na mesa, por mês</span>
        <output className="total" aria-live="polite">{texto}</output>
        <p>Automação não zera falta nem fecha toda venda. Ela existe para esse número diminuir.</p>
        <a
          className="btn"
          data-cta="calculadora"
          target="_blank"
          rel="noopener"
          href={waLink(`Olá, Rafael! Fiz a conta no site da Practiq: perco cerca de ${texto} por mês com horários vazios. Quero conversar.`)}
        >
          Quero reduzir esse número
        </a>
      </div>
    </div>
  );
}
