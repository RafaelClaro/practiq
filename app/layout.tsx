import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://practiq-gold.vercel.app";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Practiq · Atendimento e agendamento automático no WhatsApp",
  description:
    "Automação sob medida para negócios com agenda: seu cliente atendido, agendado e confirmado no WhatsApp.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Practiq · Atendimento e agendamento automático no WhatsApp",
    description:
      "Automação sob medida para negócios com agenda: seu cliente atendido, agendado e confirmado no WhatsApp.",
    url: BASE_URL,
    siteName: "Practiq",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Practiq" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Practiq",
  description:
    "Automação sob medida para negócios com agenda: atendimento, agendamento e confirmação pelo WhatsApp.",
  url: BASE_URL,
  telephone: "+5511976287171",
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "Brazil" },
  serviceType: ["WhatsApp Automation", "Website Development"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
