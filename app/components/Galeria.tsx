'use client';

import { useCallback, useEffect, useState } from 'react';
import { FILTROS, cuenta, portada, type Proyecto } from '../lib/projects';

export default function Galeria({ proyectos }: { proyectos: Proyecto[] }) {
  const [filtro, setFiltro] = useState<string>('todos');
  const [abierto, setAbierto] = useState<number | null>(null);
  const [media, setMedia] = useState(0);

  const lista = proyectos.filter((p) => filtro === 'todos' || p.f === filtro);

  const cerrar = useCallback(() => {
    setAbierto(null);
    setMedia(0);
  }, []);

  const paso = useCallback(
    (d: number) => {
      setAbierto((i) => (i === null ? i : (i + d + proyectos.length) % proyectos.length));
      setMedia(0);
    },
    [proyectos.length]
  );

  useEffect(() => {
    if (abierto === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowRight') paso(1);
      if (e.key === 'ArrowLeft') paso(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [abierto, cerrar, paso]);

  const p = abierto === null ? null : proyectos[abierto];
  const m = p ? p.media[Math.min(media, p.media.length - 1)] : null;
  const sig = abierto === null ? null : proyectos[(abierto + 1) % proyectos.length];

  return (
    <section className="sec proy" id="proyectos">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Galería</span>
            <h2>Todos los proyectos</h2>
            <p className="sub">
              Abre cualquiera para ver el detalle: imágenes en grande, el vector junto al peluche y los videos.
            </p>
          </div>
          <div className="filtros">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={'filtro' + (filtro === f.id ? ' on' : '')}
                aria-pressed={filtro === f.id}
                onClick={() => setFiltro(f.id)}
              >
                {f.label} <i>{cuenta(f.id)}</i>
              </button>
            ))}
          </div>
        </div>

        <div className="galeria">
          {lista.map((proy) => {
            const esWeb = proy.f === 'web';
            const esVideo = !!proy.media[0].video;
            const idx = proyectos.findIndex((x) => x.id === proy.id);
            return (
              <button
                key={proy.id}
                type="button"
                className={'tile' + (esWeb ? ' web' : '')}
                onClick={() => {
                  setAbierto(idx);
                  setMedia(0);
                }}
              >
                {esWeb && (
                  <span className="chrome">
                    <b></b>
                    <b></b>
                    <b></b>
                  </span>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={esWeb ? 'shot' : ''} src={portada(proy)} alt={proy.title} />
                <span className="zoom">⤢</span>
                {esVideo ? (
                  <span className="badge play">Video</span>
                ) : esWeb ? (
                  <span className="badge">Web ↗</span>
                ) : null}
                <span className="ov">
                  <span className="cat">{proy.cat}</span>
                  <span className="ttl">{proy.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="gal-foot">
          <span>{proyectos.length} proyectos · clic en cualquiera para abrir el detalle</span>
          <span className="hint">
            Usa <kbd>←</kbd> <kbd>→</kbd> para navegar · <kbd>Esc</kbd> para cerrar
          </span>
        </div>
      </div>

      <div className={'overlay' + (p ? ' open' : '')} onClick={(e) => e.target === e.currentTarget && cerrar()}>
        {p && m && (
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">
            <button className="close" aria-label="Cerrar" onClick={cerrar}>
              ✕
            </button>
            <div className={'media' + (m.video ? ' video' : '') + (m.site ? ' site' : '')}>
              <div className="media-stage">
                {m.label && <span className="mtag">{m.label}</span>}
                {m.video ? (
                  <video src={m.src} poster={m.poster} autoPlay muted loop playsInline controls />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.src}
                    alt={p.title}
                    className={[m.white ? 'onwhite' : '', m.site ? 'site' : ''].filter(Boolean).join(' ')}
                  />
                )}
              </div>
              {p.media.length > 1 && (
                <div className="thumbs">
                  {p.media.map((x, j) => (
                    <button
                      key={j}
                      className={'thumb' + (j === media ? ' on' : '')}
                      aria-label={x.label}
                      onClick={() => setMedia(j)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={x.video ? x.poster! : x.src} alt={x.label} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="info">
              <span className="cat">{p.cat}</span>
              <h2 id="m-title">{p.title}</h2>
              <p className="desc">{p.desc}</p>

              {p.role && (
                <div className="block">
                  <div className="k">Mi rol</div>
                  <div className="chips">
                    {p.role.map((r) => (
                      <span key={r}>{r}</span>
                    ))}
                  </div>
                </div>
              )}
              {p.reto && (
                <div className="block">
                  <div className="k">El reto</div>
                  <p>{p.reto}</p>
                </div>
              )}
              {p.sol && (
                <div className="block">
                  <div className="k">La solución</div>
                  <p>{p.sol}</p>
                </div>
              )}

              {p.link && (
                <div className="cta">
                  <a className="btn btn-accent" href={p.link} target="_blank" rel="noopener noreferrer">
                    Ver sitio en vivo <span className="arrow">↗</span>
                  </a>
                  <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{m.site}</span>
                </div>
              )}

              {sig && (
                <button className="nextcard" onClick={() => paso(1)}>
                  <span className="th">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={portada(sig)} alt="" />
                  </span>
                  <span className="tx">
                    <i>Siguiente proyecto</i>
                    <b>{sig.title}</b>
                  </span>
                </button>
              )}

              <div className="mfoot">
                <span className="cnt">
                  {String(abierto! + 1).padStart(2, '0')} / {String(proyectos.length).padStart(2, '0')}
                </span>
                <span className="nav2">
                  <button onClick={() => paso(-1)}>← Anterior</button>
                  <button onClick={() => paso(1)}>Siguiente →</button>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
