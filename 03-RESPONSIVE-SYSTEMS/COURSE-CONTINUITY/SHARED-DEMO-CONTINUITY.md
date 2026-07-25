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
| Browser Application | 06-08 | Confirm one browser-native application and avoid rebuilding it per module | Deferred |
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
