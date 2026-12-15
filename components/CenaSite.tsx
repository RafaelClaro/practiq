/** Uma visita a um site institucional, em quatro tipos de negócio. O agente de IA é um opcional que se liga. */
export const tiposDeSite = {
  empresa: { aba: "Empresa", nome: "Sua empresa", frase: "Soluções para o dia a dia", menu: ["Início", "Serviços", "Sobre", "Contato"], acao: "Pedir orçamento", oferta: "Precisa de um orçamento? Me conta o que você procura.", resposta: "Quero sim!", resultado: "Pedido de orçamento recebido" },
  restaurante: { aba: "Restaurante", nome: "Seu restaurante", frase: "Cozinha feita na casa", menu: ["Início", "Cardápio", "Reservas", "Contato"], acao: "Reservar mesa", oferta: "Quer reservar uma mesa? Tenho às 20h.", resposta: "Pode marcar!", resultado: "Mesa reservada, 20h" },
  loja: { aba: "Loja", nome: "Sua loja", frase: "Novidades toda semana", menu: ["Início", "Produtos", "Ofertas", "Contato"], acao: "Ver produtos", oferta: "Procurando um presente? Posso sugerir.", resposta: "Pode sim!", resultado: "Sugestões enviadas" },
  portfolio: { aba: "Portfólio", nome: "Seu nome", frase: "Trabalhos e projetos", menu: ["Início", "Projetos", "Sobre", "Contato"], acao: "Falar comigo", oferta: "Tem um projeto? Posso marcar uma conversa.", resposta: "Pode marcar!", resultado: "Conversa agendada" },
};
export type TipoDeSite = keyof typeof tiposDeSite;
export const ordemDosTipos = Object.keys(tiposDeSite) as TipoDeSite[];

function Miolo({ tipo }: { tipo: TipoDeSite }) {
  if (tipo === "restaurante")
    return (
      <div className="miolo m-cardapio some" data-t="3300">
        {["Entradas", "Pratos da casa", "Sobremesas"].map((c) => <p key={c}><b>{c}</b><i /></p>)}
      </div>
    );
  if (tipo === "loja")
    return (
      <div className="miolo m-produtos some" data-t="3300">
        {[0, 1, 2].map((i) => <p key={i}><em /><i /></p>)}
      </div>
    );
  if (tipo === "portfolio")
    return (
      <div className="miolo m-galeria some" data-t="3300">
        {[0, 1, 2, 3, 4].map((i) => <em key={i} />)}
      </div>
    );
  return (
    <div className="miolo m-lista some" data-t="3300">
      {["Consultoria", "Projetos", "Suporte"].map((s) => <p key={s}><em /><b>{s}</b><i /></p>)}
    </div>
  );
}

export default function CenaSite({ tipo, escolher, agente, ligarAgente }: { tipo: TipoDeSite; escolher: (t: TipoDeSite) => void; agente: boolean; ligarAgente: () => void }) {
  const d = tiposDeSite[tipo];
  return (
    <div className="palco noite pontos">
      <span className="status">Qualquer negócio, um site com a sua cara</span>
      <div className="ramos" role="group" aria-label="Ver exemplo por tipo de site">
        {ordemDosTipos.map((t) => (
          <button key={t} type="button" aria-pressed={t === tipo} onClick={() => escolher(t)}>{tiposDeSite[t].aba}</button>
        ))}
        <button type="button" className="opcional" aria-pressed={agente} onClick={ligarAgente}>+ Agente de IA</button>
      </div>
      <div className="vitrine-site" data-ramo={tipo}>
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
            <div className="menu-site">{d.menu.map((m) => <span key={m}>{m}</span>)}</div>
            <div className="capa-site"><b>{d.nome}</b><small>{d.frase}</small></div>
            <Miolo key={tipo} tipo={tipo} />
            {agente ? (
              <div key={`agente-${tipo}`} className="agente-site some" data-t="4300">
                <p className="topo-agente">Practiq</p>
                <p className="fala meu some" data-t="4900">{d.oferta}</p>
                <p className="fala dele some" data-t="6500">{d.resposta}</p>
                <p className="marcou some" data-t="7700">{d.resultado}</p>
              </div>
            ) : (
              <div key={`rodape-${tipo}`} className="rodape-site some" data-t="4500">
                <span className="contato-site toque" data-t="6200">{d.acao}</span>
                <small>Endereço, horários e redes</small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
