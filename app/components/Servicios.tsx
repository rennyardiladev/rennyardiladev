export default function Servicios({ whatsapp, github }: { whatsapp: string; github: string }) {
  const items = [
    {
      t: 'Sitios y tiendas web',
      d: 'Páginas, tiendas en línea y paneles de administración hechos a medida con Next.js y React.',
    },
    {
      t: 'Bots de ventas por WhatsApp',
      d: 'Respuestas automáticas y flujos de venta para atender clientes por WhatsApp, con traspaso a una persona cuando hace falta.',
      nota: 'Base propia en desarrollo, con código público.',
    },
    {
      t: 'Inteligencia artificial en tu web',
      d: 'Asistentes y herramientas con IA dentro del sitio, como la app interactiva de Tienda Latorre.',
    },
  ];
  return (
    <section className="sec servicios" id="servicios">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Servicios</span>
            <h2>Lo que construyo para tu negocio</h2>
          </div>
          <p className="sub">Diseño y programación en una sola persona: del producto a la venta en línea.</p>
        </div>
        <div className="serv-grid">
          {items.map((s, i) => (
            <div className="serv" key={s.t}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              {s.nota && (
                <a className="dev-link" href={`${github}/botdewhatsapp`} target="_blank" rel="noopener noreferrer">
                  {s.nota} <span className="arrow">↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
        <a className="btn btn-accent" href={whatsapp} target="_blank" rel="noopener noreferrer" style={{ marginTop: 28 }}>
          Cuéntame qué necesitas por WhatsApp <span className="arrow">↗</span>
        </a>
      </div>
    </section>
  );
}
