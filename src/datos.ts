// Raíz de la web: «/» en el hosting propio y «/slab-digital/» en GitHub Pages (BASE_PATH al compilar).
export const B = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
/** Ruta interna con la raíz delante: ruta('contacto/') → /slab-digital/contacto/ */
export const ruta = (p = '') => `${B}${p.replace(/^\//, '')}`;

// Datos de la marca. Todo lo que pone «(provisional)» se cambia aquí.
export const marca = {
  nombre: 'newo2',
  email: 'hola@newo2.com', // (provisional)
  telefono: '+34 600 000 000', // (provisional)
  lema: 'Convertimos la atención en ventas.',
};

export const enlaces = [
  { texto: 'Inicio', url: ruta('') },
  { texto: 'Nosotros', url: ruta('nosotros/') },
  { texto: 'Proyectos', url: ruta('proyectos/') },
  { texto: 'Servicios', url: ruta('servicios/') },
  { texto: 'Contacto', url: ruta('contacto/') },
];

// Proyectos de ejemplo: cambiar por los reales (nombre, año, servicios, foto en /public/img/proyectos/, texto alternativo y, si hay, logo en blanco en /public/img/logos/, que se pone delante de la foto).
export const proyectos = [
  { nombre: 'Proyecto Laguna', foto: ruta('img/proyectos/proyecto-laguna.webp'), logo: ruta('img/logos/proyecto-laguna.svg'), alt: 'App móvil de Proyecto Laguna en un iPhone sobre una superficie gris texturizada', anio: 2025, tono: 'a', etiquetas: ['Marketing de resultados', 'Diseño web', 'Desarrollo', 'Notoriedad de marca'] },
  { nombre: 'Obrador Dulce', foto: ruta('img/proyectos/obrador-dulce.webp'), alt: 'Pantalla de Obrador Dulce en un reloj inteligente con correa verde', anio: 2025, tono: 'b', etiquetas: ['Branding'] },
  { nombre: 'Bosque Estudio', foto: ruta('img/proyectos/bosque-estudio.webp'), alt: 'Tarjetas de visita amarillas de Bosque Estudio en las manos', anio: 2024, tono: 'c', etiquetas: ['Diseño web', 'Marketing de resultados', 'SEO'] },
  { nombre: 'Fachadas Norte', foto: ruta('img/proyectos/fachadas-norte.webp'), alt: 'Web móvil de Fachadas Norte en un iPhone sobre fondo naranja', anio: 2024, tono: 'd', etiquetas: ['Branding', 'Diseño web', 'Desarrollo'] },
  { nombre: 'Taller Martín', foto: ruta('img/proyectos/taller-martin.webp'), alt: 'Cartel publicitario digital de Taller Martín en una estación', anio: 2024, tono: 'e', etiquetas: ['Diseño web', 'Branding'] },
  { nombre: 'Grupo Horizonte', foto: ruta('img/proyectos/grupo-horizonte.webp'), alt: 'Web de Grupo Horizonte en un portátil sobre una silla transparente', anio: 2023, tono: 'f', etiquetas: ['Diseño web', 'Desarrollo', 'Branding', 'SEO'] },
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
