---
---

# CPSI 22003 Shared Demonstration Continuity

**Purpose:** Preserve the state, teaching boundaries, and reuse rules for instructor demonstration applications that continue across multiple modules.

## Continuity Principles

- Use one shared application when modules belong to the same project arc.
- Keep checkpoint names stable after approval.
- Record the concept introduced at each checkpoint.
- Do not expose later checkpoints to students when they would reveal assessed work.
- Use neutral micro-examples for additional concepts when the shared application has already revealed enough of the solution.
- Preserve a resettable baseline for every class section.
- Continue the exact codebase across modules rather than rebuilding a similar example from memory.
- Update this file at every module and batch closure.

## Archived Arc: Modules 02-03 Accessibility

### Shared application

**Tutoring Session Request**

The page helps a student select a subject, identify a preferred time, and submit a tutoring request. It is intentionally constrained and uses supplied content. Module 02 focuses on diagnosis and planning. Module 03 focuses on three to five targeted repairs, task verification, deployment, and concise evidence.

### Baseline defect categories

The baseline should contain a small, teachable set of known barriers:

- unclear or incomplete semantic structure;
- one primary interaction that is not reliably keyboard operable;
- at least one missing or weak label or instruction relationship;
- suppressed or insufficient visible focus;
- feedback that relies on color or lacks clear text;
- a layout issue that affects the task at a narrow or wider width.

Do not create extra hidden defects merely to increase difficulty. Students should be able to discover the intended issues through the Module 02 process.

### Planned checkpoint map

| Checkpoint | State | First module use | Student exposure | Concepts introduced | Stop boundary |
| --- | --- | --- | --- | --- | --- |
| `00-legacy-baseline` | Resettable supplied interface with documented barriers | Module 02 Meeting 1 | Student starter and observation target | Task walkthrough, keyboard path, structure, labels, focus, feedback, responsive evidence | No repairs completed before observation |
| `01-native-control-repair` | One primary keyboard barrier repaired | Module 02 Meeting 1 | Shown live, not distributed as a completed project | Reproduce barrier, inspect code, choose native element, repeat keyboard check | Stop after one verified repair |
| `02-targeted-repair` | One discrete repair completed through the full evidence loop | Module 03 Meeting 1 | Shown live | Barrier, smallest code change, repeated task check, descriptive commit | Do not continue into a broad redesign or multiple repairs |
| `03-focus-feedback-and-responsive` | Separate instructor checkpoints for focus, feedback, and viewport verification | Module 03 Meeting 2 | Shown selectively | Verification across keyboard, narrow/wide, console, and scanner evidence | Stop when required evidence is demonstrated |
| `04-completed-reference` | Constrained three-to-five repair outcome | Instructor preparation and calibration | Instructor-only | Expected technical quality, deployment readiness, concise evidence | Never distribute as a student solution |

### Exposure policy

- Students receive `00-legacy-baseline`.
- Module 02 demonstrates only one repair on the actual shared application.
- Additional Module 02 semantics and labeling instruction uses neutral micro-examples.
- Module 03 demonstrates one targeted repair from a reset baseline.
- Checkpoint 04 remains instructor-only.
- Do not provide a sequence of every completed checkpoint as a student tutorial for the milestone.

### End-of-Module 02 state

Students should have:

- completed the primary task with a mouse and keyboard;
- recorded three to five observable barriers;
- connected each barrier to a planned change and verification method;
- revised one plan item after partner feedback;
- kept the supplied baseline available for Module 03;
- avoided broad implementation or redesign.

### Required starting state for Module 03

- Student repository or approved copy contains `00-legacy-baseline`.
- Module 02 observation and refactor plan are accessible.
- The instructor demo can reset to the same baseline.
- The completed reference is available to the instructor but not distributed.
- GitHub Pages paths have been tested for the starter structure before the assignment launch.

### End-of-Module 03 state

Students should have:

- completed three to five targeted repairs;
- preserved the original task and supplied content;
- verified the task using a keyboard and at narrow and wider widths;
- interpreted one targeted scanner result alongside manual testing;
- pushed and verified the live GitHub Pages version;
- recorded concise technical, verification, and revision evidence.

### Concepts reserved for later modules

Do not add these to the accessibility batch unless the approved masters require them:

- design-system or component architecture;
- advanced responsive systems beyond one meaningful adjustment;
- testing frameworks;
- external APIs;
- persistent client-side state;
- service workers, manifests, or PWA architecture;
- frameworks, bundlers, or component libraries.

