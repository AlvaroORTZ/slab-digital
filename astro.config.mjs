import { defineConfig } from 'astro/config';

// Web estática: el hosting solo sirve archivos, se sube por FTP.
export default defineConfig({
  output: 'static',
});
