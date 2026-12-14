# yushan.io

Portfolio site of Yu Shan Hsu, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Edit content

- **Case studies:** one Markdown file per project in `src/content/works/`. The frontmatter at the top holds the title, summary, cover image, meta and overview; the body is the page content. `order` sets the position on the home page, `next` sets the "Next" link.
- **Images:** put files in `public/images/` and reference them as `/images/file-name.png`.
- **Home page text:** `src/pages/index.astro`.
- **Nav, resume link, location:** `src/site.ts`.
- **Resume:** replace `public/resume.pdf`.
- **Styles:** `src/styles/global.css`.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

Every push to `main` builds and deploys the site automatically (`.github/workflows/deploy.yml`).
