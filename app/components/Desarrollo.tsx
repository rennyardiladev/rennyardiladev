import { PROYECTOS } from '../lib/projects';

// Datos verificados (sitio en vivo o repo público). Lo que no se pudo verificar queda en blanco.
// PENDIENTE: stack real de Mundo Disney, Latorre, Texas, Hypersoporte, Burguer Club
//   (solo se verificó Next.js por el HTML publicado); estado en vivo de hypersoporte.com
//   y aumentodeseguidores.com (no respondieron al revisarlos).
const STACK: Record<string, string[]> = {
  'mundo-disney': ['Next.js', 'Vercel'],
  latorre: ['Next.js', 'Vercel'],
  texas: ['Next.js', 'Vercel'],
  hypersoporte: ['Next.js'],
  aumento: ['Next.js 15', 'React 19', 'TypeScript'],
  burguer: ['Next.js', 'Vercel'],
};

// Qué hace el sitio, tomado de su propio texto o de su README.
const DETALLE: Record<string, { hace: string; extra?: string }> = {
  'mundo-disney': { hace: 'Tienda en línea y presencia digital de un fabricante de peluches.' },
  latorre: { hace: 'Landing con IA y app interactiva para ver prendas, colores y marcas.' },
  texas: { hace: 'Tienda en línea para un negocio de ecommerce en Estados Unidos.' },
  hypersoporte: { hace: 'E-commerce con panel de administración y compra de moneda de juego.' },
  aumento: {
    hace: 'E-commerce con panel de administración y pasarela de pago.',
    extra: 'Consulta perfiles de YouTube, Spotify, Instagram, TikTok y Facebook antes de comprar. Código público en GitHub.',
  },
  burguer: { hace: 'Aplicación web de comandas para restaurantes.' },
};

export default function Desarrollo({ github }: { github: string }) {
  const webs = PROYECTOS.filter((p) => p.f === 'web');
  return (
    <section className="sec dev" id="desarrollo">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Desarrollo</span>
            <h2>Sitios que venden, funcionando</h2>
            <p className="sub">
              Seis sitios y aplicaciones que construí. Cada uno tiene su enlace.
            </p>
          </div>
          <a className="btn btn-ghost" href={github} target="_blank" rel="noopener noreferrer">
            Ver mi código en GitHub <span className="arrow">↗</span>
          </a>
        </div>
        <div className="dev-grid">
          {webs.map((p) => {
            const d = DETALLE[p.id];
            return (
              <article className="dev-card" key={p.id}>
                <div className="dev-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.media[0].src} alt={p.title} loading="lazy" />
                </div>
                <div className="dev-body">
                  <h3>{p.title}</h3>
                  <p>{d?.hace ?? p.desc}</p>
                  {d?.extra && <p className="dev-extra">{d.extra}</p>}
                  <div className="chips">
                    {(STACK[p.id] ?? []).map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <a className="dev-link" href={p.link} target="_blank" rel="noopener noreferrer">
                    Ver funcionando <span className="arrow">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
