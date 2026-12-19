# StepZone – Static Website (Angular 19)

Premium multi-brand footwear retail website. Progress. Elevate. Succeed.

## Pages (routes)
| Route          | Page                    |
|----------------|-------------------------|
| `/`            | Home                    |
| `/about`       | About, values, vision, mission |
| `/brands`      | Brands                  |
| `/collections` | Collections             |
| `/showroom`    | Showroom & Franchise    |
| `/contact`     | Contact + enquiry form  |

## Run locally
```bash
npm install
npm start          # http://localhost:4200
```

## Production build
```bash
npm run build      # output: dist/stepzone/browser
```
Upload the contents of `dist/stepzone/browser` to any static host
(Netlify, Vercel, GitHub Pages, Firebase Hosting, S3, cPanel…).

**Important:** because the site uses clean URLs (`/about`, `/brands`…), configure the host to
serve `index.html` for unknown paths (SPA fallback).
- Netlify: add a file `public/_redirects` containing `/*  /index.html  200`
- Apache: use an `.htaccess` rewrite to `index.html`
- Firebase: `"rewrites": [{"source":"**","destination":"/index.html"}]`

## Where things are
- `src/app/pages/*` – one component per page (HTML templates)
- `src/app/layout/*` – header and footer
- `src/styles.css` – global theme (colors are CSS variables at the top: `--red`, `--ink`, …)
- `public/img/*` – logo and photos (taken from the STEPZONE catalog)
- Contact form opens the visitor's email app addressed to stepzone.india@gmail.com
  (no backend needed). Replace `submit()` in `contact.component.ts` to post to your own API.

Fonts (Montserrat, Poppins) load from Google Fonts at runtime.
