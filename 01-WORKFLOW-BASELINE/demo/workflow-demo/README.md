---
---

# Workflow Demonstration and Checkpoints

## Purpose

This instructor-only demonstration uses a neutral Learning Lab context to teach
the same transferable techniques required by Module 01 without showing students
a completed version of their Workshop Check-In project.

## When to Use It

- **Meeting 1:** Checkpoint 01 for semantic structure and the smallest workflow loop.
- **Meeting 1:** Checkpoint 02 to show one meaningful mobile-first adjustment.
- **Meeting 2:** Checkpoint 03 for the character counter, in-page confirmation,
  keyboard check, console check, and no-JavaScript comparison.

## Checkpoint Sequence

### 01-semantic-baseline

Starting state: a complete semantic page and native form with minimal readable
CSS. The task works through a normal GET submission. JavaScript adds nothing yet.

Demonstrate:

1. landmark and heading inspection;
2. label/control relationships;
3. keyboard traversal and visible focus;
4. one small HTML or CSS edit;
5. `git status`, commit, push, and live-site verification.

### 02-responsive-layout

Starting state: Checkpoint 01 plus a media query that creates a two-column page
and a two-card row at wider widths.

Demonstrate:

1. narrow view first;
2. resizing through the breakpoint;
3. source order remaining unchanged;
4. why the media query is an enhancement rather than a separate layout.

### 03-enhanced-and-verified

Starting state: Checkpoint 02 plus a small JavaScript enhancement.

Demonstrate:

1. module script loading;
2. guarded DOM selections;
3. character count derived from `maxlength`;
4. why the counter is not an `aria-live` region;
5. submit interception and a polite confirmation;
6. console inspection;
7. JavaScript-disabled fallback through normal form submission.

This final checkpoint also serves as the completed instructor reference state.
It is instructor-only and should not be released as a student solution.

## Verification Steps

- Use Tab and Shift+Tab through the full task.
- Confirm the orange focus outline is visible.
- Test at approximately 375 CSS pixels and 1280 CSS pixels.
- Type into the question field and verify the count.
- Submit a selected session and verify the confirmation.
- Check the console for unexplained errors.
- Disable JavaScript or block the script and confirm normal form submission.

## GitHub Pages Considerations

All paths are relative and repository-subdirectory safe. The no-JavaScript form
uses `action="./"`. A live deployment still requires an instructor-owned GitHub
repository and Pages source configuration.

## Reset

Each checkpoint is a complete, independent snapshot. Copy the desired checkpoint
to a temporary teaching directory or reset the instructor demo repository to the
matching checkpoint commit before class.
