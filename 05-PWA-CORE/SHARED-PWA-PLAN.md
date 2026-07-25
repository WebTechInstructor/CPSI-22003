---
---

# Batch 04 Shared PWA Plan

**Application:** Field Notes Tracker  
**Audience:** Instructor demonstration only  
**Continuation:** Modules 09 through 14  
**Status:** Modules 09 through 12 approved; Batch 04 closed July 24, 2026

## Concept validation

The Field Notes Tracker is retained. It supports the full PWA teaching arc without accounts, a backend, a framework, a third-party API, or sensitive data. Its core task is small enough to explain end to end, verify with keyboard and responsive checks, cache deliberately, and demonstrate under online and controlled offline states.

### Primary task

> A user can record and review a field observation so that important details remain available during and after a visit.

### User and successful outcome

- **User:** A person making short, non-sensitive observations during a field visit.
- **Successful outcome:** The user records an observation, sees it in the review list, can identify whether it is important, and can return to the same browser later to review it.

### Explicitly out of scope

- Accounts, authentication, profiles, or multiple users.
- Server storage, databases, cross-device synchronization, or collaboration.
- Precise location tracking, maps, image uploads, or device sensors.
- Personal health, student, institutional, or other sensitive data.
- External APIs, API keys, background sync, push notifications, or offline mutation queues.
- Frameworks, packages, bundlers, routers, or build systems.

## Architecture boundary

### Core notes feature

The completed Module 09 reference uses one small feature module to own:

- an in-memory notes array;
- a small local-state shape: `id`, `text`, `important`, and `createdAt`;
- one origin-scoped storage key: `field-notes-tracker:notes`;
- form submission, note rendering, important-state toggling, and concise status feedback;
- defensive storage reads and a current-session fallback when storage is unavailable.

The user-facing task remains usable during the current visit even if persistence is unavailable. No delete, edit, search, sorting, tagging system, or multi-list workflow is included.

### Optional reference feature

A small same-repository JSON resource provides one optional observation prompt. This feature is deliberately nonessential:

- It cannot block recording or reviewing notes.
- It uses no external service or key.
- It has concise fallback language when unavailable.
- It gives Modules 11 and 12 a truthful optional-current-information boundary without adding a major feature during the resilience milestone.

The prompt feature is present only in the completed instructor checkpoint and is not part of the student starter or required student task.

## Student and instructor boundaries

### Student final-PWA boundary

Students receive a runnable neutral shell with:

- semantic landmarks and replacement points;
- a responsive CSS foundation and visible focus;
- an external module entry point;
- `PROJECT_LOG.md`;
- an `ADR-001` template;
- GitHub Pages-safe relative paths.

The starter does not provide a project concept, primary-task statement, data model, localStorage behavior, completed interaction, manifest, icons, worker, cache, offline behavior, or fallback language.

### Instructor demonstration boundary

The instructor keeps the complete Field Notes Tracker and all checkpoints private. Selected fragments may be live-coded or shown briefly, but the complete checkpoint sequence is not distributed as a student solution trail.

## Checkpoint map

| Checkpoint | Purpose | Student exposure | Exact stop boundary | Status |
| --- | --- | --- | --- | --- |
| `09-task-and-architecture-baseline` | Show the defined task, empty state, semantic form, review region, and minimal file structure | Instructor-only; selected fragments may be shown | Before submit behavior, rendering, storage, optional reference fetch, manifest, icons, worker, cache, or offline behavior | Approved |
| `09-vertical-slice-reference` | Complete the core record-and-review task, small storage decision, optional nonblocking local reference, `ADR-001`, and deployed-ready relative paths | Instructor-only reference | Before manifest, icons, service worker, caching, installability, or offline claims | Approved |
| `10-installable-reference` | Add valid manifest, project-fit metadata, and required icons to the exact approved Module 09 state | Instructor-only reference | Before service-worker registration or caching | Approved |
| `11-offline-shell-reference` | Add registration, one versioned app-shell cache, scoped cleanup, and controlled offline support to the exact approved Module 10 state | Instructor-only reference | Before final update evidence and resilience milestone closure | Approved |
| `12-resilience-milestone-reference` | Verify online, cached offline, update, and optional-reference failure states and preserve truthful fallback language | Instructor-only calibration and Batch 05 handoff | Before Module 13 targeted refinement | Review |

