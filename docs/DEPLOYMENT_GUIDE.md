# ELESCO Deployment Guide

## Official URL

Current official website:

```text
https://elesco-usim.netlify.app/
```

Official social links:

```text
https://www.instagram.com/elescousim
https://www.tiktok.com/@elescousim
```

## Deployment Type

The website is a static site. It can be deployed on Netlify, GitHub Pages, Cloudflare Pages, Vercel static hosting or university hosting.

No build step is required.

## Files To Deploy

Deploy:

```text
index.html
styles.css
script.js
assets/
content/
```

Optional:

```text
docs/
```

Do not deploy:

```text
review-gemini-elesco-portal/
```

## Pre-Deployment Checklist

1. Confirm JSON files are valid.
2. Confirm official links are correct.
3. Confirm logos display correctly.
4. Test mobile and desktop layouts.
5. Test keyboard navigation.
6. Run Lighthouse if available.
7. Merge the approved release into `main`.

## Local Preview

Use a local server because the website loads JSON content:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:4173/index.html
```

## Performance Notes

The main performance risk remains the logo files. They are large SVG wrappers containing embedded raster images.

Recommended next improvement:

- Replace `LOGO_ELESCO_FKAB.svg` and `LOGO_USIM_FKAB.svg` with clean official vector exports.

## SEO Notes

The site includes:

- meta title
- meta description
- canonical URL
- Open Graph metadata
- Twitter Card metadata
- Organization structured data
- EducationalOrganization structured data
- WebSite structured data

When the official domain changes, update all absolute URLs in `index.html`.