## Future Shared Arcs

| Batch | Modules | Continuity requirement | Current status |
| --- | --- | --- | --- |
| Responsive Systems | 04-05 | Campus Service Finder architecture finalized; Modules 04-05 Approved July 23, 2026 | Complete |
| Browser Application | 06-08 | Continue the exact Campus Service Finder through filter, saved state, and resilient data | Complete; Modules 06-08 Approved July 23, 2026 |
| PWA Core | 09-12 | Use one consistent small PWA across architecture, installability, service worker, and resilience | Required later, not yet built |
| PWA Completion | 13-14 | Continue the exact PWA from Modules 09-12 | Required later, not yet built |

## Continuity Update Template

At each module closure, record:

```text
Module completed:
Checkpoint approved:
Student-facing state:
Instructor-only state:
Manual checks still required:
Known issue or contradiction:
Next safe checkpoint:
Concepts that must remain deferred:
Files to attach in the next thread:
```


## Batch 01 Implementation Update: 2026-07-23

### Approved Module 02 states

- `00-legacy-baseline` remains the exact student-facing starter.
- `01-native-control-repair` repairs only subject selection with a native radio group.
- Additional Module 02 comparisons remain in the neutral micro-example.

### Approved Module 03 states

- `02-targeted-repair` starts from the reset baseline and repairs only the email label and instruction relationship.
- `03-focus-feedback-and-responsive` contains three parallel states, not a cumulative solution sequence.
- `04-completed-reference` combines five constrained repair areas and remains instructor-only.

### Exposure and reset

Students receive only the baseline and concise approved resources. Every checkpoint is self-contained and reset through a fresh package copy or version control. No state stores or transmits data.

### Closure boundary

After Module 03 approval, archive Tutoring Session Request as the completed Accessibility milestone and an instructor comparison. Do not reuse it as the Module 04 starter unless the approved Module 04 master explicitly requires continuity.


## Batch 01 Approval Correction: 2026-07-23

The instructor confirmed Batch 01 complete and approved. The Tutoring Session Request arc is archived as the completed accessibility milestone and instructor comparison. Remaining packaged `Review` labels are superseded by this approval. The prior code package remains unchanged as historical evidence.

## Active Arc: Modules 04-05 Responsive Systems

### Shared application

**Campus Service Finder**

The page helps a student browse supplied campus services, understand what each service offers, and choose a clear next action. It remains one static page through Module 05. Category controls are implemented as functional in-page links, so the baseline remains useful without JavaScript.

### Approved Module 04 checkpoint map

| Checkpoint | State | First use | Student exposure | Concepts introduced | Stop boundary |
| --- | --- | --- | --- | --- | --- |
| `00-content-starter` | Runnable supplied semantic scaffold | Module 04 Meeting 1 | Student starter | Content priority, logical source order, native in-page category navigation, base focus | Responsive system decisions remain unfinished |
| `fixed-width-and-overflow-diagnostic` | Rigid widths, excessive measure, visual-order conflict | Module 04 Meeting 1 | Instructor-only | Reproduce overflow, measure, and DOM versus visual-order failure | Diagnose only; do not reveal the solution trail |
| `01-narrow-semantic-baseline` | Narrow one-column card system | Module 04 Meeting 1 | Shown live selectively | Bounded custom properties, readable measure, flexible narrow cards | Stop before multi-column Grid |
| `02-flexible-card-system` | Auto-fit repeated Grid | Module 04 Meeting 2 | Shown live selectively | `repeat()`, `auto-fit`, protected `minmax()`, natural wrapping | Stop before explicit wider media query |
| `03-wider-layout-and-reflow` | One content-driven wider adjustment | Module 04 Meeting 2 and instructor calibration | Instructor-only | Source-order-preserving wider composition, narrow/medium/wide checks | Stop before final deployment evidence, milestone explanation, or behavior |
| `04-milestone-reference` | Completed verified static milestone | Module 05 | Instructor-only | Final three-width and zoom verification, Pages readiness, concise evidence | Stop before JavaScript enhancement |

### End-of-Module 04 state

Students should have:

- continued from `00-content-starter` in one repository;
- logical semantic source order;
- a useful narrow-width baseline;
- one coherent repeated service pattern;
- a small purposeful custom-property set;
- one content-driven wider adjustment;
- practical narrow and wider reflow checks;
- visible focus and sensible keyboard order; and
- two candidate decisions for the Module 05 explanation.

