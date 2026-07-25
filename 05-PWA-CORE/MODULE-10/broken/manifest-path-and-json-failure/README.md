---
---

# Manifest Path and JSON Failure

**Audience:** Instructor-only  
**Use:** Module 10 Meeting 2 warm-up  
**Intentional defects:** One trailing comma that prevents JSON parsing, followed by one repository-root icon path that can fail below a GitHub Pages repository subpath

## Reproduce

1. Serve this directory through local HTTP.
2. Open the page and inspect the manifest request and response.
3. Confirm the response arrives but does not parse as valid JSON.
4. Open `manifest.webmanifest` and identify the trailing comma after the `icons` array.

## Repair sequence

1. Remove the final trailing comma and validate the JSON.
2. Reinspect the icon entries.
3. Explain why `/assets/icons/icon-192.png` begins at the domain root.
4. Change it to `./assets/icons/icon-192.png`.
5. Repeat manifest and icon request checks.

## Expected evidence

- The first failure is a parse defect, not a missing manifest request.
- After JSON repair, the absolute 192 icon path is still unsuitable for a repository-hosted application.
- The page remains usable throughout because the manifest does not deliver the page's core content.

## Reset

Restore `manifest.webmanifest` from this package or version control. No storage, service worker, or cache needs clearing.
