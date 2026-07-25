---
---

# Module 07 Instructor Notes: Teaching Flow

## Module Position

Module 07 continues the exact approved Module 06 Campus Service Finder. Students keep the progressive category filter and add one small saved-services preference. This week introduces state persistence and recovery, not accounts, databases, synchronization, or networked data.

## Practical Learning Target

By the end of the week, students can explain and demonstrate a complete saved-services state cycle: update one collection of non-sensitive service IDs, render controls and summary from that collection, persist it under one key, restore it defensively, and clear it without disrupting the baseline task.

## Instructor Preparation

Before class:

- open the approved `06-accessible-filter-reference` and a clean student repository;
- confirm the six stable service IDs and current filter behavior;
- clear `campus-service-finder:saved-services` before demonstrations;
- prepare one valid stored array and one malformed value;
- verify the browser Application or Storage panel path;
- keep the three student-facing resource cards available;
- open the completed checkpoint and diagnostic privately; and
- do not distribute the completed reference or broken diagnostic.

## Asset Roles

- **Instructor-provided to students:** three concise reference and verification cards; no new code starter.
- **Live-coded:** save-button markup for one card, one saved-ID collection, toggle, render, persistence, restoration, and clear behavior.
- **Student work:** apply the pattern to their own repository, test the complete cycle, deploy, and add a concise project-log entry when meaningful.
- **Instructor-only:** approved checkpoint 06, completed checkpoint 07, storage-and-render diagnostic, and QA evidence.

# Meeting 1: Model and Persist a Small Preference

**Target:** Students leave with one small saved-ID collection, a working save/remove interaction, persistence and restoration for at least one service, and a coherent commit.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | What should remember? | Use the working filter and ask what should reset on reload. Contrast temporary category selection with a service the user deliberately saves. Establish the privacy boundary before code. | Name one temporary state, one reasonable preference, and data that must not be stored. | Transition: the saved preference is only a list of existing service IDs. |
| 10-20 | State shape and markup | Inspect an existing card `id`, add one native save button, and use the state-shape card to reject copied card HTML or private values. Show the hidden-until-initialized boundary. | Identify the minimum ID and predict the empty state. | **Stop 1:** one button and one empty array; no storage yet. |
| 20-35 | Live state-cycle slice | Toggle one ID, render button text and `aria-pressed`, add the concise saved summary, serialize under one key, and restore on reload with a safe default. Keep the code next to the existing filter rather than extracting a generic state system. | Trace user action to state, render, storage, and reload. | **Stop 2:** one service survives reload; clear and malformed recovery may remain unfinished. |
| 35-62 | Guided implementation workshop | Circulate for duplicated arrays, missing IDs, direct DOM-only state, private data, or attempts to store whole cards. Ask students to test after every state change. | Add save controls, one source of truth, summary, storage, and restoration in their own repository. | Observable progress: one or more saved services restore after reload and visible states agree. |
| 62-70 | Recovery and clear preview | Demonstrate the safe empty default, one malformed value, and why clear must update both memory and storage. Do not complete broad error abstractions. | Add or mark the clear and recovery steps they still need. | Transition: Meeting 2 verifies mismatches and failure modes. |
| 70-75 | Commit a complete slice | Ask each student to show save, reload, and the stored array, then make one coherent commit. | Explain the data shape and commit the working slice. | Exit evidence: non-sensitive state, visible result, reload restoration, commit. |

## Meeting 1 Circulation Priorities

1. Preserve the approved filter, static service content, and primary actions.
2. Use existing service IDs rather than creating duplicate identity values.
3. Keep one `savedServiceIds` collection as the source of truth.
4. Render controls and summary from state instead of editing them independently.
5. Store only the ID array under one key.
6. Reject accounts, extra pages, databases, libraries, and persistence of the filter.

## Between Meetings

Students complete save and remove controls for all cards, add clear behavior, handle absent or malformed stored data, and deploy the current repository. They should arrive ready to demonstrate save, reload, restore, remove, and clear on the live URL.

