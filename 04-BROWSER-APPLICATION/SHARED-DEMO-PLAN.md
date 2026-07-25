---
---

# Shared Demo Plan: Campus Service Finder Browser Application

## Continuing Task

The Campus Service Finder helps a student browse supplied campus support services, understand what each service offers, and choose a clear next action. Batch 03 adds optional filtering, saved-service preference state, and public availability information without replacing the static task.

## Approved Foundation

The exact Batch 02 Module 05 checkpoint remains the historical static foundation. Module 06 and Module 07 are approved. Module 08 continues the exact approved saved-services state.

## State Map

| State | Purpose | Exposure | Status and stop boundary |
| --- | --- | --- | --- |
| `04-milestone-reference` | Exact approved static Module 05 baseline | Instructor-only calibration | Imported and verified; stop before JavaScript |
| `05-filter-baseline` | Normalized Module 06 live-coding state | Instructor-only; recovery patch only when necessary | Approved supporting state; behavior unfinished |
| `06-accessible-filter-reference` | Completed progressive filter and Module 07 start | Instructor-only reference | Approved; stop before persistence |
| `07-saved-services-reference` | Completed filter plus one saved-services state cycle | Instructor-only reference | Approved; stop before network data |
| `08-resilient-data-reference` | Optional local JSON enhancement and batch milestone | Instructor-only reference | Built for review; stop before PWA architecture |

## Module 08 Demonstration Sequence

1. Begin with checkpoint 07 and complete the static, filter, and saved-services tasks.
2. Inspect the supplied shallow JSON resource and stable matching IDs.
3. Add hidden request-level and per-card availability regions.
4. Render loading, request `data/availability.json`, and check `response.ok`.
5. Parse and validate the JSON shape.
6. Match by stable card ID and render update or no-update text.
7. Transition to a concise fallback for malformed data, HTTP failure, or network failure.
8. Verify filter, saved state, keyboard, focus, responsive layout, console, Network evidence, local HTTP, and GitHub Pages.
9. Stop before caching, service workers, manifests, or PWA architecture.

## Diagnostic

`MODULE-08/broken/request-path-and-loading-failure` contains two linked defects. The request omits the `data/` directory and the catch path does not update the visible loading state. Students reproduce both symptoms, inspect the URL and response, repair the path and fallback transition, retest, and stop.

## Reset Strategy

Every checkpoint and diagnostic is self-contained. Restore code and data from the approved package ZIP or version control. Clear `campus-service-finder:saved-services` only when a clean preference demonstration is needed. Restore `availability.json` after missing-file or malformed-data testing.

## Data and Privacy Boundary

The resource contains only supplied service IDs and fictional public availability statements. It contains no names, identity data, contact submissions, notes, card HTML, DOM objects, credentials, API keys, authentication data, or live institutional claims.

## End-of-Module Handoff

Checkpoint 08 retains the responsive page, progressive filter, saved-services cycle, and bounded resilient data enhancement. It is the final Campus Service Finder state.

## End-of-Batch Boundary

After Module 08 approval, archive the Campus Service Finder as the completed Browser Application milestone and retain it only as an instructor comparison. Modules 09 through 14 use a separate PWA application boundary unless the approved Module 09 master explicitly requires reuse.
