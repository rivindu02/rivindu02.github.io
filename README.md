# rivindu02.github.io

Personal portfolio of Rivindu Kumarage: robotics software, perception and embedded projects, each with its measured results.

Live at **https://rivindu02.github.io**.

## Stack

- [Astro](https://astro.build) static site, TypeScript strict, content collections for projects.
- Plain CSS with design tokens (`src/styles/global.css`), dark and light themes.
- Self-hosted IBM Plex Sans and JetBrains Mono through Fontsource.
- No client framework. About 1 kB of inline script for the theme toggle, project filters, reveal-on-scroll and pausing off-screen video.
- No trackers or cookies.

## Layout

```text
src/content/projects/   one Markdown case study per project (front matter schema in src/content.config.ts)
src/data/site.ts        profile, experience, skills
src/pages/              home, projects index, project pages, about, 404
src/assets/p/           still images, optimised to WebP at build
public/media/           looping clips (MP4/WebM) converted from GIFs, with poster frames
public/og/              Open Graph cards, rendered by scripts/make-og.mjs
social/                 1280x640 social preview images for the GitHub repositories
```

## Develop

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # astro check, then build to dist/
```

### Add a project

1. Create `src/content/projects/<slug>.md` with the front matter fields from `src/content.config.ts`.
2. Put images in `src/assets/p/` and reference them relatively. For clips, convert the GIF:

   ```bash
   ffmpeg -i in.gif -movflags +faststart -pix_fmt yuv420p \
     -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 24 public/media/<name>.mp4
   ffmpeg -i in.gif -vf "select=eq(n\,0)" -frames:v 1 public/media/<name>-poster.jpg
   ```

3. Regenerate the share cards: `CHROME=/path/to/chrome node scripts/make-og.mjs`.

## Quality gates

`.github/workflows/check.yml` runs on every pull request, and on `main` as the first job of the deploy:

- `astro check` and a full build
- link check with lychee
- Lighthouse CI (median of 3 runs), failing below 90 in performance or below 95 in accessibility, best practices or SEO
- axe accessibility scan of the main pages

`.github/workflows/deploy.yml` publishes `main` to GitHub Pages only after those checks pass. Actions are pinned to commit SHAs and the CI tools to exact versions; Dependabot updates both.

## Content

Text and project media are mine unless a project page credits a team or an upstream project. Code is MIT licensed.