Final Pages verification and the approximately 100-word two-decision explanation remain Module 05 work.

### Required starting state for Module 05

- Student repository contains the exact in-progress system created from the Module 04 starter.
- Student content and primary task remain recognizable.
- Instructor checkpoint `03-wider-layout-and-reflow` is available for calibration but not distribution.
- The Module 05 diagnostic and completed reference are approved instructor-only assets.
- The same repository and eventual Pages URL will continue through the milestone.

### End-of-Module 05 state and later handoff

The completed static Campus Service Finder will become the safe foundation for Modules 06 through 08. It must remain useful without JavaScript. Later behavior may enhance category browsing but cannot replace supplied content, native links, logical order, visible focus, responsive layout, or clear service actions.

### Concepts that remain deferred

- JavaScript filtering or enhancement
- external data and APIs
- persistent client-side state
- testing frameworks
- authentication
- manifests, service workers, and PWA architecture
- frameworks, packages, bundlers, and component libraries

### Module 05 implementation update: 2026-07-23

Module 04 was approved and Module 05 production was authorized.

#### Final Module 05 assets

- `milestone-layout-diagnosis` contains one fixed card minimum and one excessive reading-measure defect.
- `04-milestone-reference` preserves the approved Module 04 architecture and adds only small long-content wrapping resilience.
- The three student-facing cards support three-width and zoom verification, partner reflow review, and submission evidence.

#### End-of-Module 05 state

Students should have:

- completed the exact Campus Service Finder begun in Module 04;
- preserved semantic source order and a useful narrow baseline;
- verified narrow, medium, wide, and true increased-zoom conditions;
- repaired the most consequential issue found;
- completed a compact partner reflow review;
- made a meaningful commit and verified the current GitHub Pages revision;
- recorded concise project-log evidence;
- explained two responsive decisions in approximately 100 words; and
- retained a static page that remains useful without JavaScript.

#### Next safe state for Module 06

Use the exact student repository produced by Module 05 or instructor checkpoint `04-milestone-reference` for calibration. Review the Module 06 through Module 08 masters before deciding which small browser-native enhancement belongs on this interface. Preserve content, native in-page links, source order, keyboard access, visible focus, responsive behavior, and clear service actions.

### Current gate

Modules 04 and 05 and Batch 02 were Approved on July 23, 2026. The Campus Service Finder arc is closed as the completed responsive-systems milestone and remains the safe starting state for Batch 03 planning.



### Batch 02 approval closure: 2026-07-23

The instructor approved Module 05 and Batch 02. Archive Campus Service Finder as the completed Responsive Systems milestone while preserving it as the approved static handoff candidate for Modules 06 through 08. Do not add JavaScript behavior until the Batch 03 architecture is validated against the Module 06 through Module 08 masters.


## Batch 03 Browser Application Architecture Update: 2026-07-23

### Shared application

**Campus Service Finder**

The approved static responsive milestone continues through Modules 06, 07, and 08. Static service content, native category links, logical source and keyboard order, visible focus, responsive layout, clear actions, and relative paths remain the foundation.

### Checkpoint map

| Checkpoint | First use | Student exposure | Concept introduced | Stop boundary | Status |
| --- | --- | --- | --- | --- | --- |
| `04-milestone-reference` | Batch import | None | Exact approved static responsive foundation | Before JavaScript | Imported and SHA-256 verified |
| `05-filter-baseline` | Module 06 Meeting 1 | Patch only when necessary | Stable category values, hidden enhancement region, unfinished module | Before event and render logic | Approved |
| `06-accessible-filter-reference` | Module 06 | None | Native filter buttons, one category state, service-item rendering, `aria-pressed`, concise status, reset | Before persistence | Approved |
| `07-saved-services-reference` | Module 07 | None | One saved-ID source of truth, one storage key, defensive restore and clear | Before networked data | Approved |
| `08-resilient-data-reference` | Module 08 | None | Local JSON request, stable matching, loading, success, no-update, malformed, and error states | Before PWA architecture | Approved |

### Module 06 ending state required by Module 07

Students retain all static content and actions plus one native-button category filter. All services is the default and reset state. The selected button, visible service items, and concise status derive from one category value. Keyboard, pointer, repeated change, reset, console, no-JavaScript, local, and deployed behavior are verified. No state persists.

