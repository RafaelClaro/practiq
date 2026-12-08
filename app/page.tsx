import BarraWhatsApp from "@/components/BarraWhatsApp";
import Calculadora from "@/components/Calculadora";
import { site, waLink } from "@/content/site";

const conversa = [
  { de: "cliente", texto: "Oi, tem horário na quinta?" },
  { de: "agente", texto: "Tenho 14h ou 16h. Qual prefere?" },
  { de: "cliente", texto: "16h" },
  { de: "agente", texto: "Agendado para quinta às 16h. Envio um lembrete na véspera." },
  { de: "cliente", texto: "Posso passar para sexta?" },
  { de: "agente", texto: "Pode. Sexta tenho 10h ou 15h." },
];

const cenas = [
  { hora: "10h12", titulo: "“Tem horário hoje?”", texto: "Você está no meio de um atendimento. Responde 40 minutos depois. A pessoa já marcou em outro lugar." },
  { hora: "15h00", titulo: "O cliente não apareceu", texto: "Ninguém avisou. A hora estava reservada, você recusou outra pessoa e agora não dá para vender de novo." },
  { hora: "22h47", titulo: "Você ainda respondendo", texto: "Preço, endereço, horário. As mesmas perguntas, no tempo que era para ser seu." },
];

const divisao = [
  { titulo: "O sistema faz", itens: ["Responde o que se repete", "Mostra horários livres e marca", "Lembra na véspera", "Remarca quando o cliente pede"] },
  { titulo: "Você decide", itens: ["Preços, horários e regras", "O tom das mensagens", "Encaixes e exceções", "Quando entrar na conversa"] },
];

const passos = [
  { quando: "1 · Hoje mesmo", titulo: "Conversa de 30 minutos", texto: "Você conta como a agenda funciona hoje, por WhatsApp ou vídeo." },
  { quando: "2 · Em até 24h", titulo: "Proposta clara", texto: "Escopo, prazo e valor definidos antes de começar." },
  { quando: "3 · Prazo por serviço", titulo: "Você testa e aprova", texto: "Só entra no ar depois do seu aceite." },
];

const ofertas = [
  { id: "lembrete", destaque: false, rotulo: "“Meus clientes faltam”", nome: "Confirmação e lembrete", texto: "Mensagem antes do horário, com opção de confirmar ou remarcar.", mensagem: "Olá, Rafael! Meus clientes faltam. Quero uma proposta de confirmação e lembrete." },
  { id: "agente", destaque: true, rotulo: "“Não dou conta de responder”", nome: "Agente de atendimento", texto: "Responde, agenda e confirma pelo WhatsApp, integrado à sua agenda.", mensagem: "Olá, Rafael! Não dou conta de responder. Quero uma proposta do agente de atendimento." },
  { id: "combo", destaque: false, rotulo: "“Não me encontram”", nome: "Site + automação", texto: "Presença online com agendamento e atendimento já conectados.", mensagem: "Olá, Rafael! Quero uma proposta de site + automação." },
] as const;

const ctaOferta = { lembrete: "oferta_lembrete", agente: "oferta_agente", combo: "oferta_site" };

const duvidas = [
  { p: "Por que não usar um app de agendamento pronto?", r: "Se um app pronto resolve o seu caso, use o app. A Practiq faz sentido quando seu cliente insiste no WhatsApp ou quando suas regras não cabem no app. Isso fica claro na primeira conversa." },
  { p: "Meu cliente vai sentir que está falando com um robô?", r: "Ele deve saber que é um atendimento automático. O que dá para cuidar é o tom, as respostas curtas e a saída fácil para falar com você." },
  { p: "E quando o sistema não souber responder?", r: "Ele não inventa: passa a conversa para você." },
  { p: "Quanto custa?", r: "Depende do que será automatizado. Você recebe escopo, prazo e valor antes de começar." },
  { p: "Quanto tempo leva?", r: "O prazo varia por tipo de serviço e vem definido na proposta." },
  { p: "Posso testar antes?", r: "Sim. A automação só entra no ar depois do seu aceite." },
  { p: "E depois de entregue?", r: "Suporte e manutenção seguem o plano combinado na proposta." },
];

