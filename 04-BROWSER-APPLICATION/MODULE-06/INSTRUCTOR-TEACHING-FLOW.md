---
---

# Module 06 Instructor Notes: Teaching Flow

## Module Position

Module 06 begins the behavior layer of the Campus Service Finder. Students continue the exact responsive repository completed in Module 05. This week adds one category filter and no persistence or networked data.

## Practical Learning Target

By the end of the week, students can explain and demonstrate a progressively enhanced category filter whose native controls, selected state, visible results, concise feedback, reset behavior, and no-JavaScript baseline remain aligned.

## Instructor Preparation

Before class:

- open the imported exact Module 05 checkpoint or an exact student repository;
- confirm the service IDs, `academic`/`wellness`/`essentials` values, native category links, and root-level paths;
- prepare checkpoint 05 and checkpoint 06 privately;
- open the mismatch diagnostic;
- confirm how to disable JavaScript in the class browser or use a no-script browser profile;
- prepare local HTTP and GitHub Pages URLs;
- keep the three support cards available; and
- do not distribute the completed reference or diagnostic.

## Asset Roles

- **Instructor-provided to students:** three concise resource cards; minimal markup/data-value patch only when necessary.
- **Live-coded:** selector setup, one event flow, category state, service-item visibility, `aria-pressed`, status, enhancement reveal, reset.
- **Student work:** implementation in their own repository, state explanation, verification, deployment, and concise project-log update when meaningful.
- **Instructor-only:** exact checkpoint 04, checkpoints 05 and 06, diagnostic, and QA evidence.

# Meeting 1: Add Behavior Without Removing the Baseline

**Target:** Students leave with stable category values, native controls, a working first-pass filter, a clear all-services state, and a meaningful commit.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | Static task first | Open the Service Finder with JavaScript absent. Use native category links, read a service, and activate a primary action. Ask what the filter improves and what cannot disappear. Name content state, control state, and visual styling as separate representations. | Complete the same baseline task and name the content that must remain. | Transition: enhancement begins only after the baseline is proven useful. |
| 10-20 | Markup and state inspection | Inspect one service card, one native category link, the hidden filter region, `data-category`, and `data-filter`. Compare a native button with a clickable container without turning this into a general ARIA lesson. | Confirm stable values and identify the selected category value that should drive all changes. | **Stop 1:** markup is normalized; no behavior yet. |
| 20-35 | Focused live coding | From checkpoint 05, select controls/cards/groups/status, attach click handlers, read `button.dataset.filter`, and implement the card visibility rule. Add only the minimum helper function needed to keep the flow readable. | Predict which cards should remain visible after each code change. | **Stop 2:** filter changes visible content, but selected state and status may still be unfinished. |
| 35-65 | Guided implementation workshop | Circulate around task blockers: missing selectors, inconsistent values, hiding all cards, or replacing static content. Ask students to test after each state change. | Add the filter in their own repository, test at least two categories and reset, and commit a working first pass. | Observable progress: filtering works repeatedly and all services can be restored. |
| 65-75 | Explain and exit | Use the DOM-and-state card. Ask students to state what identifies a category, what selected means, and how reset works. Confirm a meaningful commit and the next unfinished state. | Add a brief project-log note or code comment and show one changed category plus reset. | Exit evidence: working first pass, state explanation, commit. |

## Meeting 1 Circulation Priorities

1. Preserve all static content and primary actions.
2. Confirm category spelling matches exactly across markup and script.
3. Prefer native buttons.
4. Keep one selected category value rather than duplicated state variables.
5. Restore all services before adding polish.
6. Reject storage, search, sorting, animation, or framework detours.

## Between Meetings

Students complete selected-state and status logic, verify every category locally, and push the current state. A short project-log entry is enough when it records meaningful behavior or verification.

# Meeting 2: Make Feedback and States Reliable

**Target:** Students leave with a deployed filter whose visible results, selected control, status, reset, keyboard behavior, and no-JavaScript baseline agree.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-12 | Warm-up diagnosis | Open `filter-state-mismatch`. Reproduce the Money and essentials zero-result condition and stale `aria-pressed`. Ask which state representations disagree before opening the code. Repair only the category value and selected-state update. | Name action, expected result, observed result, and smallest relevant line. | **Stop 3:** two controlled defects repaired; do not tour the completed reference. |
| 12-27 | Verification demonstration | From checkpoint 06, load default state, activate every category by keyboard and pointer, inspect visible focus, compare `aria-pressed`, count visible cards, reset, check console, then disable JavaScript and repeat the static task. | Record what each check proves and what remains a manual judgment. | Transition: reliable behavior requires repeated state checks, not one successful click. |
| 27-55 | Completion and repair workshop | Circulate first on state accuracy, then feedback, then visual polish. Ask students to test repeated changes and reset before deployment. | Complete filter, repair mismatches, push, and open the current Pages build. | Observable progress: local and deployed behavior agree or the exact remaining deployment step is documented. |
| 55-67 | Partner task check | Require reviewers to use the interface without author coaching. Have them test keyboard, pointer, current category clarity, result match, reset, and one no-JavaScript or native-baseline observation. | Give one specific strength and one observable issue. Authors repair only consequential task or state problems. | **Stop 4:** feedback is task evidence, not visual preference. |
| 67-75 | Checkoff and bridge | Ask each student to show default, one category, reset, console, and baseline. Preview that filter state is temporary; Module 07 will persist only a small non-sensitive saved-services preference. | Demonstrate required states and identify one value that must not be stored. | Exit evidence: deployed filter, specific verification result, readiness for persistence. |

## Meeting 2 Circulation Priorities

1. Current button, visible cards, section headings, and status agree.
2. `aria-pressed` changes with the same state value as rendering.
3. Focus remains on the activated button and remains visible.
4. Status is concise and not triggered for decorative changes.
5. Reset is obvious and restores the baseline.
6. JavaScript failure does not remove service access.
7. Live site matches the latest commit.

## Demonstration Stopping Points

- Stop after normalized markup before behavior.
- Stop after visible filtering before completed feedback.
- Stop after repairing the two diagnostic defects.
- Stop after Module 06 verification; do not introduce storage.

## Likely Student Problems and Responses

| Problem | Instructor response |
| --- | --- |
| All cards are hidden at load | Ask what the useful default state is and initialize to `all`. |
| A link or `div` is used as a filter action | Ask which native element already supplies button semantics and keyboard behavior. |
| Second selection does not work | Inspect the current hidden state and recompute every card from the selected category. |
| Visual selected style changes but programmatic state does not | Derive `aria-pressed` from the same category comparison. |
| Status count is stale | Count cards during the same render pass used to show or hide them. |
| Native links disappear before initialization | Hide them only after required elements and listeners are ready. |
| AI-generated code adds a component framework or state library | Return to one event flow, one state value, and browser-native APIs. |
| Student begins persistence | Record the idea and defer it to Module 07. |

## Formative Checkoff

Inspect:

- useful no-JavaScript baseline;
- native category controls and obvious all-services state;
- stable category values;
- repeated filtering and reset;
- aligned selected state, results, and status;
- keyboard and pointer operation;
- visible focus and non-color-only selected state;
- clean console during the task;
- current deployed version; and
- student explanation of selector, event, state value, and DOM change.

Do not change the existing assignment, rubric, points, due date, Gradebook item, or Blackboard structure. No formal report is required for routine implementation. The AI Methodology and Verification Statement remains conditional on material AI contribution.
