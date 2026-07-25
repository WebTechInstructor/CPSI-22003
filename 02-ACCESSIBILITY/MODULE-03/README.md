---
---

# Module 03 Instructor Delivery Kit

**Module:** Accessible Interface Refactor  
**Schedule:** Two 75-minute meetings  
**Relationship:** Constrained implementation milestone continuing the exact Module 02 baseline and student plan

## Review Order

1. **Student starter first:** `../shared-demo/tutoring-session-request/00-legacy-baseline/`
2. `REVIEW-SUMMARY.md`
3. `INSTRUCTOR-TEACHING-FLOW.md`
4. `CODE-ASSET-INDEX.md`
5. `../shared-demo/tutoring-session-request/02-targeted-repair/`
6. `../shared-demo/tutoring-session-request/03-focus-feedback-and-responsive/`
7. `../shared-demo/tutoring-session-request/04-completed-reference/`
8. `instructor-resources/`
9. `MODULE-03-QA.md`
10. `qa/AUTOMATED-TEST-RESULTS.md`

## Student Distribution Boundary

Distribute only:

- the existing `00-legacy-baseline` starting state;
- `PARTNER-KEYBOARD-VERIFICATION.md`;
- `SUBMISSION-EVIDENCE-CHECK.md` when a compact workshop prompt is useful.

Keep checkpoints 01 through 04, the defect map, completed reference, project-log example, repair-evidence loop, and QA materials instructor-only.

## Start Locally

Every code state is static. From the relevant folder:

```bash
python3 -m http.server 8000
```

Open the displayed local URL. No installation, package manager, or build step is required.

## Module End State

Students complete three to five targeted repairs, verify the full primary task manually and with one targeted scanner, deploy the final refactor to GitHub Pages, and submit concise evidence using the existing Blackboard assignment.
