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
            <h1 id="hero-h1">Seu cliente atendido, agendado e confirmado no WhatsApp</h1>
            <p className="hero-support">
              Automação sob medida para o seu processo. Você atende, o sistema responde, lembra e remarca.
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
    </>
  );
}
