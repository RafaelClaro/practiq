import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://practiq-gold.vercel.app";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Practiq · Agenda online, sites e agentes de IA",
  description:
    "Link de agendamento para o Instagram, sites completos e agentes de IA no WhatsApp para negócios com hora marcada.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Practiq · Agenda online, sites e agentes de IA",
    description:
      "Link de agendamento para o Instagram, sites completos e agentes de IA no WhatsApp para negócios com hora marcada.",
    url: BASE_URL,
    siteName: "Practiq",
    locale: "pt_BR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Practiq",
  description:
    "Agenda online, sites institucionais e agentes de IA no WhatsApp para negócios com hora marcada.",
  url: BASE_URL,
  telephone: "+5511976287171",
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "Brazil" },
  serviceType: ["Online Scheduling", "Website Development", "WhatsApp Automation"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={dmSans.variable}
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
