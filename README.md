# brandooodle.co.in

The Brandooodle website. Static site built with [Astro](https://astro.build), designed in the "Warm studio" direction from the Brandooodle brand guidelines (Ink, Cream, Doodle Pink, Poppins, the three rings).

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the site to dist/
```

## Where things live

| What | File |
| --- | --- |
| Contact details, services, process, promises, FAQ | `src/data/site.ts` |
| Case studies (Tiffinwala Co., Mitti & Mane, Brandooodle) | `src/data/work.ts` |
| Colours, type and all styles | `src/styles/global.css` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |
| Pages | `src/pages/` |
| Logos, fonts, images, reel | `public/` |

Rules: the site never shows prices. Originals (Tiffinwala Co., Mitti & Mane) are always labelled as concept brands, never as clients.

## Deploy on Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick this repository.
2. Framework preset: Astro. Build command `npm run build`, output directory `dist`.
3. After the first deploy, add the custom domains `brandooodle.co.in` and `www.brandooodle.co.in`.
4. Before changing DNS, copy the domain's existing MX and TXT records so business@brandooodle.co.in keeps working.

Every push to `main` then redeploys the site; every other branch gets its own preview link.
