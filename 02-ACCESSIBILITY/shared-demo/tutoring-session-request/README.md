---
---

# Shared Demo: Tutoring Session Request

## Purpose

This resettable application supports Module 02 diagnosis and Module 03 constrained implementation. The page simulates a student selecting a subject, choosing a preferred time, entering a school email address, and submitting a request.

## Checkpoints and Exposure

- `00-legacy-baseline`: student-facing observation target and milestone starter.
- `01-native-control-repair`: instructor-only Module 02 repair.
- `02-targeted-repair`: instructor-only Module 03 label-and-instruction repair.
- `03-focus-feedback-and-responsive`: instructor-only parallel verification states.
- `04-completed-reference`: instructor-only preparation and calibration state.

Do not distribute checkpoints 01 through 04 as student source.

## Intentional Baseline Defect Map: Instructor Only

1. no `main` landmark and a skipped heading level;
2. subject choices implemented as focusable `div` elements with pointer-only behavior;
3. placeholder-only email naming with unconnected helper text;
4. global focus outline removal;
5. request status communicated only through a colored dot;
6. fixed-width layout that overflows at narrow widths.

There are no hidden traps or obscure audit-only requirements.

## Demonstration Sequence

### Module 02

1. Start from a clean baseline.
2. reproduce pointer success and keyboard failure;
3. repair only the subject control with native radios;
4. repeat the keyboard check;
5. stop.

### Module 03

1. Reset to the baseline.
2. reproduce the email naming and instruction issue;
3. add one persistent label and connected description;
4. repeat the exact inspection;
5. commit and stop;
6. use isolated checkpoint 03 states for verification methods only;
7. keep checkpoint 04 private.

## Keyboard and Responsive Verification

The completed reference supports native radio interaction, visible focus, full keyboard task completion, explicit status text, no narrow horizontal overflow, and one meaningful wider two-column adjustment.

## Scanner Interpretation

Run the class-selected scanner as a finding aid. Translate any relevant finding into the affected element, task impact, and manual check. Do not use an overall score as proof of accessibility.

## GitHub Pages

All paths are relative and case-correct. Each code state is a standalone static page with no build step. The final instructor release still requires an authenticated Pages deployment and live-site task check.

## Reset

Use a fresh copy of the required folder or restore tracked files. Reloading clears form state because no data is stored.

## Likely Student Misconceptions

- `tabindex="0"` does not provide complete custom-control behavior.
- Visible focus and keyboard operability are related but separate checks.
- Placeholder text is not a persistent label.
- Nearby helper text is not automatically a programmatic description.
- Color change alone does not explain a result.
- A scanner score cannot prove the primary task works.
- A layout that looks acceptable at one width may still block the task elsewhere.
