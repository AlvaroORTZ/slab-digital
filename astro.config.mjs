import { defineConfig } from 'astro/config';

// Web estática: el hosting solo sirve archivos, se sube por FTP.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  // La web vive en la raíz de slabdigital.es; BASE_PATH permite otra raíz si hiciera falta.
  base: process.env.BASE_PATH || '/',
  output: 'static',
});
