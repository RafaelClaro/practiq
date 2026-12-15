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
  title: "Practiq · Agentes de IA, automação, sites e agenda online",
  description:
    "Agentes de IA que atendem e automatizam tarefas do seu negócio, além de sites completos e agenda online.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Practiq · Agentes de IA, automação, sites e agenda online",
    description:
      "Agentes de IA que atendem e automatizam tarefas do seu negócio, além de sites completos e agenda online.",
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
    "Agentes de IA e automações, sites institucionais completos e agenda online.",
  url: BASE_URL,
  telephone: "+5511976287171",
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "Brazil" },
  serviceType: ["Online Scheduling", "Website Development", "Business Automation"],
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
