---
---

# Module 08 Instructor Notes: Teaching Flow

## Module Position

Module 08 continues the exact approved Module 07 Campus Service Finder. Students retain the responsive static task, progressive category filter, and saved-services preference, then add one optional availability update from a supplied local JSON file. This is the Batch 03 milestone and the final Campus Service Finder state.

## Practical Learning Target

By the end of the week, students can demonstrate and explain a complete bounded request cycle: show loading, request a repository-safe relative path, check the response, validate a shallow data shape, match updates by stable service ID, render update and no-update results, recover visibly from unusable data or request failure, and verify the final behavior on GitHub Pages.

## Instructor Preparation

Before class:

- open the approved `07-saved-services-reference` and a clean student repository;
- verify filter, saved-services, primary actions, and the six stable service IDs;
- distribute the supplied `availability.json` without distributing the completed checkpoint;
- start a local HTTP server and open the JSON URL directly;
- prepare success, empty, malformed-data, HTTP-failure, and network-failure demonstrations;
- verify the browser Network and console panels;
- keep the four concise student-facing cards available;
- open the completed checkpoint and diagnostic privately; and
- do not introduce service workers, manifests, caching, or other PWA behavior.

## Asset Roles

- **Instructor-provided to students:** the supplied JSON resource and four concise reference, evidence, partner-review, and submission cards.
- **Live-coded:** one availability region, one request-level status, the request, `response.ok`, JSON parsing, ID matching, rendering, and bounded failure transition.
- **Student work:** apply the pattern to their continuing repository, verify all states, deploy, and produce the approved milestone evidence.
- **Instructor-only:** approved checkpoint 07, completed checkpoint 08, request-path diagnostic, test scripts, screenshots, and QA evidence.

# Meeting 1: Request Optional Data Without Replacing the Task

**Target:** Students leave with the supplied resource loading locally, updates matched by service ID, visible loading and no-update states, one controlled failure test, and a coherent commit.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | Complete the task before the request | Use checkpoint 07 to browse, filter, save, and choose an email action before adding availability. Ask which information is optional and what must survive a missing network resource. | Complete the core task and identify the optional field. | Transition: the JSON may enrich a card, but it cannot become the card. |
| 10-18 | Inspect the data contract | Open the supplied JSON directly. Trace `services`, `id`, string update, `null`, and one omitted service. Connect each ID to an existing card. | Copy the file to `data/availability.json` and predict update versus no-update results. | **Stop 1:** data path and stable matching rule are clear; no request yet. |
| 18-32 | Live request-cycle slice | Add one hidden per-card region and one request-level live summary. Render loading, call `fetch`, check `response.ok`, parse JSON, validate the shallow shape, and update one matching card plus one no-update card. | Trace loading to response to data to existing DOM. | **Stop 2:** one successful request, one update, one no-update, static task unchanged. |
| 32-58 | Guided enhancement workshop | Circulate for leading-slash paths, array-position matching, card replacement, unchecked responses, missing loading transition, raw errors, or request code mixed into storage state. | Add the bounded request cycle to their own repository and render all six card results. | Observable progress: normal request produces correct updates and no-update results with clean console. |
| 58-67 | State inspection stop | Ask students to name what the user sees during loading, success, no update, and failure. Inspect Network evidence only after visible behavior. | Run success and explain what remains usable. | Transition: a resolved request can still contain unusable data. |
| 67-75 | Controlled failure and commit | Use the approved missing-file or blocking method, show the concise fallback, restore the resource, and stop after recovery. | Reproduce one failure, restore success, and commit the complete local slice. | Exit evidence: success, no update, failure recovery, unchanged task, commit. |

## Meeting 1 Circulation Priorities

1. Preserve all static descriptions, hours, locations, and primary email actions.
2. Request `data/availability.json` with a repository-safe relative path.
3. Check `response.ok` before parsing.
4. Match by existing service ID, never array position.
5. Treat `null` or a missing service entry as no update, not an error.
6. Keep one request-level live summary and plain associated per-card text.
7. Keep raw technical details in developer tools.
8. Reject APIs, keys, retries, polling, caching, frameworks, and PWA code.

## Between Meetings

