---
---

# Feedback Verification State

## Purpose

Demonstrate feedback that communicates the result in text and exposes the dynamic update as a status. The original color change remains only as a visual supplement.

## Verify

1. Submit the form incomplete and read the visible status text.
2. Complete the task with a pointer and submit again.
3. Confirm the status text changes to a success message.
4. Inspect the status element and confirm `role="status"` and `aria-live="polite"` are present.
5. Record the exact result instead of reporting only a scanner score.

## Reset

Reload the page. The form state is not stored.
