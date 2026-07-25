---
---

# Checkpoint 07: Saved Services Reference

## Purpose

Provide the completed instructor-only Module 07 calibration state for a small persistent saved-services preference that continues the approved Module 06 filter.

## Inherited Starting State

Exact approved `06-accessible-filter-reference`, including the static baseline, responsive service cards, native category links, progressive filter, selected state, result feedback, and root-level repository-safe paths.

## Instructor Sequence

1. Verify the filter and primary service actions before discussing persistence.
2. Identify each card's existing `id` as the minimum saved value.
3. Trace one native save button into the `savedServiceIds` array.
4. Render button text, `aria-pressed`, and the saved summary from that array.
5. Persist the array under one `localStorage` key with `JSON.stringify`.
6. Reload and restore with defensive `JSON.parse` handling.
7. Test empty, duplicate, unknown, malformed, remove, and clear states.
8. Stop before networked data.

## Expected Ending State

A user can save or remove any service, see consistent visible and programmatic state, reload and restore the preference, and clear all saved services. Only supplied service identifiers are stored. The service list, filter, and primary actions remain usable if storage is empty, malformed, blocked, or unavailable.

## Verification

Run through a local HTTP server. Test save, second save, remove, reload, restore, clear, malformed storage, duplicate and unknown IDs, keyboard activation, focus visibility, clean console, filter interaction, narrow and wide reflow, JavaScript-disabled behavior, and the deployed GitHub Pages state cycle.

## Accessibility, Storage, and Privacy

Save, remove, and clear are native buttons. Visible button text and `aria-pressed` communicate state without color alone. Focus is not moved after actions. The preference contains only service identifiers, never identity, contact information, notes, card HTML, DOM objects, or account data.

## Exposure Boundary

Instructor-only completed reference. Do not distribute as a copy-ready student solution.

## Stopping Point

Stop before `fetch`, request state, JSON availability data, or any Module 08 implementation.

## Reset

Restore this directory from the approved package ZIP or version control. To reset only user state, clear the key `campus-service-finder:saved-services` in browser storage and reload.
