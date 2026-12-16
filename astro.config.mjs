// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// `site` se agrega con el dominio (EMPRESA.dominio); hasta entonces no hay canónico ni JSON-LD.
// Canónico sin barra final: /contacto, no /contacto/. `format: 'file'` genera contacto.html.
export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