function Titulo({ rotulo, id, children }: { rotulo: string; id: string; children: React.ReactNode }) {
  return (
    <div className="titulo">
      <span className="k">{rotulo}</span>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

function Cta({ origem, mensagem, className = "btn", children }: { origem: string; mensagem: string; className?: string; children: React.ReactNode }) {
  return (
    <a className={className} data-cta={origem} href={waLink(mensagem)} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="wrap header-inner">
          <a href="#inicio" className="logo">Practiq<span>.</span></a>
          <nav className="nav" aria-label="Navegação principal">
            <a href="#como-funciona">Como funciona</a>
            {site.cases.length > 0 && <a href="#casos">Casos</a>}
            <a href="#quem-faz">Quem faz</a>
            <a href="#ofertas">Ofertas</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <Cta origem="topo" mensagem="Olá, Rafael! Vi o site da Practiq e quero saber mais.">Falar no WhatsApp</Cta>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="h-hero">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="k">Para salões, clínicas, estúdios e quem vive de hora marcada</span>
              <h1 id="h-hero">Mensagem sem resposta vira horário vazio</h1>
              <p>Enquanto você está com um cliente, outro está tentando marcar. A Practiq faz seu WhatsApp responder, agendar e confirmar, e chama você quando o assunto precisa de gente.</p>
              <Cta origem="hero" className="btn btn--lg" mensagem="Olá, Rafael! Quero ver como a Practiq funcionaria no meu negócio. Meu ramo é: ">Quero ver isso no meu negócio</Cta>
              <span className="nota">30 minutos de conversa, sem compromisso · Proposta em até 24h · Nada entra no ar sem seu aceite</span>
            </div>
            <div className="chat">
              <span className="chat-rotulo">Conversa de exemplo</span>
              {conversa.map((m) => (
                <div key={m.texto} className={`msg msg--${m.de}`}>{m.texto}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec--alt" aria-labelledby="h-dia">
          <div className="wrap sec-inner">
            <Titulo rotulo="Um dia comum" id="h-dia">Você não perde o cliente por atender mal. Perde porque estava atendendo.</Titulo>
            <div className="row">
              {cenas.map((c) => (
                <div key={c.hora} className="card"><span className="k">{c.hora}</span><h3>{c.titulo}</h3><p>{c.texto}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="custo" aria-labelledby="h-custo">
          <div className="wrap sec-inner">
            <Titulo rotulo="Faça a conta" id="h-custo">Quanto isso custa por mês?</Titulo>
            <Calculadora />
          </div>
        </section>

        <section className="sec sec--alt" aria-labelledby="h-muda">
          <div className="wrap sec-inner">
            <Titulo rotulo="O que muda" id="h-muda">Seu trabalho continua sendo seu. A repetição, não.</Titulo>
            <div className="row">
              {divisao.map((d) => (
                <div key={d.titulo} className="card">
                  <span className="k">{d.titulo}</span>
                  <ul>{d.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="como-funciona" aria-labelledby="h-como">
          <div className="wrap sec-inner">
            <Titulo rotulo="Processo" id="h-como">Como funciona</Titulo>
            <div className="row">
              {passos.map((p) => (
                <div key={p.titulo} className="card"><span className="k">{p.quando}</span><h3>{p.titulo}</h3><p>{p.texto}</p></div>
              ))}
            </div>
          </div>
        </section>

        {site.cases.length > 0 && (
          <section className="sec sec--alt" id="casos" aria-labelledby="h-casos">
            <div className="wrap sec-inner">
              <Titulo rotulo="Casos reais" id="h-casos">Resultados documentados</Titulo>
              <div className="row">
                {site.cases.map((c) => (
                  <div key={c.business} className="card">
                    <h3>{c.business}</h3>
                    <p><strong>Antes:</strong> {c.before}</p>
                    <p><strong>Depois:</strong> {c.after}</p>
                    <span className="k">{c.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="sec" id="quem-faz" aria-labelledby="h-quem">
          <div className="wrap sec-inner">
            <Titulo rotulo="Quem faz" id="h-quem">Você fala com quem constrói</Titulo>
            <div className="quem">
              <div className="avatar" aria-hidden="true">RC</div>
              <div className="quem-copy">
                <h3>Rafael Claro</h3>
                <p>Mais de 10 anos em tecnologia, com foco em produtos digitais e liderança técnica. Antes de automatizar, eu quero entender como sua agenda funciona hoje. Automatizar um processo confuso só faz a confusão andar mais rápido.</p>
                {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>}
              </div>
            </div>
          </div>
        </section>

        <section className="sec sec--alt" id="ofertas" aria-labelledby="h-ofertas">
          <div className="wrap sec-inner">
            <Titulo rotulo="Ofertas" id="h-ofertas">Comece pelo que dói mais</Titulo>
            <div className="ofertas">
              {ofertas.map((o) => {
                const { price, deadline } = site.offers[o.id];
                return (
                  <div key={o.id} className={o.destaque ? "card card--destaque" : "card"}>
                    <span className="k">{o.rotulo}</span>
                    <h3>{o.nome}</h3>
                    <p>{o.texto}</p>
                    {price && <strong>A partir de {price}</strong>}
                    {deadline && <span className="card-hint">Entrega em {deadline}</span>}
                    <Cta origem={ctaOferta[o.id]} className={o.destaque ? "btn-oferta btn-oferta--main" : "btn-oferta"} mensagem={o.mensagem}>Pedir proposta</Cta>
                  </div>
                );
              })}
            </div>
            <p className="ofertas-nota">
              Nas três, você recebe escopo, prazo e valor fechado antes de começar. Precisa só de um site, landing page ou sistema sob medida?{" "}
              <Cta origem="outros" className="link" mensagem="Olá, Rafael! Preciso de um site ou sistema sob medida.">Fale comigo</Cta>.
            </p>
          </div>
        </section>

        <section className="sec" id="duvidas" aria-labelledby="h-duvidas">
          <div className="wrap sec-inner">
            <Titulo rotulo="Antes de chamar" id="h-duvidas">Dúvidas comuns</Titulo>
            <div className="faq">
              {duvidas.map((d) => (
                <div key={d.p}><h3>{d.p}</h3><p>{d.r}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="final" aria-labelledby="h-final">
          <div className="final-inner">
            <h2 id="h-final">Amanhã alguém vai perguntar se tem horário.</h2>
            <p>Quem responde, e em quanto tempo? Em 30 minutos a gente descobre o que vale automatizar primeiro.</p>
            <Cta origem="final" className="btn btn--lg" mensagem="Olá, Rafael! Quero entender o que vale automatizar primeiro no meu negócio.">Falar no WhatsApp</Cta>
          </div>
        </section>
      </main>

      <footer className="footer">
        Practiq · Tecnologia prática para negócios reais · <a href="/privacidade">Política de privacidade</a>
      </footer>

      <BarraWhatsApp />
    </>
  );
}
