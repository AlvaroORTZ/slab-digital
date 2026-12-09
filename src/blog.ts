// Entradas del blog. Textos propios de relleno (provisionales) y fotos de Unsplash: ver CREDITOS-IMAGENES.md.
// Cada entrada: slug (URL), título, fecha (AAAA-MM-DD), resumen, foto, alt y bloques de texto con subtítulo.
import { ruta } from './datos';

export interface Entrada {
  slug: string;
  titulo: string;
  fecha: string;
  categoria: string;
  resumen: string;
  foto: string;
  alt: string;
  intro: string;
  bloques: { subtitulo: string; texto: string[]; lista?: string[] }[];
  cierre: string;
}

const foto = (n: string) => ruta(`img/blog/${n}.webp`);

export const entradas: Entrada[] = [
  {
    slug: 'una-web-que-vende',
    titulo: 'Cómo una web bien hecha puede cambiar tu negocio',
    fecha: '2026-11-24',
    categoria: 'Diseño web',
    resumen: 'Tu web trabaja las 24 horas. Te contamos qué la convierte en tu mejor comercial y no en un folleto olvidado.',
    foto: foto('web-que-vende'),
    alt: 'Equipo revisando el diseño de una web en varias pantallas de ordenador',
    intro: 'Muchas empresas tienen web porque «hay que tenerla». El problema es que una web hecha sin objetivo se queda en escaparate: bonita, pero muda. Cuando se piensa como una herramienta de venta, todo cambia.',
    bloques: [
      { subtitulo: 'Primero, el objetivo', texto: ['Antes de elegir colores o fotos, hay que decidir qué tiene que pasar cuando alguien entra: que pida presupuesto, que reserve, que compre o que llame. Cada página debe empujar hacia esa acción.', 'Si no sabes qué quieres que haga tu visitante, él tampoco lo sabrá.'] },
      { subtitulo: 'Claridad antes que adornos', texto: ['En los primeros segundos el usuario tiene que entender qué haces, para quién y por qué tú. Un titular claro y una llamada a la acción visible valen más que cualquier animación.'] },
      { subtitulo: 'Medir para mejorar', texto: ['Una web no se termina el día que se publica. Con analítica bien configurada sabrás qué páginas funcionan, dónde se van las visitas y qué cambios mejoran los resultados.'] },
    ],
    cierre: 'Una buena web no es un gasto: es la pieza que une tu marca, tus campañas y tus ventas.',
  },
  {
    slug: 'psicologia-del-color',
    titulo: 'La psicología del color en la marca',
    fecha: '2026-11-17',
    categoria: 'Branding',
    resumen: 'Los colores despiertan emociones y empujan decisiones. Así puedes usarlos con intención en tu identidad.',
    foto: foto('color-y-marca'),
    alt: 'Pasillo con paredes pintadas de franjas de colores vivos',
    intro: 'El color es lo primero que percibimos de una marca, incluso antes de leer su nombre. Elegirlo «porque nos gusta» es desaprovechar una de las herramientas más potentes del branding.',
    bloques: [
      { subtitulo: 'Cada color cuenta algo', texto: ['Los azules transmiten confianza y calma; los rojos, energía y urgencia; los verdes, naturaleza y equilibrio; los negros, elegancia y autoridad. No son reglas fijas, pero sí asociaciones que el público ya trae aprendidas.'] },
      { subtitulo: 'Contexto y competencia', texto: ['Un color funciona en relación con los demás. Si todo tu sector usa azul, un tono distinto puede ayudarte a destacar, siempre que encaje con lo que quieres transmitir.'] },
      { subtitulo: 'Un sistema, no un color', texto: ['Una paleta útil tiene:'], lista: ['Un color principal que te identifique', 'Uno o dos colores de apoyo', 'Neutros para textos y fondos', 'Contraste suficiente para que todo el mundo pueda leer'] },
    ],
    cierre: 'Define tu paleta con intención y úsala con constancia: así el color se convierte en memoria de marca.',
  },
  {
    slug: 'velocidad-web',
    titulo: 'Por qué la velocidad de tu web puede hacerte ganar o perder clientes',
    fecha: '2026-11-10',
    categoria: 'Rendimiento',
    resumen: 'Cada segundo de carga cuenta. Te explicamos cómo afecta la velocidad a la conversión y qué hacer para mejorarla.',
    foto: foto('velocidad-web'),
    alt: 'Persona revisando gráficas de analítica web en un portátil',
    intro: 'Nadie espera a que cargue una web lenta, sobre todo desde el móvil. Una página que tarda demasiado pierde visitas, posiciones en Google y, al final, ventas.',
    bloques: [
      { subtitulo: 'Lo que más pesa', texto: ['Casi siempre son los mismos culpables:'], lista: ['Imágenes grandes sin comprimir', 'Demasiados scripts de terceros', 'Plantillas cargadas de funciones que no se usan', 'Un alojamiento lento o sin caché'] },
      { subtitulo: 'Mejoras rápidas', texto: ['Servir imágenes en formatos modernos y al tamaño justo, cargar solo lo necesario y alojar las fuentes en tu propio dominio suele dar una mejora visible en pocos días.'] },
      { subtitulo: 'Medir con datos reales', texto: ['Herramientas como PageSpeed Insights muestran cómo perciben tu web los usuarios reales. Revísalas tras cada cambio importante.'] },
      { subtitulo: 'Lo que ganas', texto: ['Una web rápida suele traer:'], lista: ['Más conversiones', 'Mejores posiciones en Google', 'Usuarios más satisfechos', 'Menos rebote'] },
    ],
    cierre: 'Una web rápida se nota en la experiencia, en el posicionamiento y en la cuenta de resultados.',
  },
  {
    slug: 'modo-oscuro',
    titulo: 'Modo oscuro: ¿moda pasajera o algo imprescindible?',
    fecha: '2026-11-03',
    categoria: 'Diseño web',
    resumen: 'Cada vez más marcas ofrecen modo oscuro. ¿Mejora de verdad la experiencia o es solo estética?',
    foto: foto('modo-oscuro'),
    alt: 'Pantalla de móvil con iconos sobre fondo oscuro',
    intro: 'El modo oscuro ya viene de serie en móviles y ordenadores, y muchos usuarios esperan que las webs lo respeten. Pero no siempre es buena idea aplicarlo sin pensar.',
    bloques: [
      { subtitulo: 'Ventajas', texto: ['Cansa menos la vista con poca luz, ahorra batería en pantallas OLED y da un aire más sobrio a algunas marcas.'] },
      { subtitulo: 'Riesgos', texto: ['Los textos largos se leen peor si el contraste no está bien ajustado, y los colores de marca pueden cambiar de carácter sobre fondo negro.'] },
      { subtitulo: 'Cómo hacerlo bien', texto: ['Diseñar las dos versiones desde el principio, revisar el contraste y dejar que el usuario elija es la forma más segura de acertar.'] },
    ],
    cierre: 'No es obligatorio, pero si lo ofreces, hazlo bien: a medias resta más de lo que suma.',
  },
  {
    slug: 'tipografia',
    titulo: 'El futuro de la tipografía en la web',
    fecha: '2026-10-27',
    categoria: 'Branding',
    resumen: 'La tipografía no es solo elegir una fuente: marca el tono y la forma en que la gente lee tu marca.',
    foto: foto('tipografia'),
    alt: 'Tipos de imprenta antiguos de metal ordenados en una caja',
    intro: 'La letra es la voz de una marca por escrito. Las tendencias cambian, pero hay ideas que se están quedando para mucho tiempo.',
    bloques: [
      { subtitulo: 'Titulares grandes', texto: ['Los titulares a gran tamaño, con poco texto y mucho aire, dan personalidad y jerarquía sin necesidad de imágenes.'] },
      { subtitulo: 'Fuentes variables', texto: ['Una sola fuente variable ofrece todos los pesos y anchos en un único archivo: más flexibilidad de diseño y webs más ligeras.'] },
      { subtitulo: 'Legibilidad ante todo', texto: ['Por muy expresivo que sea un titular, el texto corrido debe leerse bien en cualquier pantalla: tamaño suficiente, buen interlineado y contraste.'] },
    ],
    cierre: 'Elige pocas fuentes, úsalas con coherencia y deja que la tipografía haga parte del trabajo de marca.',
  },
  {
    slug: 'brutalismo',
    titulo: 'Brutalismo en el diseño web: ¿estética valiente o mala experiencia?',
    fecha: '2026-10-20',
    categoria: 'Tendencias',
    resumen: 'El diseño brutalista rompe las normas a propósito. Analizamos cuándo funciona y cuándo espanta a los clientes.',
    foto: foto('brutalismo'),
    alt: 'Edificio de hormigón de estilo brutalista visto desde abajo',
    intro: 'Como la arquitectura de la que toma el nombre, el brutalismo web apuesta por lo crudo: bloques duros, tipografías enormes y poca decoración.',
    bloques: [
      { subtitulo: 'Por qué llama la atención', texto: ['En un mundo de webs que se parecen todas, una propuesta radical se recuerda. Para marcas creativas puede ser una declaración de intenciones.'] },
      { subtitulo: 'El peligro', texto: ['Si la navegación se vuelve confusa o los textos cuestan de leer, el usuario se marcha. La rebeldía visual no puede romper la usabilidad.'] },
      { subtitulo: 'El punto medio', texto: ['Tomar del brutalismo la fuerza visual y la sencillez, y mantener una estructura clara, suele dar lo mejor de los dos mundos.'] },
    ],
    cierre: 'Atrévete con la estética, pero que el usuario siempre sepa dónde está y qué puede hacer.',
  },
  {
    slug: 'ilustracion-a-medida',
    titulo: 'Por qué las ilustraciones a medida hacen las marcas más memorables',
    fecha: '2026-10-13',
    categoria: 'Branding',
    resumen: 'Las fotos de banco están en todas partes. Una ilustración propia hace que tu marca no se confunda con ninguna otra.',
    foto: foto('ilustracion'),
    alt: 'Mano dibujando un retrato a lápiz en un cuaderno',
    intro: 'Cuando varias empresas usan la misma foto de banco, nadie recuerda quién era quién. La ilustración propia es una forma sencilla de tener un lenguaje visual único.',
    bloques: [
      { subtitulo: 'Un estilo reconocible', texto: ['Un trazo, una paleta y unos personajes propios se reconocen aunque no aparezca el logo.'] },
      { subtitulo: 'Explica lo difícil', texto: ['Los servicios abstractos o técnicos se entienden mejor con una ilustración que con una foto genérica.'] },
      { subtitulo: 'Coherencia en todos los canales', texto: ['Web, redes, presentaciones y anuncios ganan unidad cuando comparten el mismo estilo de ilustración.'] },
    ],
    cierre: 'Invertir en ilustración propia es invertir en que te recuerden.',
  },
];

/** Fecha en español: 2026-11-24 → 24 de noviembre de 2026 */
export const fechaLarga = (f: string) =>
  new Date(`${f}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
