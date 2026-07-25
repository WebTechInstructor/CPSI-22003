---
---

# Module 09 Instructor Notes: Teaching Flow

**Module:** Final PWA Architecture  
**Schedule:** Two 75-minute meetings  
**Working mode:** Individual task definition, architecture decision, and vertical-slice implementation  
**Module role:** Foundation-building launch of the individual final PWA

## Instructor outcome

By the end of Module 09, each student should be able to state one finishable user task, defend one architecture decision, demonstrate one user-visible slice locally and on GitHub Pages, and identify the next smallest task without adding PWA configuration early.

## Before class

- Publish the approved final-PWA constraints, assignment relationship, deadline sequence, and conditional AI documentation rule.
- Make the neutral starter available without the instructor Field Notes Tracker code.
- Open the two instructor checkpoints locally through HTTP.
- Confirm the completed reference has no manifest, icon, service-worker, cache, or offline files.
- Prepare a clean browser origin or remove only `field-notes-tracker:notes`.
- Keep the Task Scope and Boundary Card and ADR Quality Check visible during Meeting 1.

# Meeting 1: Define a Finishable Task and Start the Architecture

## 0-8 minutes: Launch the project boundary

**Learning target:** Students can explain what must exist by the end of the week and what is deliberately excluded.

Instructor actions:

- Frame the final PWA as one individual task-focused application that continues through Module 14.
- State the nonnegotiable boundary: usable semantic responsive web task first, PWA layers later.
- Name exclusions: accounts, payments, multiple roles, dashboards, frameworks, servers, databases, and long proposal documents.
- Show the neutral student starter only long enough to confirm the shared repository structure.

Student evidence:

- Each student opens the starter and identifies where their task-specific HTML, CSS, JavaScript, project log, and ADR will live.

**Transition:** A shared file structure does not decide what the application is for. The next step is to reduce the idea to one observable task.

## 8-20 minutes: Turn a broad idea into a task

**Learning target:** Students can state a user, action, successful outcome, and explicit boundary.

Instructor actions:

- Use the Task Scope and Boundary Card.
- Contrast a broad idea such as "a study app" with a task statement such as "A student can choose three study items for today so that the next work session is clear."
- Ask what remains useful if every optional feature is removed.
- Model one explicit exclusion that protects completion.

Student actions:

- Draft: "A user can ___ so that ___."
- Add one sentence beginning, "This project will not..."
- Pair-check whether another person could demonstrate success in less than two minutes.

Circulation priorities:

1. Multiple user roles or unrelated tasks.
2. External data, authentication, or server assumptions.
3. A success condition based only on page appearance.

Evidence before moving on:

- A concise task statement and at least one explicit exclusion.

**Transition:** Once the task is specific, architecture can support it instead of becoming a list of technologies.

## 20-32 minutes: Live task-and-architecture baseline

**Starting state:** `09-task-and-architecture-baseline`

**Learning target:** Students can identify the smallest visible states, data boundary, and file responsibility needed before behavior is complete.

Instructor actions:

1. Read the Field Notes Tracker task and successful outcome.
2. Identify the initial state: a labeled native form and a meaningful empty review region.
3. Name the smallest data shape without implementing it: identifier, observation text, important state, created time.
4. Identify one feature boundary: notes behavior belongs together; optional reference information must remain separate and nonessential.
5. Show the external module entry point and relative paths.
6. Resize narrow and wide to confirm source order and reflow.

Explicit stop point:

- Do not submit the form, write rendering logic, add storage, or show the completed reference yet.
- Do not create manifest, icon, service-worker, cache, or offline files.

Check for understanding:

- Ask students which file should own the first user-visible behavior and what must remain true before that file is written.

**Transition:** The file plan is now tied to a task. Students need one decision that will affect later work, not a generic technology inventory.

## 32-50 minutes: Task approval and ADR workshop

**Learning target:** Students can record one meaningful choice with alternatives, tradeoffs, and a verification plan.

Instructor actions:

- Use the ADR Quality Check.
- Show the blank starter ADR before showing any completed instructor decision.
- Offer valid decision categories: local persistence for non-sensitive task data, one feature-module boundary, or one approved static data source.
- Limit the ADR to a decision that changes later implementation or verification.

Student actions:

- Request task approval.
- Draft `ADR-001` with context, considered options, decision, consequences, and verification.
- Keep the entry concise and move into implementation as soon as the decision is usable.

Circulation questions:

- What option did you choose over another real option?
- What limitation does the choice create?
- What browser behavior will prove the choice works?

Evidence before moving on:

- Approved task statement and a reviewable `ADR-001` draft.

**Transition:** The ADR should now guide one build decision. It is not a substitute for a working slice.

## 50-68 minutes: Build the semantic responsive baseline

**Learning target:** Students can replace the neutral shell with a task-specific initial state that is understandable before the interaction is complete.

Student actions:

- Add a meaningful page title, heading, task instructions, and native controls or content needed for the first slice.
- Add a useful empty or default state.
- Keep logical source order and visible focus.
- Confirm narrow and wider layout before adding visual polish.
- Load JavaScript as a module, but implement only what is needed for the first slice.

Instructor circulation priorities:

1. Scope intervention before styling advice.
2. Missing labels, unclear initial state, or nonnative controls.
3. One large script or folder structure that exceeds the current task.
4. Placeholder-only deployments that do not represent the task.

Observable evidence:

- The local page names the task, exposes the initial state, and remains usable at narrow and wider widths.

