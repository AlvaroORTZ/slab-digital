# newo2 · guía para Claude Code

Web de newo2 (nombre provisional), agencia digital. Proyecto independiente: **no tiene nada que ver con Cronos Collection Cars**; no mezclar código, textos ni datos.

## Publicar

- Web oficial: https://slabdigital.es/, en el hosting propio. Cada push a `main` ejecuta `.github/workflows/deploy-ftp.yml`: compila con Astro y sube `dist/` por FTP a la carpeta raíz de la cuenta FTP (`scripts/deploy-ftp.py`, subida incremental). Mientras no existan los secretos `FTP_HOST`, `FTP_USER` y `FTP_PASSWORD` en GitHub, solo compila.
- Cada push a `main` también publica una copia de vista previa en GitHub Pages (`.github/workflows/pages.yml`): https://alvaroortz.github.io/slab-digital/, sin dominio propio en Settings → Pages.
- Rutas internas siempre con `ruta()` de `src/datos.ts` (nunca `/algo/` a pelo): la raíz se fija con la variable BASE_PATH al compilar (`/` en slabdigital.es y `/slab-digital/` en Pages).
- Al terminar cada cambio pedido: commit en `main` con mensaje claro en español y push.
- Nunca subir `.env` ni contraseñas (van en GitHub Secrets).

## Stack

- Astro 5, salida estática. Sin servidor: los formularios abren el correo (mailto).
- Fuentes alojadas en el propio proyecto (@fontsource: Anton e Inter). Nada de Google Fonts ni terceros sin consentimiento.

## Estructura

```
src/datos.ts                      Todos los textos editables: marca, enlaces, proyectos (con foto y alt), servicios, testimonios, cifras y equipo
src/layouts/Base.astro            Plantilla: cabecera, pie, telón de transición y apariciones al hacer scroll
src/transiciones.ts               Transición entre páginas (telón negro que sube, tapa y se va por arriba)
src/components/Cabecera.astro     Barra superior (texto que rueda al pasar el ratón) y menú a pantalla completa en móvil
src/components/PaginaCabecera.astro  Titular gigante de las páginas interiores
src/components/secciones/*.astro  Secciones de la home, reutilizadas en las demás páginas (TarjetaProyecto.astro: tarjeta de proyecto)
src/pages/                        Inicio, nosotros, proyectos (lista y una página por proyecto en proyectos/[slug].astro), servicios y contacto
src/assets/                       Texturas SVG (las procesa Astro para que valgan con cualquier raíz)
src/styles/global.css / inicio.css  Estilos
public/img/proyectos/             Fotos de proyectos
```

## Reglas

- Textos en español de España.
- Referencia de diseño y movimiento: blunt.ae (estructura y transiciones), con contenido propio. No copiar textos, logos ni fotos de esa web.
- Testimonios, cifras, equipo, email y teléfono son de ejemplo: sustituirlos por los reales antes de publicar.
- Todas las imágenes con `alt` descriptivo.
- Espaciado copiado de blunt.ae (medido a 1700 px): márgenes 36 px, contenido máx. 1520 px, 108 px entre secciones, rejillas de 4 columnas con 4 px de hueco, radios 18/25 px. Mientras no haya fotos, las imágenes son bloques grises (`.bloque-gris`).