### Module 07 ending state required by Module 08

Students retain the approved filter and add stable non-sensitive service IDs, one small saved-services source of truth, save/remove controls, a summary, one `localStorage` key, defensive restoration, and clear behavior. No private data, accounts, server, or synchronization is introduced.

### Module 08 ending state and archive decision

Students retain responsive layout, filter, and saved preference; add optional local-JSON availability information; and handle loading, success, no-update, malformed-data, and request failure without removing static service content or actions. Campus Service Finder is archived as the completed Browser Application milestone and retained as an instructor comparison. Preserve a separate PWA application boundary for Modules 09 through 14 unless the approved Module 09 master explicitly says otherwise.

### Continuity resolution

The complete approved Batch 02 package was supplied. The exact checkpoint was imported byte-for-byte, verified by SHA-256 comparison, and used to rebuild every Module 06 code state. No provisional reconstruction remains.

### Concepts deferred

Do not introduce storage before Module 07; networked data before Module 08; or external APIs, authentication, databases, frameworks, packages, bundlers, manifests, service workers, caching, and PWA architecture before their approved modules.

## Batch 03 Module 06 Approval and Module 07 Review: 2026-07-23

### Approved Module 06 handoff

`06-accessible-filter-reference` is approved and remains unchanged. It preserves the static six-service page, native category links, responsive layout, primary actions, progressive category filter, all-services reset, synchronized visible and programmatic selected state, concise status, and no-JavaScript baseline.

### Approved Module 07 checkpoint

`07-saved-services-reference` adds:

- six native save/remove buttons revealed only after JavaScript initialization;
- one `savedServiceIds` array as the rendering source of truth;
- one `campus-service-finder:saved-services` key;
- JSON serialization and defensive restoration;
- duplicate, unknown, non-string, wrong-shape, and malformed-data normalization;
- visible text and `aria-pressed` state rendered from the same collection;
- a concise saved-services summary;
- remove and clear behavior;
- in-memory current-visit behavior when storage is unavailable; and
- no persistence of the temporary category filter.

The exact Module 07 ending state required by Module 08 is the approved responsive page plus progressive filter plus this complete saved-services cycle. Module 08 must not rebuild cards from data or replace the static baseline.

### Exposure and reset

Checkpoint 07 and its diagnostic remain instructor-only. Students continue their own Module 06 repository and may receive the three concise Module 07 cards. Reset code from the package or version control and clear the one saved-services key for the active origin.

### Deferred after Module 07

Network requests, local availability JSON, loading and request-error states, external APIs, retries, polling, caching, service workers, manifests, PWA behavior, accounts, authentication, databases, and synchronization remain deferred.



## Batch 03 Module 08 Production Update: 2026-07-23

### Approval status

- Module 06 is Approved.
- Module 07 is Approved.
- Module 08 is Approved.

### Exact Module 07 handoff

The six files in `07-saved-services-reference` remain unchanged and are recorded by matching SHA-256 values in `MODULE-08/qa/MODULE-07-CONTINUITY-VERIFICATION.md`. Module 08 additions occur only in checkpoint 08, the diagnostic, supplied data, support cards, and QA records.

### Module 08 implementation state

Checkpoint `08-resilient-data-reference` adds:

- one same-repository resource at `data/availability.json`;
- one request-level live status region;
- one associated per-card availability region;
- a relative-path `fetch`;
- `response.ok` and JSON parsing;
- shallow shape validation;
- stable service-ID matching;
- update and no-update rendering; and
- bounded malformed-data and request-failure fallback.

The filter, saved-services state cycle, static descriptions, hours, locations, email actions, source order, focus, and responsive behavior remain available.

### Final Campus Service Finder boundary

Checkpoint 08 is the completed and approved Browser Application milestone. Archive the Campus Service Finder as an instructor comparison. Do not treat it as the Module 09 PWA starter unless the approved Module 09 master explicitly requires reuse.

### Concepts deferred to the separate PWA arc

- application-shell architecture;
- manifests and installability;
- service workers;
- caching and offline behavior;
- update strategies;
- background synchronization; and
- all other PWA behavior.


## Batch 03 Approval Closure: 2026-07-23

Modules 06, 07, and 08 and the full Browser Application batch are Approved. Checkpoint `08-resilient-data-reference` is the final Campus Service Finder state. The application is archived as an instructor comparison and is not the Module 09 starter. Batch 04 must establish a separate PWA application architecture unless the approved Module 09 master explicitly directs reuse.


