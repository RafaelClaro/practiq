export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://practiq-gold.vercel.app",
  whatsapp: "5511976287171",
  linkedin: null as string | null,
  photo: "/rafael-claro.jpg" as string | null,
  demoAgenda: "https://suaagenda.agendaweb.digital/",
  offers: {
    agenda: { price: null as string | null, deadline: null as string | null },
    site:   { price: null as string | null, deadline: null as string | null },
    agente: { price: null as string | null, deadline: null as string | null },
  },
  cases: [] as { business: string; before: string; after: string; period: string }[],
};

export function waLink(mensagem: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
