import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://todddrinkwater.github.io',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: false,
    },
  },
});
