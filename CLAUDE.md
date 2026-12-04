# newo2 · guía para Claude Code

Web de newo2 (nombre provisional), agencia digital. Proyecto independiente: **no tiene nada que ver con Cronos Collection Cars**; no mezclar código, textos ni datos.

## Publicar

- Cada push a `main` ejecuta `.github/workflows/deploy-ftp.yml`: compila con Astro y sube `dist/` por FTP (`scripts/deploy-ftp.py`, subida incremental). Mientras no existan los secretos `FTP_HOST`, `FTP_USER` y `FTP_PASSWORD` en GitHub, solo compila.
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
src/components/secciones/*.astro  Secciones de la home, reutilizadas en las demás páginas
src/pages/                        Inicio, nosotros, proyectos, servicios y contacto
src/styles/global.css / inicio.css  Estilos
public/img/                       Texturas SVG y fotos de proyectos (public/img/proyectos/)
```

## Reglas

- Textos en español de España.
- Referencia de diseño y movimiento: blunt.ae (estructura y transiciones), con contenido propio. No copiar textos, logos ni fotos de esa web.
- Testimonios, cifras, equipo, email y teléfono son de ejemplo: sustituirlos por los reales antes de publicar.
- Todas las imágenes con `alt` descriptivo.