## Batch 04 PWA Core Architecture: 2026-07-23

### Separate application boundary

Batch 04 does not continue the Campus Service Finder. The Browser Application milestone remains archived as an instructor comparison. The new shared instructor application is the **Field Notes Tracker**, while students begin separate individual task-focused PWA repositories from a neutral starter.

### Primary instructor task

> A user can record and review a field observation so that important details remain available during and after a visit.

The application stores only short fictional or instructor-authored non-sensitive notes. It uses no account, server, database, precise location, image upload, external API, framework, package, or build system.

### Checkpoint map

| Checkpoint | First use | Student exposure | Concept introduced | Exact stop boundary | Status |
| --- | --- | --- | --- | --- | --- |
| `09-task-and-architecture-baseline` | Module 09 Meeting 1 | Selected fragments only | Task statement, success condition, exclusions, semantic form, meaningful empty state, responsive baseline, module entry | Before completed note behavior, storage, optional reference, manifest, icons, worker, cache, or offline behavior | Approved |
| `09-vertical-slice-reference` | Module 09 Meeting 2 | None | Record and review path, one local state key, important toggle, small feature modules, optional nonblocking local prompt, `ADR-001` | Before manifest, icons, service worker, cache, installability, or offline claim | Approved |
| `10-installable-reference` | Module 10 | None | Valid linked manifest, deliberate metadata, 192 and 512 high-contrast icons, deployed path inspection, unchanged task | Before service-worker registration or caching | Approved |
| `11-offline-shell-reference` | Module 11 | None | Supported registration, versioned app-shell cache, scoped cleanup, controlled offline core task | Before resilience milestone update evidence | Approved |
| `12-resilience-milestone-reference` | Module 12 | None | Online, cached offline, intentional update, optional-data failure, truthful capability and limitation evidence | Before Module 13 targeted refinement | Review |

### Exact Module 09 ending state required by Module 10

- Semantic responsive Field Notes task with native labeled form and meaningful empty state.
- One notes feature boundary and one optional nonblocking same-repository prompt boundary.
- Small note shape with `id`, `text`, `important`, and `createdAt`.
- One origin-scoped `field-notes-tracker:notes` key with current-session fallback.
- Record, review, reload persistence, and important-state toggle behavior.
- `ADR-001`, project log, clean module loading, and repository-safe relative paths.
- No manifest, icon assets, service worker, cache, installability behavior, or offline claim.

### Exact Module 10 ending state required by Module 11

Continue the exact approved Module 09 state and add only one valid linked manifest, deliberate metadata, and required high-contrast icons with repository-subpath-safe paths. Preserve the primary task. No service worker or cache exists.

### Exact Module 11 ending state required by Module 12

Continue the exact approved Module 10 state and add supported-context worker registration, one explicit Field Notes Tracker app-shell cache version, a reviewed core asset list, scoped obsolete-cache cleanup, and controlled offline core-task support after an initial online visit. Keep optional prompt data nonessential.

### Exact Module 12 ending state required by Module 13

Continue the exact approved Module 11 state after normal online, cached offline, intentional update, and optional-current-data failure verification. Preserve concise task-oriented fallback language, current deployment evidence, and truthful limitations. This checkpoint remains active as the exact Batch 05 starting state.

### Reset boundary

- Module 09: restore code and remove only `field-notes-tracker:notes` when a clean state is needed.
- Module 10: restore the checkpoint and hard-refresh while rechecking manifest and icon requests. No worker or cache exists.
- Modules 11 and 12: restore the selected checkpoint, unregister only the Field Notes Tracker worker, remove only Field Notes Tracker cache versions, and load once online before controlled offline testing.
- Do not clear unrelated origin storage or caches.

### Current approval gate

The architecture and Modules 09 through 12 are Approved. Batch 04 is closed, and Module 13 may continue from the exact approved Module 12 checkpoint.


## Batch 04 Module 10 Continuity Update: 2026-07-23

### Exact approved start

`09-vertical-slice-reference` remains present and unchanged. Module 10 copies that checkpoint and adds only manifest-layer files and documentation.

### Module 10 ending state required by Module 11

The Field Notes Tracker retains its semantic responsive record-and-review task, one storage key, optional nonblocking same-repository prompt, and accepted `ADR-001`. It adds:

