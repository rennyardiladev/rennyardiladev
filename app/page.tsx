import Galeria from './components/Galeria';
import Contacto from './components/Contacto';
import Desarrollo from './components/Desarrollo';
import Servicios from './components/Servicios';
import { PROYECTOS } from './lib/projects';

const WHATSAPP = 'https://wa.me/573161744421';
const EMAIL = 'rennyardiladev@gmail.com';
const GITHUB = 'https://github.com/rennyardiladev';

const MARCAS = [
  'Mundo Disney',
  'Tienda Latorre',
  'Tienda Texas',
  'Hypersoporte',
  'Aumento de Seguidores',
  'Burguer Club',
];

const PASOS = [
  { n: '01', t: 'Concepto e ilustración 2D', d: 'Moodboards, diseño de personajes y paletas pensadas para tela real.' },
  { n: '02', t: 'Fichas técnicas y despiece', d: 'Patrones vectoriales, telas, bordado y medidas listas para corte.' },
  { n: '03', t: 'Branding y empaque', d: 'Etiquetas textiles, hangtags, cajas y catálogos con identidad coherente.' },
  { n: '04', t: 'Producto y tienda en línea', d: 'Control de calidad, fotografía de producción y el sitio que lo vende.' },
];

const STATS = [
  { b: '+10 años', s: 'Años diseñando' },
  { b: '300.000', s: 'Seguidores' },
  { b: '6', s: 'Sitios en vivo' },
  { b: '16', s: 'Proyectos en galería' },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#inicio" aria-label="Renny Ardila · dev">
            <img
              className="brand-logo"
              src="/brand-lockup.svg"
              alt="Renny Ardila · dev"
              width={217}
              height={32}
            />
          </a>
          <nav className="nav-links" aria-label="Principal">
            <a href="#proceso">Proceso</a>
            <a href="#proyectos">Diseño</a>
            <a href="#desarrollo">Desarrollo</a>
            <a href="#servicios">Servicios</a>
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a
            className="btn btn-accent btn-sm"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: 26 }}
          >
            WhatsApp <span className="arrow">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="wrap hero-in">
          <div>
            <div className="chip">
              <span className="pulse"></span> Disponible para proyectos · Diciembre 2026
            </div>
            <h1>
              <span className="hl">Diseño</span> el producto y <span className="hl">programo</span> la tienda que lo vende
            </h1>
            <p className="lead">
              Diseñador gráfico y desarrollador web. Dibujo el personaje, preparo la ficha técnica y el
              empaque, y construyo con Next.js y React el sitio que lo vende, con campañas en Meta, Google y
              TikTok.
            </p>
            <div className="cta-row">
              <a className="btn btn-accent" href="#proyectos">
                Ver proyectos <span className="arrow">↗</span>
              </a>
              <a className="btn btn-ghost" href="#desarrollo">
                Ver desarrollo
              </a>
              <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
            <div className="stats">
              {STATS.map((s) => (
                <div className="stat" key={s.s}>
                  <b>{s.b}</b>
                  <span>{s.s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-art">
            <div className="shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/17.webp" alt="Peluche terminado de Mia la Osa" />
              <span className="tagpill r">Peluche</span>
            </div>
            <div className="inset">
              <span className="mini">Vector</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mia.png" alt="Boceto vectorial de Mia la Osa y San el Oso" />
            </div>
          </div>
        </div>
      </section>

      <div className="marcas">
        <div className="wrap marcas-in">
          <span className="label">Marcas y tiendas</span>
          <ul>
            {MARCAS.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>

      <section className="sec" id="proceso">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Proceso</span>
              <h2>
                Del boceto al producto
                <br />
                vendido en línea
              </h2>
            </div>
            <p className="sub">
              Cuatro etapas conectadas, aprendidas dentro de una fábrica, para que lo que se diseña sea lo que
              se produce.
            </p>
          </div>
          <div className="pasos">
            {PASOS.map((p) => (
              <div className="paso" key={p.n}>
                <span className="dot"></span>
                <span className="n">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Galeria proyectos={PROYECTOS} />

      <Desarrollo github={GITHUB} />

      <Servicios whatsapp={WHATSAPP} github={GITHUB} />

      <section className="sec about" id="sobre-mi">
        <div className="wrap">
          <div className="top">
            <div>
              <span className="eyebrow">Sobre mí</span>
              <h2 style={{ marginTop: 14 }}>Diseño, desarrollo y marketing en una sola persona</h2>
              <div className="loc">
                <b>Bucaramanga, Colombia</b> · Trabajo remoto con clientes en Colombia y Estados Unidos
              </div>
            </div>
            <div>
              <p>
                Llevo más de 10 años haciendo crecer marcas en redes sociales y construyendo sitios web.
                Trabajé en una fábrica de peluches, donde llevé ideas visuales hasta productos reales.
              </p>
              <p>
                Hoy conecto ese producto con su tienda en línea y sus campañas: un solo responsable del dibujo,
                la ficha técnica, la web y la pauta.
              </p>
            </div>
          </div>
          <div className="skills">
            <div className="skill">
              <div className="ic">✎</div>
              <h3>Diseño gráfico</h3>
              <p>
                Personajes, bocetos vectoriales, fichas técnicas, etiquetas, empaque y fotografía de producto.
              </p>
              <div className="chips">
                <span>Illustrator</span>
                <span>Photoshop</span>
                <span>CorelDRAW</span>
                <span>Diseño con IA</span>
              </div>
            </div>
            <div className="skill">
              <div className="ic">&lt;/&gt;</div>
              <h3>Desarrollo web</h3>
              <p>Sitios, tiendas en línea y landing pages rápidas, con IA y chatbots de WhatsApp.</p>
              <div className="chips">
                <span>Next.js</span>
                <span>React</span>
                <span>JavaScript</span>
                <span>Git y GitHub</span>
                <span>E-commerce</span>
              </div>
            </div>
            <div className="skill">
              <div className="ic">◎</div>
              <h3>Marketing digital</h3>
              <p>Cuentas de más de 300.000 seguidores y campañas pagadas en Colombia y Estados Unidos.</p>
              <div className="chips">
                <span>Meta Ads</span>
                <span>Google Ads</span>
                <span>TikTok Ads</span>
                <span>Contenido</span>
                <span>Community manager</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contacto whatsapp={WHATSAPP} email={EMAIL} github={GITHUB} />

      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Renny Ardila · Diseño gráfico, desarrollo web y marketing</span>
          <span>
            Bucaramanga, Colombia · <a href="#inicio">Volver arriba ↑</a>
          </span>
        </div>
      </footer>
    </>
  );
}
