---
---

# Checkpoint 08: Resilient Data Reference

## Purpose

Provide the completed instructor-only Module 08 milestone state. It continues the approved filter and saved-services preference, then adds one optional local-JSON availability enhancement without replacing static service information or primary actions.

## Inherited Starting State

Exact approved `07-saved-services-reference`, including the responsive six-card layout, native no-JavaScript navigation, progressive category filter, stable service IDs, one saved-ID collection, one storage key, defensive restoration, and clear behavior.

## Instructor Sequence

1. Complete the service-finder task before the request runs.
2. Inspect the supplied `data/availability.json` contract.
3. Add one hidden availability region per existing card and one request-level status region.
4. Render loading without obscuring the card content.
5. Request the relative path with `fetch`, check `response.ok`, and parse JSON.
6. Validate the shallow shape and match updates by stable service ID.
7. Render update and no-update results.
8. Reproduce malformed-data and request-failure states, then confirm the static task remains available.
9. Stop before caching, service workers, manifests, or PWA behavior.

## Expected Ending State

Four supplied services receive concise public availability updates. One supplied record has an intentional `null` update and one service is absent from the resource, so both render a clear no-update result. Loading, empty, malformed-data, HTTP failure, and network failure states preserve all static descriptions, email actions, filtering, saved services, focus, and responsive behavior.

## Verification

Run through a local HTTP server. Verify the exact request URL, HTTP status, response body, successful ID matching, no-update states, malformed data, request failure, clean normal-state console, filter and storage interoperability, keyboard use, focus retention, narrow and wide reflow, and the deployed GitHub Pages repository-subpath.

## Accessibility, Data, and Network Boundary

The request-level summary is the only live status region. Per-card updates are plain associated text, do not rely on color, and do not move focus. The JSON contains no secrets, identity data, credentials, or live institutional claims. Raw technical errors remain in developer evidence, not user-facing messages.

## Exposure Boundary

Instructor-only completed reference. Students receive the supplied JSON file and concise cards, not this copy-ready solution.

## Stopping Point

This is the final Campus Service Finder checkpoint. Stop before caching, offline behavior, service workers, manifests, installability, background synchronization, or any Module 09 PWA architecture.

## Reset

Restore this directory from the approved package ZIP or version control. Clear `campus-service-finder:saved-services` when a clean preference state is needed. Restore `data/availability.json` before repeating malformed-data or missing-file demonstrations.
