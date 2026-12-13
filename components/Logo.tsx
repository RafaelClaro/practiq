/** Marca com o pingo do "i" em verde: o mesmo ponto de "online" do Agente Practiq. */
export default function Logo() {
  return (
    <span className="logo" role="img" aria-label="Practiq">
      Pract<i className="pingo">ı</i>q<span>.</span>
    </span>
  );
}
