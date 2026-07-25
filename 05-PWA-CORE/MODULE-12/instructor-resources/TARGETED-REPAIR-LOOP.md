---
---

# Targeted Resilience Repair Loop

## 1. State the difference

- **Expected:** What should the user be able to do?
- **Actual:** What happened in one specific state?

## 2. Reproduce one condition

Name the network state, initial load, worker/controller state, cache version, and task step.

## 3. Collect the smallest useful evidence

Choose only what can separate the likely layers:

- deployed source or revision;
- Console message;
- Network request and response;
- worker install, waiting, active, or controlling state;
- cache name and entries;
- visible task or fallback behavior.

## 4. Name one plausible cause

Prefer a concrete path, cache version, missing dependency, stale controller, or inappropriate message boundary over a broad guess.

## 5. Make the smallest repair

Do not add a framework, new major feature, broad cache strategy, or lifecycle shortcut to solve a narrow defect.

## 6. Repeat both paths

- Normal online task.
- Controlled offline task after initial online load.
- Optional-data failure when relevant.

## 7. Record the result

Use `PROJECT_LOG.md` for routine repairs. Use the Debugging and Repair Report only when the investigation is consequential enough to need a fuller evidence trail.
