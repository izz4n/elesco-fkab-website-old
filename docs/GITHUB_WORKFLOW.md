# GitHub Workflow

## Team

Current development team:

- Bal
- Yasir
- Izzan

Future contributors should follow the same workflow.

## Branches

Use these branches:

- `main`: production-ready website
- `develop`: approved work before production release
- `feature/name-of-change`: individual updates

Examples:

```text
feature/update-leadership-2026
feature/add-program-announcements
feature/update-partners
```

## Workflow

1. Start from `develop`.
2. Create a feature branch.
3. Make the update.
4. Preview locally.
5. Open a pull request into `develop`.
6. Ask at least one teammate to review.
7. Merge into `develop`.
8. Merge `develop` into `main` only for approved releases.

## Pull Request Review

Reviewers should check:

- content accuracy
- JSON validity
- mobile layout
- accessibility basics
- no deleted sections were reintroduced
- no placeholder links were added
- official links still work

## Release Rule

Only merge into `main` when the website is ready to be public.

For urgent typo fixes, a small branch can go directly to `main`, but the team should still open a pull request.

## Handover Rule

At the end of each committee term:

1. Confirm who has GitHub access.
2. Review this documentation with the next team.
3. Update leadership content.
4. Confirm official social links.
5. Archive old announcements if needed.
6. Keep `main` stable.
