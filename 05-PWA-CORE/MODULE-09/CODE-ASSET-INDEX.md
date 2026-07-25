---
---

# Module 09 Code Asset Index

| ID | Asset | Audience | Use point | Start state | End state | Deployment | Necessity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PWA-S01 | `starter/final-pwa-starter` | Student-facing | Before Meeting 1 | Runnable neutral shell | Student replaces it with an approved task-specific baseline | Required for student repository and Pages workflow | Required |
| PWA-D09-01 | `shared-demo/.../09-task-and-architecture-baseline` | Instructor-only | Meeting 1, 20-32 | Defined Field Notes task with semantic empty state | Architecture and state boundaries explained, no completed interaction | Optional instructor deployment | Required |
| PWA-D09-02 | `shared-demo/.../09-vertical-slice-reference` | Instructor-only reference | Meeting 2, 22-34 and instructor calibration | Baseline concept | Record, review, persistence, important toggle, optional prompt fallback, ADR, and verification | Recommended instructor deployment | Required |
| PWA-R09-01 | `TASK-SCOPE-AND-BOUNDARY-CARD.md` | Shared prompt | Meeting 1, 8-20 | Broad project idea | User, action, outcome, and exclusions | N/A | Required |
| PWA-R09-02 | `ADR-001-QUALITY-CHECK.md` | Shared prompt | Meeting 1, 32-50 | Technology list or unresolved choice | One decision, alternatives, consequences, and verification | N/A | Required |
| PWA-R09-03 | `VERTICAL-SLICE-VERIFICATION-CARD.md` | Shared prompt | Meeting 2 workshop | Partially working task | Task, states, keyboard, responsive, console, and evidence check | Local and live | Required |
| PWA-R09-04 | `PARTNER-TASK-WALKTHROUGH.md` | Student-facing | Meeting 2, 59-69 | Current slice | One clarity observation, one barrier, one author decision | Prefer live site when available | Required |
| PWA-R09-05 | `GITHUB-PAGES-FIRST-SLICE-CHECK.md` | Shared prompt | Meeting 2, 69-75 | Current repository | Live task and current revision verified | Required | Required |

## Asset relationships

- The student starter is not a Field Notes Tracker state.
- The instructor baseline and completed reference are separate resettable checkpoints.
- The completed checkpoint serves as the instructor reference, so no duplicate `reference/` asset exists.
- No `broken/` asset exists because the teaching flow does not require a controlled defect.

## Code files

### Student starter

- `index.html`
- `css/styles.css`
- `js/main.js`
- `PROJECT_LOG.md`
- `docs/ADR-001.md`
- `README.md`

### Instructor baseline

- `index.html`
- `css/styles.css`
- `js/main.js`
- `README.md`

### Instructor completed reference

- `index.html`
- `css/styles.css`
- `js/main.js`
- `js/notes.js`
- `js/reference.js`
- `data/field-prompts.json`
- `docs/ADR-001.md`
- `PROJECT_LOG.md`
- `README.md`

## Failure and reset notes

- The completed reference stores notes under `field-notes-tracker:notes` for the active origin.
- If storage cannot be used, the current visit continues in memory and the interface reports that the notes will not persist.
- If the optional prompt request fails, the interface states that prompts are unavailable and the core note task remains available.
- Reset by restoring the checkpoint and removing only the Field Notes Tracker storage key.
