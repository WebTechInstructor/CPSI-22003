---
---

# Module 11 Instructor Notes: Teaching Flow

**Module:** Service Workers and Offline App Shells  
**Schedule:** Two 75-minute meetings  
**Working mode:** Individual worker implementation, cache inspection, controlled offline testing, and repair  
**Required start:** The approved Module 10 repository, manifest, icons, primary task, and live URL

# Module boundary

Module 11 adds one browser-controlled runtime layer to an already useful and installable web application. The required result is intentionally narrow: after one successful online visit and worker control, the cached shell and actual primary task remain available during a controlled offline check.

The Field Notes Tracker is instructor-only. Students work in their own continuing repositories.

Do not introduce runtime caching libraries, cache-everything strategies, third-party API caching, offline first use, background sync, push notifications, mutation queues, server synchronization, or universal browser claims.

## Instructor preparation

- Serve `10-installable-reference` and `11-offline-shell-reference` through localhost for comparison.
- Keep browser Application, Network, and Console tools available.
- Confirm the classroom browser's current service-worker and Cache Storage inspection locations without promising a universal interface.
- Prepare the diagnostic at its stable `/runtime/` URL, beginning with the baseline stage.
- Test the approved reset sequence for the Field Notes Tracker scope.
- Use an instructor-owned GitHub Pages deployment when authenticated deployment is available.
- Keep Module 12 work out of the live code. Module 11 ends with one stable shell cache and controlled offline task evidence.

# Meeting 1: Build one explicit app shell

## 0-9 minutes: State the honest offline result

**Learning target:** Students can describe exactly what this module will and will not support.

Use this statement:

> After a successful online visit, the previously loaded application shell and primary task can remain available during a controlled offline check.

Ask students to identify four things this statement does not promise:

- first-visit offline use;
- server synchronization;
- every resource being cached;
- support in every browser and context.

Reconnect to the established task. A cached page that cannot complete the primary task does not meet the module goal.

**Student evidence:** One sentence naming the primary task and the minimum files it needs.

## 9-20 minutes: Request path and lifecycle model

Use `SERVICE-WORKER-LIFECYCLE-CONTROL.md`.

Draw this sequence:

```text
page registration -> worker download -> install -> waiting/activate -> controlling page
request -> controlled worker -> reviewed cache or network
```

Emphasize:

- the browser owns the lifecycle;
- a downloaded worker is not automatically controlling the current page;
- the install can fail when one required precache request fails;
- a prior active worker can continue controlling a page;
- source, registration, cache, and controlling-page evidence are different.

**Transition:** Build the smallest worker that makes each boundary visible.

## 20-38 minutes: Live service-worker implementation

**Start:** Exact approved `10-installable-reference`.

**Live changes:**

1. Add supported secure-context registration to `js/main.js`.
2. Create `service-worker.js`.
3. Define `CACHE_PREFIX` and `field-notes-tracker-shell-v1`.
4. Write an explicit app-shell path list.
5. Resolve those paths against the worker registration scope.
6. Precache the reviewed list during install.
7. Remove only obsolete Field Notes Tracker cache versions during activation.
8. Intercept only GET requests for reviewed same-origin shell URLs.
9. Use a cached response first, then a normal network request when the reviewed asset is not cached.

Use `APP-SHELL-ASSET-REVIEW.md` while deciding each entry.

**Deliberate exclusion:** Do not cache `data/field-prompts.json`. It is optional to the core task and already has task-preserving fallback language.

**Stop point:** Do not add `skipWaiting()`, `clients.claim()`, runtime data caching, broad navigation fallback, background behavior, or update prompts.

## 38-58 minutes: Guided implementation workshop

Students adapt the reviewed pattern to their own deployed project.

Instructor circulation order:

1. Confirm that the existing online task still works.
2. Confirm registration uses a relative worker path.
3. Review every shell-list entry and remove unrelated resources.
4. Correct missing or case-mismatched paths before broad cache changes.
5. Confirm the cache prefix is application-specific.
6. Confirm cleanup cannot delete unrelated caches.
7. Confirm fetch handling is bounded to same-origin reviewed assets.
8. Remove advanced features copied from AI or online examples.

**Observable evidence:** The worker source parses, each listed asset returns through local HTTP, and the student can explain why each asset belongs.

## 58-68 minutes: First online lifecycle check

Students must:

1. load the application normally online;
2. inspect worker registration;
3. inspect `field-notes-tracker-shell-v1` or their project-specific cache;
4. confirm every expected shell entry appears;
5. identify whether the page is currently controlled;
6. reload normally when needed for control;
7. complete the primary task before offline mode.

Do not enter offline mode until the normal task, worker, and cache are verified.

## 68-75 minutes: Commit and exit evidence

Students show:

- service-worker registration source;
- one explicit cache version;
- reviewed shell contents;
- normal primary-task completion;
- current registration and cache evidence;
- one coherent commit;
- concise project-log entry naming cache version and current result.

