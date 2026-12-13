import Image from "next/image";
import BarraWhatsApp from "@/components/BarraWhatsApp";
import Calculadora from "@/components/Calculadora";
import IconeWhatsApp from "@/components/IconeWhatsApp";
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
  { id: "agente", cta: "oferta_agente", slug: "agente-de-atendimento", destaque: true, dor: "“Não dou conta de responder”", nome: "Agente de atendimento", texto: "Responde, agenda e confirma pelo WhatsApp, integrado à sua agenda.", botao: "Pedir proposta do agente", mensagem: "Olá, Rafael! Não dou conta de responder. Quero uma proposta do agente de atendimento." },
  { id: "lembrete", cta: "oferta_lembrete", slug: "confirmacao-e-lembrete", destaque: false, dor: "“Meus clientes faltam”", nome: "Confirmação e lembrete", texto: "Mensagem antes do horário, com opção de confirmar ou remarcar.", botao: "Pedir proposta de lembrete", mensagem: "Olá, Rafael! Meus clientes faltam. Quero uma proposta de confirmação e lembrete." },
  { id: "combo", cta: "oferta_site", slug: "site-com-automacao", destaque: false, dor: "“Não me encontram”", nome: "Site + automação", texto: "Presença online com agendamento e atendimento já conectados.", botao: "Pedir proposta de site", mensagem: "Olá, Rafael! Quero uma proposta de site + automação." },
] as const;

const duvidas = [
  { p: "Por que não usar um app de agendamento pronto?", r: "Se um app pronto resolve o seu caso, use o app. A Practiq faz sentido quando seu cliente insiste no WhatsApp ou quando suas regras não cabem no app. Isso fica claro na primeira conversa." },
  { p: "Meu cliente vai sentir que está falando com um robô?", r: "Ele deve saber que é um atendimento automático. O que dá para cuidar é o tom, as respostas curtas e a saída fácil para falar com você." },
  { p: "E quando o sistema não souber responder?", r: "Ele não inventa: passa a conversa para você." },
  { p: "Quanto custa?", r: "Depende do que será automatizado. Você recebe escopo, prazo e valor antes de começar." },
  { p: "Quanto tempo leva?", r: "O prazo varia por tipo de serviço e vem definido na proposta." },
  { p: "Posso testar antes?", r: "Sim. A automação só entra no ar depois do seu aceite." },
  { p: "E depois de entregue?", r: "Suporte e manutenção seguem o plano combinado na proposta." },
];

function Cta({ origem, mensagem, className = "btn btn--green", icone = true, children }: { origem: string; mensagem: string; className?: string; icone?: boolean; children: React.ReactNode }) {
  return (
    <a className={className || undefined} data-cta={origem} href={waLink(mensagem)} target="_blank" rel="noopener">
      {icone && <IconeWhatsApp />}
      {children}
    </a>
  );
}

function Logo() {
  return <span className="logo">Practiq<span>.</span></span>;
}

