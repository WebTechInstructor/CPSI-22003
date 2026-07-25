---
---

# Targeted Repair Verification

## Before editing

- State expected and observed behavior.
- Reproduce one condition.
- Name one plausible cause.
- Limit work to one repair or two related micro-repairs.
- Stop new features, broad redesign, framework changes, and unnecessary refactors.

## After editing

Repeat the exact task and state that revealed the issue.

Select only relevant checks:

- semantic structure and native controls;
- keyboard order and visible focus;
- status and error feedback;
- narrow-width reflow and control usability;
- note entry, review, important state, and persistence;
- optional-data success and failure;
- console and network evidence;
- manifest and worker state;
- online task;
- controlled offline task after online setup;
- cache version and reviewed entries;
- deployed revision.

## Cache rule

- Cached shell file changed: advance the application-specific cache and repeat update, online, and controlled-offline checks.
- Documentation or evidence only: keep the current cache.
- Never bump a cache version just to show progress.

## Record

- Observation:
- Repair:
- Verification result:
- Remaining limitation:
- Commit:
