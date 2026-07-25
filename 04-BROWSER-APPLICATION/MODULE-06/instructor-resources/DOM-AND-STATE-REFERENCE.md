---
---

# DOM and Filter State Reference

## One State Value

Use one selected category value, such as:

- `all`
- `academic`
- `wellness`
- `essentials`

Every representation should derive from that value:

1. which cards are visible;
2. 3. which button has `aria-pressed="true"`;
4. what the status message says.

## Bounded Browser Methods

- `document.querySelector(...)`: select one element.
- `document.querySelectorAll(...)`: select a collection.
- `element.addEventListener("click", handler)`: respond to native button activation.
- `element.dataset.filter`: read `data-filter`.
- `element.dataset.category`: read `data-category`.
- `element.hidden = true | false`: remove or restore content from rendering and accessibility exposure.
- `element.setAttribute("aria-pressed", "true" | "false")`: expose selected button state.
- `element.textContent = ...`: update concise status text.

## Native-First Rule

Use buttons for filter actions. Do not rebuild button focus or keyboard behavior on a `div`. Add only the ARIA state required by the button-toggle pattern.

## Stop Boundary

No storage, network requests, frameworks, search, sorting, or animation in Module 06.
