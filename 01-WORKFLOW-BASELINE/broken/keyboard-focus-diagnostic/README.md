---
---

# Keyboard and Focus Diagnostic

## Purpose

A focused five-minute diagnostic for the start of Meeting 2. It demonstrates
that a clickable, focusable `div` is still not equivalent to a native button and
that removing focus styling creates an observable keyboard barrier.

## Starting State

- The select is correctly labeled.
- The blue Save RSVP control works with a mouse.
- The control has `tabindex="0"`, but Enter and Space do not activate it.
- CSS removes its visible focus indicator.

## Demonstration Sequence

1. Use the mouse to save an RSVP.
2. Repeat with only the keyboard.
3. Ask students to state the evidence of failure.
4. Replace the `div` with `<button type="button" class="save-control">`.
5. Remove the custom `tabindex`.
6. Replace the focus-removal rule with a visible `:focus-visible` outline.
7. Repeat the keyboard test and state the evidence of repair.

## Expected Result

The native button is reachable, visibly focused, and activated by Enter or
Space without custom keyboard-event code.

## Instructor Prompt

“What evidence proves this is repaired, beyond the code looking better?”

## Reset

Restore `index.html` and `css/styles.css` from this folder or reset the teaching
repository to the diagnostic-start commit.
