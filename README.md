# todddrinkwater.github.io

Personal site for Todd Drinkwater — built with Astro, self-hosted **IBM Plex Sans** and **IBM Plex Mono**, Warm Paper / Graphite Dark palettes, and Soft filter pills.

## Local Development

```bash
npm install
npm run dev
```

## Publishing a New Note

1. Duplicate `src/content/notes/_template.md` to a new slug, e.g. `src/content/notes/my-first-post.md`.
2. Fill in `title`, `date`, `summary`, and `tags` (e.g. `Architecture`, `Coding`, `Design`, `Marketing`, `Product`), and set `draft: false`.
3. Commit and push to `master`. GitHub Actions builds and deploys automatically—the **Notes** nav link, Soft topic filters, and RSS feed activate as soon as the first note is published.
