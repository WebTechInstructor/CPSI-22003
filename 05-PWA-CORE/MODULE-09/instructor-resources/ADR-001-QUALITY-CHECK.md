---
---

# ADR-001 Quality Check

A useful ADR records one choice that changes later code, maintenance, or verification.

## Required parts

- **Context:** What task or constraint created the decision?
- **Options:** At least two real approaches considered.
- **Decision:** Which approach was selected?
- **Consequences:** What becomes easier and what limitation remains?
- **Verification:** What browser behavior or evidence will show the choice works?

## Strong decision examples

- Persist small non-sensitive task data locally or keep the task session-only.
- Keep one feature in a focused ES module or leave it in the entry script.
- Use an approved same-repository static resource or author the information directly in the page.

## Weak ADR warning signs

- A list of HTML, CSS, JavaScript, GitHub, or browser tools.
- A decision already required by the course with no project tradeoff.
- A long proposal that does not identify a chosen option.
- A claim with no verification plan.

## Final check

Can the student explain the decision, limitation, and proof in under one minute?
