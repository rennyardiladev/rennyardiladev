export type Media = {
  src: string;
  label: string;
  white?: boolean;
  site?: string;
  video?: boolean;
  poster?: string;
};

export type Proyecto = {
  id: string;
  f: 'diseno' | 'video' | 'web';
  cat: string;
  title: string;
  desc: string;
  cover?: string;
  media: Media[];
  role?: string[];
  reto?: string;
  sol?: string;
  link?: string;
};

export const PROYECTOS: Proyecto[] = [
  {id:'mia-san', f:'diseno', cat:'Línea infantil', title:'Mia la Osa y San el Oso', desc:'Diseño de los personajes, del boceto vectorial al peluche terminado.', cover:'/mia.webp',
   media:[{src:'/mia.webp',label:'Vector',white:true},{src:'/17.webp',label:'Peluche'}],
   role:['Ilustración','Ficha técnica','Desarrollo creativo','Fotografía'],
   reto:'Creación de personajes para los cojines.', sol:'Diseño en vector y creación de todo el concepto.'},
  {id:'concepto-mia', f:'diseno', cat:'Línea infantil', title:'Concepto Mia la Osa', desc:'Desarrollo completo del personaje y su línea de producto.', cover:'/78.webp',
   media:[{src:'/mialaosa.webp',label:'Concepto'},{src:'/78.webp',label:'Producto'}],
   role:['Ilustración','Ficha técnica','Concepto','Paleta de colores','Fotografía'],
   reto:'Un personaje de osa que se pudiera coser rápido en serie.', sol:'Patrón en pocas piezas y guía de ensamble para el taller, más el concepto completo del personaje.'},
  {id:'ropa', f:'diseno', cat:'Ediciones de temporada', title:'Ropa para peluches', desc:'Colección de vestuario de temporada para la línea.', cover:'/16.webp',
   media:[{src:'/ropa.webp',label:'Vector',white:true},{src:'/16.webp',label:'Peluche'}],
   role:['Ilustración','Diseño de ropa','Fotografía'],
   reto:'Una edición de ropa que se cambiaba cada 3 meses.', sol:'Construcción de vestidos en edición para sublimación.'},
  {id:'zapatos', f:'diseno', cat:'Ediciones de temporada', title:'Diseño de zapatos', desc:'Zapatos a juego para cada personaje de la línea.', cover:'/10.webp',
   media:[{src:'/zapatos.webp',label:'Vector',white:true},{src:'/10.webp',label:'Peluche'}],
   role:['Ilustración','Ficha técnica','Diseño de zapato'],
   reto:'Diseño y montaje para la impresión de los zapatos de los personajes.', sol:'Patrones modulares y una guía ilustrada de ensamble y producción.'},
  {id:'dtf', f:'diseno', cat:'Productos nuevos', title:'Estampado DTF para hoodie', desc:'Arte para producción textil en prenda.', cover:'/swatter.webp',
   media:[{src:'/patronaje.webp',label:'Arte'},{src:'/swatter.webp',label:'Prenda'}],
   role:['Ilustración','Ficha técnica','Producción','Fotografía'],
   reto:'Fidelidad exacta a los colores de la marca del cliente.', sol:'Paleta calibrada contra muestras de tela, etiquetas y personajes.'},
  {id:'personaje-producto', f:'diseno', cat:'Productos nuevos', title:'Personaje y producto', desc:'Creación de personaje y su primera versión de producto.', cover:'/3.webp',
   media:[{src:'/vaca.webp',label:'Vector'},{src:'/3.webp',label:'Producto'}],
   role:['Ilustración','Diseño de personajes','Diseño de producto'],
   reto:'Un obsequio para el Día de las Madres con presupuesto y tiempo ajustados.', sol:'Personajes creados desde el boceto y montados en un fondo llamativo.'},
  {id:'mono', f:'diseno', cat:'Montaje para producción', title:'Montaje para mono', desc:'Piezas listas para imprimir en sublimado.', cover:'/4.webp',
   media:[{src:'/4.webp',label:'Montaje'}],
   role:['Ilustración','Diseño','Montaje'],
   reto:'Montaje para imprimir 100 metros en sublimado.', sol:'Cabezas, orejas y manos para la producción del mono y la mona.'},
  {id:'jirafa', f:'diseno', cat:'Montaje para producción', title:'Montaje para jirafa', desc:'Despiece y montaje para producción en serie.', cover:'/13.webp',
   media:[{src:'/cabezasontaje.webp',label:'Montaje',white:true},{src:'/13.webp',label:'Peluche'}],
   role:['Ilustración','Diseño','Montaje'],
   reto:'Montaje para imprimir 100 metros en sublimado.', sol:'Cabezas, orejas y manos para la producción de la jirafa.'},
  {id:'video-ads', f:'video', cat:'Piezas para redes', title:'Video con IA para Ads', desc:'Producto con personas, generado y editado para pauta.',
   media:[{src:'/cojin.mp4',poster:'/p1.webp',label:'Video',video:true}],
   role:['Ilustración','Diseño','Montaje'],
   reto:'Video del producto moviéndose.', sol:'Video humanizado del producto.'},
  {id:'video-personaje', f:'video', cat:'Piezas para redes', title:'Video del personaje con IA', desc:'Piezas cortas para Reels y TikTok.',
   media:[{src:'/oso.mp4',poster:'/p2.webp',label:'Video',video:true}],
   role:['Video','Fotografía','Montaje'],
   reto:'Crear piezas de video cortas para ADS.', sol:'Videos de 15 a 30 segundos para Reels y TikTok.'},
  {id:'mundo-disney', f:'web', cat:'Desarrollo web', title:'Fábrica de Peluches Mundo Disney', desc:'Tienda en línea y presencia digital de un fabricante de peluches.',
   media:[{src:'/fabricadepeluches.webp',label:'Sitio',white:true,site:'fabricadepeluchesmundodisney.com'}], link:'https://fabricadepeluchesmundodisney.com/',
   role:['Diseño UI','Next.js','E-commerce','SEO']},
  {id:'latorre', f:'web', cat:'Desarrollo web', title:'Tienda Latorre', desc:'Landing con IA y app interactiva para ver prendas, colores y marcas.',
   media:[{src:'/lato.webp',label:'Sitio',white:true,site:'tienlatoree.vercel.app'}], link:'https://tienlatoree.vercel.app/',
   role:['Diseño UI','React','IA','Landing page']},
  {id:'texas', f:'web', cat:'Desarrollo web', title:'Tienda Texas', desc:'Tienda en línea para un negocio de ecommerce en Estados Unidos.',
   media:[{src:'/tex.webp',label:'Sitio',white:true,site:'rais-liart.vercel.app'}], link:'https://rais-liart.vercel.app/',
   role:['Diseño UI','E-commerce','Next.js']},
  {id:'hypersoporte', f:'web', cat:'Desarrollo web', title:'Hypersoporte', desc:'E-commerce con panel de administración y compra de moneda de juego.',
   media:[{src:'/panel.webp',label:'Sitio',white:true,site:'hypersoporte.com'}], link:'https://hypersoporte.com/',
   role:['Panel admin','E-commerce','Next.js']},
  {id:'aumento', f:'web', cat:'Desarrollo web', title:'Aumento de Seguidores', desc:'E-commerce con panel de administración y pasarela de pago.',
   media:[{src:'/aumento.webp',label:'Sitio',white:true,site:'aumentodeseguidores.com'}], link:'https://aumentodeseguidores.com/',
   role:['Diseño UI','Panel admin','E-commerce']},
  {id:'burguer', f:'web', cat:'Desarrollo web', title:'Burguer Club', desc:'Aplicación web de comandas para restaurantes.',
   media:[{src:'/burguer.webp',label:'Sitio',white:true,site:'burguerclub.vercel.app'}], link:'https://burguerclub.vercel.app/',
   role:['App web','UX','React']}
];

export const FILTROS = [
  { id: 'todos', label: 'Todos' },
  { id: 'diseno', label: 'Diseño' },
  { id: 'web', label: 'Desarrollo web' },
  { id: 'video', label: 'Video' },
];

export const cuenta = (f: string) =>
  f === 'todos' ? PROYECTOS.length : PROYECTOS.filter((p) => p.f === f).length;

export const portada = (p: Proyecto) => {
  const m = p.media[0];
  return p.cover ?? (m.video ? m.poster! : m.src);
};

export const STACK: Record<string, string[]> = {
  'mundo-disney': ['Next.js', 'Vercel'],
  latorre: ['Next.js', 'Vercel'],
  texas: ['Next.js', 'Vercel'],
  hypersoporte: ['Next.js'],
  aumento: ['Next.js 15', 'React 19', 'TypeScript'],
  burguer: ['Next.js', 'Vercel'],
};

export const DETALLE: Record<string, { hace: string; extra?: string }> = {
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
