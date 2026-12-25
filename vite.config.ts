import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// For subpath hosts (e.g. GitHub Pages), build with:
//   VITE_BASE_PATH=/sora-coffee/ VITE_SITE_URL=https://zentr1xxx.github.io/sora-coffee npm run build
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  const base = env.VITE_BASE_PATH || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');
  const ogImageUrl = siteUrl
    ? `${siteUrl}/images/hero-interior.webp`
    : `${normalizedBase}images/hero-interior.webp`;

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'rewrite-og-image-origin',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            if (ogImageUrl === '/images/hero-interior.webp') return html;
            return html.replace(
              'content="/images/hero-interior.webp"',
              `content="${ogImageUrl}"`
            );
          },
        },
      },
    ],
  };
});