const SLOGAN = "Tecnologia prática para negócios reais";

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="wrap">
          <a href="#inicio" className="marca">
            <Logo />
            <span className="slogan">{SLOGAN}</span>
          </a>
          <nav className="nav" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#como-funciona">Como funciona</a>
            {site.cases.length > 0 && <a href="#casos">Casos</a>}
            <a href="#quem-faz">Quem faz</a>
            <a href="#duvidas">Dúvidas</a>
            <a href="#contato">Contato</a>
          </nav>
          <Cta origem="topo" className="btn btn--green btn--small" mensagem="Olá, Rafael! Vi o site da Practiq e quero agendar uma conversa.">Agendar conversa</Cta>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="h-hero">
          <div className="wrap">
            <div>
              <p className="publico">Para salões, clínicas, estúdios e quem vive de hora marcada</p>
              <h1 id="h-hero">Mensagem sem resposta vira horário vazio</h1>
              <p className="lead">Enquanto você está com um cliente, outro está tentando marcar. A Practiq faz seu WhatsApp responder, agendar e confirmar, e chama você quando o assunto precisa de gente.</p>
              <div className="acoes">
                <Cta origem="hero" mensagem="Olá, Rafael! Quero ver como a Practiq funcionaria no meu negócio. Meu ramo é: ">Quero ver isso no meu negócio</Cta>
              </div>
              <ul className="garantias">
                <li>30 minutos de conversa, sem compromisso</li>
                <li>Proposta em até 24h</li>
                <li>Nada entra no ar sem seu aceite</li>
              </ul>
            </div>

            <div className="demo">
              <div className="painel">
                <div className="painel-titulo">Conversa de exemplo</div>
                {conversa.map((m, i) => (
                  <div key={m.texto} className={`msg ${m.de}`} style={{ "--i": i } as React.CSSProperties}>{m.texto}</div>
                ))}
              </div>
              <div className="painel agenda" role="group" aria-label="Agenda de exemplo">
                <div className="painel-titulo">Agenda</div>
                <div>
                  <p className="dia">Quinta</p>
                  <div className="slot"><b>14h</b> livre</div>
                  <div className="slot marcado">
                    <b>16h</b>
                    <span className="estado">
                      <span className="antes" aria-hidden="true">livre</span>
                      <span className="depois">agendado</span>
                    </span>
                  </div>
                </div>
                <div>
                  <p className="dia">Sexta</p>
                  <div className="slot livre"><b>10h</b> livre</div>
                  <div className="slot livre"><b>15h</b> livre</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec servicos" id="servicos" aria-labelledby="h-serv">
          <div className="wrap">
            <div className="head"><h2 id="h-serv">Comece pelo que dói mais</h2></div>
            <div className="grade">
              {ofertas.map((o) => {
                const { price, deadline } = site.offers[o.id];
                return (
                  <article key={o.id} id={o.slug} className={o.destaque ? "servico servico--main" : "servico"}>
                    <p className="dor">{o.dor}</p>
                    <h3><a href={`#${o.slug}`}>{o.nome}</a></h3>
                    <p className="desc">{o.texto}</p>
                    {price && <p className="desc"><strong>A partir de {price}</strong></p>}
                    {deadline && <p className="desc">Entrega em {deadline}</p>}
                    {o.destaque && (
                      <ul className="faz">{divisao[0].itens.map((i) => <li key={i}>{i}</li>)}</ul>
                    )}
                    <Cta origem={o.cta} mensagem={o.mensagem}>{o.botao}</Cta>
                  </article>
                );
              })}
            </div>
            <p className="nota-servicos">
              Nas três, você recebe escopo, prazo e valor fechado antes de começar. Precisa só de um site, landing page ou sistema sob medida?{" "}
              <Cta origem="outros" className="" icone={false} mensagem="Olá, Rafael! Preciso de um site ou sistema sob medida.">Fale comigo</Cta>.
            </p>
          </div>
        </section>

        <section className="sec" aria-labelledby="h-dia">
          <div className="wrap">
            <div className="head"><h2 id="h-dia">Você não perde o cliente por atender mal. Perde porque estava atendendo.</h2></div>
            <div className="horas">
              {cenas.map((c) => (
                <div key={c.hora} className="cena">
                  <time dateTime={c.hora.replace("h", ":")}>{c.hora}</time>
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec custo" id="custo" aria-labelledby="h-custo">
          <div className="wrap">
            <div className="head"><h2 id="h-custo">Quanto isso custa por mês?</h2></div>
            <Calculadora />
          </div>
        </section>

        <section className="sec" aria-labelledby="h-muda">
          <div className="wrap">
            <div className="head"><h2 id="h-muda">Seu trabalho continua sendo seu. A repetição, não.</h2></div>
            <div className="divisao">
              {divisao.map((d) => (
                <div key={d.titulo}>
                  <h3>{d.titulo}</h3>
                  <ul>{d.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec processo" id="como-funciona" aria-labelledby="h-como">
          <div className="wrap">
            <div className="head"><h2 id="h-como">Como funciona</h2></div>
            <ol className="passos">
              {passos.map((p) => (
                <li key={p.titulo}>
                  <p className="prazo">{p.quando}</p>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <div className="acoes">
              <Cta origem="processo" mensagem="Olá, Rafael! Quero agendar a conversa de 30 minutos.">Agendar conversa de 30 minutos</Cta>
            </div>
          </div>
        </section>

        {site.cases.length > 0 && (
          <section className="sec" id="casos" aria-labelledby="h-casos">
            <div className="wrap">
              <div className="head"><h2 id="h-casos">Resultados documentados</h2></div>
              <div className="divisao">
                {site.cases.map((c) => (
                  <div key={c.business}>
                    <h3>{c.business}</h3>
                    <ul>
                      <li><strong>Antes:</strong> {c.before}</li>
                      <li><strong>Depois:</strong> {c.after}</li>
                      <li>{c.period}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="sec quem" id="quem-faz" aria-labelledby="h-quem">
          <div className="wrap">
            {site.photo && <Image className="avatar" src={site.photo} width={400} height={400} alt="Foto de Rafael Claro" />}
            <div>
              <h2 id="h-quem">Você fala com quem constrói</h2>
              <blockquote>“Antes de automatizar, eu quero entender como sua agenda funciona hoje. Automatizar um processo confuso só faz a confusão andar mais rápido.”</blockquote>
              <p className="assina">Rafael Claro</p>
              <p className="bio">Mais de 10 anos em tecnologia, com foco em produtos digitais e liderança técnica.</p>
              {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>}
            </div>
          </div>
        </section>

        <section className="sec faq-sec" id="duvidas" aria-labelledby="h-duvidas">
          <div className="wrap">
            <div><h2 id="h-duvidas">Dúvidas comuns</h2></div>
            <div>
              {duvidas.map((d, i) => (
                <details key={d.p} open={i === 0}>
                  <summary>{d.p}</summary>
                  <p>{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec final" id="contato" aria-labelledby="h-final">
          <div className="wrap">
            <h2 id="h-final">Amanhã alguém vai perguntar se tem horário.</h2>
            <p className="final-texto">Quem responde, e em quanto tempo? Em 30 minutos a gente descobre o que vale automatizar primeiro.</p>
            <div className="acoes">
              <Cta origem="final" mensagem="Olá, Rafael! Quero entender o que vale automatizar primeiro no meu negócio.">Falar no WhatsApp</Cta>
            </div>
            <dl className="info">
              <div><dt>WhatsApp</dt><dd><Cta origem="numero" className="" icone={false} mensagem="Olá, Rafael! Vi o site da Practiq e quero conversar.">(11) 97628-7171</Cta></dd></div>
              <div><dt>Onde atendemos</dt><dd>Todo o Brasil, por WhatsApp ou vídeo</dd></div>
              <div><dt>Primeiro passo</dt><dd>Conversa de 30 minutos, sem compromisso</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="assinatura">
            <Logo />
            <p>{SLOGAN}</p>
          </div>
          <a className="priv" href="/privacidade">Política de privacidade</a>
        </div>
      </footer>

      <BarraWhatsApp />
    </>
  );
}
