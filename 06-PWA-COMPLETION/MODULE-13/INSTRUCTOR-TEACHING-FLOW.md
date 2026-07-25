---
---

# Module 13 Instructor Notes: Teaching Flow

**Course:** CPSI 22003 Web Development II  
**Module:** Targeted PWA Refinement and Final Readiness  
**Schedule:** Two 75-minute meetings  
**Shared instructor application:** Field Notes Tracker  
**Student work:** Each student continues an individual final-PWA repository

## Module purpose

Module 13 treats final refinement as professional completion work: observe, prioritize, repair, verify, deploy, and explain. Students do not earn readiness by adding features. They earn it by making the existing primary task stable, understandable, and credible in the states they claim to support.

## Learning targets

Students can:

- run an uncoached walkthrough of a deployed primary task;
- distinguish an observed barrier from an aesthetic preference;
- prioritize one consequential issue using the approved triage order;
- make one or two bounded refinements, or document why no runtime change is warranted;
- repeat the exact task and state that revealed the issue;
- state an online, controlled-offline, fallback, and limitation claim precisely;
- push a stable final-ready deployment; and
- prepare a calm four-to-five-minute demonstration and 175-to-225-word project explanation.

## Instructor preparation

Before Meeting 1:

- verify the approved SHA-256 record for `12-resilience-milestone-reference`;
- verify `13-refinement-start` is byte-identical;
- keep `13-targeted-refinement-reference` separate and instructor-only;
- open `UNCOACHED-WALKTHROUGH-AND-TRIAGE.md` and `TARGETED-REPAIR-VERIFICATION.md`;
- prepare a narrow browser viewport and physical keyboard when available;
- prepare an instructor-owned deployment or local HTTP preview;
- know where the browser exposes Manifest, Service Workers, Cache Storage, Network, and Console;
- publish the final demonstration and explanation expectations before class; and
- remind students to use short fictional, non-sensitive data.

Before Meeting 2:

- confirm students can access current repository and Pages URLs;
- open the final-ready PWA check and demonstration guide;
- prepare a timer visible to the speaker only;
- plan a Pages-delay fallback that does not weaken the final deployed requirement; and
- decide how many rehearsals can receive direct instructor observation.

## Shared code and exposure map

| Item | Use | Exposure |
| --- | --- | --- |
| `13-refinement-start` | Uncoached walkthrough baseline | Instructor-only |
| Live bounded repair | Demonstrate evidence-to-diff reasoning | Instructor-led, code not distributed |
| `13-targeted-refinement-reference` | Verify exact final-ready state | Instructor-only |
| Four student workflow cards | Guide students' own repositories | Student-facing |
| Instructor observation sheet | Record teaching patterns | Instructor-only |

## Approved triage order

Use this order every time:

1. broken deployment or primary task;
2. keyboard, semantic, focus, or feedback barrier;
3. narrow-width or reflow barrier;
4. inaccurate or unreliable PWA behavior or claim;
5. task-language ambiguity;
6. lower-risk presentation clarity.

A visual preference does not outrank a task barrier. A broad polish list does not count as evidence.

# Meeting 1: Observe, Prioritize, and Repair

## 0-10 minutes: Final refinement is not feature expansion

**Instructor framing**

- Name the exact goal: make the current task more dependable and easier to explain.
- Contrast a bounded repair with a destabilizing late feature.
- Revisit each student's primary task and controlled-offline claim.
- State the hard limit: one repair, or two very small related repairs.

**Use:** `UNCOACHED-WALKTHROUGH-AND-TRIAGE.md`

**Stop conditions**

- no new framework, package, server, account, data source, route, or major feature;
- no broad redesign;
- no refactor without a reproduced defect;
- no cache bump unless a cached shell file changes; and
- no claim based only on code presence.

**Quick prompt:** “Which required state is least certain, and what observed behavior would change your mind?”

## 10-25 minutes: Instructor uncoached walkthrough and triage

**Start:** `13-refinement-start`, not the target.

