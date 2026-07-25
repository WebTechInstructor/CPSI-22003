---
---

# Checkpoint 04: Completed Instructor Reference

**Audience:** Instructor-only  
**Exposure:** Never distribute as a student solution  
**Use:** Preparation, grading calibration, troubleshooting, and release QA

## Scope

This is a constrained five-area refactor of the exact legacy baseline. It preserves the Tutoring Session Request purpose, content, and local-only simulation.

Repairs cover:

1. semantic regions and logical headings;
2. native keyboard-operable subject controls plus visible focus;
3. persistent email label and connected instruction;
4. understandable text feedback with a live status;
5. narrow-width usability and one wider two-column adjustment.

No feature, framework, build tool, API, storage, backend, authentication, or PWA behavior was added.

## Run

```bash
python3 -m http.server 8000
```

Open the displayed local URL. No installation or build step is required.

## Verification Sequence

1. Complete the subject choice with Tab, arrow keys, and Space.
2. Confirm visible focus for radios, the select, email input, and submit button.
3. Submit an incomplete form and read the specific text message.
4. Complete and submit the task; confirm the status names the subject, time, and email.
5. Repeat the task around 390px and 1280px wide.
6. Check for horizontal overflow and browser-console errors.
7. Run the class-selected scanner and interpret each relevant finding in context.
8. After publishing, repeat the full keyboard task on GitHub Pages.

## Reset

The site does not store data. Reload to reset interaction state. Restore this directory from the package to reset source files.

## Instructor Note

Use `PROJECT_LOG.md` for calibration only. Students should explain their own selected repairs and evidence rather than reproduce this wording.
