---
---

# Module 08 Instructor Delivery Kit

## Purpose

Teach one bounded asynchronous enhancement and complete the Resilient Data Enhancement milestone inside the continuing Campus Service Finder. The local JSON update enriches existing cards but never replaces static service information, primary actions, filtering, or saved services.

## Review and Teaching Order

1. Read `REVIEW-SUMMARY.md`.
2. Review `INSTRUCTOR-TEACHING-FLOW.md`.
3. Inspect `CODE-ASSET-INDEX.md`.
4. Start demonstrations from the approved shared checkpoint `07-saved-services-reference`.
5. Distribute only `instructor-resources/supplied-data/availability.json` and the concise student-facing cards.
6. Use `08-resilient-data-reference` as the completed instructor calibration state.
7. Use `broken/request-path-and-loading-failure` only during Meeting 2 diagnosis.
8. Review `MODULE-08-QA.md`, executed results, and manual release checks before classroom release.

## Student Starting State

Students continue the exact repository they completed and deployed in Module 07. No new general starter is supplied. The stable service IDs already present in their cards become the data-matching keys.

## Expected Ending State

The responsive layout, progressive filter, and saved-services state cycle remain intact. A local JSON request adds optional availability text to matching cards, shows clear loading and no-update results, transitions to a bounded fallback for HTTP, network, parsing, or schema failure, and preserves the full static task in every condition.

## Exposure Boundary

Student-facing: supplied JSON data, four concise cards, and instructor-selected live-coded fragments. Instructor-only: completed checkpoint, diagnostic, test scripts, rendered evidence, and QA records.

## Deployment

Use a local HTTP server during development. The milestone requires GitHub Pages verification because the request path must work from a repository subdirectory and the final live revision must match the repository.

## Reset

Restore code and data from the approved package ZIP or version control. Clear `campus-service-finder:saved-services` only when a clean preference state is required. Restore the supplied JSON after intentional malformed-data or missing-file tests.
