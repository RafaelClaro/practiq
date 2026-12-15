import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade · Practiq",
  description: "Como a Practiq trata os dados dos seus visitantes.",
  robots: { index: false, follow: false },
};

export default function Privacidade() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "80px 24px 120px",
        fontFamily: "var(--font-dm-sans, 'DM Sans', system-ui, sans-serif)",
      }}
    >
      <Link
        href="/"
        style={{ fontSize: 14, color: "#4B5162", textDecoration: "underline" }}
      >
        ← Voltar
      </Link>

      <h1
        style={{
          marginTop: 32,
          marginBottom: 8,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: -1,
          lineHeight: 1.1,
        }}
      >
        Política de Privacidade
      </h1>
      <p style={{ color: "#4B5162", marginBottom: 48, fontSize: 14 }}>
        Rascunho para revisão — última atualização: a confirmar
      </p>

      {[
        {
          title: "O que coletamos",
          text: "Este site não coleta dados pessoais automaticamente. Os únicos dados tratados são os que você fornece voluntariamente ao iniciar uma conversa via WhatsApp.",
        },
        {
          title: "Como usamos",
          text: "Os dados fornecidos são usados exclusivamente para responder ao seu contato e elaborar propostas de serviço. Não compartilhamos com terceiros.",
        },
        {
          title: "Seus direitos (LGPD)",
          text: "Você pode solicitar a qualquer momento acesso, correção ou exclusão dos seus dados. Entre em contato via WhatsApp ou pelo e-mail indicado na página.",
        },
        {
          title: "Cookies",
          text: "O site não utiliza cookies de rastreamento ou ferramentas de análise de comportamento neste momento.",
        },
      ].map((s) => (
        <section key={s.title} style={{ marginBottom: 32 }}>
          <h2
            style={{
              fontSize: 20,
              fontWeight: 600,
              marginBottom: 10,
              letterSpacing: -0.5,
            }}
          >
            {s.title}
          </h2>
          <p style={{ color: "#4B5162", lineHeight: 1.75, fontSize: 15 }}>
            {s.text}
          </p>
        </section>
      ))}
    </main>
  );
}
