---
---

# Scoped Worker and Cache Reset

Use this only when a clean demonstration state is needed.

## Reset order

1. Restore normal network conditions.
2. Close extra tabs under the same application scope when a waiting worker must activate.
3. Unregister only the worker for the current application scope.
4. Delete only cache names that belong to the application.
5. Remove the application's local-storage key only when a clean task state is required.
6. Reload once online.
7. Confirm the normal task, new registration, cache contents, and page control.
8. Begin the controlled offline check only after the online state is known good.

## Field Notes Tracker identifiers

- Worker scope: the current Field Notes Tracker application directory.
- Cache prefix: `field-notes-tracker-shell-`.
- Notes key: `field-notes-tracker:notes`.

Do not clear unrelated origin storage, unrelated caches, browser history, or all site data as the first repair step. Preserve evidence before reset.
