---
---

# Field Notes Tracker: Module 10 Installable Reference

**Audience:** Instructor-only  
**Use:** Module 10 manifest, icon, path, and deployment inspection  
**Starting state:** Exact approved `09-vertical-slice-reference`  
**Stop boundary:** Before service-worker registration, caching, offline behavior, or installation workaround

## Purpose

Demonstrate how a valid web app manifest describes the existing application without replacing or changing its primary task. The checkpoint adds deliberate metadata, two required high-contrast PNG icons, a manifest link, and a matching theme-color hint.

## Added in Module 10

- `manifest.webmanifest`
- `assets/icons/icon-192.png`
- `assets/icons/icon-512.png`
- `<link rel="manifest">` in the document head
- `<meta name="theme-color">` aligned with the manifest
- concise project-log evidence

The Module 09 HTML task, CSS, JavaScript modules, local-storage key, optional prompt resource, and ADR remain unchanged except for the two new head links in `index.html`.

## Demonstration sequence

1. Complete the existing record-and-review task before inspecting configuration.
2. Open `manifest.webmanifest` and connect each field to the actual app and deployed path.
3. Inspect the manifest request and both icon requests.
4. Confirm the 192 and 512 PNG dimensions and legibility.
5. Inspect browser manifest information where available.
6. Observe an install affordance only if the browser provides one. Do not treat it as universal evidence.
7. Repeat the primary task after configuration checks.
8. Stop before adding a service worker or cache.

## Run

From this checkpoint:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`.

## Expected result

The existing task works exactly as it did in Module 09. The manifest and both icons return successfully over HTTP, and their relative paths remain valid when the application is hosted below a GitHub Pages repository subpath.

## Accessibility checks

- App name remains understandable outside the full page context.
- Icons use one simple high-contrast symbol and no essential tiny text.
- The semantic, keyboard-usable primary task remains unchanged.
- Installation presentation is not treated as a substitute for accessible task behavior.

## Reset

- Restore this checkpoint from the package or version control.
- Remove only `field-notes-tracker:notes` when a clean task state is needed.
- A hard refresh may be useful while rechecking manifest requests.
- No worker or cache exists in this checkpoint.

## Deployment note

All paths are relative to the application root and are suitable for repository-hosted GitHub Pages. Authenticated deployment, native browser manifest inspection, and installation UI observations remain manual release checks.
