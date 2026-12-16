# Portafolio de Renny Ardila en Astro

Versión en Astro del portafolio que hoy está en https://rennyardiladev.vercel.app.

Vive en la subcarpeta `astro-portfolio/` del repositorio `rennyardiladev/rennyardiladev` a propósito: la raíz sigue siendo el sitio en Next.js que está publicado en Vercel, y así un push a `main` no dispara un redeploy de Vercel ni cambia el sitio en vivo. Cuando Renny decida pasar a Cloudflare, este proyecto se mueve a la raíz y se retira el Next.js.

## Comandos

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ localmente
npx wrangler deploy  # publica en Cloudflare Workers (lee wrangler.jsonc)
```

## Cómo está armado

- Astro sin frameworks de UI: no se envía JavaScript de React. El único script es el del formulario de contacto, y es opcional (sin JS el formulario abre el correo con `mailto:`).
- Los filtros de la galería y las fichas de proyecto funcionan sin JavaScript: los filtros son `input[type=radio]` con CSS y las fichas se abren con `:target`.
- Fuentes Inter y Sora autoalojadas en `public/fonts` (precargadas, `font-display: swap`).
- Imágenes convertidas a WebP (máx. 1400 px de ancho) para que la portada cargue rápido.
- Contenido en `src/data/site.ts` y `src/data/projects.ts`, tomado del sitio actual en Next.js.

## Pendientes conocidos

- `hypersoporte.com` no responde (error de certificado SSL) y `aumentodeseguidores.com` no resuelve: los enlaces están como en el sitio actual.
- El CV (`cvRennyArdila.pdf`) sigue siendo el mismo archivo.
