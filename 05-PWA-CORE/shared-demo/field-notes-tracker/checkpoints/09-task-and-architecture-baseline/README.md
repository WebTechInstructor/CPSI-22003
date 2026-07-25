---
---

# Field Notes Tracker: Task and Architecture Baseline

**Audience:** Instructor-only  
**Use:** Module 09 Meeting 1 live feature-slicing demonstration  
**Stop boundary:** Before complete task behavior

## Purpose

Show one defined user task, successful outcome, explicit exclusions, native form controls, meaningful empty state, responsive layout, and external module entry point before implementing the vertical slice.

## Demonstration sequence

1. Read the task statement and successful outcome.
2. Identify empty and changed states.
3. Name the proposed data shape: identifier, text, important state, and created time.
4. Identify the notes feature boundary.
5. Inspect semantic controls, labels, source order, focus, and relative paths.
6. Resize narrow and wide.
7. Stop before form submission, rendering, storage, or optional prompt loading.

## Expected result

The page loads with a usable labeled form and meaningful empty review state. The form does not create notes in this checkpoint.

## Run

```bash
python -m http.server 8000
```

## Reset

Restore this checkpoint from the package or version control. It stores no data.
