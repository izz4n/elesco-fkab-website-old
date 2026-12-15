# ELESCO Content Update Guide

## Editing JSON Safely

JSON is strict. Follow these rules:

- Use double quotes around text.
- Put commas between items.
- Do not put a comma after the last item in a list.
- Keep the same field names unless the JavaScript is updated too.
- Preview the website after every change.

## Leadership

File:

```text
content/leadership.json
```

Used for:

- Executive Council
- Executive Committees

Recommended fields:

```json
{
  "role": "President",
  "focus": "Council Direction",
  "summary": "Short description",
  "responsibilities": ["Strategic direction", "Faculty communication"]
}
```

Committee records use:

```json
{
  "name": "Media & Publicity",
  "category": "Communications",
  "summary": "Short description"
}
```

## Programs & Activities

File:

```text
content/programs.json
```

Use this for workshops, technical talks, industrial visits, competitions, engineering outreach, community programs, leadership programs and future EPEXS activities.

Recommended fields:

```json
{
  "title": "Technical Workshops",
  "category": "Skill Development",
  "summary": "Short description",
  "tags": ["Workshops", "Technical Skills"]
}
```

## Partners & Collaborations

File:

```text
content/partners.json
```

Each partner should have more than a logo. Keep the description useful for visitors.

Recommended fields:

```json
{
  "name": "The Institution of Engineers, Malaysia",
  "shortName": "IEM",
  "category": "Professional Engineering Institution",
  "description": "Short description",
  "url": "https://www.myiem.org.my/"
}
```

## News & Announcements

File:

```text
content/announcements.json
```

Use this for program notices, event highlights, upcoming activities and leadership announcements.

Recommended fields:

```json
{
  "title": "Programs & Activities Updates",
  "category": "Program Updates",
  "dateLabel": "Ongoing",
  "summary": "Short description"
}
```

## Gallery

File:

```text
content/gallery.json
```

Current gallery entries are album categories. When real images are ready, add an image field and update the renderer in `script.js`.

Recommended future fields:

```json
{
  "title": "Industrial Visit",
  "category": "Industry Engagement",
  "dateLabel": "2026",
  "caption": "Short description",
  "image": "assets/gallery/industrial-visit-2026.webp",
  "alt": "ELESCO students during an industrial visit"
}
```

## Authenticity Rule

Do not publish fake numbers, fake awards, fake partners or fake photos. ELESCO should look credible because the content is true and maintainable.
