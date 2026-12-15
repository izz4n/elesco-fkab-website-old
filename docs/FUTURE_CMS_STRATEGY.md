# Future CMS Strategy

## Recommendation

Recommended option for ELESCO:

```text
Decap CMS
```

Reason: Decap CMS works well with GitHub, static websites and content files. It is easier for a student organization to maintain than a self-hosted CMS, and it keeps content changes reviewable through Git.

## Current Readiness

The site is already prepared for a CMS because repeatable content has been moved into JSON files:

- leadership
- programs
- partners
- announcements
- gallery

This means a CMS can later edit content files without changing the page layout.

## CMS Comparison

### Decap CMS

Best fit for ELESCO.

Pros:

- GitHub-friendly
- works with static sites
- low hosting complexity
- content changes can be reviewed through pull requests
- suitable for student handover

Cons:

- needs initial configuration
- editing interface is simpler than commercial CMS tools

### Sanity CMS

Good if the team wants a polished editing interface.

Pros:

- strong editing experience
- flexible content modeling
- good long-term scalability

Cons:

- more concepts to learn
- depends on an external hosted service
- requires schema setup and ongoing account management

### Strapi

Not recommended as the first CMS for ELESCO.

Pros:

- powerful
- supports complex content and roles
- can support future portals

Cons:

- requires backend hosting
- needs database maintenance
- higher technical burden for future student committees

## Suggested Path

1. Keep using JSON files for the current version.
2. Add Decap CMS when content updates become frequent.
3. Move announcements and gallery first.
4. Move leadership, programs and partners after the committee is comfortable.
5. Consider Sanity only if the team wants a richer editing system.
6. Consider Strapi only if ELESCO later builds login-based systems.
