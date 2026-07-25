---
---

# Final Shared Demo Plan: Tutoring Session Request

## Primary User Task

A student should be able to:

1. understand the page purpose;
2. select one tutoring subject;
3. choose a preferred time;
4. enter a school email address;
5. submit the request;
6. understand the resulting status.

The form is a local teaching simulation. It does not transmit or store real data.

## Baseline Defect Map

The legacy starter contains six observable barriers organized into five Module 03 repair areas.

| Observable barrier | Baseline implementation | Evidence source | Repair area |
| --- | --- | --- | --- |
| Weak page structure | No `main` landmark and an `h1` to `h3` heading jump | DOM, outline, or accessibility tree | Semantic structure |
| Mouse-dependent subject selection | Focusable `div` cards respond only to pointer clicks | Keyboard task stops at subject selection | Native keyboard-operable controls |
| Missing persistent field label and weak instruction relationship | Email uses placeholder-only naming and helper text is not programmatically related | DOM and accessible-name inspection | Labels and instructions |
| Suppressed focus indication | Global focus rule removes outlines | Keyboard pass | Keyboard access and visible focus |
| Color-dependent status | Submission changes only the status dot color while text stays unchanged | Submit task and inspect feedback | Understandable feedback |
| Fixed-width layout | Fixed two-column shell creates narrow horizontal overflow | Responsive mode | Narrow and wider layout usability |

Keyboard operation and visible focus form one milestone repair area, preserving the approved three-to-five repair constraint.

## Final Checkpoint Boundaries

| Checkpoint | Audience | Purpose | Stop boundary |
| --- | --- | --- | --- |
| `00-legacy-baseline` | Student-facing | Module 02 observation and Module 03 assignment starter | Observe or begin student-selected repairs |
| `01-native-control-repair` | Instructor-only | Module 02 repairs subject selection with a native radio group | Repeat keyboard check, then stop |
| `02-targeted-repair` | Instructor-only | Module 03 repairs the email label and instruction relationship from reset baseline | Repeat name and description check, commit, then stop |
| `03-focus-feedback-and-responsive` | Instructor-only | Three parallel verification states for focus, feedback, and viewport evidence | Demonstrate method and concise result, not cumulative source |
| `04-completed-reference` | Instructor-only | Preparation, troubleshooting, grading calibration, and QA | Never distribute as a student solution |

## Module 03 Completed Reference

The final instructor reference contains five repair areas:

1. semantic regions and logical headings;
2. native subject radios plus visible focus;
3. persistent email label plus connected guidance;
4. explicit incomplete and success text in a live status;
5. fluid narrow layout plus one wider two-column adjustment.

The application remains static, dependency-free, and deployable on GitHub Pages.

## Verification Model

Use complementary evidence:

- manual keyboard completion;
- visible focus inspection;
- narrow and wider task checks;
- browser console during interaction;
- one targeted class-selected scanner;
- final live-site task check after deployment.

A scanner score is not a substitute for task completion.

## Reset and Reuse

Every state is self-contained. Restore folders from the package or version control between sections. Browser refresh clears interaction state because the application stores no data.

At batch closure, archive the completed reference as a milestone comparison. Do not treat it as the Module 04 starter without an explicit requirement in the approved Module 04 master.
