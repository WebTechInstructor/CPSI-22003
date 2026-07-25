---
---

# Service-Worker Lifecycle and Page Control

## Keep these states separate

| State | Evidence question |
| --- | --- |
| Source deployed | Does the live `service-worker.js` contain the expected revision? |
| Downloaded | Did the browser request the worker file? |
| Installing | Is the install event still running, completed, or failed? |
| Waiting | Is a new worker waiting while an older worker controls open pages? |
| Active | Has the worker activated for the scope? |
| Controlling | Does `navigator.serviceWorker.controller` represent the current page? |
| Cached | Does the expected application-specific cache contain every reviewed shell asset? |

## Important consequence

A new source file can be deployed while an older active worker still controls the current page. A failed install can leave the previous worker and cache in place. Do not treat a hard refresh or full data clear as proof of the cause.

## Evidence order

1. Restore normal network conditions.
2. Inspect the live worker source.
3. Inspect registration and lifecycle state.
4. Inspect the current page controller.
5. Inspect cache version and entries.
6. Inspect failed asset requests.
7. Make the smallest plausible repair.
8. Repeat normal and controlled offline task checks.
