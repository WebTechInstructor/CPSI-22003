---
---

# Module 03 Instructor Notes: Teaching Flow

## Module Purpose

Module 03 converts the Module 02 diagnosis into a bounded implementation milestone. Students preserve the Tutoring Session Request purpose and supplied content while completing three to five targeted repairs they can explain and verify.

The recurring course pattern is now explicit: reproduce the current behavior, make the smallest relevant change, repeat the user task, commit coherently, deploy, and record concise evidence.

## Instructor Preparation

Before Meeting 1:

- confirm every student can recover the exact `00-legacy-baseline` and access the Module 02 plan;
- open `02-targeted-repair` for rehearsal, but begin the class demonstration from a clean baseline;
- keep checkpoints 01 through 04 and the instructor defect map private;
- post the existing assignment, rubric or checkoff, repository expectations, and deadline without rewriting them;
- confirm the course GitHub Pages path model and the class-selected scanner;
- prepare a clean working branch or disposable copy for each section;
- print or post `REPAIR-EVIDENCE-LOOP.md` for instructor use.

Before Meeting 2:

- review likely patterns from Meeting 1 and choose no more than two for the opening mini lesson;
- open the three isolated verification states and the completed reference;
- post the partner keyboard-verification and submission-evidence cards;
- confirm students know that live-site verification occurs after the final push.

## Module Learning Target

By the end of the module, students can implement three to five focused accessibility repairs, complete the primary task with a keyboard at narrow and wider widths, interpret one targeted scanner result, deploy the refactor, and explain one repair with evidence.

# Meeting 1: Make Targeted Repairs

**Meeting result:** Students complete and verify at least one repair, work substantially on a second, make a coherent commit, and identify the next repair and check.

## 0-10 minutes: Milestone launch and scope lock

**Starting state:** Students have the unchanged baseline and their Module 02 plan available. No new starter is distributed.

**Instructor actions**

- Restate the primary task: select a subject, choose a preferred time, enter a school email, submit, and understand the result.
- Restate the constraint: preserve purpose and content; complete three to five targeted repairs.
- Distinguish required evidence from visual polish.
- Show the short project-log pattern already in the starter.
- Ask each student to mark the highest-priority barrier and the exact check they will repeat.

**Student action**

Write at the top of the work session:

- first barrier;
- owning file;
- smallest planned change;
- verification method.

**Evidence before moving on**

Every student can name a specific observed behavior rather than a general intention such as “make it accessible.”

**Transition**

Use one repair to model the full evidence loop, not the full assignment solution.

## 10-25 minutes: Live targeted repair from the reset baseline

**Assets**

- `00-legacy-baseline`
- `02-targeted-repair` as the prepared checkpoint

**Live sequence**

1. Open the untouched baseline.
2. Focus the email field and identify that its name depends on disappearing placeholder text.
3. Inspect the nearby helper text and show that proximity alone does not create a programmatic relationship.
4. Add `<label for="student-email">School email address</label>`.
5. Give the helper text an `id` and connect it with `aria-describedby`.
6. Remove the now-unnecessary placeholder.
7. Click the label, type in the field, and inspect the computed accessible name and description.
8. Show the focused diff and make one descriptive commit.

Suggested commit message:

```text
fix: connect email label and instructions
```

**Teaching cues**

- The repair begins with reproduced evidence, not a memorized checklist.
- The label supplies the name; supporting text supplies additional description.
- ARIA supplements the native label relationship rather than replacing it.
- A small diff makes verification and ownership easier to explain.

**Stop boundary**

Stop after the label-and-instruction repair. Do not repair subject controls, focus, feedback, structure, or layout during the demonstration.

**Transition**

Students now apply the same loop to repairs from their own plans.

## 25-55 minutes: Focused implementation workshop

**Assets**

- student baseline repository or branch;
- Module 02 plan in `PROJECT_LOG.md`;
- instructor-only `REPAIR-EVIDENCE-LOOP.md`.

**Student workflow**

For the first two planned repairs:

1. reproduce the barrier;
2. identify the owning file and smallest relevant code;
3. implement one focused change;
4. repeat the exact manual check;
5. record a concise result;
6. commit a coherent state when the repair is complete.

