---
---

# Four-State Resilience Verification Matrix

Begin online. Do not test offline behavior until the normal task works, the worker controls the page, and the expected cache is populated.

| State | Set up | Complete | Inspect | Record |
| --- | --- | --- | --- | --- |
| Normal online | Normal network; current live revision | Complete the primary task | Manifest, icons, Console, worker, controller, cache | State, method, result |
| Cached offline | Successful online visit first; controlled offline mode | Reload and complete the actual task with keyboard access | Page control, shell availability, task feedback | Exact offline condition and limitation |
| Intentional update | Change one shell asset and advance cache version | Confirm new visible source and repeat the task | Deployed source, worker lifecycle, controller, old/new caches | Previous version, new version, observed update result |
| Optional data unavailable | Fail or block only the optional request | Continue the core task | Console/Network evidence and user-facing fallback | What was unavailable and what remained usable |

## Required truth check

- Did I observe this state on the deployed application?
- What loaded successfully online first?
- Which task did I complete?
- Which browser evidence supports the result?
- What does the application not promise?

Use a few precise sentences. Do not submit a screenshot of every panel or claim offline behavior beyond the state tested.
