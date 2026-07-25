---
---

# Checkpoint 01: Native Control Repair

**Audience:** Instructor-only  
**Use point:** Module 02, Meeting 1 live task walkthrough

## Starting State

Begin from `../00-legacy-baseline/`. Demonstrate that pointer selection works but Enter and Space do not select a subject card.

## Live Change

Replace the focusable clickable `div` cards with one native radio group:

- `fieldset` and `legend` define the group;
- each option uses an `input type="radio"` and a visible `label`;
- form submission reads the selected value through `FormData`;
- no custom keyboard handler or button role is required.

## Verification

1. Tab to the radio group.
2. Use arrow keys to move among options.
3. Use Space to select an option.
4. Complete and submit the form.
5. Confirm the selected subject is available to the submit handler.

## Stop Boundary

Stop after the repeated keyboard check. Do not repair the email label, focus styling, status feedback, page structure, or responsive layout on the shared application during Module 02.

## Reset

Return to a clean copy of `00-legacy-baseline` before the next class section.