**Instructor circulation priorities**

- Ask students to demonstrate the barrier before discussing code.
- Ask which native element already supplies the expected behavior.
- Stop broad style rewrites that are not required by the repair.
- When AI influenced code, ask the student to explain the element, selector, event, and browser behavior.
- Require students to test the task themselves rather than accepting generated or scanner claims.
- Use the completed reference only for instructor troubleshooting, not as a projected solution.

**Observable evidence**

Each student can show one completed repair with a repeated check and a second repair in progress or ready to begin.

**Protected hands-on time:** 30 minutes.

## 55-67 minutes: Midpoint verification stop

**Instructor action**

Call a full stop to coding. Ask students to refresh and begin the primary task from the top with only the keyboard.

**Student check**

- Can focus be located?
- Can the current repaired control be operated?
- Is the task state understandable?
- Did the repair create a new regression?
- Does the browser console remain clear during the tested interaction?

**Student record**

Add two brief lines:

- one repair with sufficient evidence;
- one repair still missing evidence or needing revision.

**Instructor circulation priorities**

- Watch the actual keyboard path rather than reading code first.
- Ask students to separate “the code changed” from “the task improved.”
- Identify regressions introduced by broad changes and reduce their scope.

**Protected verification time:** 12 minutes.

## 67-75 minutes: Commit and next-repair plan

**Instructor actions**

- Ask students to inspect `git diff` or the current changed files.
- Require a coherent commit for completed work rather than a vague end-of-day snapshot.
- Have students identify the next two repair tasks and checks in the project log.
- Remind students not to spend between meetings on unrelated visual redesign.

**Closing check**

Before leaving, students show:

- one complete repair and verification result;
- one coherent commit;
- one unresolved issue or next repair;
- the next verification step.

## Between Meetings

Students continue only the approved three-to-five repair scope. They should arrive at Meeting 2 with the primary task substantially functional, at least one coherent commit, and a clear list of remaining evidence. A local preview is expected; final live-site verification occurs after the last push.

# Meeting 2: Verify, Deploy, and Explain

**Meeting result:** Students finish the constrained refactor, verify it manually and with one targeted scanner, deploy it, complete partner verification, and prepare existing submission evidence.

## 0-10 minutes: Common-pattern mini lesson

**Asset choice**

Use one isolated state or a neutral snippet based on actual Meeting 1 needs. Address no more than two patterns.

Possible patterns:

- visible focus without keyboard operability;
- action implemented as a link instead of a button;
- dynamic color change without understandable status text;
- label text present visually but not associated with the input.

**Instructor action**

Reproduce the behavior, name the owning code, show the smallest correction or evidence check, then stop. Do not use the segment to complete another full starter repair.

**Student action**

Identify whether the pattern appears in their own work and record one check to repeat.

## 10-25 minutes: Concise verification demonstration

**Assets**

- `03-focus-feedback-and-responsive/focus-state`
- `03-focus-feedback-and-responsive/feedback-state`
- `03-focus-feedback-and-responsive/responsive-state`
- `04-completed-reference` only for the end-to-end task check

**Demonstration sequence**

1. **Keyboard and focus:** Tab through the focus state. Record that focus is visible, then show that visible focus alone does not make the custom subject card operable.
2. **Feedback:** Submit incomplete and complete states in the feedback example. Record the exact text result and inspect the live status relationship.
3. **Responsive behavior:** Check the responsive state around 390px and beyond 860px. Confirm no horizontal overflow and one meaningful wider adjustment.
4. **Console:** Complete the task in the reference while watching for errors.
5. **Scanner:** Run the class-selected scanner on one relevant page, choose one finding, and translate it into affected element, task impact, and manual check.
6. **Deployment evidence:** Show the sequence students will repeat after push: repository status, final commit, push, Pages build, live URL, full keyboard task.

**Teaching cues**

- Each check answers a different question.
- A scanner cannot establish full keyboard completion or deployed behavior.
- Evidence should report method and result, not copy an entire audit.

**Stop boundary**

