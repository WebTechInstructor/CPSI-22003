---
---

# Diagnostic: Update and Fallback Mismatch

**Exposure:** Instructor-only  
**Purpose:** Separate deployment/update evidence from user-facing fallback quality at one stable service-worker scope.

## Defects

The `broken-update` stage contains two deliberate problems:

1. The visible source says “Diagnostic update 2,” but the application cache is still labeled `field-notes-tracker-shell-v1`.
2. When the optional prompt request fails, the interface exposes the raw developer error name and message.

The core note task remains present so the class can prioritize evidence and communication rather than debug an unrelated application failure.

## Stable runtime preparation

From this diagnostic directory:

```bash
python3 prepare_stage.py baseline
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000/runtime/
```

Keep the same URL and worker scope for every stage.

## Baseline

1. Load `baseline` online.
2. Confirm the normal note task.
3. Confirm the active worker and `field-notes-tracker-shell-v1`.
4. Reload when needed until the page is controlled.

## Broken update

In a second Terminal window:

```bash
python3 prepare_stage.py broken-update
```

Return to the same browser URL.

Inspect separately:

- deployed `index.html` source;
- deployed `service-worker.js` source;
- worker download, install, waiting, active, and controller state;
- current cache label and entries;
- visible revision marker;
- optional prompt request failure;
- user-facing fallback text.

Ask:

- Does the cache label accurately communicate the visible shell revision?
- Which worker controls the current page?
- What evidence belongs in developer tools?
- What does the user need to know to continue the primary task?

Do not clear all site data before answering those questions.

## Smallest repair

1. Advance the application cache deliberately to v2 because shell source changed.
2. Preserve scoped cleanup of obsolete Field Notes Tracker caches.
3. Keep detailed request evidence in the Console.
4. Replace raw interface error text with concise task-preserving language.
5. Repeat normal online, update, controlled offline, and optional-data failure checks.

Prepare the repaired stage:

```bash
python3 prepare_stage.py repaired
```

Expected repaired evidence:

- visible resilience milestone marker;
- `field-notes-tracker-shell-v2`;
- obsolete v1 removed after activation;
- concise fallback stating that notes remain available;
- unchanged record-and-review task.

## Reset

Restore normal network conditions, unregister the diagnostic worker, remove only `field-notes-tracker-shell-` caches created at this scope, remove `runtime/`, and close the server.
