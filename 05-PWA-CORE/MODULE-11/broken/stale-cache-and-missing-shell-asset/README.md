---
---

# Diagnostic: Stale Cache and Missing Shell Asset

**Audience:** Instructor-only  
**Purpose:** Reproduce an update that fails installation because one app-shell path is missing, leaving the prior worker and cached shell in control

## What this diagnostic teaches

A service-worker source edit does not guarantee that the new worker installs, activates, or controls the current page. One rejected `cache.addAll()` request can fail the install. The previously active worker can continue serving an older shell, which may make the browser appear to ignore a deploy.

## Included states

- `stages/baseline`: known-good Module 11 worker using `field-notes-tracker-shell-v1`.
- `stages/broken-update`: visible source update, unchanged cache version, and nonexistent `./js/missing-shell-module.js` in the app-shell list.
- `prepare_stage.py`: copies either state into `runtime/` so both are tested at the same worker scope and URL.

## Controlled reproduction

From this diagnostic directory:

```bash
python prepare_stage.py baseline
python -m http.server 8000
```

Open `http://localhost:8000/runtime/`.

1. Load online.
2. Confirm the baseline worker installs and `field-notes-tracker-shell-v1` is populated.
3. Reload until the page is controlled.
4. Leave the server running.
5. In another terminal, run:

```bash
python prepare_stage.py broken-update
```

6. Return online and reload normally.
7. Inspect the registration, install error, Network request for `missing-shell-module.js`, and cache contents.
8. Enter controlled offline mode and reload.
9. Observe that the older cached baseline can remain available while the new source's visible “Diagnostic update 2” state is not controlling the page.

## Evidence questions

- Did the new worker download?
- Did it install successfully?
- Is it waiting, redundant, or active?
- Which worker controls the current page?
- Which cache version exists?
- Which app-shell request failed?
- Does the deployed source match the controlled page?
- Can the actual note task still be completed offline?

## Smallest repair

1. Restore online mode.
2. Correct or remove the missing shell path.
3. Review the complete app-shell list.
4. Advance the cache deliberately to `field-notes-tracker-shell-v2` because shell contents changed.
5. Deploy or prepare the repaired state at the same URL.
6. Confirm the new worker installs and activates.
7. Confirm obsolete Field Notes Tracker cache versions are removed after activation.
8. Reload under normal conditions, then repeat the controlled offline note task.

Do not begin by clearing all browser data. Preserve the failure long enough to collect evidence. Use unregister and targeted cache removal only for a deliberate reset.

## Reset

Restore online mode, unregister only the worker for `/runtime/`, remove only `field-notes-tracker-shell-` caches, delete the generated `runtime/` directory when finished, and prepare the baseline again.
