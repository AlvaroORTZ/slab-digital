// Raíz de la web: «/» en slabdigital.es y «/slab-digital/» en GitHub Pages (BASE_PATH al compilar).
export const B = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
/** Ruta interna con la raíz delante: ruta('contacto/') → /slab-digital/contacto/ */
export const ruta = (p = '') => `${B}${p.replace(/^\//, '')}`;

// Datos de la marca. Todo lo que pone «(provisional)» se cambia aquí.
export const marca = {
  nombre: 'Slab',
  email: 'info@slabdigital.es',
  telefono: '923 197 833',
  lema: 'Convertimos la atención en ventas.',
  // Titular grande de la portada de la home, en tres líneas. La palabra resaltada va rotando entre las de la lista.
  titularPortada: {
    antetitulo: 'Agencia de Marketing Digital en Salamanca', // en pequeño, encima del titular
    linea1: 'Creamos',
    antes: '', // texto antes de la palabra en la 2.ª línea (vacío: la palabra sola)
    palabras: ['Experiencias', 'Productos', 'Servicios', 'Soluciones'],
    despues: 'digitales rentables',
    // Línea de texto debajo del titular
    texto: 'Todos los servicios necesarios para planificar y ejecutar tu estrategia de Marketing Digital de principio a fin.',
    // Servicios en dos columnas de 4 (se rellenan por columnas: los 4 primeros a la izquierda)
    servicios: ['Desarrollo web', 'Social media', 'Optimización SEO', 'SEM y Google Ads', 'Branding', 'UI/UX', 'Comercio electrónico', 'Email marketing'],
  },
};

export const enlaces = [
  { texto: 'Inicio', url: ruta('') },
  { texto: 'Estudio', url: ruta('estudio/') },
  { texto: 'Proyectos', url: ruta('proyectos/') },
  { texto: 'Servicios', url: ruta('servicios/') },
  { texto: 'Blog', url: ruta('blog/') },
  { texto: 'Contacto', url: ruta('contacto/') },
];

// Páginas legales (menú, pie y formulario)
export const legales = [
  { texto: 'Política de privacidad', url: ruta('privacidad/') },
  { texto: 'Términos de uso', url: ruta('terminos/') },
  { texto: 'Política de cookies', url: ruta('cookies/') },
];

// Titular de la web (aviso legal, privacidad y cookies). Datos facilitados por Alvaro el 2026-12-10.
export const titular = {
  razonSocial: 'Office 2000 Sistemas Ofimáticos SL',
  nombreComercial: 'Slab Digital',
  nif: 'B37214954',
  domicilio: 'Calle Cuarta 24, 37188 Carbajosa de la Sagrada (Salamanca), España',
  email: 'info@slabdigital.es',
  registro: 'Registro Mercantil: Tomo 5, Folio 219, Hoja 176, Inscripción 1ª',
  web: 'slabdigital.es',
};
// Fecha de la última revisión de los textos legales
export const legalesActualizados = '10 de diciembre de 2026';

// Google Analytics 4: pon aquí el ID de medición («G-XXXXXXXXXX»). Solo se carga si el visitante acepta las cookies analíticas.
export const analytics = { id: '' };

// Proyectos: nombres reales; textos, año, sector y servicios aún provisionales.
// Franja «Nuestros clientes» de la home. Con logo solo si tenemos el real; si no, el nombre en texto.
// Los logos se pintan en gris con una máscara, así que da igual el color del SVG.
// De momento todos con el logo de Cronos Collection Cars (lo pidió Alvaro) hasta tener los de cada cliente.
// Carrusel «Nuestros clientes» de la home. Logos en una tinta: se pintan en gris con una máscara, así que da igual su color
// (los que traen detalles en blanco tienen una versión «una tinta» con esos detalles calados). Logos en public/img/logos/.
const logoCliente = (archivo: string) => ruta(`img/logos/${archivo}`);
export const clientes: { nombre: string; logo?: string }[] = [
  { nombre: 'Cronos Collection Cars', logo: logoCliente('cronos-collection-cars.svg') },
  { nombre: 'Faustino Prieto', logo: logoCliente('faustino-prieto-positivo.svg') },
  { nombre: 'Ledbox', logo: logoCliente('ledbox-positivo.svg') },
  { nombre: 'Cronoslive', logo: logoCliente('cronoslive-una-tinta.svg') },
  { nombre: 'Abiomed', logo: logoCliente('clientes/abiomed.svg') },
  { nombre: 'Art Decor', logo: logoCliente('clientes/art-decor.svg') },
  { nombre: 'Biogás Guijuelo', logo: logoCliente('clientes/biogas-guijuelo.svg') },
  { nombre: 'Cosmética Profesional', logo: logoCliente('clientes/cosmetica-profesional.svg') },
  { nombre: 'Divo Ibérico', logo: logoCliente('clientes/divo-iberico.svg') },
  { nombre: 'Gamo Energías', logo: logoCliente('clientes/gamo-energias.svg') },
  { nombre: 'Inco Ingenieros', logo: logoCliente('clientes/inco-ingenieros.svg') },
  { nombre: 'Koob', logo: logoCliente('clientes/koob.svg') },
  { nombre: 'Mundosport', logo: logoCliente('clientes/mundosport.svg') },
];

