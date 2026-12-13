import { ImageResponse } from "next/og";

export const alt = "Practiq. Tecnologia prática para negócios reais";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// DM Sans, a mesma fonte do site, só com os caracteres usados aqui.
async function dmSans(peso: number, texto: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=DM+Sans:wght@${peso}&text=${encodeURIComponent(texto)}`
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("Fonte DM Sans não encontrada");
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function Image() {
  const slogan = ["Tecnologia prática", "para negócios reais"];
  const [bold, medium] = await Promise.all([dmSans(700, "Practıq."), dmSans(500, slogan.join(" "))]);

  // Tudo centralizado: a miniatura quadrada do WhatsApp corta as laterais.
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FAFAF7",
          fontFamily: "DM Sans",
        }}
      >
        <div style={{ display: "flex", fontSize: 148, lineHeight: 1.2, fontWeight: 700, letterSpacing: -6, color: "#14171C" }}>
          Pract
          <div style={{ display: "flex", position: "relative" }}>
            ı
            <div style={{ position: "absolute", left: "50%", top: 30, width: 26, height: 26, marginLeft: -13, borderRadius: 13, background: "#00C268" }} />
          </div>
          q<span style={{ color: "#4B5162" }}>.</span>
        </div>
        <div style={{ width: 88, height: 8, borderRadius: 4, background: "#0B6E56", margin: "20px 0 36px" }} />
        {slogan.map((linha) => (
          <div key={linha} style={{ fontSize: 52, fontWeight: 500, lineHeight: 1.3, color: "#4B5162" }}>
            {linha}
          </div>
        ))}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DM Sans", data: bold, weight: 700 },
        { name: "DM Sans", data: medium, weight: 500 },
      ],
    }
  );
}
