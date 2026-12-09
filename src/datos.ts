// Raíz de la web: «/» en slabdigital.es y «/slab-digital/» en GitHub Pages (BASE_PATH al compilar).
export const B = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
/** Ruta interna con la raíz delante: ruta('contacto/') → /slab-digital/contacto/ */
export const ruta = (p = '') => `${B}${p.replace(/^\//, '')}`;

// Datos de la marca. Todo lo que pone «(provisional)» se cambia aquí.
export const marca = {
  nombre: 'newo2',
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
  { texto: 'Contacto', url: ruta('contacto/') },
];

// Proyectos de ejemplo: cambiar por los reales. De momento todos llevan el mismo logo provisional
// (public/img/logos/proyecto-laguna.svg, en blanco) y las imágenes son bloques grises que marcan dónde irán las fotos.
// Cada proyecto tiene su página en /proyectos/<slug>/.
const LOGO_PROVISIONAL = ruta('img/logos/proyecto-laguna.svg');
export const proyectos = [
  {
    slug: 'proyecto-laguna', nombre: 'Proyecto Laguna', logo: LOGO_PROVISIONAL, anio: 2025, sector: 'Ocio y turismo',
    etiquetas: ['Marketing de resultados', 'Diseño web', 'Desarrollo', 'Notoriedad de marca'],
    intro: 'Proyecto Laguna es una marca de ocio al aire libre con años de recorrido. La ayudamos a diferenciarse en un mercado lleno de copias con una marca y un embudo de captación que transmiten claridad, confianza y llevan a la venta.',
    reto: 'Su sector está lleno de competidores que prometen lo mismo y la marca no conseguía explicar por qué era distinta.',
    retoTexto: 'Rehicimos su presencia digital con un mensaje claro, una web pensada para convertir y campañas que llevan a la gente adecuada hasta el formulario.',
    resultado: 'En tres meses, las consultas cualificadas se multiplicaron y el equipo comercial empezó a cerrar antes.',
    resultadoTexto: 'Posicionamiento, web nueva y campañas trabajando juntos desde el primer día, con medición para saber qué funciona.',
  },
  {
    slug: 'obrador-dulce', nombre: 'Obrador Dulce', logo: LOGO_PROVISIONAL, anio: 2025, sector: 'Alimentación',
    etiquetas: ['Branding'],
    intro: 'Obrador Dulce elabora repostería artesanal y quería dar el salto a tiendas gourmet sin perder su esencia de obrador de barrio.',
    reto: 'La marca no estaba a la altura del producto y en el lineal pasaba desapercibida.',
    retoTexto: 'Creamos una identidad nueva, un sistema de envases y un tono de voz cercano que se reconoce de un vistazo.',
    resultado: 'Entró en nuevas tiendas en el primer trimestre y las ventas en línea crecieron de forma constante.',
    resultadoTexto: 'Una marca coherente en el envase, la web y las redes, preparada para crecer.',
  },
  {
    slug: 'bosque-estudio', nombre: 'Bosque Estudio', logo: LOGO_PROVISIONAL, anio: 2024, sector: 'Arquitectura',
    etiquetas: ['Diseño web', 'Marketing de resultados', 'SEO'],
    intro: 'Bosque Estudio es un estudio de arquitectura que necesitaba una web que mostrara su trabajo y atrajera clientes de su zona.',
    reto: 'Tenía buenos proyectos, pero nadie los encontraba en los buscadores.',
    retoTexto: 'Diseñamos una web rápida centrada en sus obras y trabajamos el SEO local y los contenidos para aparecer cuando se les busca.',
    resultado: 'Las visitas desde buscadores se triplicaron y llegan más encargos de clientes de su zona.',
    resultadoTexto: 'Web, SEO y campañas medidas mes a mes para seguir mejorando.',
  },
  {
    slug: 'fachadas-norte', nombre: 'Fachadas Norte', logo: LOGO_PROVISIONAL, anio: 2024, sector: 'Construcción',
    etiquetas: ['Branding', 'Diseño web', 'Desarrollo'],
    intro: 'Fachadas Norte rehabilita fachadas para comunidades de vecinos y empresas, y quería una imagen a la altura de sus obras.',
    reto: 'Su imagen no transmitía la seriedad ni la calidad de su trabajo frente a constructoras más grandes.',
    retoTexto: 'Renovamos la marca y construimos una web clara, con casos reales y un presupuesto en línea sencillo.',
    resultado: 'Más peticiones de presupuesto y reuniones con administradores de fincas desde el primer mes.',
    resultadoTexto: 'Una marca sólida y una web que trabaja para el equipo comercial.',
  },
];

export const servicios = [
  {
    titulo: 'Diseño y desarrollo web',
    texto: 'Webs modernas y adaptables, hechas para convertir: código limpio, diseño cuidado y una experiencia de uso fluida.',
    categorias: ['Consultoría UX/UI', 'Auditoría UX', 'Investigación de usuarios', 'Pruebas de usabilidad', 'Sistema de diseño', 'Wireframes y prototipos'],
  },
  {
    titulo: 'Marketing en redes sociales',
    texto: 'Campañas con estrategia y datos detrás, pensadas para hacer crecer tu comunidad y llevar tu marca más lejos.',
    categorias: ['Estrategia de contenidos', 'Gestión de comunidad', 'Publicidad de pago', 'Analítica e informes', 'Optimización por plataforma'],
  },
  {
    titulo: 'SEO y marketing de contenidos',
    texto: 'Posicionamiento con fondo: SEO y contenidos que se encuentran, se leen y dan resultados.',
    categorias: ['Estudio de palabras clave', 'Optimización on-page', 'Creación de contenidos', 'Enlaces de calidad'],
  },
  {
    titulo: 'Branding e identidad',
    texto: 'Sistemas de marca claros y con carácter, que reflejan tus valores y se quedan en la memoria.',
    categorias: ['Estrategia de marca', 'Diseño de logotipo', 'Tono de voz', 'Sistema de color', 'Aplicaciones de identidad', 'Manual de marca'],
  },
];

export const testimonios = [
  { empresa: 'Cliente 01', sector: 'Piscinas naturales', texto: 'Desde que trabajamos con newo2 recibimos consultas cada día. Tenemos más reuniones, varios proyectos en marcha y las conversiones han subido.' },
  { empresa: 'Cliente 02', sector: 'Arquitectura', texto: 'Ahora llegamos antes y mejor a nuestro público, sobre todo arquitectos y promotores. El camino hasta la venta es más corto.' },
  { empresa: 'Cliente 03', sector: 'Producto sostenible', texto: 'Nos ayudaron a mostrar la calidad y la sostenibilidad de nuestros productos. Hoy hablamos con muchos más profesionales y particulares.' },
];

export const cifras = [
  { valor: '3M+', texto: 'Impresiones de anuncios' },
  { valor: '22+', texto: 'Proyectos lanzados' },
  { valor: '98%', texto: 'Clientes satisfechos' },
  { valor: '36k+', texto: 'Visitas mensuales desde buscadores' },
];

export const equipo = [
  { nombre: 'Nombre Apellido', cargo: 'Fundador' },
  { nombre: 'Nombre Apellido', cargo: 'Dirección digital' },
  { nombre: 'Nombre Apellido', cargo: 'Dirección creativa' },
];