1. Open the application at a practical narrow width.
2. Do not explain the interface before the walkthrough.
3. Identify the first visible context and the primary action.
4. Complete the note task with the keyboard.
5. Review the saved note and change important state.
6. Observe status feedback and focus restoration.
7. Check optional-resource fallback language.
8. Name one specific strength and one uncertainty.
9. Classify the uncertainty using the triage order.
10. Decide whether evidence supports a runtime change.

**Observed strength:** The primary task, keyboard order, focus restoration, narrow reflow, local state, and optional fallback remain coherent.

**Observed issue:** “Resilience milestone reference” is internal production language, and the introduction reads as a third-person requirement. A first-time user reaches the task, but the opening context is not written for that user.

**Why this is not taste:** The issue affects immediate task interpretation, is visible before the first action, and can be repaired without changing layout or architecture.

**Teaching distinction**

- Instructor-provided baseline: exact approved code.
- Instructor observation: task-language ambiguity.
- Live repair: two related text replacements plus required cache-version update.
- Student responsibility: locate evidence in their own application rather than copy the Field Notes repair.

## 25-55 minutes: Live bounded repair, paired walkthrough, and individual work

### First 8 minutes: Instructor live repair

Work from a separate target copy.

1. Change the eyebrow to `Field visit notes`.
2. Change the introduction to `During a field visit, record an observation, review saved details, and mark what matters for later.`
3. Confirm `index.html` is listed in the app shell.
4. Advance `field-notes-tracker-shell-v2` to `field-notes-tracker-shell-v3`.
5. Do not edit the shell list, cache prefix, cleanup scope, state, manifest, or feature modules.
6. Show the exact diff before running tests.

**Explain:** The cache change is not a ritual. It is required because a cached shell file changed.

### Remaining 22 minutes: Student walkthrough and repair workshop

Students exchange deployed URLs. The reviewer:

- attempts the documented primary task without coaching;
- works at a practical narrow width;
- uses keyboard input for the task path;
- records one specific strength;
- records one barrier, uncertainty, or unnecessary step; and
- does not prescribe a redesign.

The author:

- classifies the observation using the triage order;
- decides whether it warrants a change;
- identifies the smallest useful repair;
- names the exact files and states affected; and
- works independently in the current repository.

**Instructor circulation order**

1. broken live site or task;
2. keyboard, semantics, focus, or feedback;
3. narrow-width failure;
4. PWA behavior or claim mismatch;
5. task-language ambiguity;
6. presentation clarity.

**Intervention language**

- “Name the exact task step where the reviewer hesitated.”
- “What is the smallest file change that can test your explanation?”
- “Which state must be repeated after this change?”
- “Did a cached shell file change?”
- “What are you explicitly not changing?”

## 55-68 minutes: Verify the affected task and state

**Use:** `TARGETED-REPAIR-VERIFICATION.md`

Every student repeats the exact task that revealed the issue. Additional checks are selected by impact, not by checklist volume.

- Text-only task clarification: repeat uncoached task, keyboard path, narrow width, and current deployment.
- HTML or CSS shell change: repeat keyboard, focus, reflow, console, online task, cache update, and controlled offline sequence.
- Feature JavaScript change: repeat state mutation, feedback, focus, persistence, console, and online/offline task where claimed.
- Worker or cache change: repeat initial online setup, lifecycle, controller, cache name and entries, controlled offline task, restore-online task, and deployed revision.
- Documentation-only change: verify wording against observed behavior. Do not bump the cache.

**Instructor target verification**

- exact diff limited to `index.html`, `service-worker.js`, README, and project log;
- shell list unchanged;
- optional JSON still outside shell;
- v3 cleanup remains scoped;
- normal and optional-failure task checks pass;
- native v2-to-v3 lifecycle and controlled offline remain release checks when not actually observed.

## 68-75 minutes: Commit a stable checkpoint

Students commit and push only a coherent final-readiness change. Add a short `PROJECT_LOG.md` entry:

- observation;
- action;
- result;
- remaining limitation.

Begin a private demonstration outline. Do not write a sales script.

### Students must show before leaving Meeting 1

- deployed primary task and repository URL;
- one specific walkthrough strength;
- one evidence-based observation or a no-change rationale;
- exact bounded change or intended repair;
- repeated affected check;
- current cache decision with reason;
- stable commit; and
- concise project-log entry.

