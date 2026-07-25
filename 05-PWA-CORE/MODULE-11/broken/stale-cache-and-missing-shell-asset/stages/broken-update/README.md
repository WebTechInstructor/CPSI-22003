---
---

# Field Notes Tracker: Module 11 Offline Shell Reference

**Audience:** Instructor-only  
**Use:** Module 11 service-worker lifecycle, explicit app-shell caching, and controlled offline verification  
**Starting state:** Exact approved `10-installable-reference`  
**Stop boundary:** Before Module 12 update evidence, final resilience matrix, or milestone closure

## Purpose

Demonstrate one bounded service worker that preserves the previously loaded Field Notes Tracker shell and primary note task during a controlled offline check. The checkpoint does not attempt offline first use, synchronization, broad runtime caching, or universal browser support.

## Added in Module 11

- `service-worker.js`
- supported secure-context registration in `js/main.js`
- cache name `field-notes-tracker-shell-v1`
- explicit app-shell list
- install-time precaching
- application-specific obsolete-cache cleanup during activation
- cache-first responses only for reviewed same-origin shell URLs
- concise Module 11 project-log evidence

All Module 10 HTML, CSS, manifest metadata, icons, note behavior, storage behavior, optional reference behavior, data, and `ADR-001` remain unchanged. The optional `data/field-prompts.json` request is deliberately outside the app-shell cache. When offline, its failure produces existing task-preserving fallback language while the note task remains usable.

## Reviewed app-shell contents

- application root and `index.html`
- `css/styles.css`
- `js/main.js`
- `js/notes.js`
- `js/reference.js`
- `manifest.webmanifest`
- 192 and 512 PNG icons

The list is intentionally small and explicit. It does not include the optional prompt JSON, external resources, arbitrary future requests, or user-generated notes. Notes remain in the browser's existing `localStorage` boundary.

## Demonstration sequence

1. Serve the checkpoint through localhost or deploy it through HTTPS.
2. Load once online and complete the primary note task.
3. Inspect the worker registration and `field-notes-tracker-shell-v1` contents.
4. Confirm whether the current page is controlled. Reload when needed so the installed worker controls the page.
5. Use the browser's approved offline simulation.
6. Reload and record a new observation using keyboard navigation.
7. Confirm the optional prompt uses fallback language without blocking notes.
8. Restore online mode before update or reset work.
9. Stop before Module 12 update-evidence and milestone refinements.

## Run locally

From this checkpoint:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`. Localhost is treated as a trustworthy development context by supported browsers.

## Expected controlled-offline result

After one successful online load and worker control:

- the application shell reloads;
- the record-and-review task remains keyboard usable;
- existing locally stored notes remain available;
- a new note can be saved to the same browser storage boundary;
- the optional prompt request may fail and show concise fallback language;
- no claim is made about first-visit offline use, synchronization, or resources outside the explicit shell.

## Accessibility checks

- Complete the actual note task rather than checking only page appearance.
- Confirm logical keyboard order, visible focus, labels, status feedback, and readable offline fallback language.
- Confirm no unexpected focus movement occurs when the optional prompt fails.
- Repeat at narrow and wider viewport widths.

## Reset

1. Restore online mode.
2. In the browser's application tools, unregister only the Field Notes Tracker worker for this application scope.
3. Delete only cache names beginning with `field-notes-tracker-shell-`.
4. Remove `field-notes-tracker:notes` only when a clean task state is needed.
5. Close controlled tabs if a waiting worker must activate.
6. Reload once online before beginning another offline demonstration.

Do not clear unrelated origin storage or caches.

## Deployment note

The worker and shell paths are relative to the application scope and designed for repository-hosted GitHub Pages. Authenticated deployment, native lifecycle inspection, physical-keyboard testing, controlled offline mode, and current deployed-revision matching remain operational release checks unless actually performed.


## Intentional diagnostic defects

This stage intentionally keeps `field-notes-tracker-shell-v1` after a visible source update and adds a nonexistent `./js/missing-shell-module.js` entry. The worker install should fail, leaving the previously active worker and cache in control. Repair the path, advance the cache version deliberately, deploy, return online, and repeat the controlled offline task check.
