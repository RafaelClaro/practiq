/** As telas do Sua Agenda, na ordem em que o cliente passa por elas. Acesas pelos tempos em data-t. */
const servicos = [
  { nome: "Atendimento online", detalhe: "45 min · R$ 220,00" },
  { nome: "Atendimento presencial", detalhe: "60 min · R$ 250,00" },
  { nome: "Retorno", detalhe: "30 min · R$ 180,00" },
];
const dias = [14, 15, 16, 17, 18, 19];
const horas = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];

export default function CenaAgenda() {
  return (
    <div className="palco noite pontos">
      <span className="status">Assim o seu cliente marca, pelo link</span>
      <div className="app-agenda" aria-label="Demonstração: serviço, dia, horário, contato e confirmação">
        <div className="app-topo"><b>Seu Negócio</b><small>Agende seu horário online</small></div>
        <div className="app-telas">
          <div className="app-tela">
            <p className="app-rotulo">Escolha o serviço</p>
            {servicos.map((s, i) => (
              <div key={s.nome} className={i === 0 ? "app-servico toque" : "app-servico"} data-t={i === 0 ? 1100 : undefined}>
                <b>{s.nome}</b><small>{s.detalhe}</small>
              </div>
            ))}
          </div>

          <div className="app-tela depois" data-t="1900">
            <p className="app-rotulo">Escolha uma data</p>
            <div className="app-calendario">
              <b>Dezembro 2026</b>
              {["S", "T", "Q", "Q", "S", "S"].map((d, i) => <small key={i}>{d}</small>)}
              {dias.map((d) => <span key={d} className={d === 15 ? "toque" : undefined} data-t={d === 15 ? 2800 : undefined}>{d}</span>)}
            </div>
            <p className="app-rotulo">Horários disponíveis</p>
            <div className="app-horas some" data-t="3200">
              {horas.map((h) => <span key={h} className={h === "14:00" ? "toque" : undefined} data-t={h === "14:00" ? 4000 : undefined}>{h}</span>)}
            </div>
            <span className="app-botao toque" data-t="4600">Próximo →</span>
          </div>

          <div className="app-tela depois" data-t="5200">
            <div className="app-resumo"><b>Atendimento online</b><small>Terça, 15 de dezembro às 14:00</small></div>
            <p className="app-rotulo">Nome completo</p>
            <div className="app-campo"><span className="digita" data-t="5600">Maria da Silva</span></div>
            <p className="app-rotulo">WhatsApp</p>
            <div className="app-campo"><span className="digita" data-t="6500">(11) 90000-0000</span></div>
            <span className="app-botao toque" data-t="7600">Agendar agora</span>
          </div>

          <div className="app-tela depois fim" data-t="8200">
            <i aria-hidden="true">✓</i>
            <b>Agendamento confirmado!</b>
            <small>Atendimento online, terça, 15 de dezembro</small>
            <strong>14:00</strong>
            <span className="app-botao">Google Calendar</span>
            <span className="app-botao claro">Apple Calendar / Outlook</span>
          </div>
        </div>
      </div>
    </div>
  );
}
