import { defineConfig } from 'astro/config';

// Web estática: el hosting solo sirve archivos, se sube por FTP.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  // En GitHub Pages la web vive en /slab-digital/; en el hosting propio, en la raíz.
  base: process.env.BASE_PATH || '/',
  output: 'static',
});
