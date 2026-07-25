---
---

# Instructor Reference Project Log

## Constrained Repair Record

| Observed barrier | Implemented change | Verification evidence |
| --- | --- | --- |
| Page regions and heading sequence were unclear. | Replaced generic wrappers with `header`, `main`, `section`, and `aside`; changed “Request details” to `h2`. | Inspected DOM and page outline; confirmed one `h1` followed by logical `h2` headings. |
| Subject cards required a pointer and focus was suppressed. | Replaced cards with a `fieldset`, `legend`, and native radio inputs; added visible `:focus-visible` styling. | Completed subject selection with Tab, arrow keys, and Space; confirmed focus stayed visible. |
| Email depended on placeholder text and unconnected guidance. | Added a persistent label and connected helper text with `aria-describedby`. | Clicked label to move focus; inspected computed accessible name and description. |
| Submission result relied on dot color. | Added explicit success and incomplete messages in a live status region. | Submitted incomplete and complete states; confirmed text changed without relying on color. |
| Fixed widths caused narrow-screen overflow. | Used fluid widths, a single-column default, and one wider two-column media query. | Checked at 390px and 1280px; no horizontal overflow; task completed at both widths. |

## Example Technical and Verification Note

I replaced the custom subject cards with a native radio group because the supplied cards could receive focus but could not be selected from the keyboard. The `fieldset`, `legend`, radio inputs, and labels now provide the expected group name, values, focus behavior, and arrow-key navigation without custom keyboard JavaScript. I verified the repair by completing subject selection with Tab, arrow keys, and Space, then submitting the full task at narrow and wider widths. A targeted scanner check supplemented the manual keyboard test but did not replace it.

## Revision Note

A verification pass showed that the initial focus outline appeared only around the radio itself. The final CSS also outlines the full subject card with `:has(input:focus-visible)` so the current choice is easier to locate.
