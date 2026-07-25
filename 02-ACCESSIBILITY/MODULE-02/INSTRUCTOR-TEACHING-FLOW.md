---
---

# Module 02 Instructor Notes: Teaching Flow

## Module Purpose

Module 02 teaches students to inspect an existing interface before changing it. The practical target is a short, evidence-based refactor plan that connects an observable barrier to a focused native-first change and a verification method.

This module is formative. Students are preparing for the Module 03 milestone, not completing it early.

## Instructor Preparation

Before Meeting 1:

- open the baseline and native-control checkpoint through local HTTP;
- restore a clean baseline copy for each section;
- confirm the class browser and selected scanner are available;
- print or post the observation worksheet and partner challenge card;
- keep the shared-demo instructor README private because it contains the defect map;
- do not distribute the native-control checkpoint or neutral comparison files as assignment solutions.

## Module Learning Target

By the end of the module, students can describe three to five observable accessibility barriers, propose a focused repair for each, and identify a check that could show whether the repair worked.

# Meeting 1: Inspect Before Changing

**Meeting result:** Students complete the primary task with a pointer and keyboard, record concrete barriers, and choose one priority repair without changing the supplied page.

## 0-10 minutes: Reconnect to the workflow baseline

**Starting state:** No code is open yet.

**Instructor actions**

- Ask students to name one Week 1 verification step that caught a problem before submission.
- Frame accessibility as normal front-end task quality.
- Contrast a preference statement with an observable barrier: "I dislike these cards" versus "Enter and Space do not select a subject."
- State the Module 02 boundary: inspect and plan first; implementation belongs in Module 03.

**Student action**

Write one sentence that describes the primary task in user terms.

**Transition**

A repair is only defensible when the original failure can be reproduced. Move from the task statement to the same task performed two ways.

**Evidence before moving on**

Students can state the task as selecting a subject, choosing a time, entering an email, submitting, and understanding the result.

## 10-25 minutes: Live task walkthrough and one native repair

**Assets**

- `00-legacy-baseline`
- `01-native-control-repair`

**Starting state**

Fresh baseline in the browser and source editor.

**Live sequence**

1. Complete the task with a pointer.
2. Refresh and begin again with only the keyboard.
3. Stop at the subject cards and ask students to describe expected and actual behavior.
4. Inspect the focusable `div` markup and pointer-only click listener.
5. Replace the group with `fieldset`, `legend`, radio inputs, and labels, or switch to the prepared checkpoint when time requires.
6. Read the selected value with `FormData`.
7. Repeat the exact keyboard path using Tab, arrow keys, Space, and submit.

**Teaching cues**

- `tabindex` adds a focus stop, not complete control behavior.
- Native radio inputs already provide selection semantics and keyboard patterns.
- The repeated task check is part of the repair, not an optional final step.

**Stop boundary**

Stop after one verified repair. Do not fix the email field, focus rule, status, structure, or layout.

**Transition**

One real repair is enough to establish the evidence loop. Additional concepts now move to a neutral context so the assessed page remains incomplete.

## 25-40 minutes: Semantics, labels, and native-first comparison

**Asset**

`MODULE-02/demo/native-first-and-label-comparisons`

**Instructor actions**

- Compare clickable `div` and button behavior.
- Compare placeholder-only naming with a visible label and connected helper text.
- Compare an ARIA role patch on a link with the native button that matches an action.
- Use DevTools to inspect element names and relationships without turning the segment into a WCAG survey.
- Show one plausible weak AI suggestion: add `role="button"` to the `div`. Ask what behavior and evidence are still missing.

**Student action**

For each comparison, name the browser behavior the native element supplies automatically.

**Evidence before moving on**

Students can explain that native elements reduce custom keyboard, state, and naming work.

**Transition**

The examples supply a vocabulary. Students now apply that vocabulary to observation without receiving more repairs.

## 40-62 minutes: Guided paired observation

**Assets**

- unchanged `00-legacy-baseline`
- `ACCESSIBILITY-OBSERVATION-WORKSHEET.md`

**Student workflow**

1. Partner A performs the task once while Partner B records the path and barriers.
2. Repeat with roles reversed.
3. Inspect structure, labels, focus, feedback, and narrow-width behavior.
4. Record evidence before proposing a fix.
5. Select one issue that most affects task completion or understanding.

**Instructor circulation priorities**

- Stop students who are editing before observing.
- Ask vague findings to be reproduced: "Where exactly does the task break?"
- Distinguish source-code evidence from visual preference.
- Redirect scanner-first work to the manual keyboard path.
- Do not confirm the full defect list.

**Observable evidence**

Each pair has notes for keyboard path, structure, labels or instructions, feedback, and viewport behavior. Each student names one priority repair.

**Protected hands-on time:** 22 minutes.

## 62-75 minutes: Debrief and plan model

**Instructor actions**

- Collect examples and sort them into structure, operation, and feedback.
- Model one plan row without using another real starter repair:

| Observed barrier | Planned change | How I will verify it |
| --- | --- | --- |
| A neutral newsletter field has no persistent label | Add a visible `label` connected with `for` and `id` | Inspect the accessible name and complete the field by keyboard |

- Emphasize that the change and verification may evolve during implementation.

**Student action**

Begin one plan row in `PROJECT_LOG.md` using evidence from the observation.

**Closing check**

Before leaving, students show:

- the primary task statement;
- one exact keyboard stopping point;
- one priority barrier;
- one draft repair-and-verification row.

## Between Meetings

Students complete a draft of three to five plan rows. They may inspect source and run the page again, but they should preserve the baseline and avoid broad repairs. An exploratory commit is optional only when a student begins a small experiment.

# Meeting 2: Turn Findings Into a Repair Plan

**Meeting result:** Students produce a concrete three-to-five item plan, challenge it with a partner, revise one item, and identify the first Module 03 repair and check.

## 0-12 minutes: Warm-up diagnosis

**Asset**

Use two short comparisons from `native-first-and-label-comparisons`.

**Instructor actions**

- Show the weak and native-first snippets without labels such as "correct."
- Ask which creates the more predictable keyboard and semantic experience.
- Require students to defend the answer using observable behavior, not style preference.

**Student action**

Write a two-sentence claim: preferred pattern and the browser behavior that supports the choice.

**Transition**

The claim needs evidence. Move to the smallest set of tools that can gather and inspect that evidence.

## 12-28 minutes: Live inspection tools and scanner interpretation

**Assets**

- unchanged baseline
- `SCANNER-INTERPRETATION-NOTES.md`

**Demonstration sequence**

1. Inspect the DOM and CSS owning one observed behavior.
2. Use responsive mode to reproduce horizontal overflow.
3. Use the browser accessibility tree or outline view when available.
4. Run the class-selected automated scanner.
5. Choose one finding and translate it into affected element, task impact, and manual check.

**Teaching cues**

- A scanner can identify possible symptoms and patterns.
- It does not complete the task, judge every interaction, or prove the experience is usable.
- A score is not the deliverable.

**Stop boundary**

Do not repair the issue during this segment.

**Transition**

Students now have manual and automated evidence sources. The next step is to turn only the strongest findings into a bounded plan.

## 28-54 minutes: Individual refactor-planning workshop

**Assets**

- baseline repository or copy
- `PROJECT_LOG.md`
- observation worksheet

**Student workflow**

Complete three to five rows:

| Observed barrier | Planned change | How I will verify it |
| --- | --- | --- |
|  |  |  |

**Instructor circulation priorities**

- Ask for expected versus actual behavior when the barrier is vague.
- Ask which file owns the behavior.
- Ask whether a native element already solves the pattern.
- Reduce broad redesign language to the smallest effective change.
- Require at least one manual keyboard or task check in the verification column.
- Treat scanner output as supporting evidence, not the only evidence.

**Observable evidence**

Each student has three to five specific rows. Every row includes a change and a check that could show whether the issue is fixed.

**Protected hands-on time:** 26 minutes.

## 54-67 minutes: Partner challenge

**Asset**

`REFACTOR-PLAN-CHALLENGE-CARD.md`

**Partner protocol**

For one plan item, ask:

1. Is the barrier observable rather than a preference?
2. Is the change focused and native-first where possible?
3. Would the proposed check actually demonstrate improvement?

The author revises one row after the exchange.

**Instructor circulation priorities**

- Listen for partners prescribing a complete solution.
- Redirect them to questions and evidence.
- Ask authors to record why the revision improves the plan.

**Observable evidence**

One plan row includes a documented revision based on partner challenge.

**Protected partner time:** 13 minutes.

## 67-75 minutes: Milestone preview and exit decision

**Instructor actions**

- Preview Module 03 without releasing a solution trail.
- Restate the milestone constraint: preserve purpose and content; complete three to five targeted repairs.
- Ask students to mark their first repair and first verification step.
- Remind students to keep the baseline and plan available.

**Closing check**

Before leaving, students show:

- three to five plan rows;
- one partner-prompted revision;
- one first repair task;
- one first verification step;
- an unchanged or clearly recoverable baseline.

## Common Difficulties and Responses

| Difficulty | Instructor response |
| --- | --- |
| Student treats accessibility as a contrast-only checklist | Return to finding, understanding, and completing the primary task without a mouse. |
| Student proposes ARIA before native HTML | Ask which native element already provides the role, focus, keyboard behavior, and value. |
| Student copies scanner findings into the plan | Ask for the affected element, task impact, and manual reproduction. |
| Student begins a visual redesign | Restate the preserved purpose and ask for the smallest high-impact repair. |
| Student feels overwhelmed by findings | Prioritize task blockers, then clarity and maintainability. |
| Student adopts AI-generated code without understanding it | Ask them to explain the element, event, selector, and browser behavior, then repeat the verification themselves. |

## Assessment Relationship

The observation and plan are formative preparation. Do not create a new graded assignment or alter the Module 03 milestone. Use the plan to assess readiness and provide focused coaching.