# Meeting 2: Verify, Rehearse, and Explain

## 0-12 minutes: Model a calm, truthful final demonstration

**Use:** `FINAL-DEMONSTRATION-AND-PORTFOLIO-GUIDE.md`

Model this four-to-five-minute order:

1. intended user and primary task;
2. live deployed task completion;
3. one accessibility or responsive decision tied to the task;
4. one native-platform or PWA choice;
5. exact controlled-offline condition and fallback;
6. one limitation and realistic next step.

The Field Notes model should begin with a note, not with DevTools. Explain only selected evidence. State that the shell is available only after online setup and control. Do not say “works offline everywhere.”

## 12-28 minutes: Live final-readiness checks

**Use:** `FINAL-READY-DEPLOYMENT-AND-PWA-CHECK.md`

Demonstrate:

- open the Pages URL in a clean context;
- verify the final commit or visible revision is deployed;
- complete the primary task online;
- inspect manifest and worker only when relevant to the claim;
- confirm the expected cache version;
- complete the controlled offline sequence after online setup;
- restore online conditions and retest;
- confirm repository and Pages URLs point to the same state; and
- keep only evidence actually used.

**Pages delay:** The student may show the current commit and local HTTP preview temporarily, but must record and complete the live Pages recheck. The final requirement remains a current deployed application.

## 28-55 minutes: Individual rehearsal and bounded finishing work

Students rehearse with a partner or instructor. The observer flags:

- task steps that require author coaching;
- claims that cannot be shown;
- unclear labels or feedback;
- a mismatch between repository and live site;
- broad offline language;
- inaccessible focus or narrow-width problems; and
- technical explanation that hides the user task.

Only bounded repairs continue. A new feature or redesign stops immediately.

**Instructor prompts**

- “Show the task before explaining the implementation.”
- “What exact condition made offline use possible?”
- “Which one accessibility decision matters most to this task?”
- “Can you state that limitation without apology or exaggeration?”

## 55-66 minutes: Portfolio explanation clinic

Students draft 175 to 225 words. Required content:

- user or use context;
- primary task and outcome;
- selected native-platform implementation;
- accessibility or responsive decision;
- verification evidence;
- precise limitation;
- repository and live links where the portfolio format allows.

Remove technology inventories, unsupported superlatives, generic AI prose, and capabilities not observed.

## 66-75 minutes: Submit the final-ready checkpoint

Students push the stable version, update the project log, and submit the required final-readiness evidence. The Module 14 demonstration must use this stable deployed state rather than a new last-minute branch.

### Students must show before leaving Meeting 2

- current repository and Pages URLs;
- successful deployed primary task;
- exact cache and offline claim when applicable;
- one accessibility or responsive decision;
- one native-platform or PWA choice;
- one limitation and next step;
- four-to-five-minute demonstration outline;
- 175-to-225-word explanation draft; and
- only conditional records genuinely used.

## Accessibility integration

Accessibility stays inside the task:

- semantic landmarks, headings, labels, and native controls;
- logical keyboard order and visible, unclipped focus;
- meaningful empty, saved, unavailable, and offline states;
- no unexpected focus movement after state changes;
- usable narrow-width reflow; and
- honest limitations stated in understandable language.

Do not turn the week into a disconnected compliance audit.

## Responsible AI integration

AI use remains optional.

- Generated polish lists do not replace observed evidence.
- Do not submit the stable project for wholesale last-minute rewriting.
- Check generated presentation and portfolio language against the deployed task.
- Distinguish generated test ideas from checks actually performed.
- Explain every adopted code, content, and documentation change.
- Use the AI Methodology and Verification Statement only when AI materially contributed.
- Assess ownership through the live task, repository, Git history, evidence, and explanation.

## Documentation boundary

Expected: concise project-log update.  
Conditional: Debugging and Repair Report, peer record, AI statement, or ADR only when genuinely warranted.  
Not required: new audit, long final report, new documentation layer, or slide deck.

## Module 13 ending state

The instructor demonstration ends at `13-targeted-refinement-reference`. After approval, it becomes the exact Module 14 starting state. Module 14 should add demonstration and evidence records outside runtime application source.