// De momento todos llevan el logo de Cronos Collections (public/img/logos/cronos-collections.svg, en blanco)
// Orígenes de las fotos en CREDITOS-IMAGENES.md. Cada proyecto tiene su página en /proyectos/<slug>/.
// galeria (6 fotos, mismo orden que las páginas de proyecto de Fabrica): 0-1 a media anchura junto a la ficha, 2-5 a toda anchura tras «El reto».
const LOGO_PROVISIONAL = ruta('img/logos/cronos-collections.svg');
// De momento los 4 proyectos comparten portada y galería (fotos de stock compradas por Alvaro).
const GALERIA_PROVISIONAL = {
  portada: ruta('img/proyectos/galeria/portada.webp'),
  fotos: [ruta('img/proyectos/galeria/1a.webp'), ruta('img/proyectos/galeria/1b.webp'), ...['2', '3', '4', '5'].map((n) => ruta(`img/proyectos/galeria/${n}.webp`))],
};
export const proyectos = [
  {
    slug: 'cronos-collections', foto: ruta('img/proyectos/cronos-collections/portada.webp'), galeria: GALERIA_PROVISIONAL.fotos, nombre: 'Cronos Collections', logo: ruta('img/logos/cronos-collection-cars-negativo.svg'), anio: 2025, sector: 'Pendiente',
    etiquetas: ['Diseño web', 'Branding', 'Marketing de resultados'],
    intro: 'Texto provisional: aquí irá la presentación de Cronos Collections, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
  {
    slug: 'ledbox', foto: ruta('img/proyectos/ledbox/portada.webp'), galeria: GALERIA_PROVISIONAL.fotos, nombre: 'Ledbox', logo: ruta('img/logos/ledbox-negativo.svg'), anio: 2025, sector: 'Pendiente',
    etiquetas: ['Diseño web', 'Desarrollo'],
    intro: 'Texto provisional: aquí irá la presentación de Ledbox, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
  {
    slug: 'faustino-prieto', foto: ruta('img/proyectos/faustino-prieto/portada.webp'), galeria: GALERIA_PROVISIONAL.fotos, nombre: 'Faustino Prieto', logo: ruta('img/logos/faustino-prieto-negativo.svg'), anio: 2024, sector: 'Pendiente',
    etiquetas: ['Branding', 'Diseño web'],
    intro: 'Texto provisional: aquí irá la presentación de Faustino Prieto, qué hace y qué necesitaba cuando empezamos a trabajar juntos.',
    reto: 'Texto provisional: el problema de negocio que había que resolver.',
    retoTexto: 'Texto provisional: qué hicimos para resolverlo (marca, web, campañas…).',
    resultado: 'Texto provisional: el resultado principal, con cifras si las hay.',
    resultadoTexto: 'Texto provisional: resumen del trabajo y de cómo seguimos mejorando.',
  },
  {
    slug: 'cronoslive', foto: ruta('img/proyectos/cronoslive/portada.webp'), galeria: GALERIA_PROVISIONAL.fotos, nombre: 'Cronoslive', logo: ruta('img/logos/cronoslive-negativo.svg'), anio: 2024, sector: 'Pendiente',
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

// Preguntas frecuentes (sección FAQ de la home, componente Faq.astro). Textos propios; revisar plazos antes de publicar.
export const faq = {
  titulo: 'FAQ',
  texto: '¿Tienes dudas? Aquí respondemos a lo que más nos preguntan antes de empezar a trabajar juntos.',
  preguntas: [
    { pregunta: '¿Cuánto se tarda en hacer una web?', respuesta: 'Depende del tamaño y de lo que necesites. Una web corporativa suele estar lista en cuatro a seis semanas y una tienda online o un proyecto a medida puede llevar algo más. En la primera reunión te damos un calendario cerrado con cada entrega.' },
    { pregunta: '¿Hacéis webs a medida o usáis plantillas?', respuesta: 'Diseñamos cada web desde cero a partir de tu marca y tus objetivos. Nada de plantillas genéricas: código limpio, rápido y pensado para que la web venda.' },
    { pregunta: '¿Qué incluye vuestro servicio de SEO?', respuesta: 'Auditoría técnica, estudio de palabras clave, optimización de cada página, contenidos y enlaces de calidad. Cada mes te enviamos un informe claro con posiciones, visitas y próximos pasos.' },
    { pregunta: '¿Os encargáis de las redes sociales y la publicidad?', respuesta: 'Sí. Preparamos la estrategia, creamos el contenido, gestionamos la comunidad y lanzamos campañas de pago en Meta, Google y LinkedIn, siempre midiendo qué funciona para invertir mejor tu presupuesto.' },
    { pregunta: '¿Podéis renovar mi web o mi marca actual?', respuesta: 'Claro. Revisamos lo que ya tienes, conservamos lo que funciona y lo llevamos a otro nivel, tanto en diseño como en velocidad, posicionamiento e identidad de marca.' },
    { pregunta: '¿Cómo empezamos?', respuesta: 'Escríbenos o llámanos. Hablamos de tu proyecto, te enviamos una propuesta con precio y plazos y, si te encaja, nos ponemos manos a la obra.' },
  ],
};

// Testimonios DE EJEMPLO (empresa, sector y texto provisionales; fotos de Unsplash): sustituir por los reales.
export const testimonios = [
  { empresa: 'Cliente 01', sector: 'Piscinas naturales', texto: 'Desde que trabajamos con Slab recibimos consultas cada día. Tenemos más reuniones, varios proyectos en marcha y las conversiones han subido.' },
  { empresa: 'Cliente 02', sector: 'Arquitectura', texto: 'Ahora llegamos antes y mejor a nuestro público, sobre todo arquitectos y promotores. El camino hasta la venta es más corto.' },
  { empresa: 'Cliente 03', sector: 'Producto sostenible', texto: 'Nos ayudaron a mostrar la calidad y la sostenibilidad de nuestros productos. Hoy hablamos con muchos más profesionales y particulares.' },
];

// Cifras grandes bajo «Experiencias» (DE EJEMPLO: sustituir por las reales). Cuentan hacia arriba al verse.
export const cifras = [
  { numero: 3, signo: 'M+', texto: 'Impresiones de anuncios gestionadas' },
  { numero: 22, signo: '+', texto: 'Proyectos lanzados con éxito' },
  { numero: 98, signo: '%', texto: 'Clientes satisfechos' },
  { numero: 36, signo: 'k+', texto: 'Visitas mensuales desde buscadores' },
];

// Tarjeta resumen de «Experiencias» (DE EJEMPLO: nota media y número de proyectos provisionales).
export const valoracion = { nota: 4.9, proyectos: '25+' };

// Caso de estudio de la home (Cronos Collection). Cifras y cita del cliente dadas por Alvaro (2026-12-10).
// El gráfico de solicitudes es DE EJEMPLO: 6 meses inventados que acaban en ~1K y con +40 % sobre el mes anterior.
export const casoEstudio = {
  proyecto: 'cronos-collections',
  subtitulo: 'Branding, UI/UX, CMS, ERP, SEO/GEO',
  frase: 'Digitalización total para un negocio tradicional',
  datos: [
    { titulo: 'Tiempo de gestión:', valor: '−75 %', texto: 'De horas a segundos en emisión documental' },
    { titulo: 'Leads cualificados:', valor: '+185 %', texto: 'Fichas verificadas con transparencia fiscal (REBU) y contacto en un clic' },
  ],
  cita: { texto: '«Gracias a Slab hemos dado un salto definitivo en nuestra digitalización, optimizando cada proceso interno para seguir creciendo.»', autor: 'Iván López Cristobal' },
  velocidad: { nota: 99, titulo: 'Puntuación de velocidad', texto: 'Priorizamos el rendimiento sin renunciar al diseño ni a las funciones.' },
  // Solicitudes de información al mes: 1020 en noviembre, +40 % sobre las 730 de octubre.
  solicitudes: { total: 1, signo: 'K', subida: '+40 %', texto: 'Solicitudes de información / mes', barras: [['Jun', 360], ['Jul', 410], ['Ago', 390], ['Sep', 540], ['Oct', 730], ['Nov', 1020]] as [string, number][] },
};

// Equipo: nombres y fotos de relleno (Unsplash) hasta tener los reales.
export const equipo = [
  // texto: aparece al pasar el ratón (o al tocar en móvil). De momento lorem ipsum del largo del de Fabrica.
  { nombre: 'María Pía Pereyra', cargo: 'Directora de desarrollo', foto: ruta('img/equipo/maria-pia-pereyra.webp'), texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.' },
  { nombre: 'Álvaro Ortiz', cargo: 'Dirección creativa', foto: ruta('img/equipo/alvaro-ortiz.webp'), texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.' },
  { nombre: 'Pedro', cargo: 'Programador', foto: ruta('img/equipo/pedro.webp'), texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.' },
];

// Autor de las entradas del blog (provisional). La tarjeta «Hablemos» usa a la primera persona de `equipo`.
export const responsable = { nombre: 'Nombre Apellido', cargo: 'Responsable de equipo', foto: ruta('img/equipo/responsable.webp') };

// Fotos de relleno de la sección «Experiencias» (provisionales).
export const fotosExperiencias = [1, 2, 3, 4].map((n) => ruta(`img/experiencias/persona-${n}.webp`));

// Imágenes generales de la home (provisionales, Unsplash).
export const imagenes = {
  porque: ruta('img/generales/por-que.webp'),
  video: ruta('img/generales/video.webp'),
  caso: ruta('img/generales/caso-cronos.webp'),
};