Do not walk through the source of the completed reference. The demonstration is about verification methods and concise recording.

## 25-50 minutes: Complete, verify, and deploy workshop

**Student priorities**

1. Finish only the required three-to-five repair areas.
2. Complete the full primary task with a keyboard.
3. Check narrow and wider widths.
4. Check the browser console during interaction.
5. Run one targeted scanner and interpret relevant output.
6. Commit, push, and verify the live GitHub Pages version.

**Instructor circulation priorities**

- Prioritize task blockers and evidence gaps before polish.
- Confirm students are testing the deployed commit, not only the local page.
- Ask for the exact live-site step where a failure appears.
- Use repository history to isolate broad changes that introduced regressions.
- Do not require students to chase every automated finding.

**Observable evidence**

Students have a final or near-final live URL and can demonstrate the primary task or identify one remaining blocker precisely.

**Protected hands-on time:** 25 minutes.

## 50-62 minutes: Structured partner keyboard verification

**Asset**

`PARTNER-KEYBOARD-VERIFICATION.md`

**Partner protocol**

The reviewer uses the live site whenever available and completes the primary task with only the keyboard. The reviewer records:

- one strength to retain;
- one issue affecting task completion or clarity;
- one check the author should repeat on the live site.

The author decides whether to adopt the feedback and records any revision.

**Instructor circulation priorities**

- Keep reviewers in observation mode rather than rewriting code.
- Ask them to report the exact task step, expected behavior, and actual behavior.
- Confirm authors own the decision to revise.

**Observable evidence**

Every student has one partner result and a revision note or a reasoned decision that no code change was needed.

**Protected partner time:** 12 minutes.

## 62-72 minutes: Submission evidence preparation

**Asset**

`SUBMISSION-EVIDENCE-CHECK.md`

**Student actions**

- confirm repository and Pages URLs;
- confirm the live version matches the final commit;
- update `PROJECT_LOG.md` with repairs, checks, and revision evidence;
- write the required 75-to-100-word technical and verification note;
- attach one targeted accessibility evidence item with a short explanation;
- include the AI Methodology and Verification Statement only for material AI use.

**Instructor circulation priorities**

- Ask for one repair, one method, and one result when notes are too long.
- Reject scanner screenshots without interpretation.
- Confirm AI verification describes student checks rather than prompt transcripts.
- Do not create a new submission or documentation requirement.

## 72-75 minutes: Close and bridge

**Instructor actions**

- Reconnect the milestone to the course workflow: inspect, change, verify, deploy, explain.
- Preview the responsive interface system arc without introducing Module 04 technical content.
- Remind students to preserve their repository history and concise evidence.

**Exit evidence**

Students can state:

- the most consequential repair they completed;
- the manual check that supports it;
- whether the live Pages site matches the final commit.

## Common Difficulties and Responses

| Difficulty | Instructor response |
| --- | --- |
| Student changes the visual layout before repairing the task | Ask them to reproduce the highest-priority barrier and return to the smallest repair. |
| Student adds ARIA to preserve a nonsemantic custom control | Ask which native element supplies the role, focus, keyboard pattern, name, and value. |
| Student reports only a scanner score | Ask for the affected element, user-task impact, and manual check. |
| Student fixes local source but not the live site | Check status, commit, push, Pages build, live URL, and cache in that order. |
| Broad changes introduce regressions | Use Git history and task reproduction to isolate and reduce the change. |
| Student copies an AI-generated fix they cannot explain | Ask them to explain and test the element, event, selector, and browser behavior; remove unsupported code. |
| Technical note becomes a long audit narrative | Reduce it to one repair, one method, and one result. |

## Assessment Relationship

This module implements the existing Accessible Interface Refactor milestone. Do not change the assignment, rubric, point value, Gradebook item, or submission requirements. Evaluate visible task behavior, focused repairs, repository evidence, deployment, concise explanation, and ownership.

## Independent-Study Observation

Record whether constrained implementation produces clearer evidence of code ownership and verification than open redesign work. Note where students rely on task evidence, where scanner or AI suggestions require correction, and whether partner testing leads to a targeted revision.
