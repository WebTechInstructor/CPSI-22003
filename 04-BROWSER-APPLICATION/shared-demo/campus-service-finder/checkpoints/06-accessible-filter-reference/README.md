---
---

# Checkpoint 06: Accessible Filter Reference

## Purpose

Provide the completed instructor-only Module 06 calibration state for progressive enhancement, accessible selected state, concise feedback, verification, and the Module 07 handoff.

## Inherited Starting State

Exact approved Batch 02 `04-milestone-reference`, plus the small checkpoint 05 filter markup, styles, and external module boundary.

## Instructor Sequence

1. Verify the static task before relying on JavaScript.
2. Review the selected category as the single source of truth.
3. Trace the button event into one render function.
4. Compare service visibility, `aria-pressed`, and status text.
5. Verify every category and All services.
6. Disable JavaScript and confirm native category links, content, and actions remain available.
7. Stop before persistence.

## Expected Ending State

The filter uses native buttons and stable values, preserves an obvious all-services state, keeps focus in place, updates selected state and feedback consistently, and yields to the original native category navigation when JavaScript is unavailable.

## Verification

Run locally through HTTP, test keyboard and pointer activation, repeated changes, reset, visible focus, clean console, narrow and wide reflow, JavaScript-disabled behavior, and the deployed GitHub Pages repository-subpath URL.

## Accessibility and Data Boundary

No custom button behavior, unnecessary ARIA, private data, storage, requests, or focus movement. `aria-pressed` communicates the selected toggle state; visible results and concise feedback derive from the same category value.

## Exposure Boundary

Instructor-only completed reference. Do not distribute as a student solution.

## Stopping Point

Stop before Module 07 saved-services persistence.

## Reset

Restore this directory from the approved package ZIP or version control.
