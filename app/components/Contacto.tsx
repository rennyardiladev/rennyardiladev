'use client';

import { useState, type FormEvent } from 'react';

export default function Contacto({
  whatsapp,
  email,
  github,
}: {
  whatsapp: string;
  email: string;
  github: string;
}) {
  const [estado, setEstado] = useState('');

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nombre = String(d.get('nombre') ?? '').trim();
    const correo = String(d.get('correo') ?? '').trim();
    const mensaje = String(d.get('mensaje') ?? '').trim();
    const texto = `Hola Renny, soy ${nombre} (${correo}). ${mensaje}`;
    setEstado('Abriendo WhatsApp…');
    window.open(`${whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  };

  return (
    <section className="sec contacto" id="contacto">
      <div className="wrap grid2">
        <div>
          <span className="eyebrow">Contacto</span>
          <h2 style={{ marginTop: 14 }}>Trabajemos juntos</h2>
          <p className="sub2">Cuéntame qué necesitas. Respondo en un día hábil.</p>
          <div className="rows">
            <a className="row" href={`mailto:${email}`}>
              <span className="k">Correo</span>
              <span className="v">
                {email} <span className="arrow">↗</span>
              </span>
            </a>
            <a className="row" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <span className="k">WhatsApp</span>
              <span className="v">
                Respuesta directa <span className="arrow">↗</span>
              </span>
            </a>
            <a className="row" href={github} target="_blank" rel="noopener noreferrer">
              <span className="k">GitHub</span>
              <span className="v">
                Código de los sitios <span className="arrow">↗</span>
              </span>
            </a>
          </div>
          <a className="btn btn-ghost dark cv" href="/cvRennyArdila.pdf" download>
            Descargar CV (PDF)
          </a>
        </div>

        <form className="form" onSubmit={enviar}>
          <h3>Escríbeme</h3>
          <p className="hint2">Cuéntame el proyecto: producto, tienda o campaña.</p>
          <div className="field">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" placeholder="Tu nombre" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="correo">Correo</label>
            <input id="correo" name="correo" type="email" placeholder="tucorreo@ejemplo.com" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" placeholder="Qué necesitas y para cuándo" rows={4} required />
          </div>
          <button className="btn btn-accent" type="submit">
            Enviar mensaje <span className="arrow">↗</span>
          </button>
          <p className="alt">{estado || 'O directo por WhatsApp, sin formularios'}</p>
        </form>
      </div>
    </section>
  );
}
