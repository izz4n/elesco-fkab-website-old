# ELESCO Website Audit Report

## Executive Summary

The existing site had a strong institutional direction and already communicated ELESCO as more than a student club. The main gaps were production readiness: accessibility, SEO metadata, mobile navigation robustness, logo performance, documentation, and future content governance.

The refactor preserves the official ELESCO identity while strengthening trust, maintainability, responsiveness, and deployment readiness.

## Issue 1: Oversized Logo Assets

Problem: `LOGO_ELESCO_FKAB.svg` is about 1 MB and `LOGO_USIM_FKAB.svg` is about 4.86 MB.

Root cause: Both SVG files contain embedded base64 PNG raster data.

Impact: Large page weight, slower first load, slower mobile experience, weaker Lighthouse performance.

Severity: High.

Recommended solution: Obtain clean vector exports from the original logo source files. Until then, constrain rendering, preload only the primary logo, lazy-load lower-priority logo instances, and prevent layout shifts.

Implemented: Defensive `.logo` CSS, desktop/tablet/mobile logo limits, lazy loading for secondary logos, preload for the primary ELESCO logo.

## Issue 2: Missing Full SEO Metadata

Problem: The site had only basic title and description.

Root cause: No Open Graph, Twitter Card, canonical, keyword, or structured data setup.

Impact: Weaker search visibility and less polished sharing previews.

Severity: Medium.

Recommended solution: Add production metadata and schema.org markup.

Implemented: Meta title, description, keywords, canonical URL, Open Graph, Twitter Card, and schema.org Organization/EducationalOrganization/WebSite graph.

## Issue 3: Accessibility Gaps

Problem: The site lacked a skip link, robust focus indicators, full mobile menu keyboard support, and stronger ARIA relationships.

Root cause: Navigation JavaScript was functional but minimal.

Impact: Keyboard and screen reader users could have a weaker experience.

Severity: High.

Recommended solution: Implement WCAG 2.1 AA-oriented patterns.

Implemented: Skip link, visible focus states, `aria-controls`, active section `aria-current`, focus trap for mobile navigation, Escape close behavior, semantic landmarks, labeled contact fields.

## Issue 4: Mobile Navigation Breakpoint Risk

Problem: The desktop navigation could become crowded around tablet and small laptop widths.

Root cause: The menu only switched to mobile layout at 940px.

Impact: Potential overflow or cramped navigation around 1024px.

Severity: Medium.

Recommended solution: Move mobile navigation breakpoint earlier and improve menu behavior.

Implemented: Mobile navigation now activates at 1080px, with keyboard support and scrollable menu content.

## Issue 5: Responsive Hardening Needed

Problem: The CSS used a few broad breakpoints but did not explicitly account for the requested viewport widths.

Root cause: Good general responsiveness, but not enough defensive rules for narrow devices.

Impact: Possible text clipping, oversized headings, and cramped cards on 320px to 414px screens.

Severity: Medium.

Recommended solution: Add targeted layout rules at common mobile, tablet, and desktop widths.

Implemented: Additional hardening at 1180, 1080, 820, 768, 640, 414, 390, 375, and 320px.

## Issue 6: Future Content Updates Were Not Documented

Problem: Future committees would need to guess how to update leadership, programs, achievements, news, and partners.

Root cause: No documentation or content governance model.

Impact: Higher risk of inconsistent updates and broken layout.

Severity: Medium.

Recommended solution: Add documentation for architecture, maintenance, content updates, deployment, and roadmap.

Implemented: Added documentation in `docs/`.

## Issue 7: No Dedicated News or Update Area

Problem: The information architecture did not include a place for recurring announcements.

Root cause: The original structure focused on official identity sections.

Impact: Future updates could clutter unrelated sections.

Severity: Low.

Recommended solution: Add a maintainable News and Updates section.

Implemented: Added a News and Updates section prepared for announcements, archives, and future EPEXS links.

## Post-Implementation Update

The site has since been updated according to the approved post-audit direction:

- Projects, Achievements and Departments were removed.
- Official website, Instagram and TikTok links were added.
- Repeatable content moved into `content/*.json`.
- Leadership, programs, gallery, announcements and partners now render from JSON.
- Documentation was updated for future committee maintenance.

## Remaining Limitations

- The SVG logo files are still large because safe visual-preserving vector conversion requires official source artwork.
- The gallery is structured for future albums, but real event images are not yet included.
- The site has JSON-based content management readiness, but no CMS login interface yet.
