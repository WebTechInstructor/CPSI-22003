---
---

# Workshop Check-In Student Starter

## Purpose

This is the smallest useful student-facing starting state for Module 01. It
provides the approved content, file structure, semantic form, visible focus,
and a working no-JavaScript submission path. It intentionally leaves the
responsive refinement and JavaScript enhancement unfinished.

## When to Use It

Release before Meeting 1 through the course repository workflow. Students may
use the files directly or copy them into an instructor-created template repo.

## Starting State

- semantic header, main, sections, form, and footer;
- labeled native controls;
- readable mobile-first baseline styling;
- visible keyboard focus;
- external CSS and module script paths that work from a repository subdirectory;
- no completed JavaScript enhancement;
- no wider-screen layout adjustment.

## Expected Student Ending State

Students should add one meaningful responsive improvement, one restrained
JavaScript enhancement, a concise project-log entry, meaningful commits, and a
verified GitHub Pages deployment.

## Verification

1. Start a simple local server from this directory.
2. Open `index.html` through the server URL.
3. Tab through the select, textarea, and submit button.
4. Confirm focus is visible and the form submits without JavaScript.
5. Confirm the browser console contains no unexplained errors.

## Accessibility Checks

- The select and textarea have programmatic labels.
- Help text is associated with the textarea.
- Focus is visible.
- The primary task uses native controls.
- The source order remains logical at all widths.

## GitHub Pages Notes

All CSS and JavaScript paths are relative. The form uses `action="./"`, so the
basic GET submission remains inside the current repository path on GitHub Pages.

## Reset

Restore the released starter files from this folder. Do not distribute the
completed instructor demo checkpoint as a replacement starter.
