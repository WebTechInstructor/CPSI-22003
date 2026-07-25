---
---

# Diagnostic: Request Path and Loading Failure

## Purpose

Support the Module 08 Meeting 2 evidence loop with two linked, controlled defects: the request uses the wrong relative path, and the catch path logs evidence without moving the visible interface out of loading.

## Use Point

Use after students have seen a successful local request and before the deployment workshop. Do not distribute as a student starter.

## Inherited Starting State

Near-complete `08-resilient-data-reference` with the approved Module 07 filter and saved-services behavior intact.

## Instructor Sequence

1. Start a local HTTP server from this directory.
2. Observe that service content, filter, saved controls, and email actions remain usable.
3. Confirm that the availability interface remains on “Checking current availability...”
4. Inspect the Network panel and identify the requested `availability.json` URL and 404 response.
5. Inspect the console and connect the technical evidence to the user-visible loading defect.
6. Repair the request path to `data/availability.json`.
7. Restore the call to `renderAvailabilityFailure()` in the catch block.
8. Retest success and one intentional failure, then stop.

## Expected Ending State

The corrected path loads the supplied data, and any later request or parsing failure transitions to the concise fallback rather than leaving stale loading text.

## Verification

Check the requested URL, response status, console evidence, loading-to-success transition, loading-to-fallback transition, unchanged static task, keyboard behavior, and clean normal-state console.

## Accessibility and Resilience

The defect does not remove core content or actions. The repair must update the request-level live summary without moving focus or exposing raw technical error text to users.

## Exposure Boundary

Instructor-only controlled diagnostic.

## Stopping Point

Stop after repairing the path and visible failure transition. Do not add retries, polling, caching, or a request abstraction.

## Reset

Restore `main.js` from the approved package ZIP or version control. Clear saved-services storage only when a clean preference state is also needed.
