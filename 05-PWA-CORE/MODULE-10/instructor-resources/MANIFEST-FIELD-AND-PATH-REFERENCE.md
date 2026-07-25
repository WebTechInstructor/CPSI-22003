---
---

# Manifest Field and Path Reference

Use one valid `manifest.webmanifest` with no comments.

| Field | Decision question | Verification |
| --- | --- | --- |
| `name` | What full application name identifies the actual task? | Compare with page title and project description. |
| `short_name` | What compact label remains recognizable? | Inspect likely clipping and avoid generic labels. |
| `description` | What does the app actually help the user do? | Remove promotional or unsupported claims. |
| `start_url` | Where should the installed app open inside this deployed project? | Resolve it from the live repository URL. |
| `scope` | Which deployed path belongs to this app? | Confirm it does not leave the repository subpath. |
| `display` | Which presentation mode fits the project without hiding required browser access? | Explain the choice. `standalone` is common, not automatic. |
| `theme_color` | Which project color can browser surfaces use? | Match the document theme-color hint. |
| `background_color` | Which color fits the launch surface before content paints? | Keep it consistent with the page background. |
| `icons` | Which required sizes and files identify the app? | Inspect each live request, MIME type, and dimensions. |

## Repository-subpath path check

Prefer paths that remain inside the deployed application:

```json
"start_url": "./",
"scope": "./",
"src": "./assets/icons/icon-192.png"
```

A leading slash begins at the domain root and may bypass the repository name:

```json
"src": "/assets/icons/icon-192.png"
```

Validate the live requested URL. Do not infer deployed success from a local folder alone.

## Boundary

A valid manifest describes app identity and launch presentation. It does not provide caching, offline behavior, synchronization, or universal installation UI.
