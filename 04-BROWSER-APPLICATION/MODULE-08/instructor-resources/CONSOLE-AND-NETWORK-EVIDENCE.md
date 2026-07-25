---
---

# Console and Network Evidence

## Observe the Interface First

Record whether the page shows loading, current update, no update, or unavailable. Confirm that service descriptions, email actions, filtering, and saved services still work.

## Inspect the Request

In the Network panel, select `availability.json` and record:

- the exact requested URL;
- the status code;
- whether the response body matches the documented schema; and
- whether the deployed URL includes the repository subpath correctly.

## Inspect Developer Evidence

Use the console to distinguish:

- a path or HTTP failure;
- invalid JSON;
- a valid JSON value with the wrong shape; and
- a rendering or matching defect after usable data arrives.

Do not copy raw technical errors into the visible interface.

## Smallest Repair Loop

1. Observe the visible state.
2. Inspect request and console evidence.
3. State one hypothesis.
4. Make one bounded repair.
5. Repeat the affected task locally and on GitHub Pages.