Students complete all request states, deploy the repository, open the deployed JSON URL, and verify the normal live result. They should arrive ready to diagnose a path or loading-state defect and show their documented failure test without leaving the live site broken.

# Meeting 2: Diagnose, Deploy, and Verify Resilience

**Target:** Students leave with the milestone deployed at the final commit, success and failure evidence recorded, partner feedback addressed when meaningful, and submission materials complete.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-12 | Request path and loading diagnosis | Run `request-path-and-loading-failure`. Observe stale loading, then inspect the requested URL, 404, console, and catch path. Repair the path and visible failure transition only. | Reproduce both linked symptoms, form one hypothesis, and identify the smallest repair. | **Stop 1:** success and failure both leave loading; no new feature added. |
| 12-27 | Browser-tools evidence loop | Compare success, empty array, malformed shape, HTTP failure, and network failure. Separate user-facing fallback from developer evidence. Show the repository-subpath form of the deployed URL. | Use the evidence card to classify each condition and predict the interface result. | **Stop 2:** students can distinguish response, data, matching, and rendering failures. |
| 27-53 | Complete, deploy, and verify workshop | Circulate for local-only paths, stale loading, `undefined`, mismatched IDs, hidden core content, focus movement, and live revision mismatch. Help with the smallest path correction. | Finish the milestone, deploy, open the JSON URL, and repeat normal and approved failure checks. | Observable progress: live success matches local behavior and static task remains available. |
| 53-65 | Partner resilience review | Require task testing before code inspection. Ask partners to verify updates, no-update results, filter, saved state, primary action, and documented failure handling. | Test a partner's live URL and report one strength, one specific issue, and one retest. | Transition: authors revise only when evidence shows a meaningful issue. |
| 65-72 | Milestone evidence and final revision | Use the submission-evidence card. Confirm repository URL, Pages URL, final commit, project log, approximately 100-word note, and conditional AI statement. | Apply a meaningful revision if needed, rerun the affected test, and prepare submission. | Evidence: final live revision and proportional documentation. |
| 72-75 | Close the Campus Service Finder arc | Summarize responsive structure, progressive behavior, persistent state, and resilient data. Clarify that Module 09 begins a separate PWA application boundary unless its master explicitly says otherwise. | State the final milestone boundary and one PWA concept intentionally deferred. | Exit evidence: deployed milestone and explanation; stop before PWA architecture. |

## Meeting 2 Circulation Priorities

1. Observe the interface before opening developer tools.
2. Inspect the actual requested URL and status before changing code.
3. Distinguish HTTP failure, parse failure, schema failure, no update, and matching failure.
4. Ensure loading transitions to success or fallback.
5. Preserve filter, saved-services, content, actions, keyboard operation, and focus.
6. Verify the live JSON path from the repository subdirectory.
7. Confirm the final Pages state matches the final commit.

## Observable End-of-Module Evidence

Before leaving, each student should be able to show:

- the exact deployed JSON request and usable response;
- correct stable-ID matching for supplied updates;
- at least one clear no-update result;
- loading that transitions to success or fallback;
- one approved malformed-data or request-failure check;
- static service information and primary actions in every condition;
- filter and saved-services behavior still working;
- keyboard operation, visible focus, and no unexpected focus movement;
- clean normal-state console and useful Network evidence;
- the final repository and Pages URLs; and
- the approved project-log and technical explanation.

## Milestone and Checkoff Boundary

Module 08 is the approved Resilient Data Enhancement milestone. Do not create or change assignments, rubrics, point values, due dates, Gradebook items, or Blackboard pages. Use the existing milestone submission and evidence requirements exactly as approved.

## Responsible AI Prompts

When AI materially contributed, ask the student to explain:

- why the data is optional to the core task;
- the exact request path and why it works from a repository subdirectory;
- where `response.ok` is checked;
- the expected JSON shape;
- how IDs match updates to cards;
- the difference between no update and unusable data;
- what the user sees after a request or parsing failure; and
- how success, no update, failure, console, Network, and live deployment were independently verified.

Reject generated API keys, external services, full client rendering, retries, polling, caching, request libraries, service workers, manifests, or Module 09 architecture.

## Stopping Point

Stop with the deployed Resilient Data Enhancement milestone. Do not add caching, service workers, offline behavior, manifests, installability, background synchronization, or any other PWA behavior.
