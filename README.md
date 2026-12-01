# Jai Hind NRI Properties website

A small marketing site: a home page, an About page, an Our works page, a Contact page and four service pages. It is built with React, Vite and Tailwind and has no backend; enquiries go to WhatsApp.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on http://localhost:3000 |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site to check it |
| `npm run images` | Makes the web versions of the photos (see below) |
| `npm run lint` | Type check |

## Before going live

- Build with the real address of the site, for example `SITE_URL=https://your-domain npm run build`, or put `SITE_URL` in `.env.production`. That adds the canonical links, structured data, `sitemap.xml` and full share-image addresses. Without it the build prints a warning and leaves them out.
- `public/_headers` and `public/_redirects` set caching and the `/index.html` redirect on Netlify and Cloudflare Pages. Other hosts need the same rules in their own settings.
- Replace the placeholders that are still in the text: the list of cities (About), the ISO 9001 and "fully certified" claims, the testimonial.
- The home page text is draft copy to be read through with the client: the 3E section (economy, efficiency, effectiveness) and the questions and answers (`FAQS` in `src/data.ts`, the 3E wording in `src/components/ThreeE.tsx`). The About page still has its original text. The "How it works" steps were taken off the home page on request; `src/components/HowItWorks.tsx` and `HOW_IT_WORKS_STEPS` are still in the code if they come back.
- Our works has two case studies and four before and after works. The first case study (the house in Valasaravakkam) is the client's real project, from their own note and photo. The entries marked "Sample text" (the second case study, and the bathroom and terrace before and after works) are placeholders: replace them with the client's real projects (see below).
- The home page map ("Our work, across Tamil Nadu") is draft too: the three kinds of work, the nine cities and what is said about each (`WORK_KINDS` and `WORK_SITES` in `src/data.ts`). Check the cities with the client. Its photos are stock pictures that illustrate the kind of work; replace them with the company's own (put them in a `source-images/` folder, add a group for them in `scripts/optimize-images.mjs` with widths 640 and 1280, and point `image` at them). The map draws Tamil Nadu's 38 districts, from geoBoundaries data under the Open Database Licence; the licence asks for a credit wherever the map is shown. The credit line that stood under the map was removed on request, so the credit now lives only in the header of `src/tamilNaduDistricts.ts` and in this file.

## Photos

The photos the site uses are made from the originals in `source-images/` and written to `public/images/` as AVIF and WebP in several widths. To change a photo, replace the file in `source-images/` (same name) and run `npm run images`. The originals are never served. `src/components/Photo.tsx` picks the right file for the screen.

The five Tamil Nadu photos in the home page background (`source-images/tamil-nadu/`) come from Wikimedia Commons. Three are public domain or CC0 and need no credit. Two are Creative Commons licensed and ask for the photographer to be credited: Marina beach and the Nilgiri mountain railway. The credit is not shown on the site yet; either add it (the photographer's name is on each photo's Commons page) or replace those two photos. The photos that were taken out of use are kept in `source-images/archive/`.

## Adding projects to Our works

The page has two parts, both written in `src/works.ts`: the case studies (`CASE_STUDIES`: the photo of a project beside a short description and the steps of how it was done) and the before and after works (`BEFORE_AFTER`: a before photo beside an after photo, with a title and a line of text).

1. Put the photo in `source-images/works/` (for example `kovai-flat.jpg`) and run `npm run images`.
2. Add an entry to `CASE_STUDIES` (`title`, `kind`, optional `location`, `summary`, `steps`, and `photo`: `images/works/` plus the file name without the extension, for example `images/works/kovai-flat`) or to `BEFORE_AFTER` (`title`, `text`, `before` and `after`, written the same way). Until a photo is given the page shows a "Photo coming soon" panel.

Entries marked `sample: true` are placeholders and carry a "Sample text" tag. To replace one, write the real words, add the photo and delete the `sample: true` line. The first case study (the house in Valasaravakkam) is a real project and has no flag. `WORKS`, `WORK_CATEGORIES` and `components/WorksGallery.tsx` are an older gallery that no page uses any more.

## Where things are

- `index.html`, `about.html`, `works.html`, `contact.html`, `services/*.html`: one file per page, each with its own title and description. They all load `src/main.tsx`.
- `src/data.ts`: the service pages, the kinds of work and the cities on the home page map, the Tamil Nadu places in the home page background, the steps, the questions and answers, and the phone number.
- `src/works.ts`: the projects on the Our works page.
- `src/pages/`: the page layouts. `src/components/`: the parts they are made of.
- `src/tamilNaduMap.ts`: the Tamil Nadu outline for the home page map, generated from Natural Earth data (public domain), and the pin of each city on it. A new city needs a pin here, placed inside the outline and inside its own district (100 map units are one degree of latitude), and the district's id in `WORK_SITES`.
- `src/tamilNaduDistricts.ts`: the 38 district outlines in the same map units, generated from geoBoundaries data (the credit and licence are in its header). It is a separate chunk of code, fetched when the map is about to scroll into view.
- `vite.config.ts`: the build, including the sitemap, robots.txt, canonical links and structured data.
# nri
