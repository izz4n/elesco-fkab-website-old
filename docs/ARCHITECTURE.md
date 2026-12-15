# ELESCO Website Architecture

## Production Structure

```text
.
|-- index.html
|-- styles.css
|-- script.js
|-- assets/
|   |-- LOGO_ELESCO_FKAB.svg
|   `-- LOGO_USIM_FKAB.svg
|-- content/
|   |-- leadership.json
|   |-- programs.json
|   |-- partners.json
|   |-- announcements.json
|   `-- gallery.json
|-- docs/
|   |-- ARCHITECTURE.md
|   |-- MAINTENANCE_GUIDE.md
|   |-- CONTENT_UPDATE_GUIDE.md
|   |-- DEPLOYMENT_GUIDE.md
|   |-- FUTURE_CMS_STRATEGY.md
|   |-- GITHUB_WORKFLOW.md
|   |-- AUDIT_REPORT.md
|   `-- ROADMAP.md
`-- .github/
    `-- PULL_REQUEST_TEMPLATE.md
```

The deployable website is the root static site plus `assets/` and `content/`.
The `review-gemini-elesco-portal/` folder is a comparison artifact and should not be deployed.

## Approved Page Model

The current ELESCO website is an official institutional platform, not an EPEXS website.

Approved sections:

1. Home
2. About ELESCO
3. Leadership
4. Programs & Activities
5. Gallery
6. News & Announcements
7. Partners & Collaborations
8. Contact
9. Footer

Removed sections:

- Projects
- Achievements
- Departments

These sections should not be recreated unless a future committee has verified, sustainable content and an approved product decision.

## File Responsibilities

`index.html` owns page structure, metadata, semantic landmarks and static institutional copy.

`styles.css` owns design tokens, responsive layout, focus states, reusable cards and logo constraints.

`script.js` owns progressive enhancement: navigation behavior, focus trapping, section reveal, active navigation and JSON content rendering.

`content/*.json` owns repeatable content that future committees should be able to update without editing HTML.

## Content Data Model

Current content files:

- `content/leadership.json`: executive council and executive committees
- `content/programs.json`: program categories and activity areas
- `content/partners.json`: partner records with category, description and link
- `content/announcements.json`: recurring news and announcements
- `content/gallery.json`: gallery album categories

## Future Module Compatibility

EPEXS should be added as a future module under ELESCO, not as the homepage identity.

Recommended path:

```text
/events/epexs-2026/
```

Recommended EPEXS content can use the same approach:

```text
content/epexs-2026.json
```

## Logo Strategy

The current logo files are SVG containers with embedded raster PNG data:

- `assets/LOGO_ELESCO_FKAB.svg`: about 1 MB
- `assets/LOGO_USIM_FKAB.svg`: about 4.86 MB

The site constrains logo rendering and lazy-loads lower-priority instances. The best production improvement is to replace these with clean official vector exports.
