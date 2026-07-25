---
---

# Module 05 Instructor Notes: Teaching Flow

## Module Position

Module 05 completes the Responsive Interface System milestone. Students continue their exact Module 04 Campus Service Finder repository. The static interface produced here becomes the safe foundation for Modules 06 through 08.

## Practical Learning Target

By the end of the week, students can demonstrate a deployed one-page interface that preserves the browse-understand-act task at narrow, medium, and wide widths, remains usable during reflow, and is supported by two clearly explained responsive decisions.

## Instructor Preparation

Before class:

- confirm Module 04 student repositories remain available;
- open the layout diagnosis at narrow and wide widths;
- stage checkpoint 04 for instructor calibration only;
- prepare browser responsive mode and a true 200% zoom workflow;
- confirm the current GitHub Pages publishing instructions;
- keep the three Module 05 resource cards available;
- prepare one short example of a useful two-decision explanation; and
- avoid distributing the diagnostic or completed reference.

## Asset Roles

- **Instructor-provided to students:** three verification and evidence cards.
- **Live demonstration:** diagnosis, proportional verification sequence, Git diff, and live-site check.
- **Student work:** completion, three-width and zoom verification, one consequential repair, partner review, deployment, project-log entry, and two-decision explanation.
- **Instructor-only:** controlled diagnosis, checkpoint 04, sample project log, and sample decision explanation.

# Meeting 1: Complete the System Intentionally

**Target:** Students leave with a locally complete responsive system, two candidate decisions, a meaningful commit, and a current or clearly queued Pages build.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | Milestone framing | Restate the primary task and the difference between an implementation inventory and a responsive decision. Ask students to name the unfinished issue that most affects task completion. | Identify one highest-impact unfinished issue. | Transition: finish the task system before visual refinement. |
| 10-24 | Live layout diagnosis | Open `milestone-layout-diagnosis`. Reproduce the fixed minimum at narrow width and excessive reading measure at wide width. Disable the faulty rules, repair the flexible baseline, and explain why no new breakpoint is needed. | Name the observed condition, affected task, smallest repair, and verification width. | **Stop 1:** two defects repaired. Do not continue into a full solution tour. |
| 24-52 | Milestone implementation workshop | Circulate with short questions about the primary action, flexible values, source order, control wrapping, and reading measure. Prioritize incomplete structure and overflow over polish. | Complete the responsive system in their own repository. | Observable progress: all service content and actions work locally at a narrow and wider width. |
| 52-64 | Three-width and reflow check | Introduce `THREE-WIDTH-AND-ZOOM-CHECK.md`. Model how to record a specific result rather than writing “looks good.” | Inspect narrow, medium, and wide conditions and one true increased-zoom state. Record two candidate decisions and one repair priority. | **Stop 2:** verification identifies evidence, not a CSS inventory. |
| 64-75 | Commit and deployment checkpoint | Demonstrate a focused diff, descriptive commit, push, Pages build status, and live revision check. Help unfinished students leave with a working local state and one concrete next action. | Commit, push, and confirm the current Pages state or document the exact remaining deployment step. | Exit evidence: meaningful commit plus local task completion. |

## Meeting 1 Circulation Priorities

1. Primary task not complete.
2. Essential horizontal overflow.
3. Fixed minimums or widths that should flex.
4. Excessive text measure.
5. Visual order conflicting with DOM or keyboard order.
6. Breakpoints with no observable content condition.
7. Unexplained generated CSS or unnecessary dependencies.

## Between Meetings

Students should complete any remaining local repair, confirm the repository is pushed, and arrive with a Pages URL ready for verification. They should not add new features, pages, or JavaScript behavior.

# Meeting 2: Verify, Deploy, and Explain

**Target:** Students leave with a verified live milestone, one evidence-based partner review, a concise project-log update, and complete submission evidence.  
**Total:** 75 minutes