## Exact module handoffs

### End of Module 09 to Module 10

The instructor checkpoint contains the semantic responsive task, local notes state, optional nonblocking local reference, `ADR-001`, clean module loading, and repository-safe paths. It contains no manifest, icon assets, service worker, cache, installability behavior, or offline claim.

### End of Module 10 to Module 11

The exact approved Module 09 files continue, with one linked valid manifest, deliberate metadata, and required high-contrast icons. The primary task remains unchanged. No service worker or cache exists.

### End of Module 11 to Module 12

The exact approved Module 10 state continues, with supported-context registration, one application-specific versioned app-shell cache, reviewed core assets, scoped obsolete-cache cleanup, and controlled offline support after an initial online visit. The optional JSON prompt remains outside the required app shell so its failure cannot block the core task.

### End of Module 12 to Module 13

The exact approved Module 11 state continues after online, cached offline, update, and optional-data failure verification. The checkpoint records truthful capability and limitation language and becomes the exact Batch 05 starting state.

## Reset and cache-clearing strategy

- Module 09 reset: restore the checkpoint from the package or version control and remove `field-notes-tracker:notes` from the active origin.
- Module 10 reset: restore the checkpoint and hard-refresh after confirming manifest requests.
- Module 11 and 12 reset: unregister only the Field Notes Tracker worker, clear only Field Notes Tracker caches, clear the notes storage key when a clean task state is needed, then load once online before controlled offline testing.
- Never delete unrelated origin storage or caches during a classroom demonstration.

## Data and privacy boundary

Only fictional or instructor-authored short observations and non-sensitive identifiers are stored. No secrets, credentials, precise location, personal health information, student records, or live institutional claims are requested or published.

## Concepts intentionally deferred

- Module 10: manifest and icons only.
- Module 11: service-worker registration, app-shell cache, cleanup, and controlled offline behavior.
- Module 12: explicit state matrix, update evidence, and final resilience milestone verification.
- Modules 13 and 14: targeted refinement, final demonstration, and portfolio-ready explanation.
- Entire course: accounts, database, server, authentication, background sync, push, external service dependency, framework, package, bundler, and universal offline claims.

## Approval gates

1. Module 09 architecture, teaching flow, student boundary, checkpoint scope, asset density, and QA approach were approved July 23, 2026.
2. Approve Module 10 before Module 11 implementation begins.
3. Approve each later module before the next module is produced.
4. Batch 04 is closed after Module 12 approval and exact Batch 05 handoff verification.


## Module 11 implementation update: 2026-07-23

Module 10 was approved. `11-offline-shell-reference` now continues the exact approved installable state with one supported-context registration block and one reviewed service worker. The cache is application-specific and versioned, cleanup is prefix-scoped, and fetch handling is limited to reviewed same-origin shell URLs.

The optional prompt JSON remains outside the app shell. The core note task and local notes remain independent from that optional request. Module 11 was subsequently approved and its exact checkpoint became the Module 12 starting state.


## Module 12 production update: 2026-07-23

Module 11 is approved. The exact approved checkpoint is locked as the Module 12 starting state.

The Module 12 reference changes only the visible revision marker, optional-data fallback copy, cache version, and checkpoint documentation. The shell advances deliberately to `field-notes-tracker-shell-v2`. The primary task, state model, storage key, manifest, icons, registration, shell list, scoped cleanup, responsive CSS, and `ADR-001` remain unchanged.

The exact ending state is the approved Module 13 starting state. Module 13 remains unbuilt in this package.
