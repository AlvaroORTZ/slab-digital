// Raíz de la web: «/» en slabdigital.es y «/slab-digital/» en GitHub Pages (BASE_PATH al compilar).
export const B = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
/** Ruta interna con la raíz delante: ruta('contacto/') → /slab-digital/contacto/ */
export const ruta = (p = '') => `${B}${p.replace(/^\//, '')}`;

// Datos de la marca. Todo lo que pone «(provisional)» se cambia aquí.
export const marca = {
  nombre: 'Slab',
  email: 'hola@newo2.com', // (provisional)
  telefono: '+34 600 000 000', // (provisional)
  lema: 'Convertimos la atención en ventas.',
  logoEntrada: 'SLAB.', // texto de la pantalla de entrada (provisional hasta tener el logo)
};

export const enlaces = [
  { texto: 'Inicio', url: ruta('') },
  { texto: 'Nosotros', url: ruta('nosotros/') },
  { texto: 'Proyectos', url: ruta('proyectos/') },
  { texto: 'Servicios', url: ruta('servicios/') },
  { texto: 'Blog', url: ruta('blog/') },
  { texto: 'Contacto', url: ruta('contacto/') },
];

// Proyectos: nombres reales; textos, año, sector y servicios aún provisionales.
// De momento todos llevan el logo de Cronos Collections (public/img/logos/cronos-collections.svg, en blanco)
// Fotos de relleno de Unsplash (libres) hasta tener las reales: ver CREDITOS-IMAGENES.md. Cada proyecto tiene su página en /proyectos/<slug>/.
// galeria (6 fotos, mismo orden que las páginas de proyecto de Fabrica): 0-1 a media anchura junto a la ficha, 2-5 a toda anchura tras «El reto».
const LOGO_PROVISIONAL = ruta('img/logos/cronos-collections.svg');
export const proyectos = [
  {
    slug: 'cronos-collections', foto: ruta('img/proyectos/cronos-collections-portada.webp'), galeria: [...[1, 2, 3, 4].map((n) => ruta(`img/proyectos/cronos-collections-${n}.webp`)), ruta('img/generales/video.webp'), ruta('img/generales/por-que.webp')], nombre: 'Cronos Collections', logo: LOGO_PROVISIONAL, anio: 2025, sector: 'Pendiente',
    etiquetas: ['Diseño web', 'Branding', 'Marketing de resultados'],
    intro: 'Texto provisional: aquí irá la presentación de Cronos Collections, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
  {
    slug: 'ledbox', foto: ruta('img/proyectos/ledbox-portada.webp'), galeria: [...[1, 2, 3, 4].map((n) => ruta(`img/proyectos/ledbox-${n}.webp`)), ruta('img/generales/video.webp'), ruta('img/generales/por-que.webp')], nombre: 'Ledbox', logo: LOGO_PROVISIONAL, anio: 2025, sector: 'Pendiente',
    etiquetas: ['Diseño web', 'Desarrollo'],
    intro: 'Texto provisional: aquí irá la presentación de Ledbox, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
  {
    slug: 'faustino-perez', foto: ruta('img/proyectos/faustino-perez-portada.webp'), galeria: [...[1, 2, 3, 4].map((n) => ruta(`img/proyectos/faustino-perez-${n}.webp`)), ruta('img/generales/video.webp'), ruta('img/generales/por-que.webp')], nombre: 'Faustino Pérez', logo: LOGO_PROVISIONAL, anio: 2024, sector: 'Pendiente',
    etiquetas: ['Branding', 'Diseño web'],
    intro: 'Texto provisional: aquí irá la presentación de Faustino Pérez, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
  {
    slug: 'cronoslive', foto: ruta('img/proyectos/cronoslive-portada.webp'), galeria: [...[1, 2, 3, 4].map((n) => ruta(`img/proyectos/cronoslive-${n}.webp`)), ruta('img/generales/video.webp'), ruta('img/generales/por-que.webp')], nombre: 'Cronoslive', logo: LOGO_PROVISIONAL, anio: 2024, sector: 'Pendiente',
    etiquetas: ['Diseño web', 'Desarrollo', 'SEO'],
    intro: 'Texto provisional: aquí irá la presentación de Cronoslive, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
];

export const servicios = [
  {
    titulo: 'Diseño y desarrollo web',
    fotos: [1, 2, 3].map((n) => ruta(`img/servicios/web-${n}.webp`)),
    texto: 'Webs modernas y adaptables, hechas para convertir: código limpio, diseño cuidado y una experiencia de uso fluida.',
    categorias: ['Consultoría UX/UI', 'Auditoría UX', 'Investigación de usuarios', 'Pruebas de usabilidad', 'Sistema de diseño', 'Wireframes y prototipos'],
  },
  {
    titulo: 'Marketing en redes sociales',
    fotos: [1, 2, 3].map((n) => ruta(`img/servicios/redes-${n}.webp`)),
    texto: 'Campañas con estrategia y datos detrás, pensadas para hacer crecer tu comunidad y llevar tu marca más lejos.',
    categorias: ['Estrategia de contenidos', 'Gestión de comunidad', 'Publicidad de pago', 'Analítica e informes', 'Optimización por plataforma'],
  },
  {
    titulo: 'SEO y marketing de contenidos',
    fotos: [1, 2, 3].map((n) => ruta(`img/servicios/seo-${n}.webp`)),
    texto: 'Posicionamiento con fondo: SEO y contenidos que se encuentran, se leen y dan resultados.',
    categorias: ['Estudio de palabras clave', 'Optimización on-page', 'Creación de contenidos', 'Enlaces de calidad'],
  },
  {
    titulo: 'Branding e identidad',
    fotos: [1, 2, 3].map((n) => ruta(`img/servicios/branding-${n}.webp`)),
    texto: 'Sistemas de marca claros y con carácter, que reflejan tus valores y se quedan en la memoria.',
    categorias: ['Estrategia de marca', 'Diseño de logotipo', 'Tono de voz', 'Sistema de color', 'Aplicaciones de identidad', 'Manual de marca'],
  },
];

export const testimonios = [
  { empresa: 'Cliente 01', sector: 'Piscinas naturales', texto: 'Desde que trabajamos con Slab recibimos consultas cada día. Tenemos más reuniones, varios proyectos en marcha y las conversiones han subido.' },
  { empresa: 'Cliente 02', sector: 'Arquitectura', texto: 'Ahora llegamos antes y mejor a nuestro público, sobre todo arquitectos y promotores. El camino hasta la venta es más corto.' },
  { empresa: 'Cliente 03', sector: 'Producto sostenible', texto: 'Nos ayudaron a mostrar la calidad y la sostenibilidad de nuestros productos. Hoy hablamos con muchos más profesionales y particulares.' },
];

export const cifras = [
  { valor: '3M+', texto: 'Impresiones de anuncios' },
  { valor: '22+', texto: 'Proyectos lanzados' },
  { valor: '98%', texto: 'Clientes satisfechos' },
  { valor: '36k+', texto: 'Visitas mensuales desde buscadores' },
];

// Equipo: nombres y fotos de relleno (Unsplash) hasta tener los reales.
export const equipo = [
  { nombre: 'Nombre Apellido', cargo: 'Fundador', foto: ruta('img/equipo/persona-1.webp') },
  { nombre: 'Nombre Apellido', cargo: 'Dirección digital', foto: ruta('img/equipo/persona-2.webp') },
  { nombre: 'Nombre Apellido', cargo: 'Dirección creativa', foto: ruta('img/equipo/persona-3.webp') },
];

// Persona de contacto de la tarjeta «Hablemos» (provisional).
export const responsable = { nombre: 'Nombre Apellido', cargo: 'Responsable de equipo', foto: ruta('img/equipo/responsable.webp') };

// Fotos de relleno de la sección «Experiencias» (provisionales).
export const fotosExperiencias = [1, 2, 3, 4].map((n) => ruta(`img/experiencias/persona-${n}.webp`));

// Imágenes generales de la home (provisionales, Unsplash).
export const imagenes = {
  porque: ruta('img/generales/por-que.webp'),
  video: ruta('img/generales/video.webp'),
  caso: ruta('img/generales/caso-de-estudio.webp'),
};