| Time | Segment | Instructor actions | Student actions | Evidence and transition |
| --- | --- | --- | --- | --- |
| 0-10 | Common-pattern mini lesson | Address patterns observed in Meeting 1: excess breakpoints, fixed minimums, wide reading measure, or wrapped controls. Use only the patterns the class actually needs. | Compare the pattern with their own implementation. | Transition: verify before adding more rules. |
| 10-24 | Live verification demonstration | Demonstrate the sequence: narrow task, medium and wide repeated pattern, horizontal overflow, keyboard and focus, true 200% zoom, deployed task, concise project-log result. | Identify the evidence produced at each step. | **Stop 3:** checkpoint 04 is calibration, not a solution handout. |
| 24-48 | Verification and repair workshop | Circulate. Encourage browser inspection and Git diffs. Ask students to repair the most consequential issue found rather than adding speculative CSS. | Verify local and live states, then complete one consequential repair when needed. | Evidence: observed failure, focused change, repeated check. |
| 48-60 | Partner reflow review | Use `PARTNER-REFLOW-REVIEW.md`. Keep comments tied to task, controls, order, readability, and live-site behavior. | Attempt the primary task at narrow and wider widths. Report one strength, one task-impact issue, and one live-site check. | Record a revision only when feedback causes a meaningful change. |
| 60-72 | Submission preparation | Use `MILESTONE-SUBMISSION-EVIDENCE.md`. Help students verify URLs, final commit, Pages revision, approximately 100-word explanation, project log, and conditional AI statement. | Complete evidence and submit through the approved Blackboard assignment. | Observable evidence: repository and live URLs resolve to the final work. |
| 72-75 | Bridge to behavior | Preview that Modules 06 through 08 enhance this same useful static interface. Emphasize that JavaScript must not replace the baseline task. | Identify one static behavior that must remain useful before enhancement. | Batch closes at a stable HTML/CSS state. |

## Meeting 2 Circulation Priorities

1. Live site does not match the final commit.
2. Primary task fails at one width or increased zoom.
3. Focus is clipped, obscured, or removed.
4. Category links or service actions become difficult to use when wrapped.
5. Project log records activity but not evidence.
6. Decision explanation lists declarations instead of user need, rule, and result.
7. Peer feedback drifts into aesthetic preference.

## Demonstration Notes

### Layout diagnosis sequence

1. Load at 1280px and inspect the introductory line length.
2. Reduce to 360px and reproduce overflow from the first service card.
3. Inspect the fixed minimum and removed measure constraint.
4. Disable the two faulty rules.
5. Confirm the flexible Grid already solves the narrow condition.
6. Restore readable measure without adding a breakpoint.
7. Repeat narrow and wide checks.
8. Reset from the original diagnostic directory.

### Verification sequence

1. Start from checkpoint 04 or a near-complete instructor copy.
2. Complete browse-understand-act at a narrow width.
3. Inspect card behavior at medium and wide widths.
4. Tab through the skip link, category links, and service actions.
5. Perform a true 200% browser zoom check.
6. Open the GitHub Pages URL and repeat the primary task.
7. Compare the live revision with the final commit.
8. Record two responsive decisions and one verification result in plain language.
9. Stop before any JavaScript enhancement.

### Two-decision explanation pattern

For each decision, state:

- the observed layout or task condition;
- the rule or pattern selected;
- why it supports the user task; and
- what was checked afterward.

Approximately 100 words total is sufficient. Do not describe every CSS declaration.

## Likely Student Problems and Responses

| Problem | Instructor response |
| --- | --- |
| Student adds another media query for a fixed-width failure | Disable media queries and ask which value should flex, wrap, or receive a maximum. |
| The local page works but Pages is stale | Check status, commit, push, Pages build, URL, cache refresh, and live revision in that order. |
| Student cannot identify two decisions | Ask which two rules most directly protect reading, controls, or task flow. |
| Wide text is hard to scan | Ask whether the supporting text needs a readable maximum rather than constraining the whole interface. |
| Partner feedback is visual preference | Require an observed effect on task, control, reflow, order, or reading. |
| AI-generated CSS adds extra breakpoints or framework conventions | Require a content condition for every adopted rule and remove unexplained code. |
| Student spends time on new features | Return to one page, one task, one repeated pattern, deployment, and verification. |

## Milestone Checkoff

Inspect:

- recognizable one-page Campus Service Finder scope;
- semantic structure and logical source order;
- useful narrow baseline and repeated service pattern;
- bounded custom properties and one purposeful wider adjustment;
- no essential horizontal scrolling at checked conditions;
- readable measure and usable wrapped controls;
- visible focus and coherent keyboard order;
- meaningful repository history and current Pages URL;
- concise project-log verification;
- approximately 100 words explaining two responsive decisions; and
- AI statement only when AI materially contributed.

## Module 06 Handoff

The completed static page must remain useful without JavaScript. Preserve supplied content, native in-page category links, logical source order, visible focus, responsive layout, and clear service actions. Module 06 may enhance behavior but must not replace this baseline.