Close with: the browser is evidence, not a ritual. Clearing everything is not the first debugging step.

# Meeting 2: Control, diagnose, and verify offline

## 0-10 minutes: Lifecycle warm-up

Present three observations:

1. The deployed `service-worker.js` contains new code.
2. The current page still shows an older visible state.
3. Cache Storage still contains `field-notes-tracker-shell-v1`.

Ask students what remains unknown. Expected answers include install success, waiting state, active worker, current controller, cache version, and failed asset requests.

Use the lifecycle card to separate those questions.

## 10-27 minutes: Failed update diagnostic

Use `broken/stale-cache-and-missing-shell-asset` at one stable `/runtime/` URL.

Demonstration sequence:

1. Prepare and load the known-good baseline online.
2. Confirm the baseline worker installs, controls after reload, and caches the shell.
3. Replace the runtime files with `broken-update` at the same URL.
4. Reload online and inspect the new worker's failed install.
5. Find the missing `./js/missing-shell-module.js` request.
6. Identify which worker still controls the page.
7. Enter controlled offline mode and observe the prior cached shell.
8. Complete the actual note task.
9. Restore online mode before repair.

Evidence questions:

- What source is deployed?
- Did the new worker download?
- Did install complete?
- Which worker controls the page?
- Which cache exists?
- Which request failed?
- Is the old shell still task-usable?

**Smallest repair:** Correct the shell list, advance the cache version deliberately because shell contents changed, deploy at the same scope, then repeat both normal and offline task checks.

Do not start by deleting all browser data. Preserve the failure long enough to understand it.

## 27-50 minutes: Complete and repair workshop

Students finish registration and the app shell, then use evidence to repair the highest-consequence defect.

Required order:

1. normal online task;
2. worker source and registration;
3. install and activation state;
4. cache name and contents;
5. current controller;
6. controlled offline reload;
7. actual primary task;
8. smallest repair;
9. normal and offline retest.

Routine path or cache-list adjustments belong in `PROJECT_LOG.md`. Use a Debugging and Repair Report only when diagnosis is consequential enough to warrant it.

## 50-63 minutes: Controlled offline task check

Use `CONTROLLED-OFFLINE-TASK-CHECK.md`.

Each student must:

- begin online;
- confirm task, registration, cache, and control;
- enter the approved offline simulation;
- reload;
- complete the actual primary task with a physical keyboard when available;
- confirm useful status and focus behavior;
- distinguish cached shell behavior from optional-current-data failure;
- restore online mode;
- record the observed result and limitation.

For the instructor Field Notes Tracker, the prompt data can fail while record, review, importance state, and local notes remain available.

## 63-70 minutes: Partner task review

Partners use the controlled check card. The reviewer observes rather than taking over.

The reviewer confirms:

- the author followed online-first order;
- the page was controlled before offline testing;
- the cache list is explainable and bounded;
- the primary task, not only page appearance, works offline;
- keyboard focus and feedback remain understandable;
- limitations are stated truthfully.

The author records one accepted revision or explains why no revision is needed.

## 70-75 minutes: Reset and bridge

Use `WORKER-CACHE-RESET.md` to demonstrate a scoped reset for repeated teaching use.

Students show before leaving:

- current repository and live URL;
- current cache version;
- controlled offline primary-task result;
- concise project-log evidence;
- no advanced caching or unsupported claim.

Bridge to Module 12:

- The exact current state continues.
- Next week verifies normal online, cached offline, update, and optional-data failure states as a resilience milestone.
- Module 12 does not begin with feature expansion.

# Common intervention language

| Situation | Instructor response |
| --- | --- |
| Worker file exists but nothing changes | "Show registration, install state, current controller, and cache evidence separately." |
| `cache.addAll()` fails | "Find the first failed asset request before changing the strategy." |
| New deploy still shows old content | "Which worker controls this page, and which cache version is active?" |
| Cache list contains every request | "Which files are required for the primary task after the first online visit?" |
| Student caches a third-party API | "Return to the explicit same-origin app shell. Current remote data is outside this module." |
| Shell loads but task fails | "Name the missing dependency in the actual task path." |
| Student clears all browser data immediately | "Preserve the evidence. Identify the failing layer before reset." |
| Student adds `skipWaiting()` and `clients.claim()` without explanation | "Remove lifecycle shortcuts until the basic waiting and controlling-page behavior is understood." |
| AI-generated worker is broad or unfamiliar | "Explain every cached asset, version rule, cleanup condition, and fetch branch before keeping it." |
| Offline test begins before online load | "Restore online mode, populate and confirm the shell, then repeat the controlled test." |

# Instructor observation opportunity

Record whether an explicit shell list improves student reasoning, which lifecycle misconceptions remain, whether students inspect the actual task or only page appearance, how often clearing all data replaces diagnosis, and whether AI-generated worker code weakens ownership or scope control.
