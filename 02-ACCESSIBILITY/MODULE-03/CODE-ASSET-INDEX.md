---
---

# Module 03 Code Asset Index

## Exposure Key

- **Student-facing:** may be distributed.
- **Instructor-only:** preparation, live demonstration, calibration, or QA only.

| Asset | Audience | Use point | Starting state | Ending state | Reset |
| --- | --- | --- | --- | --- | --- |
| `shared-demo/tutoring-session-request/00-legacy-baseline` | Student-facing | Milestone launch and workshop | Exact Module 02 inspected page | Student-specific three-to-five repair outcome | Restore packaged baseline or reset repository branch |
| `02-targeted-repair` | Instructor-only | Meeting 1 live refactor | Reset baseline | Email has a persistent label and connected instruction; all other barriers remain | Reopen baseline and repeat the one repair |
| `03-focus-feedback-and-responsive/focus-state` | Instructor-only | Meeting 2 evidence demo | Baseline | Visible focus only; subject control remains intentionally mouse-dependent | Reload or reopen state |
| `03-focus-feedback-and-responsive/feedback-state` | Instructor-only | Meeting 2 evidence demo | Baseline | Status uses explicit text and live-region semantics | Reload page |
| `03-focus-feedback-and-responsive/responsive-state` | Instructor-only | Meeting 2 evidence demo | Baseline | No narrow overflow; one wider two-column adjustment | Reload and reset viewport |
| `04-completed-reference` | Instructor-only | Preparation, troubleshooting, grading calibration, QA | Legacy baseline | Five-area constrained, deployable refactor | Restore packaged reference |

## Checkpoint 02 Live Repair Boundary

Demonstrate only this loop:

1. reproduce placeholder-only naming and the disconnected helper text;
2. inspect the owning markup;
3. add the visible label;
4. connect helper text with `aria-describedby`;
5. repeat the accessible-name and instruction check;
6. commit the isolated repair;
7. stop.

Do not continue into subject controls, focus, feedback, structure, or layout.

## Checkpoint 03 Verification Boundary

The three folders are parallel evidence states, not versions 1, 2, and 3 of a solution. Open only the state needed for the current check. Do not distribute the directory or walk through all repair code.

## Completed Reference Boundary

The completed reference is intentionally more complete than the live demonstration. Use it to:

- confirm the starter can reach a valid outcome;
- rehearse keyboard and viewport checks;
- troubleshoot student questions without improvising architecture;
- calibrate grading around a constrained repair;
- verify repository-safe static deployment.

Do not publish its repository publicly during the active milestone or provide its source as a student example.
