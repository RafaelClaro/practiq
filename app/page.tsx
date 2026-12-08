import { site } from "@/content/site";

const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Olá, Rafael! Vi o site da Practiq e quero saber mais."
)}`;

const conversation: { from: "cliente" | "agente"; text: string }[] = [
  { from: "cliente", text: "Oi, tem horário na quinta?" },
  { from: "agente",  text: "Tenho 14h ou 16h. Qual prefere?" },
  { from: "cliente", text: "16h" },
  { from: "agente",  text: "Agendado para quinta às 16h. Envio um lembrete na véspera." },
  { from: "cliente", text: "Posso passar para sexta?" },
  { from: "agente",  text: "Pode. Sexta tenho 10h ou 15h." },
];

function ofertaPreco(price: string | null): string {
  return price ? `A partir de ${price}` : "Valor sob consulta";
}

const faq = [
  { q: "Quanto custa?",          a: "Depende do que será automatizado. Você recebe escopo, prazo e valor antes de começar." },
  { q: "Quanto tempo leva?",     a: "O prazo varia por tipo de serviço e vem definido na proposta." },
  { q: "Posso testar antes?",    a: "Sim. A automação só entra no ar depois do seu aceite." },
  { q: "E depois de entregue?",  a: "Suporte e manutenção seguem o plano combinado na proposta." },
];

export default function Home() {
  return (
    <>
      {/* HEADER */}
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#inicio" className="site-logo">Practiq.</a>
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#como-funciona">Como funciona</a>
            {site.cases.length > 0 && <a href="#casos">Casos</a>}
            <a href="#quem-faz">Quem faz</a>
            <a href="#ofertas">Ofertas</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a href={waHref} className="btn-wa" target="_blank" rel="noopener">
            Falar no WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="inicio" aria-labelledby="hero-h1">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-label">AUTOMAÇÃO PARA QUEM VIVE DE AGENDA</span>
            <h1 id="hero-h1">
              Seu cliente atendido, agendado e confirmado no WhatsApp
            </h1>
            <p className="hero-support">
              Automação sob medida para o seu processo. Você atende, o sistema
              responde, lembra e remarca.
            </p>
            <a href={waHref} className="btn-wa btn-wa--lg" target="_blank" rel="noopener">
              Ver como funcionaria no meu negócio
            </a>
            <p className="hero-note">
              Conversa de 30 minutos · Proposta em até 24h · Você aprova antes de entrar no ar
            </p>
          </div>

          <div className="hero-chat" aria-label="Conversa de exemplo">
            <span className="chat-example-label">Conversa de exemplo</span>
            <div className="chat-window" role="list">
              {conversation.map((msg, i) => (
                <div
                  key={i}
                  role="listitem"
                  className={`chat-msg chat-msg--${msg.from}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOR */}
      <section className="sec sec--alt" aria-labelledby="h-dor">
        <div className="sec-inner">
          <span className="sec-label">O problema</span>
          <h2 id="h-dor">Onde sua agenda perde dinheiro</h2>
          <div className="dor-list">
            <div className="dor-item">
              <h3>Mensagens repetidas</h3>
              <p>Você para o que está fazendo para responder as mesmas perguntas.</p>
            </div>
            <div className="dor-item">
              <h3>Faltas</h3>
              <p>O horário fica vazio e ninguém avisou antes.</p>
            </div>
            <div className="dor-item">
              <h3>Cliente que não volta</h3>
              <p>Sem um retorno programado, o relacionamento esfria.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="sec" id="como-funciona" aria-labelledby="h-como">
        <div className="sec-inner">
          <span className="sec-label">Como funciona</span>
          <h2 id="h-como">Três passos do contato à automação no ar</h2>
          <div className="steps">
            <div className="step">
              <span className="step-tag">HOJE MESMO</span>
              <h3>Conversa de 30 minutos</h3>
              <p>Você conta como a agenda funciona hoje, por WhatsApp ou vídeo.</p>
            </div>
            <div className="step">
              <span className="step-tag">EM ATÉ 24H</span>
              <h3>Proposta clara</h3>
              <p>Escopo, prazo e valor definidos antes de começar.</p>
            </div>
            <div className="step">
              <span className="step-tag">PRAZO POR SERVIÇO</span>
              <h3>Você testa e aprova</h3>
              <p>Só entra no ar depois do seu aceite.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CASOS — só se houver */}
      {site.cases.length > 0 && (
        <section className="sec sec--alt" id="casos" aria-labelledby="h-casos">
          <div className="sec-inner">
            <span className="sec-label">Casos reais</span>
            <h2 id="h-casos">Resultados documentados</h2>
            <div className="casos-grid">
              {site.cases.map((c, i) => (
                <div key={i} className="caso-card">
                  <div className="caso-negocio">{c.business}</div>
                  <div className="caso-row">
                    <span className="caso-col-label">Antes</span>
                    <span>{c.before}</span>
                  </div>
                  <div className="caso-row">
                    <span className="caso-col-label">Depois</span>
                    <span>{c.after}</span>
                  </div>
                  <div className="caso-periodo">{c.period}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* QUEM FAZ */}
      <section className="sec sec--alt" id="quem-faz" aria-labelledby="h-quem">
        <div className="sec-inner sec-inner--narrow">
          <span className="sec-label">Quem faz</span>
          <div className="quem-wrap">
            <div className="quem-avatar" aria-hidden="true">RC</div>
            <div className="quem-copy">
              <h2 id="h-quem">Rafael Claro</h2>
              <p>
                Mais de 10 anos em tecnologia, com foco em produtos digitais e
                liderança técnica. Você fala direto com quem desenha e entrega a
                automação.
              </p>
              {site.linkedin && (
                <a
                  href={site.linkedin}
                  className="quem-linkedin"
                  target="_blank"
                  rel="noopener"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OFERTAS */}
      <section className="sec" id="ofertas" aria-labelledby="h-ofertas">
        <div className="sec-inner">
          <span className="sec-label">Ofertas</span>
          <h2 id="h-ofertas">Escolha por onde começar</h2>
          <div className="ofertas-grid">
            <div className="oferta-card">
              <span className="oferta-rotulo">Para reduzir faltas</span>
              <h3 className="oferta-nome">Confirmação e lembrete</h3>
              <p className="oferta-desc">
                Mensagem antes do horário, com opção de confirmar ou remarcar.
              </p>
              <div className="oferta-preco">{ofertaPreco(site.offers.lembrete.price)}</div>
              {site.offers.lembrete.deadline && (
                <div className="oferta-prazo">
                  Entrega em {site.offers.lembrete.deadline}
                </div>
              )}
              <a href={waHref} className="btn-oferta" target="_blank" rel="noopener">
                Pedir proposta
              </a>
            </div>

            <div className="oferta-card oferta-card--destaque">
              <span className="oferta-rotulo">Comece por aqui</span>
              <h3 className="oferta-nome">Agente de atendimento</h3>
              <p className="oferta-desc">
                Responde, agenda e confirma pelo WhatsApp, integrado à sua agenda.
              </p>
              <div className="oferta-preco">{ofertaPreco(site.offers.agente.price)}</div>
              {site.offers.agente.deadline && (
                <div className="oferta-prazo">
                  Entrega em {site.offers.agente.deadline}
                </div>
              )}
              <a href={waHref} className="btn-oferta" target="_blank" rel="noopener">
                Pedir proposta
              </a>
            </div>

            <div className="oferta-card">
              <span className="oferta-rotulo">Para quem não tem site</span>
              <h3 className="oferta-nome">Site + automação</h3>
              <p className="oferta-desc">
                Presença online com agendamento e atendimento já conectados.
              </p>
              <div className="oferta-preco">{ofertaPreco(site.offers.combo.price)}</div>
              {site.offers.combo.deadline && (
                <div className="oferta-prazo">
                  Entrega em {site.offers.combo.deadline}
                </div>
              )}
              <a href={waHref} className="btn-oferta" target="_blank" rel="noopener">
                Pedir proposta
              </a>
            </div>
          </div>
          <p className="ofertas-nota">
            Precisa só de um site, landing page ou sistema sob medida?{" "}
            <a href={waHref} target="_blank" rel="noopener">
              Fale comigo.
            </a>
          </p>
        </div>
      </section>

      {/* DÚVIDAS */}
      <section className="sec sec--alt" id="duvidas" aria-labelledby="h-duvidas">
        <div className="sec-inner sec-inner--narrow">
          <span className="sec-label">Dúvidas comuns</span>
          <h2 id="h-duvidas">Perguntas frequentes</h2>
          <div className="faq" role="list">
            {faq.map((item, i) => (
              <details key={i} className="faq-item" role="listitem">
                <summary className="faq-pergunta">{item.q}</summary>
                <p className="faq-resposta">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FECHAMENTO */}
      <section className="sec fechamento" aria-labelledby="h-fechamento">
        <div className="sec-inner sec-inner--narrow fechamento-inner">
          <h2 id="h-fechamento">Quer ver isso na sua agenda?</h2>
          <p className="fechamento-sub">
            Uma conversa direta sobre o que faz sentido automatizar primeiro.
          </p>
          <a href={waHref} className="btn-wa btn-wa--lg" target="_blank" rel="noopener">
            Falar no WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <span className="site-footer-brand">Practiq</span>
          <span className="site-footer-copy">Tecnologia prática para negócios reais</span>
          <a href="/privacidade" className="site-footer-link">
            Política de privacidade
          </a>
        </div>
      </footer>
    </>
  );
}
