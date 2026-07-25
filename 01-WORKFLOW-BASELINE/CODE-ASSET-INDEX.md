---
---

# Module 01 Code Asset Index

## Asset Inventory

| Asset | Purpose | Meeting / segment | Starting state | Expected ending state | Audience | Required files | Deployment | Accessibility | Likely failure points | Necessary? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `starter/workshop-check-in-starter` | Give students approved content and a stable repository structure without completing assessed decisions | Meeting 1 workshop through Meeting 2 | Semantic, labeled, keyboard-visible page; minimal mobile CSS; JavaScript scaffold only | Student adds one responsive adjustment, one small enhancement, project log, commits, and live deployment | Student-facing | `index.html`, `css/styles.css`, `js/main.js`, `assets/`, `PROJECT_LOG.md`, `README.md` | Required for student submission | Native controls, labels, help-text association, visible focus, logical source order | Overwriting baseline CSS, completing too much visually, broken relative paths, JS replacing form behavior | Yes |
| `demo/workflow-demo/checkpoints/01-semantic-baseline` | Demonstrate the smallest viable semantic page and repository workflow loop | Meeting 1 live workflow demo | Complete semantic neutral example with no JS enhancement | One small change previewed, committed, pushed, and verified | Instructor-only | HTML, CSS, JS placeholder | Instructor live deployment recommended | Landmarks, headings, labels, native controls, focus | Demo becomes a lecture; commit message lacks meaning; local/live mismatch | Yes |
| `demo/workflow-demo/checkpoints/02-responsive-layout` | Show one meaningful mobile-first layout enhancement | Meeting 1 guided build | Checkpoint 01 | Wider two-column layout with source order preserved | Instructor-only | HTML, CSS, JS placeholder | Same demo repo | Narrow layout remains usable; source order unchanged | Students copy dimensions rather than reasoning; horizontal overflow | Yes |
| `demo/workflow-demo/checkpoints/03-enhanced-and-verified` | Demonstrate progressive enhancement, console verification, and no-JS fallback; also serves as completed reference | Meeting 2 enhancement demo | Checkpoint 02 | Character count and in-page confirmation work with no console errors; fallback remains functional | Instructor-only | HTML, CSS, JS | Instructor live deployment recommended | Counter is supplemental, confirmation is polite, keyboard path remains native | Repeated limit value, live-announcing every keystroke, wrong selector, unpushed deployment | Yes |
| `broken/keyboard-focus-diagnostic` | Create observable evidence that clickable/focusable is not equivalent to a native button | Meeting 2 reconnect and diagnose | Mouse-only clickable `div` with removed focus indication | Native button with visible focus and built-in keyboard activation | Instructor-only | HTML, CSS, JS, README | Not required | Keyboard activation and visible focus are the repair targets | Instructor writes custom key handlers instead of replacing the element; students judge only by appearance | Yes |

## Assets Removed as Redundant

- A separate `reference/` copy was not created. Demo checkpoint 03 already provides
  the completed instructor-only technical state.
- A separate console-error project was not created. The instructor can introduce
  and repair a temporary selector typo during the Meeting 2 live demo.
- A design-polish example was not created because visual sophistication is outside
  the Module 01 calibration purpose.

## Assets to Generate Immediately

All four necessary assets listed above are included in this kit. No Module 02–14
assets and no final-PWA shared application are included.
