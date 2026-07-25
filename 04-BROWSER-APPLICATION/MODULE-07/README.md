---
---

# Module 07 Instructor Delivery Kit

## Purpose

Teach one complete persistent-state cycle inside the continuing Campus Service Finder without adding a new starter, account system, database, framework, or network request.

## Review and Teaching Order

1. Read `REVIEW-SUMMARY.md`.
2. Review `INSTRUCTOR-TEACHING-FLOW.md`.
3. Inspect `CODE-ASSET-INDEX.md`.
4. Start demonstrations from the approved shared checkpoint `06-accessible-filter-reference`.
5. Use `07-saved-services-reference` as the completed instructor calibration state.
6. Use `broken/storage-and-render-mismatch` only during Meeting 2 diagnosis.
7. Provide the three concise cards in `instructor-resources/` to students as needed.
8. Review `MODULE-07-QA.md` and `qa/TEST-RESULTS.md` before release.

## Student Starting State

Students continue the exact repository they completed and deployed in Module 06. No new general starter is supplied. A student who needs recovery should restore their approved Module 06 state rather than receive the completed Module 07 checkpoint.

## Expected Ending State

The approved filter remains intact. A user can save and remove services, see matching text and `aria-pressed` state, reload and restore one small non-sensitive ID array, clear it, and recover safely from absent or unusable stored data. The page remains useful when storage is unavailable.

## Exposure Boundary

Student-facing: the three short resource cards and instructor-selected code fragments during live coding. Instructor-only: completed checkpoint, diagnostic, test scripts, screenshots, and QA evidence.

## Deployment

Local HTTP is sufficient for development and most review. Students must repeat the full state cycle on the continuing GitHub Pages URL because browser storage is origin-specific. Authenticated deployment remains a manual release check.

## Reset

Restore code assets from the approved package ZIP or version control. Clear `campus-service-finder:saved-services` in the active origin before repeating a storage demonstration.
