---
---

# Module 09 Instructor Delivery Kit

**Module:** Final PWA Architecture  
**Status:** Approved July 23, 2026  
**Meetings:** Two 75-minute sessions  
**Student project:** Individual final PWA  
**Instructor demonstration:** Field Notes Tracker

## Teaching order

1. Review the neutral student starter first.
2. Use `INSTRUCTOR-TEACHING-FLOW.md` as the primary classroom document.
3. Begin the instructor demonstration from `09-task-and-architecture-baseline`.
4. Use selected changes or the completed `09-vertical-slice-reference` for calibration and verification.
5. Use the five short cards only at their identified teaching points.
6. Review `MODULE-09-QA.md` before release.

## Approved student boundary

Students receive the neutral starter and selected concise cards. They do not receive the Field Notes Tracker checkpoints, data model, storage logic, completed task, optional prompt feature, or completed ADR.

## Approved stop boundary

Module 09 ends after a semantic responsive baseline, one complete vertical slice, one meaningful ADR, a project-log entry, and a current GitHub Pages deployment. The approved checkpoint contains no manifest, icons, service worker, cache, installability, or offline behavior.

## Local use

Run each code asset through a simple local HTTP server. From the batch root:

```bash
python -m http.server 8000
```

The completed instructor reference uses a same-repository JSON request and should not be evaluated through `file://`.

## Reset

- Restore the selected checkpoint from the package or version control.
- For a clean completed-reference state, remove the `field-notes-tracker:notes` key for the active origin.
- Do not clear unrelated origin data.

## Continuity

`09-vertical-slice-reference` is the locked and exact starting state for Module 10.