- one linked valid `manifest.webmanifest`;
- project-fit full and short names, description, start URL, scope, display mode, theme color, and background color;
- 192 by 192 and 512 by 512 PNG icons with simple high-contrast graphics and no essential text;
- repository-subpath-safe relative paths; and
- local and deployed verification evidence that the primary task still works.

No service worker, worker registration, cache, offline behavior, installation workaround, or universal install claim is present.

### Module 11 safe starting rule

Copy the exact approved `10-installable-reference`. Preserve the manifest, icons, primary task, storage key, optional prompt behavior, relative paths, and accessibility baseline. Add only supported-context registration, one reviewed application-specific versioned app-shell cache, scoped cleanup, and controlled offline core-task verification.



## Batch 04 Module 11 Continuity Update: 2026-07-23

### Approval transition

Module 10 Web App Manifests and Installability was approved. The exact `10-installable-reference` is locked as the Module 11 starting state.

### Module 11 checkpoint

| Checkpoint | First use | Student exposure | Concept introduced | Stop boundary | Status |
| --- | --- | --- | --- | --- | --- |
| `11-offline-shell-reference` | Module 11 | None | Supported-context registration, explicit versioned app-shell cache, scoped cleanup, bounded same-origin shell fetch, controlled offline task | Before Module 12 resilience matrix and update evidence | Approved |

### Preserved Module 10 state

HTML, CSS, task modules, manifest metadata, icons, optional JSON, local-storage boundary, fallback language, relative paths, and `ADR-001` remain unchanged. Module 11 changes only `js/main.js`, adds `service-worker.js`, and updates checkpoint documentation.

### Exact Module 11 ending state required by Module 12

Continue the same repository and deployed URL with the accessible record-and-review task, manifest, icons, worker registration, one reviewed shell cache, scoped cleanup, and successful online-first controlled-offline task evidence. Module 12 adds resilience verification and intentional update evidence, not a major feature.

### Deferred after Module 11

- offline first use;
- runtime caching libraries;
- third-party resource caching;
- background sync and push;
- mutation queues or server synchronization;
- cross-device synchronization;
- universal browser claims;
- Module 12 resilience matrix, final repair evidence, and milestone closure.

### Reset strategy

Restore normal network conditions, unregister only the Field Notes Tracker worker, remove only caches beginning with `field-notes-tracker-shell-`, remove `field-notes-tracker:notes` only when a clean task state is needed, then load once online before controlled offline testing.

### Current gate

Modules 09 through 12 are Approved. Batch 04 is closed, and Module 13 may continue from the exact approved Module 12 checkpoint.


## Batch 04 Module 12 Continuity Update: 2026-07-23

Module 11 Service Workers and Offline App Shells was approved. The exact `11-offline-shell-reference` is locked as the Module 12 starting state.

### Module 12 checkpoint

| Checkpoint | First use | Student exposure | Concepts introduced | Stop boundary | Status |
| --- | --- | --- | --- | --- | --- |
| `12-resilience-milestone-reference` | Module 12 | None | Four-state verification, deliberate v1-to-v2 shell update, concise optional-data fallback, truthful capability and limitation evidence | Before Module 13 targeted refinement | Review |

### Preserved Module 11 state

The task module, main registration code, CSS, manifest, icons, optional JSON, local-storage boundary, relative paths, shell asset list, cleanup boundary, and `ADR-001` remain unchanged. Module 12 changes only `index.html`, `js/reference.js`, `service-worker.js`, and checkpoint documentation.

### Exact Module 12 ending state required by Module 13

Continue the same repository and deployed URL with the accessible record-and-review task, manifest, icons, supported worker registration, `field-notes-tracker-shell-v2`, scoped cleanup, successful online-first controlled-offline task evidence, concise optional-data fallback, and truthful limitations. Module 13 performs targeted refinement against verified evidence rather than adding a new architecture layer.

### Deferred after Module 12

- targeted quality refinement selected from observed evidence;
- final demonstration and portfolio-ready explanation;
- any new major feature, framework, external service, synchronization system, background feature, or universal offline claim.

### Reset

Restore normal network conditions, unregister only the Field Notes Tracker worker, remove only caches beginning with `field-notes-tracker-shell-`, remove `field-notes-tracker:notes` only when a clean task state is required, then load once online before controlled offline testing.

### Approval state

Modules 09 through 12 are Approved. Batch 04 is closed, and Module 13 may continue from the exact approved Module 12 checkpoint.