# Meeting 2: Verify State, Privacy, and Failure Modes

**Target:** Students leave with a complete, defensively restored, keyboard-operable state cycle verified locally and on the continuing GitHub Pages URL.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-12 | State mismatch diagnosis | Run `storage-and-render-mismatch` from a clean state. Save one service and compare button, summary, and storage. Ask which collection each output reads before showing the one-line defect. | Reproduce the mismatch, name the stale snapshot, and propose the smallest repair. | **Stop 1:** all rendering reads current state; no new feature added. |
| 12-27 | Full verification demonstration | Follow clear, save, second save, reload, remove, clear, malformed JSON, duplicate/unknown IDs, and unavailable-storage fallback. Inspect storage only after confirming visible behavior. | Use the verification card and predict each safe result. | **Stop 2:** reference handles the required cycle and failure states. |
| 27-53 | Complete and repair workshop | Circulate for stale summaries, duplicate IDs, clear that removes storage only, parse errors, inaccessible controls, focus loss, and storage treated as the rendering source. | Finish and repair the feature, then run the complete local cycle. | Observable progress: every state representation agrees after repeated actions and reload. |
| 53-65 | Partner live-site check | Pair students and enforce user-visible testing before code inspection. Ask reviewers to save, reload, remove, clear, and repeat the filter task. | Test a partner's live URL and report one clear state plus one specific issue. | Transition: authors make only meaningful revisions. |
| 65-71 | Revision and deployment confirmation | Help students correct task-blocking issues and verify the final commit matches GitHub Pages. | Apply one meaningful revision if needed and rerun the affected cycle. | Evidence: live URL, final revision, clean console, understandable state. |
| 71-75 | Bridge to request state | Distinguish saved preference state from next week's loading, success, no-update, and error states. Reaffirm that static cards remain authoritative. | State the exact Module 07 handoff and one concept deferred to Module 08. | Exit evidence: deployed state cycle and explanation; stop before `fetch`. |

## Meeting 2 Circulation Priorities

1. Reproduce a mismatch before changing code.
2. Treat browser storage as persistence, not a second source of truth.
3. Normalize duplicate, unknown, or malformed stored values to a safe state.
4. Keep save, remove, and clear native and keyboard operable.
5. Keep focus in place after state changes.
6. Confirm the filter remains temporary and the service task remains usable without saved state.
7. Verify the live origin separately from localhost because storage is origin-specific.

## Observable End-of-Module Evidence

Before leaving, each student should be able to show:

- one saved service and a matching control and summary;
- a second saved service or repeated interaction without duplicates;
- restoration after reload;
- remove and clear returning accurate visible state;
- safe behavior for missing or malformed storage;
- keyboard activation and visible focus;
- the filter and primary action still working;
- the continuing GitHub Pages URL at the final commit; and
- a concise explanation of the storage key, state shape, privacy boundary, and recovery path.

## Formative Checkoff Boundary

Module 07 remains formative. No new Blackboard assignment, rubric, point value, due date, or Gradebook item is created. Use the approved workshop checkoff or low-stakes observation only. A Debugging and Repair Report is reserved for a meaningful diagnosed defect, not routine implementation.

## Responsible AI Prompts

When AI materially contributed, ask the student to explain:

- why the chosen state shape is sufficient and non-sensitive;
- whether controls and summary read the same collection;
- how empty, duplicate, unknown, and malformed values are handled;
- what the one storage key contains;
- why filter state is not persisted; and
- how save, reload, remove, clear, and recovery were independently verified.

Reject generated accounts, servers, databases, state libraries, private-data storage, generic utility layers, or Module 08 request code.

## Stopping Point

Stop with the approved filter plus a complete saved-services state cycle. Do not add `fetch`, availability data, loading state, request errors, polling, retries, caching, service workers, manifests, or PWA behavior.
