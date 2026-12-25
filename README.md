# farkhanmaul.id

Personal website for **Farkhan Maul**, built with **Astro 7** (static output, zero client JS) and hosted on **Cloudflare Pages**.

- Live: **https://farkhanmaul.id**

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview production build
```

## Deploy to Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist --project-name=farkhanmaul-web
```
