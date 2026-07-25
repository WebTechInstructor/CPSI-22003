---
---

# Module 10 Instructor Delivery Kit

**Module:** Web App Manifests and Installability  
**Status:** Review  
**Meetings:** Two 75-minute sessions  
**Required start:** Exact approved Module 09 student repository and instructor checkpoint  
**Instructor demonstration:** Field Notes Tracker

## Review and teaching order

1. Confirm `09-vertical-slice-reference` remains unchanged and approved.
2. Use `INSTRUCTOR-TEACHING-FLOW.md` as the primary classroom document.
3. Demonstrate from `shared-demo/.../10-installable-reference`.
4. Use `broken/manifest-path-and-json-failure` for the Meeting 2 diagnostic.
5. Use the four short resources only at their identified teaching points.
6. Review `MODULE-10-QA.md` and `qa/TEST-RESULTS.md` before release.

## Student boundary

Students continue their own approved Module 09 repository and live URL. No new starter is provided. Students receive concise configuration and verification resources, not the instructor Field Notes Tracker checkpoint.

## Module stop boundary

Stop after one valid linked manifest, project-fit metadata, required legible icons, successful deployed resource requests, preservation of the primary task, and a concise project-log entry. Do not add a service worker, caching logic, custom install workaround, store packaging, screenshots, or offline claims.

## Local use

Run assets through a simple HTTP server. Do not evaluate manifest behavior through `file://`.

```bash
python -m http.server 8000
```

## Reset

- Restore the checkpoint or diagnostic from the package or version control.
- Hard-refresh while inspecting manifest requests.
- Remove only `field-notes-tracker:notes` when a clean task state is needed.
- No worker or cache exists in Module 10.

## Approval gate

Approve or revise Module 10 before Module 11 implementation begins.
