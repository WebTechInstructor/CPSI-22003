---
---

# Module 04 Instructor Notes: Teaching Flow

## Module Position

Module 04 begins the Responsive Systems arc. Students move from the completed accessibility milestone into one new static Campus Service Finder. The work is formative and continues into the Week 05 milestone.

## Practical Learning Target

By the end of the week, students can show an in-progress one-page interface that preserves the primary task at narrow and wider widths through logical source order, flexible layout rules, one reusable pattern, one purposeful wider adjustment, and basic reflow inspection.

## Instructor Preparation

Before class:

- run the student starter through a simple local server;
- open the fixed-width diagnostic at 360px and 1280px;
- stage checkpoints 01 through 03 in separate tabs;
- keep the three resource cards available;
- confirm students can open browser responsive mode;
- avoid distributing instructor checkpoints; and
- identify the class repository and Pages convention, but reserve final deployment evidence for Module 05.

## Asset Roles

- **Instructor-provided to students:** starter and three concise resource cards.
- **Live-coded:** selected differences from starter to checkpoint 01, checkpoint 01 to 02, and checkpoint 02 to 03.
- **Student work:** source-order rationale, narrow baseline, repeated pattern, bounded custom properties, wider adjustment, and checks.
- **Instructor-only:** diagnostic and complete checkpoint directories.

# Meeting 1: Content Priority, Source Order, and Narrow Baseline

**Target:** Students leave with a semantic, narrow-first page, one working service-card pattern, and one meaningful commit.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | From pages to systems | Contrast device mockups with a rule-based system. Restate the primary task: browse, understand, act. Ask what must remain findable when width is limited. | Identify the primary content and action. | Transition: source order must protect the task before layout styling begins. |
| 10-22 | Content priority and source order | Use `CONTENT-PRIORITY-AND-SOURCE-ORDER.md`. Walk the starter DOM in order. Show that category links are native in-page navigation, not fake filters. | Record the primary task, intended reading order, repeated component, and one condition for a wider change. | Evidence: four short notes in a comment, issue, or project log. |
| 22-34 | Failure-first diagnostic | Open the diagnostic. Resize slowly. Reproduce the rigid page overflow, overly wide text, and visual-order conflict. Tab through links to compare focus order with visual order. Do not repair all defects. | Name the failure, affected user task, and smallest likely correction. | **Stop 1:** diagnosis only. Transition: build the narrow baseline before adding breakpoints. |
| 34-44 | Narrow baseline and small CSS system | Live-code selected changes from the starter toward checkpoint 01. Introduce a bounded set of custom properties, one-column card styling, readable measure, and flexible details rows. Use the responsive-primitives card. | Follow the reasoning and identify which values repeat for a real reason. | **Stop 2:** checkpoint 01. Do not add the multi-column Grid yet. |
| 44-68 | Student workshop | Circulate. Prioritize semantic structure, source order, one readable card, visible focus, and no narrow overflow. Ask: What must flex? What can wrap? What belongs in the source order first? | Build the semantic narrow baseline and one reusable card pattern. Test at a narrow width as they work. | Observable progress: one card works, all content remains present, and the page has no task-blocking horizontal overflow. |
| 68-75 | Exit check and commit | Ask students to show one card, keyboard focus on its action, narrow-width behavior, and a descriptive commit. Note students who need a reset or focused next task. | Show the page and commit meaningful progress. | Leave with a working local state and one specific next step. |

## Meeting 1 Circulation Priorities

1. Missing or confusing source order.
2. Fixed dimensions that force overflow.
3. Cards that depend on copied positioning rather than one shared rule.
4. Focus styles clipped or removed.
5. Premature media queries.
6. Visual polish only after the task works.

## Between Meetings

Students continue from their committed state. They should complete the repeated card content and arrive ready to add one flexible repeated layout and one content-driven wider adjustment. No formal submission is required.

# Meeting 2: Flexible Repetition, Wider Adjustment, and Reflow

