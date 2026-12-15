# ЖК «Діброва Парк» — сайт

A new version of [dibrovapark.com.ua](https://dibrovapark.com.ua/): a fully static site (HTML + CSS + vanilla JS), with no framework and no runtime dependencies. The ready-to-serve pages are in the repository root and in `ua/`, so it can be deployed to any static hosting (nginx, Apache, Netlify, GitHub Pages).

## Structure

| URL | Page |
| --- | --- |
| `/` | Home: offer, concept, location, readiness, layouts, real photos, construction, news, FAQ, form |
| `/ua/flats/` | Layout catalogue for building №7 (filter, sorting, plan card) + interactive floor plans |
| `/ua/buyers/` | Purchase terms, steps, sample contracts, parking, commissioning |
| `/ua/about/` | The project in figures, site plan, scale model, developer, permits and documents |
| `/ua/about/presentation/` | Landing page "Get the presentation" → `/ua/dyakuyemo/` |
| `/ua/gallery/` | Renderings, completed works, sales office, scale model |
| `/ua/gallery/hid-budivnytstva/` | Monthly photo reports, 2019–2026 |
| `/ua/news/`, `/ua/news/11/<id>/` | News (104 articles, URLs kept from the original site) |
| `/ua/contacts/` | Sales office, management company, after-sales service, map, panoramas |

Old URLs that were merged into other pages (`/ua/about/247/`, `/ua/gallery/maket/`, the construction archive by month, etc.) redirect to the matching sections of the new pages.

## Build

Requires Node.js 18+. There are no npm dependencies.

```bash
node _src/build.mjs
```

The generator (`_src/build.mjs`) renders all pages from:

- `_src/lib/content.mjs` — contacts, purchase terms, FAQ, documents (facts from the original site);
- `_src/data/*.json` — news, construction progress, building №7 layouts and floor plans, image manifest;
- `_src/pages/*.mjs` — page templates; `_src/lib/core.mjs` — header, footer, forms, SEO;
- `_src/styles/main.css` → `assets/css/main.css` (minified);
- `_src/scripts/*.js` → `assets/js/`.

All internal links are relative, so the site works both at the domain root and in a subfolder.

### Images

Source photos are converted into responsive WebP files (several widths + `srcset`):

```bash
python3 _src/tools/images.py <folder-with-originals> .
```

The script writes the files to `assets/img/` and the manifest to `_src/data/images.json`.

## Forms and analytics

Settings live in `assets/js/config.js` (source: `_src/scripts/config.js`) and can be edited without rebuilding:

- `formEndpoint` — where leads are sent. The default is the handler from the previous site, `/applications/_ajax/call_back.php` (GET, fields `name`, `tel`, `email`, `text`, `lang`; expects `{"result":1}`). The `text` field carries the request type, the chosen layout, the preferred contact method, the page and UTM tags.
- `productionHosts` — forms are actually sent and counters are loaded only on these domains. On any other host (local preview) forms run in demo mode.
- `analytics` — GTM, Facebook Pixel and Binotel IDs (from the previous site).

The `lead_form_open`, `lead_submit`, `phone_click`, `plan_view`, `plans_filter` and `video_play` events are pushed to `dataLayer`.

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/.
