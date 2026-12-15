# ELESCO Maintenance Guide

## Who This Is For

This guide is for future ELESCO committees that need to update the website without depending on the original developers.

## What To Edit

For normal content updates, edit files in `content/`:

- `leadership.json`
- `programs.json`
- `partners.json`
- `announcements.json`
- `gallery.json`

For page structure changes, edit `index.html`.

For design and layout changes, edit `styles.css`.

For menu behavior or data rendering, edit `script.js`.

## What Not To Recreate

Do not recreate these removed sections without a new approved decision:

- Projects
- Achievements
- Departments

They were removed because the current website does not have sustainable, verified content for them.

## Basic Update Process

1. Create a feature branch from `develop`.
2. Edit the relevant JSON file.
3. Preview the site locally.
4. Check mobile layout.
5. Open a pull request.
6. Ask another team member to review.
7. Merge into `develop`.
8. Merge into `main` only when ready to publish.

## Local Preview

Run this from the project root:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:4173/index.html
```

Use a local server instead of opening the HTML file directly because JSON content is loaded with `fetch()`.

## Accessibility Checklist

Check these after every visible update:

- Skip link appears when focused.
- Keyboard focus is visible.
- Mobile menu opens and closes by keyboard.
- Escape closes the mobile menu.
- Links have meaningful labels.
- Headings stay in a logical order.
- No content becomes inaccessible on mobile.

## Responsive Checklist

Check these widths:

- 320px
- 375px
- 390px
- 414px
- 768px
- 820px
- 1024px
- 1366px
- 1440px
- 1920px

Look for horizontal scrolling, clipped text, oversized logos, unusable buttons and broken card layouts.

## Logo Maintenance

Current logo files are very large because they contain embedded image data. Keep using them only until official clean vector versions are available.

When replacing logos:

1. Keep the same filenames if possible.
2. Confirm the logo still looks identical.
3. Keep each logo ideally below 100 KB.
4. Test desktop, tablet and mobile sizes.
5. Keep the `.logo` class on logo images.
