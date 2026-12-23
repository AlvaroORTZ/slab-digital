# Slab · guía para Claude Code

Web de Slab, agencia digital. Proyecto independiente: **no tiene nada que ver con Cronos Collection Cars**; no mezclar código, textos ni datos.

## Publicar

- Web oficial: https://slabdigital.es/, en el hosting propio. Cada push a `main` ejecuta `.github/workflows/deploy-ftp.yml`: compila con Astro y sube `dist/` por FTP a la carpeta raíz de la cuenta FTP (`scripts/deploy-ftp.py`, subida incremental). Mientras no existan los secretos `FTP_HOST`, `FTP_USER` y `FTP_PASSWORD` en GitHub, solo compila.
- Cada push a `main` también publica una copia de vista previa en GitHub Pages (`.github/workflows/pages.yml`): https://alvaroortz.github.io/slab-digital/, sin dominio propio en Settings → Pages.
- Páginas legales: `/privacidad/`, `/terminos/` y `/cookies/` (PaginaLegal.astro); titular en `titular` de `src/datos.ts`. Google Analytics: ID en `analytics.id`, solo se carga tras aceptar el aviso de cookies (AvisoCookies.astro). El formulario envía a `public/contacto.php` (mail() del hosting; destinatarios dentro del PHP).
- Rutas internas siempre con `ruta()` de `src/datos.ts` (nunca `/algo/` a pelo): la raíz se fija con la variable BASE_PATH al compilar (`/` en slabdigital.es y `/slab-digital/` en Pages).
- Al terminar cada cambio pedido: commit en `main` con mensaje claro en español y push.
- Nunca subir `.env` ni contraseñas (van en GitHub Secrets).

## Stack

- Astro 5, salida estática. Sin servidor propio: el formulario de contacto usa `contacto.php` del hosting y, si no hay PHP (vista previa en Pages), abre el correo (mailto).
- Fuentes alojadas en el propio proyecto (@fontsource: Sora Bold en mayúsculas para titulares e Inter para texto). Nada de Google Fonts ni terceros sin consentimiento.

## Estructura

```
src/datos.ts                      Todos los textos editables: marca, enlaces, proyectos (con foto y galería), servicios, testimonios, cifras, equipo y fotos de relleno
src/blog.ts                       Entradas del blog (textos propios de relleno)
src/layouts/Base.astro            Plantilla: cabecera, pie, telón de transición y apariciones al hacer scroll
src/transiciones.ts               Transición entre páginas (telón negro que sube, tapa y se va por arriba)
src/components/Cabecera.astro     Barra y menú al estilo Fabrica: panel blanco que baja con los enlaces grandes (escritorio, tableta y móvil)
src/components/PaginaCabecera.astro  Titular gigante de las páginas interiores
src/components/secciones/*.astro  Secciones de la home, reutilizadas en las demás páginas (TarjetaProyecto.astro: tarjeta de proyecto)
src/components/Articulos.astro    Rejilla de artículos del blog en 4 columnas (home, listado y «Más artículos» de cada entrada)
src/pages/                        Inicio, estudio (antes «nosotros»; /nosotros/ redirige), proyectos (lista y una página por proyecto en proyectos/[slug].astro), servicios, blog (lista y blog/[slug].astro) y contacto
src/assets/                       Texturas SVG (las procesa Astro para que valgan con cualquier raíz)
src/styles/global.css / inicio.css  Estilos
public/img/                       Fotos (proyectos, equipo, servicios, experiencias, generales y blog). Origen de cada una en CREDITOS-IMAGENES.md
```

## Reglas

- Textos en español de España.
- Referencia de diseño y movimiento: blunt.ae (estructura y transiciones), con contenido propio. No copiar textos, logos ni fotos de esa web.
- Testimonios, cifras, equipo, email y teléfono son de ejemplo: sustituirlos por los reales antes de publicar.
- Todas las imágenes con `alt` descriptivo.
- Colores, radios, huecos y fuentes: siempre con las variables de `:root` en `src/styles/global.css` (nunca colores a pelo). Tienen los mismos nombres y valores que el design system «Slab» (artefacto de la carpeta «Slab Digital»): si cambia uno, cambiar el otro.
- Espaciado copiado de blunt.ae (medido a 1700 px): márgenes 36 px, contenido máx. 1520 px, 108 px entre secciones, rejillas de 4 columnas con 4 px de hueco, radios 18/25 px. Mientras no haya fotos reales, los huecos llevan fotos de relleno de Unsplash dentro de `.bloque-gris` (`<img class="foto">`).
- No copiar imágenes ni textos de plantillas de pago que no se hayan comprado (p. ej. Fabrica de Framer): solo bancos libres como Unsplash.
