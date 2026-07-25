---
---

# Deployed Manifest Inspection

Use the live GitHub Pages URL, not only local development.

## Task first

- Complete the existing primary task.
- Confirm keyboard access and visible focus.
- Confirm narrow and wider task layouts still work.

## Request evidence

- Manifest request returns successfully.
- Response is valid JSON and has an appropriate content type.
- 192 icon request returns successfully.
- 512 icon request returns successfully.
- Actual icon dimensions match the manifest declarations.
- Requested URLs remain inside the repository subpath.

## Metadata evidence

- Full and short names match the actual project.
- Start URL and scope resolve to the intended application.
- Display, theme, and background values are deliberate.
- Browser manifest tools show the expected values where available.

## Honest capability language

- Record an install affordance only when observed.
- Do not claim universal browser support.
- Do not claim offline behavior.
- Confirm that no service worker or cache has been added.

## Release evidence

- Repository revision and live revision match.
- Primary task still works after configuration changes.
- `PROJECT_LOG.md` names what was inspected and what remains pending.
