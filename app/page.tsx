import Image from "next/image";
import TresCaminhos from "@/components/TresCaminhos";
import BarraWhatsApp from "@/components/BarraWhatsApp";
import Calculadora from "@/components/Calculadora";
import IconeWhatsApp from "@/components/IconeWhatsApp";
import Jornada from "@/components/Jornada";
import Logo from "@/components/Logo";
import TemaCabecalho from "@/components/TemaCabecalho";
import Vitrine from "@/components/Vitrine";
import { site, waLink } from "@/content/site";

const cenas = [
  { hora: "10h12", titulo: "“Tem horário hoje?”", texto: "Você está no meio de um atendimento. Responde 40 minutos depois. A pessoa já marcou em outro lugar.", auto: "O agente responde na hora, mostra os horários livres e marca por você." },
  { hora: "15h00", titulo: "O cliente não apareceu", texto: "Ninguém avisou. A hora estava reservada, você recusou outra pessoa e agora não dá para vender de novo.", auto: "A automação lembra o cliente na véspera. Se ele remarca, o horário volta a ficar livre." },
  { hora: "22h47", titulo: "Você ainda respondendo", texto: "Preço, endereço, horário. As mesmas perguntas, no tempo que era para ser seu.", auto: "O agente responde o que se repete, a qualquer hora, e só chama você quando precisa." },
];

const divisao = [
  { titulo: "A tecnologia faz", itens: ["Responde o que se repete, com o agente", "Lembra o cliente do horário", "Recebe agendamento a qualquer hora", "Apresenta o seu negócio"] },
  { titulo: "Você decide", itens: ["Serviços, preços e horários", "Como seu negócio aparece", "Bloqueios, encaixes e exceções", "O tom das mensagens"] },
];

const duvidas = [
  { p: "O que o agente de IA pode automatizar?", r: "Atendimento, agendamento e lembretes, no WhatsApp ou em outros canais, além de outras tarefas repetitivas do seu dia. Na conversa a gente define o que vale automatizar primeiro." },
  { p: "Meu cliente vai sentir que está falando com um robô?", r: "Ele deve saber que é um atendimento automático. O que dá para cuidar é o tom, as respostas curtas e a saída fácil para falar com você." },
  { p: "E quando o agente não souber responder?", r: "Ele não inventa: passa a conversa para você." },
  { p: "Posso começar por um serviço só?", r: "Pode. Agente de IA, site e agenda funcionam separados: o site é completo sem agente, e a agenda não precisa de WhatsApp nem de IA. A agenda você testa agora, pelo link de demonstração." },
  { p: "Quanto custa e quanto tempo leva?", r: "Depende do serviço. Você recebe escopo, prazo e valor antes de começar, e nada entra no ar sem o seu aceite." },
];

function Cta({ origem, mensagem, className = "btn btn--green", icone = true, children }: { origem: string; mensagem: string; className?: string; icone?: boolean; children: React.ReactNode }) {
  return (
    <a className={className || undefined} data-cta={origem} href={waLink(mensagem)} target="_blank" rel="noopener">
      {icone && <IconeWhatsApp />}
      {children}
    </a>
  );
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
        <section className="hero noite" id="inicio" aria-labelledby="h-hero">
          <div className="wrap">
            <div>
              <h1 id="h-hero">Agentes de IA e automação para o seu negócio.</h1>
              <p className="lead">A Practiq cria agentes de IA que atendem seus clientes e automatizam o que se repete, no WhatsApp ou em outros canais. Também faz o seu site completo e a sua agenda online.</p>
              <div className="acoes">
                <Cta origem="hero" mensagem="Olá, Rafael! Quero saber como um agente de IA pode atender e automatizar o meu negócio. Meu ramo é: ">Quero um agente de IA</Cta>
              </div>
            </div>

            <TresCaminhos />
          </div>
        </section>

        <section className="sec vitrine" id="servicos" aria-labelledby="h-serv">
          <div className="wrap">
            <div className="head"><h2 id="h-serv">Comece pelo agente. Complete com site e agenda.</h2></div>
            <Vitrine />
            <p className="nota-servicos">
              Não sabe por onde começar?{" "}
              <Cta origem="outros" className="" icone={false} mensagem="Olá, Rafael! Não sei por onde começar. Hoje meus clientes marcam assim: ">Me conta como seus clientes marcam hoje</Cta>.
            </p>
          </div>
        </section>

        <section className="sec noite" aria-labelledby="h-dia">
          <div className="wrap">
            <div className="head"><h2 id="h-dia">Você não perde o cliente por atender mal. Perde porque estava atendendo.</h2><p>A automação assume o que se repete. Você entra só quando importa.</p></div>
            <div className="horas">
              {cenas.map((c) => (
                <div key={c.hora} className="cena">
                  <time dateTime={c.hora.replace("h", ":")}>{c.hora}</time>
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                  <p className="auto"><b>Com a automação:</b> {c.auto}</p>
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

        <section className="sec processo noite" id="como-funciona" aria-labelledby="h-como">
          <div className="wrap">
            <div className="head"><h2 id="h-como">Como funciona</h2><p>Agente de IA e site seguem três passos. A agenda tem o caminho mais curto: você manda serviços e horários e recebe o seu link.</p></div>
            <Jornada>
              <Cta origem="processo" mensagem="Olá, Rafael! Quero agendar a conversa de 30 minutos.">Agendar conversa de 30 minutos</Cta>
            </Jornada>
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
              <blockquote>“Antes de automatizar, eu quero entender como o seu atendimento funciona hoje. Automatizar um processo confuso só faz a confusão andar mais rápido.”</blockquote>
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
              {duvidas.map((d) => (
                <details key={d.p}>
                  <summary>{d.p}</summary>
                  <p>{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec final noite" id="contato" aria-labelledby="h-final">
          <div className="wrap">
            <h2 id="h-final">Amanhã alguém vai perguntar se tem horário.</h2>
            <p className="final-texto">Quem responde, e em quanto tempo? Em 30 minutos a gente descobre o que vale automatizar primeiro.</p>
            <div className="acoes">
              <Cta origem="final" mensagem="Olá, Rafael! Quero entender o que vale automatizar primeiro no meu negócio.">Falar no WhatsApp</Cta>
            </div>
            <dl className="info">
              <div><dt>Contato</dt><dd><Cta origem="numero" className="" icone={false} mensagem="Olá, Rafael! Vi o site da Practiq e quero conversar.">(11) 97628-7171</Cta></dd></div>
              <div><dt>Onde atendemos</dt><dd>Todo o Brasil, por WhatsApp ou vídeo</dd></div>
              <div><dt>Primeiro passo</dt><dd>Conversa de 30 minutos, sem compromisso</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer noite">
        <div className="wrap">
          <div className="assinatura">
            <Logo />
            <p>{SLOGAN}</p>
          </div>
          <a className="priv" href="/privacidade">Política de privacidade</a>
        </div>
      </footer>

      <BarraWhatsApp />
      <TemaCabecalho />
    </>
  );
}