## 68-75 minutes: Commit and exit explanation

Students must show:

- task statement and explicit exclusion;
- `ADR-001` draft;
- semantic initial state;
- narrow and wider view;
- one meaningful commit;
- the next smallest implementation step in `PROJECT_LOG.md`.

Between meetings:

- Complete only the first task path or task step.
- Do not add a second feature, manifest, icons, service worker, cache, or offline claim.
- Push the current repository state so deployment can begin in Meeting 2.

# Meeting 2: Make the First Slice Real

## 0-10 minutes: Scope and state check

**Learning target:** Students can distinguish current working behavior from planned features.

Instructor actions:

- Ask students to name the primary task, current visible states, and one next step.
- Surface two or three scope problems from Meeting 1 without identifying students.
- Reaffirm that task completion outranks optional visual polish.

Student evidence:

- A current local state that is more than a generic placeholder.

**Transition:** With the task still constrained, students can inspect the smallest useful code separation.

## 10-22 minutes: Architecture comparison warm-up

**Learning target:** Students can choose a small responsibility boundary without imitating framework architecture.

Instructor actions:

- Compare a short feature module with one large script that mixes selection, storage, rendering, and unrelated logic.
- Ask which responsibility must be understandable now and which extraction can wait.
- Show only the relevant fragment from the completed instructor reference, not the full solution trail.
- Reinforce that one clear module is enough when it improves explanation and maintenance.

Student check:

- Identify the file or module responsible for the current task behavior in their own repository.

**Transition:** A boundary is useful only when the task can be performed and verified through it.

## 22-34 minutes: Live vertical-slice verification

**Starting state:** A clean copy of `09-vertical-slice-reference` or selected live-coded changes from the baseline.

**Learning target:** Students can verify one complete user-visible path instead of counting files.

Instructor sequence:

1. Load the initial empty state.
2. Complete the record-observation task using the keyboard.
3. Confirm the changed review state and concise status.
4. Reload and confirm the local persistence decision.
5. Toggle the important state and confirm visible text and control state agree.
6. Resize narrow and wide, inspect visible focus, and check the console.
7. Show the optional reference prompt as nonessential. Demonstrate that notes still work if the prompt request fails.
8. Open `ADR-001` and connect the recorded decision to the observed reload behavior.

Explicit stop point:

- Do not add manifest, icons, installation language, worker registration, cache logic, or offline claims.

Verification prompt:

- Ask students to name the task, state change, architecture decision, and evidence in one sentence each.

**Transition:** Students now use the same evidence loop on their own task, not the instructor concept.

## 34-59 minutes: Build and repair workshop

**Learning target:** Students can complete and repair one vertical slice and prepare it for deployment.

Student actions:

- Complete the current task path or task step.
- Test empty or default and changed states.
- Use only native controls and task-appropriate feedback.
- Check keyboard access, narrow and wider widths, and console output.
- Make the smallest repair that resolves the highest-consequence task issue.
- Push the current state and enable or update GitHub Pages.

Instructor circulation priorities:

1. Task does not complete end to end.
2. User cannot understand the initial or changed state.
3. Keyboard or source-order barrier.
4. Console error or missing relative asset.
5. Repository structure or abstraction larger than the task.
6. Visual polish only after task blockers are resolved.

Observable evidence:

- One current task path works locally and the student can explain the data or feature boundary that supports it.

## 59-69 minutes: Partner task walkthrough

Use `PARTNER-TASK-WALKTHROUGH.md`.

Reviewer behavior:

- Attempt the current task without coaching.
- Report one point of clarity and one ambiguity or barrier.
- Describe observation before suggesting a repair.

Author behavior:

- Decide whether the feedback affects the approved task.
- Record only accepted feedback and the smallest next action.

Evidence:

- One observation-first review and one accepted or declined decision.

**Transition:** The first slice is not complete until the same current state is verified on the live site.

## 69-75 minutes: Deploy, document, and bridge

Use `GITHUB-PAGES-FIRST-SLICE-CHECK.md`.

Students must show before leaving:

- repository URL;
- live GitHub Pages URL;
- current task behavior on the live page, not a placeholder;
- keyboard-reachable controls and visible focus;
- narrow and wider layout check;
- clean console for the required task;
- concise `PROJECT_LOG.md` entry with observed result and next smallest task;
- `ADR-001` that records one real decision.

Close with the next boundary:

- Module 10 adds manifest metadata and icons while preserving this task.
- Installable presentation is not offline behavior.
- The exact repository and live URL continue through Module 14.

# Common intervention language

| Situation | Instructor response |
| --- | --- |
| Project has multiple tasks or user roles | "What single task would still make this useful if every other feature disappeared?" |
| Student is writing a long proposal | "Reduce this to the decision that changes code, then show me the first working state." |
| ADR lists HTML, CSS, and JavaScript | "What option did you choose, what did you reject, and what browser check will prove the choice?" |
| Framework or server template appears | "Return to the neutral starter and name the native browser capability needed for this task." |
| One large script appears early | "Which responsibility must be understood now? Extract only that boundary." |
| Visual polish hides an unclear task | "Let a partner attempt the task without coaching and repair the first ambiguity observed." |
| Student adds manifest or worker files | "Remove the later-module layer. First prove the current web task and deployment." |

# Instructor observation opportunity

Record whether the one-ADR, vertical-slice launch produces more finishable scopes than a traditional proposal. Note where students over-architect, which task statements remain testable, and whether partner walkthroughs reveal ambiguity before major implementation grows around it.
