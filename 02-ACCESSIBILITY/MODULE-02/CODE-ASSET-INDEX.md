---
---

# Module 02 Code Asset Index

## Asset Summary

| Asset | Audience | Teaching use | Starting state | Ending state | Deployment | Necessity |
| --- | --- | --- | --- | --- | --- | --- |
| `../shared-demo/tutoring-session-request/00-legacy-baseline` | Students and instructor | Both meetings | Runnable legacy task | Observation and plan only | Encouraged, not submitted | Required |
| `../shared-demo/tutoring-session-request/01-native-control-repair` | Instructor-only | Meeting 1 live walkthrough | Exact legacy baseline | One native subject-control repair | Optional | Required |
| `demo/native-first-and-label-comparisons` | Instructor-only | Meeting 1 semantics and Meeting 2 warm-up | Neutral weak patterns | Native-first comparisons | Not required | Required |

## 00 Legacy Baseline

**Primary files:** `index.html`, `styles.css`, `script.js`, `PROJECT_LOG.md`  
**Use point:** Meeting 1 task walkthrough and observation; Meeting 2 planning workshop  
**Expected result:** Pointer task works. Keyboard selection fails at the subject cards. Focus is difficult to see. Status is color-dependent. Narrow width overflows.  
**Accessibility role:** Controlled diagnostic state only. Defects are documented in the shared-demo instructor README.  
**Likely failure point:** Students begin repairing before recording evidence. Redirect them to the worksheet and exact task path.  
**Reset:** Refresh for form state; restore the folder from version control for code changes.

## 01 Native Control Repair

**Primary files:** `index.html`, `styles.css`, `script.js`  
**Use point:** Meeting 1, minutes 10-25  
**Live change:** Replace focusable clickable `div` cards with a `fieldset`, `legend`, radio inputs, and labels. Read the selected value through `FormData`.  
**Verification:** Tab to the group, use arrow keys and Space, submit, and confirm the selected value is available.  
**Stop:** Do not repair page structure, email labeling, visible focus, feedback, or layout.  
**Reset:** Return to the baseline before each section.

## Neutral Comparison Micro-Example

**Primary files:** `index.html`, `styles.css`, `script.js`  
**Use points:** Meeting 1, minutes 25-40; Meeting 2, minutes 0-12  
**Comparisons:** clickable `div` versus button; placeholder-only input versus persistent label and connected help; ARIA role patch versus correct native action element.  
**Verification:** Compare Tab, Enter, Space, accessible relationships, and implementation complexity.  
**Stop:** Keep the discussion on transferable decisions. Do not map each example to a remaining starter defect for students.
