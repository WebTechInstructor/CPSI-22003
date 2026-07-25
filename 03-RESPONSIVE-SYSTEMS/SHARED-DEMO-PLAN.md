---
---

# Shared Demo Plan: Campus Service Finder

## Shared Task

The Campus Service Finder helps a student:

1. browse a supplied set of campus support services;
2. understand what each service offers; and
3. select one clear next action from a service card.

The supplied content is neutral and uses reserved example-domain contact addresses. No research, branding, second page, external service, or JavaScript behavior is required during Batch 02.

## Final State Map

| State | Path | Purpose | Exposure | Stop boundary |
| --- | --- | --- | --- | --- |
| `00-content-starter` | `MODULE-04/starter/campus-service-finder/` | Runnable student starting state | Student-facing | Responsive decisions remain unfinished |
| `fixed-width-and-overflow-diagnostic` | `MODULE-04/broken/fixed-width-and-overflow-diagnostic/` | Introduce rigid-width, measure, and visual-order risks | Instructor-only | Diagnose before broad repair |
| `01-narrow-semantic-baseline` | `MODULE-04/demo/campus-service-finder/checkpoints/01-narrow-semantic-baseline/` | Narrow one-column card system | Instructor-only, shown selectively | Stop before flexible multi-column Grid |
| `02-flexible-card-system` | `MODULE-04/demo/campus-service-finder/checkpoints/02-flexible-card-system/` | Flexible repeated Grid | Instructor-only, shown selectively | Stop before explicit wider adjustment |
| `03-wider-layout-and-reflow` | `MODULE-04/demo/campus-service-finder/checkpoints/03-wider-layout-and-reflow/` | One content-driven wider adjustment | Instructor-only Module 04 reference | Stop before milestone deployment and evidence |
| `milestone-layout-diagnosis` | `MODULE-05/broken/milestone-layout-diagnosis/` | Repair one fixed minimum and one excessive measure defect | Instructor-only | Stop after focused diagnosis and recheck |
| `04-milestone-reference` | `MODULE-05/demo/campus-service-finder/checkpoints/04-milestone-reference/` | Completed static milestone and Module 06 calibration | Instructor-only | Stop before JavaScript enhancement |

## Exposure Boundary

Students receive the Module 04 starter and approved concise resource cards. They continue their own repository into Module 05. Instructor checkpoints and diagnostics may be shown selectively but are not distributed as a copy-ready solution trail.

## Reset Strategy

Every code state is self-contained. Reset by replacing the directory from the original ZIP or restoring it through version control. No application state is stored or transmitted.

## End-of-Batch State

Students retain one repository and deployed URL containing a semantic, accessible, responsive static Campus Service Finder with a logical source order, repeated service pattern, bounded custom properties, one content-driven wider adjustment, three-width and zoom verification, and concise evidence.

## Module 06 Safety Boundary

The primary task remains useful without JavaScript. Later enhancement may improve category browsing but cannot replace supplied content, native links, logical order, visible focus, responsive layout, or clear service actions.
