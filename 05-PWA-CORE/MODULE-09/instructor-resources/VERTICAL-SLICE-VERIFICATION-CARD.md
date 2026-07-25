---
---

# Vertical Slice Verification Card

A vertical slice is one user-visible path from initial state to successful result.

## Verify the task

- State the user, action, and successful outcome.
- Begin from the empty or default state.
- Complete the current task without instructor coaching.
- Confirm the changed state is understandable without color alone.
- Repeat any state or reload behavior promised by `ADR-001`.

## Verify access and layout

- Complete the task with the keyboard.
- Confirm persistent labels and native controls.
- Observe visible focus.
- Check narrow and wider widths.
- Confirm logical source order and no task-blocking horizontal overflow.

## Verify the implementation

- Check the browser console.
- Confirm local assets load through HTTP.
- Open the current GitHub Pages revision.
- Record the observed result and next smallest task in `PROJECT_LOG.md`.

A collection of setup files is not a vertical slice unless a user can complete and understand the current task path.