**Target:** Students leave with a coherent in-progress responsive system, partner reflow feedback, and two candidate decisions for the Week 05 explanation.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | Responsive inspection warm-up | Reopen the diagnostic or one student-safe screenshot. Ask students to identify overflow, excessive measure, and source-order risk before proposing CSS. | State the primary failure and smallest correction. | Transition: repair the flexible baseline before adding another breakpoint. |
| 10-24 | Live responsive enhancement | Demonstrate checkpoint 01 to 02 with `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`. Then demonstrate checkpoint 02 to 03 with one media query triggered when intro copy and category navigation can share space. Inspect narrow, medium, and wide. | Track the content condition each rule solves. | **Stop 3:** checkpoint 03. Do not continue into final deployment evidence or milestone prose. |
| 24-52 | Responsive-system workshop | Circulate using short prompts: Which value should flex? Can the control group wrap? Is text measure comfortable? Does the DOM still support the task? | Complete the repeated pattern, bounded custom properties, and one wider adjustment. Test after each meaningful change. | Observable progress: the primary task works at narrow and wider widths. |
| 52-65 | Partner reflow check | Provide `REFLOW-INSPECTION-CARD.md`. Keep feedback tied to task, controls, measure, order, and overflow. | Review a partner at narrow and wide widths and by keyboard. Record one strength and one consequential issue. | Feedback may lead to one meaningful repair, not aesthetic redesign. |
| 65-72 | Decision capture and increased-zoom check | Ask students to identify two candidate decisions for Week 05. Demonstrate the browser's 200% zoom or an equivalent reflow workflow. | Check one layout at increased zoom and record two decisions in plain language. | Evidence: user need, rule chosen, and observed result for each candidate. |
| 72-75 | Milestone bridge | Restate remaining Week 05 work: complete, verify, deploy, and explain. Remind students that a project-log entry is needed only for meaningful progress or verification. | Name the single highest-priority remaining task. | Production stops before Module 05 deployment and submission work dominates. |

## Meeting 2 Circulation Priorities

1. Essential horizontal overflow.
2. Repeated pattern failing at one width.
3. Unreadable line length or cramped text.
4. Controls that do not wrap or remain discoverable.
5. CSS visual order that conflicts with DOM or keyboard order.
6. Breakpoints without an observable content condition.
7. Unnecessary CSS generated by copying or AI tools.

## Demonstration Notes

### Diagnostic sequence

1. Load at 1280px and note that the page can look superficially acceptable.
2. Reduce to 360px and reproduce horizontal scrolling.
3. Inspect the 92ch intro text on a wide viewport.
4. Tab through service actions and compare focus order with the visually reordered cards.
5. Ask for the smallest baseline repair.
6. Reset by restoring the diagnostic directory.

### Checkpoint 01 sequence

1. Begin from the starter.
2. Introduce only repeated values that improve explanation and consistency.
3. Build the narrow card as a vertical flex container.
4. Keep the list one column.
5. Verify the first action by keyboard.
6. Stop before flexible multi-column behavior.

### Checkpoint 02 sequence

1. Start from checkpoint 01.
2. Change only the service-list grid declaration.
3. Explain the protected flexible minimum.
4. Resize slowly and observe natural column changes.
5. Stop before an explicit media query.

### Checkpoint 03 sequence

1. Start from checkpoint 02.
2. Identify when intro content and category navigation can share space without squeezing.
3. Add one media query at that content condition.
4. Preserve DOM order.
5. Inspect at 360px, 768px, and 1280px.
6. Show a 200% browser zoom check in the actual class browser.
7. Stop before final milestone deployment, explanation, or JavaScript behavior.

## Likely Student Problems and Responses

| Problem | Instructor response |
| --- | --- |
| Student starts with a wide desktop composition | Ask them to disable the media query and show the narrow task first. |
| Student adds many breakpoints | Ask what observed content condition each one solves. Remove rules with no answer. |
| Card has a fixed width | Ask whether its parent Grid can provide the size while the card fills available space. |
| `minmax(18rem, 1fr)` still overflows on an extremely narrow viewport | Use `minmax(min(100%, 18rem), 1fr)` and explain the protected minimum. |
| Category controls are turned into inactive buttons | Return to the supplied native in-page links. Functional filtering is deferred. |
| Visual order differs from keyboard order | Remove CSS reordering and return the DOM to task order. |
| AI-generated CSS adds frameworks or unused rules | Require the student to name the layout condition, test the rule at several widths, and remove unexplained code. |
| Student writes a long rationale instead of testing | Ask for two decisions and one observed result for each. |

## Formative Checkoff

Before leaving Module 04, students should be able to show:

- logical semantic source order;
- a readable narrow-width baseline;
- one coherent repeated card pattern;
- a small, purposeful custom-property set;
- one content-driven wider adjustment;
- no essential horizontal scrolling at checked widths;
- visible keyboard focus and sensible focus order;
- partner reflow feedback; and
- two candidate responsive decisions for Module 05.

Do not require final Pages evidence or the approximately 100-word milestone explanation in Module 04.
