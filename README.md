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
| Case studies (Tiffinwala Co., Mitti & Mane, Brandooodle, Workshops and events) | `src/data/work.ts` |
| Colours, type and all styles | `src/styles/global.css` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |
| Pages | `src/pages/` |
| Logos, fonts, images, reel | `public/` |

Rules: the site never shows prices. Originals (Tiffinwala Co., Mitti & Mane) are always labelled as concept brands, never as clients. Workshops and events is labelled as our own concept, with a made-up school.

## Deploy on Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick this repository.
2. Framework preset: Astro. Build command `npm run build`, output directory `dist`.
3. After the first deploy, add the custom domains `brandooodle.co.in` and `www.brandooodle.co.in`.
4. Before changing DNS, copy the domain's existing MX and TXT records so business@brandooodle.co.in keeps working.

Every push to `main` then redeploys the site; every other branch gets its own preview link.

## Mood photos

Photos in `public/mood/` are free stock from Unsplash (Unsplash License: free for commercial use, no credit required). They are for mood only: never caption them as our own work. Sources:

- abstract-paint: https://unsplash.com/photos/1531913764164-f85c52e6e654
- brush-stroke: https://unsplash.com/photos/1513364776144-60967b0f800f
- brushes: https://unsplash.com/photos/1460661419201-fd4cecdf8a8b
- colour-corridor: https://unsplash.com/photos/1502691876148-a84978e59af8
- designer: https://unsplash.com/photos/1542744094-3a31f272c490
- desk: https://unsplash.com/photos/1497032628192-86f99bcd76bc
- ink-smoke: https://unsplash.com/photos/1541701494587-cb58502866ab
- marble: https://unsplash.com/photos/1557672172-298e090bd0f1
- palette: https://unsplash.com/photos/1452802447250-470a88ac82bc
- pastel-sphere: https://unsplash.com/photos/1618005198919-d3d4b5a92ead
- pink-glow: https://unsplash.com/photos/1620641788421-7a1c342ea42e
- pink-gradient: https://unsplash.com/photos/1579546929518-9e396f3cc809
- pink-smoke: https://unsplash.com/photos/1574169208507-84376144848b
- rainbow-blur: https://unsplash.com/photos/1550859492-d5da9d8e45f3
- rollers: https://unsplash.com/photos/1525909002-1b05e0c869d8
- swatches: https://unsplash.com/photos/1561070791-2526d30994b5
- swirl: https://unsplash.com/photos/1604871000636-074fa5117945
- wave: https://unsplash.com/photos/1618005182384-a83a8bd57fbe

## GitHub Pages

`.github/workflows/pages.yml` builds the site and publishes it on every push to `main`. In the repository's Settings → Pages, set Source to "GitHub Actions". Free GitHub accounts can only use Pages on a public repository.
