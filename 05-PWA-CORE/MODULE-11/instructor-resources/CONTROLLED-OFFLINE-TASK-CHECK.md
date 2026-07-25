---
---

# Controlled Offline Primary-Task Check

## Before offline mode

- [ ] The current deployed revision is loaded online.
- [ ] The primary task works normally.
- [ ] The service worker is registered for the expected scope.
- [ ] The expected cache version exists.
- [ ] Every reviewed app-shell asset is present.
- [ ] The current page is controlled by the worker.

## Controlled offline check

- [ ] Use the approved browser offline simulation.
- [ ] Reload the application.
- [ ] Navigate the task with a physical keyboard when available.
- [ ] Complete the actual primary task, not only a visual page-load check.
- [ ] Confirm labels, focus, status feedback, and reading order remain understandable.
- [ ] Confirm optional-current-data failure does not block the task.
- [ ] Record the observed result and one truthful limitation.

## Restore and verify

- [ ] Restore normal network conditions.
- [ ] Reload and complete the normal task again.
- [ ] Record the cache version and deployed revision.
- [ ] Push only evidence-based repairs.

## Truthful statement pattern

> After a successful online visit and worker control, the previously loaded core task remained usable during the controlled offline check in the tested browser.

Do not claim offline first use, synchronization, or universal browser support.
