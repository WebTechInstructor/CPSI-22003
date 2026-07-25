---
---

# Module 12 Instructor Notes: Teaching Flow

**Module:** PWA Resilience Milestone  
**Schedule:** Two 75-minute meetings  
**Working mode:** Individual verification, targeted repair, deployment, and concise explanation  
**Required start:** The approved Module 11 repository, live URL, manifest, icons, worker, cache, and controlled-offline task evidence

# Module boundary

Module 12 verifies the whole existing PWA across four states. It does not add a new architecture layer or major feature.

Required states:

1. normal online;
2. cached offline after a successful online visit and worker control;
3. intentional application-shell update; and
4. optional-current-data failure with task-preserving fallback.

The Field Notes Tracker remains instructor-only. Students work in their own continuing repositories.

Do not introduce an external service, framework, runtime caching library, background sync, push notifications, offline mutation queue, offline first-use requirement, cross-device synchronization, or universal browser claim.

## Instructor preparation

- Serve the approved `11-offline-shell-reference` and review `12-resilience-milestone-reference` before class.
- Prepare the four-state matrix and the update diagnostic at one stable `/runtime/` scope.
- Confirm the classroom browser's current Manifest, Service Workers, Cache Storage, Network, and Console locations.
- Keep an instructor-owned GitHub Pages deployment available when authenticated access permits.
- Begin every offline demonstration online. Confirm the task, registration, cache, and controlling page first.
- Keep the shared Debugging and Repair Report available, but require it only for a consequential investigation.

# Meeting 1: Verify the whole task across states

## 0-10 minutes: Milestone framing

**Learning target:** Students can explain why a manifest and worker file are insufficient evidence of a resilient task.

State the milestone boundary:

> Verify the existing task before adding anything. Record what happened, not what the application might theoretically support.

Use `RESILIENCE-VERIFICATION-MATRIX.md` to name the four states. Ask each student to identify the state they trust least.

**Student evidence:** One risk statement naming a state, expected behavior, and current uncertainty.

## 10-27 minutes: Live resilience walkthrough

**Start:** Exact approved `11-offline-shell-reference`.

Demonstrate in this order:

1. Complete the note task normally online.
2. Inspect the manifest, icons, worker registration, current controller, and `field-notes-tracker-shell-v1` contents.
3. Enter controlled offline mode only after successful online loading and control.
4. Reload and complete the actual record-and-review task with a physical keyboard when available.
5. Observe the optional prompt failure and confirm that notes remain available.
6. Restore normal network conditions.
7. Change the visible eyebrow and fallback source, then advance the shell cache deliberately from v1 to v2.
8. Deploy or serve the revised source and inspect download, install, activation or waiting, current controller, cache version, and visible revision separately.
9. Repeat both the normal and controlled-offline task checks.

Emphasize the difference between developer evidence and user-facing language. The Console may contain the request reason. The page should not expose a raw stack trace, URL, status dump, or `TypeError`.

**Stop point:** Do not add an update prompt, lifecycle shortcut, new feature, or broader cache strategy.

## 27-55 minutes: Milestone verification workshop

Students use the matrix in their own deployed projects.

Instructor circulation order:

1. Confirm the primary task succeeds online.
2. Confirm repository and live Pages revisions match.
3. Inspect manifest and icon requests.
4. Inspect worker registration, current controller, cache name, and reviewed entries.
5. Confirm initial online load before offline simulation.
6. Observe the actual task offline, not only page appearance.
7. Trigger or simulate optional-current-data failure when the project has such a boundary.
8. Correct raw technical language in the interface.
9. Challenge claims broader than observed evidence.
10. Stop feature additions that do not repair the highest-consequence state.

Students record only state, method, result, and limitation. Screenshots of every panel and long testing narratives are not required.

## 55-66 minutes: Targeted repair stop

Use `TARGETED-REPAIR-LOOP.md`.

Each student selects one consequential issue and follows this order:

1. state expected and actual behavior;
2. reproduce one condition;
3. collect the smallest useful Console, Network, worker, cache, or deployed-source evidence;
4. name the smallest plausible cause;
5. make the smallest repair;
6. repeat normal and controlled-offline task checks;
7. record the observed result.

Use the Debugging and Repair Report only when the investigation crosses multiple layers or produces a meaningful repair trail. Routine copy, path, or version corrections belong in `PROJECT_LOG.md`.

## 66-75 minutes: Commit and live checkpoint

Students must show:

- one coherent repair or verification commit;
- repository and live URL;
- current cache version and expected shell entries;
- normal online task result;
- controlled-offline task result;
- optional-data fallback result when applicable;
- one precise limitation;
- a project-log entry based on observed evidence.

Close with: a successful milestone is a dependable, explainable task, not a larger feature list.

# Meeting 2: Repair, deploy, explain, and submit

## 0-12 minutes: Common resilience patterns

Present two or three observations without giving the cause:

- the deployed page source contains a new revision marker, but Cache Storage still says v1;
- the shell reloads offline, but one action or module is missing;
- an optional request failure exposes `TypeError: Failed to fetch` in the page;
- a loading message never resolves;
- the repository commit and live Pages revision do not match.

Ask which evidence would separate deployment, worker lifecycle, cache version, task dependency, and user-message problems.

## 12-28 minutes: Update-and-fallback diagnostic

Use `broken/update-and-fallback-mismatch` at one stable `/runtime/` URL.

Demonstration sequence:

1. Prepare `baseline` and load it online.
2. Confirm the v1 worker, shell, controller, and normal task.
3. Prepare `broken-update` at the same URL.
4. Inspect the visible update source and the unchanged `field-notes-tracker-shell-v1` label.
5. Force the optional prompt request to fail and read the raw developer error exposed in the interface.
6. Separate the two defects: misleading update evidence and inappropriate user-facing copy.
7. State the smallest repairs before editing.
8. Prepare `repaired` at the same URL.
9. Confirm `field-notes-tracker-shell-v2`, scoped v1 cleanup, concise fallback, and the unchanged primary task.
10. Repeat online and controlled-offline checks.

Do not begin by deleting all browser data. Preserve enough state to explain what changed and which worker currently controls the page.

## 28-52 minutes: Complete, repair, and deploy workshop

Students finish the highest-consequence repair and deploy the milestone.

Required order:

1. reproduce;
2. collect evidence;
3. repair narrowly;
4. deploy;
5. verify the live revision;
6. complete the normal task;
7. confirm worker and cache state;
8. complete the controlled-offline task;
9. restore online mode and retest;
10. record capability and limitation.

Prioritize a truthful resilient task over optional polish.

## 52-64 minutes: Partner resilience review

Use `PARTNER-RESILIENCE-REVIEW.md` and the observation-first protocol.

The reviewer observes:

- normal primary-task completion;
- online-first order before offline testing;
- current worker and cache evidence;
- controlled-offline task behavior;
- optional-data fallback language;
- keyboard focus and useful status;
- one capability statement and one limitation.

The reviewer reports one verified strength and one task-affecting concern. The author records one accepted revision or explains why no revision is needed.

## 64-72 minutes: Submission preparation

Use `MILESTONE-EVIDENCE-AND-TRUTHFUL-CLAIMS.md`.

Students verify:

- repository URL and live Pages URL;
- current repository and deployment revision;
- final `PROJECT_LOG.md` entry;
- approximately 125-word technical note naming task, offline condition, fallback, and limitation;
- Debugging and Repair Report only when genuinely used;
- AI Methodology and Verification Statement only when AI materially contributed.

Remove claims such as “works offline everywhere,” “always current,” or “fully installable” unless the exact statement is supported by observed evidence.

## 72-75 minutes: Close and bridge

Students show before leaving:

- the deployed milestone;
- normal and controlled-offline task evidence;
- current cache version;
- concise fallback and limitation language;
- complete submission links and documentation.

Bridge to Module 13:

- The exact approved Module 12 checkpoint continues.
- Module 13 targets the highest-value verified quality issue.
- Do not rebuild architecture or add a new major feature merely because the resilience milestone is complete.

# Common intervention language

| Situation | Instructor response |
| --- | --- |
| Student adds features instead of testing | “Which required state is least certain? Test that next.” |
| Shell appears offline but task fails | “Name every dependency in the actual task path, then find the missing one.” |
| Cache still says v1 after a visible update | “Compare deployed source, worker source, install state, controller, and cache label separately.” |
| Raw error text appears in the page | “Keep the diagnostic in developer tools. What does the user need to know to continue?” |
| Student clears all data immediately | “Preserve the evidence long enough to identify the failing layer.” |
| Offline claim is broad | “State the initial online condition, browser method, task completed, and limitation.” |
| Student writes a long testing narrative | “Reduce it to state, method, result, and limitation.” |
| AI-generated test list exceeds the app | “Which checks did you actually perform, and what evidence did you observe?” |
