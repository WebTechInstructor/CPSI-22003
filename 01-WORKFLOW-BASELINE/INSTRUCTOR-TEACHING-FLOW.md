---
---
# Module 01: Workflow Baseline

## Instructor Delivery Overview

### Module purpose

Module 01 establishes the operating loop students will use throughout the
course: build a small change, inspect it, verify it, document the result briefly,
commit and push it, and confirm the deployed version. This is a calibration
module, not an attempt to teach the entire native web platform in one week.

### Connection to the course arc

The module creates the workflow and evidence habits required for every later
accessibility, responsive, JavaScript, network, and PWA task. Module 02 will ask
students to refactor an existing interface for accessibility, so Module 01 should
end with students already expecting to use semantic structure, keyboard checks,
console evidence, commits, and deployed verification.

### Student-facing Blackboard relationship

The existing Blackboard pages define the Workshop Check-In brief, required file
structure, submission evidence, verification checks, and technical note. Use the
Blackboard content to communicate requirements. Use this delivery kit to manage
class time, demonstrations, circulation, and stopping points. Do not duplicate
the full student instructions during class.

### Assignment, milestone, and checkoff relationship

Use the existing Module 01 Workflow Baseline submission and shared weekly
checkoff structure. The in-class Meeting 1 exit check is an ungraded support
check, not a new assignment. Do not add a point value, rubric, Gradebook item, or
separate reflection.

### Primary instructor priorities

1. Remove GitHub, Codespaces, and deployment blockers early.
2. Keep the technical surface small enough that workflow evidence is visible.
3. Model semantic HTML, native controls, visible focus, and mobile-first thinking
   as ordinary development practice.
4. Protect student build and verification time.
5. Ask for evidence rather than accepting “it works on my screen.”
6. Identify students who cannot yet explain adopted JavaScript or Git actions.

### Scope guardrails

- Do not introduce PWA architecture, service workers, test frameworks, bundlers,
  deep JavaScript modules, or performance tooling.
- Do not require an ADR, Debugging and Repair Report, or AI statement unless the
  approved conditional use criteria are actually triggered.
- Treat `PROJECT_LOG.md` as five concise operational bullets.
- Do not let students expand the Workshop Check-In into authentication, stored
  data, calendars, email, or a visual-design showcase.
- A normal form submission is enough for the no-JavaScript baseline. No backend
  or persistent storage is required.

### Expected end-of-module student state

Each student has an accessible, responsive, task-focused page; one small
JavaScript enhancement; meaningful commits; a working GitHub Pages URL; one
concise project-log entry; and the ability to state one technical choice and one
verification result in plain language.

## Instructor Preparation

### Files and links to open

- Existing Blackboard Module 01 Overview, Meeting 1, Meeting 2, assignment, and
  checkoff pages.
- `starter/workshop-check-in-starter/`.
- `demo/workflow-demo/checkpoints/01-semantic-baseline/`.
- `demo/workflow-demo/checkpoints/02-responsive-layout/`.
- `demo/workflow-demo/checkpoints/03-enhanced-and-verified/`.
- `broken/keyboard-focus-diagnostic/`.
- `instructor-resources/GITHUB-PAGES-DEPLOYMENT-CHECK.md`.
- `instructor-resources/PARTNER-VERIFICATION-CARD.md`.

### Repository and demonstration setup

Create or reset one instructor-owned demonstration repository using the neutral
Learning Lab example. Prepare checkpoint commits or branches matching the three
included snapshots. Keep the student starter in a separate template or release
location so an instructor reference file cannot be pushed into the student
starter accidentally.

### Browser and developer-tool setup

- Open the demo locally through a simple server.
- Open DevTools to Elements, Console, and responsive/device mode.
- Prepare a narrow view near 375 CSS pixels and a wider view near 1280 pixels.
- Confirm keyboard focus is easy to see on the classroom display.
- Know where the browser’s JavaScript-disable control is, or be ready to block
  `js/main.js` in DevTools.

### Local and deployed examples

- Local versions of all demo and diagnostic assets are required.
- A live GitHub Pages version of the final instructor demo is strongly
  recommended because deployment behavior is part of the lesson.
- The student starter itself does not need a public instructor deployment.

### Accessibility checks to prepare

- Keyboard traversal through select, textarea, and submit button.
- Visible `:focus-visible` treatment.
- Quick landmark/heading/label inspection.
- No-JavaScript form submission.
- Native-button repair in the diagnostic example.

### Likely technical risks

- Student cannot access GitHub or Codespaces.
- Pages source or branch differs from the expected institutional process.
- Live site is stale because changes were not committed and pushed.
- Filename case works locally but fails on GitHub Pages.
- Students open files with `file://` and misinterpret module or path behavior.
- Students over-scope the interface or replace the starter wholesale.

### Pre-class readiness checklist

- [ ] Student starter is published and opens without console errors.
- [ ] Instructor demo repo is reset to checkpoint 01.
- [ ] Checkpoints 02 and 03 are reachable without searching during class.
- [ ] Diagnostic example is reset to its broken state.
- [ ] Local server and live demo URL both work.
- [ ] GitHub Pages source instructions match the current course workflow.
- [ ] Narrow and wide responsive views are prepared.
- [ ] Blackboard exit-check location is open.
- [ ] A temporary local-editor path is ready for account-access exceptions.

## Student Starting Point

Before Meeting 1, students should have reviewed the Module 01 overview and the
Workshop Check-In brief. Ideally they have a GitHub account and can authenticate,
but the class should not assume that every Codespaces or Pages step has already
worked.

Verify quickly:

- students can locate the starter files and Blackboard instructions;
- students know which GitHub account they will use;
- students understand that the page does not need a backend;
- students can identify the primary task: choose a session, optionally add a
  note, and submit;
- access issues are separated from evidence of technical ability.

## Meeting 1 Learning Target

By the end of Meeting 1, each student can open the starter in a working
environment, make and preview a meaningful structural or style change, create at
least one understandable commit, push it to an accessible repository, and state
the next small task. Deployment may still be in progress, but the repository
workflow must be functioning.

## Meeting 1 Teaching Flow

| Time | Instructional purpose | Instructor action | Student action | Asset | Likely difficulty / instructor watch | Observable progress and transition |
| --- | --- | --- | --- | --- | --- | --- |
| 0–8 min | Establish the course operating model | Frame the repeated loop: build, inspect, verify, document briefly, deploy. Explain that final code alone is not the full evidence. Keep AI framing to ownership and verification, not policy detail. | Open Blackboard and identify the Module 01 task and evidence. | Blackboard pages; Module README | Students expect a lecture or a showcase project. | Students can name the week’s primary task and the live-deployment expectation. Transition: show the constrained brief. |
| 8–15 min | Calibrate scope and success | Walk through only the nonnegotiables: semantic page, labeled controls, one responsive change, one enhancement, commits, deployment, concise evidence. Show the final instructor example for no more than 60 seconds and state that it is not a design target. | Mark the required evidence and identify one feature they will not add. | Demo checkpoint 03, briefly | Students fixate on appearance or propose storage/login. | Students can describe the smallest complete version. Transition: demonstrate the workflow loop on neutral code. |
| 15–32 min | Demonstrate the smallest viable Git/GitHub/Pages loop | From demo checkpoint 01, inspect files, make one small heading or spacing change, preview, run `git status`, stage, commit with a meaningful message, push, inspect Pages status, and compare the live result. Narrate why each step exists. | Follow in their own repo only when directed; otherwise record the command sequence and evidence points. | Demo checkpoint 01; deployment check card | Students copy commands without connecting local, repository, and live states. | Students can distinguish saved, committed, pushed, and deployed. Transition: return to the page structure they will build from. |
| 32–47 min | Model semantic and responsive reasoning without completing student work | Inspect landmarks, headings, labels, and native controls in checkpoint 01. Use keyboard navigation. Switch to checkpoint 02 and resize across the breakpoint. Ask what changed visually and what did not change in source order. | Identify the primary control, keyboard path, and one meaningful responsive improvement for their starter. | Demo checkpoints 01 and 02 | Students treat the media query as a desktop redesign or want to reorder DOM content. | Students can explain why the narrow state works first and why source order stays logical. Transition: students open and adapt the starter. |
| 47–70 min | Protect substantial hands-on setup and first implementation | Release the starter. Circulate in priority order: access/environment, repository state, file paths, then HTML/CSS decisions. Require one coherent change and one commit before polishing. | Create/open repo, run starter through a local server, inspect structure, make one meaningful HTML/CSS change, commit, and push. Begin Pages setup when ready. | Student starter | Account blockers, `file://` preview, copy-paste replacement, over-scoping, vague commit messages. | Evidence: local URL, repository URL, `git status`, one meaningful commit, visible change. Transition: collect the support-focused exit check. |
| 70–75 min | Establish a realistic stopping point | Ask students to stop adding features. Direct them to the existing exit check. Preview that Meeting 2 begins with diagnosis and ends with verified deployment. | Submit repository URL, Codespaces status, one unclear step, and next concrete task. | Meeting 1 exit-check card | Students try to finish the entire assignment or submit a reflection. | Instructor has blocker data; students leave with one next action. |

**Meeting 1 total: 75 minutes.** Approximately 23 minutes are protected
independent workshop time, with an additional 15 minutes of guided inspection
and responsive reasoning.

## Meeting 1 Demonstration Sequence

### Starting state

Use demo checkpoint 01 in an instructor-owned repository. The page is semantic,
keyboard usable, and minimally styled. JavaScript adds no feature. The repository
should have a clean working tree before the demonstration.

### Concepts to narrate

- A repository records working decisions throughout development.
- Saved, committed, pushed, built, and deployed are different states.
- Semantic HTML and native controls create useful behavior before JavaScript.
- Mobile-first means the narrow state is complete, not unfinished.
- Verification is evidence gathered in the browser, not confidence.

### Code and browser actions

1. Open `index.html`, `css/styles.css`, and the local preview.
2. Identify header, main, sections, form labels, and native controls.
3. Change one visible but small detail, such as the introductory sentence or
   card spacing.
4. Refresh and verify the intended change.
5. Run:

   ```bash
   git status
   git add index.html css/styles.css
   git commit -m "Clarify support session layout"
   git push
   ```

6. Open the GitHub repository and point to the new commit.
7. Open Pages deployment status and then the live URL.
8. Use a private/incognito window to confirm the public result.
9. Switch to checkpoint 02 and resize from narrow to wide.
10. Inspect that the HTML source order did not change.

### Demonstration checkpoints

- **Checkpoint A:** local change is visible.
- **Checkpoint B:** `git status` is clean after the commit.
- **Checkpoint C:** the commit appears on GitHub.
- **Checkpoint D:** the live URL shows the same visible change.
- **Checkpoint E:** narrow and wider layouts remain usable.

### Accessibility considerations

Tab through controls before discussing CSS. Point out the visible focus outline
and the connection between labels and controls. Do not introduce ARIA as a
replacement for native structure. At the wider breakpoint, verify that visual
placement has not made keyboard or reading order confusing.

### Verification steps

- Keyboard traversal.
- Narrow and wide resize.
- Console check for unexplained errors.
- Repository commit check.
- Live-page comparison.

### Intended stopping point

Stop after one complete workflow loop and one responsive comparison. Do not live
code the character counter in Meeting 1.

### Ownership of code states

| State | Ownership |
| --- | --- |
| Student starter files | Instructor provides to students. |
| Small change during workflow demo | Instructor creates live. |
| Student responsive decision and project adaptation | Students complete independently. |
| Demo checkpoints 02 and 03 | Instructor-only references. |

## Meeting 1 Workshop and Circulation Guide

### Student task

Open the Workshop Check-In starter in a repository, run it through a local
server, inspect the existing semantic baseline, make one meaningful structural
or style change, commit it, push it, and begin Pages setup. Students may sketch
their responsive change but should not begin an ambitious enhancement.

### Circulation priorities

1. GitHub authentication and Codespaces/local-server access.
2. Repository visibility and correct starter files.
3. Local preview and relative paths.
4. Meaningful first change and commit.
5. Scope and semantic decisions.
6. Visual polish only after the above evidence exists.

### High-value questions

- “Show me which version is local, which is on GitHub, and which is live.”
- “What user task does this element support?”
- “What is the smallest change represented by this commit?”
- “How will a keyboard user reach and activate the primary control?”
- “What will remain usable before JavaScript runs?”
- “Which idea are you intentionally not building this week?”

### Common problems and productive responses

- **Codespaces will not open:** confirm account/access, then provide the temporary
  local path without treating the access problem as technical failure.
- **Student opened `index.html` directly:** start a simple server and compare the
  URL/protocol.
- **All files replaced by generated code:** return to the starter, identify one
  adopted change, and require the student to explain it before continuing.
- **Commit message says “update”:** ask the student to state the user-visible or
  structural change in one sentence, then use that sentence.
- **Complex layout begins:** return to narrow width and the primary task.

### Signs of over-scoping

- adding authentication, email, stored data, calendars, filtering, or multiple pages;
- spending class time on logos, image generation, animation, or a design system;
- replacing the native form with a JavaScript-only interface;
- creating multiple enhancements before one is verified.

### Evidence before leaving

- local project opens through a server;
- repository URL is accessible;
- at least one meaningful commit exists;
- student can show one file change and explain it;
- next concrete task is small and specific.

## Meeting 1 Closing Check

Students should have:

- a functioning environment and repository;
- the starter present with no unexplained console errors;
- one meaningful change committed and pushed;
- Pages configured or a clearly identified Pages blocker;
- a specific next task.

`PROJECT_LOG.md` may contain the goal and completed-work bullets, but the final
technical choice and verification result can wait until Meeting 2.

Students should **not** have completed a backend, persistent storage, formal ADR,
full accessibility audit, elaborate visual redesign, or multiple enhancements.

Between meetings, students complete the semantic/responsive baseline, make at
least one additional coherent commit, and attempt the live deployment.

## Between-Meetings Instructor Notes

### Expected student work

- Finish one meaningful wider-screen adjustment.
- Confirm labels, headings, and native controls remain intact.
- Push current work and attempt GitHub Pages deployment.
- Identify one small JavaScript enhancement to implement in Meeting 2.

### Instructor monitoring

Review exit-check responses and sort support into three groups:

1. account/environment blockers;
2. repository/commit/deployment confusion;
3. implementation or scope questions.

Do not pre-grade unfinished code. Use the information to choose two or three
anonymous workflow issues for the Meeting 2 opening.

### Likely unfinished states

- local work exists but is not pushed;
- Pages is configured but build is pending;
- narrow layout works but wider change is incomplete;
- student has selected an enhancement but not implemented it;
- student has overbuilt visual styling and lacks workflow evidence.

### Ready state for Meeting 2

Students should arrive with a repository URL, a local runnable project, a usable
semantic baseline, and either a working Pages URL or exact evidence of the
blocker.

## Meeting 2 Learning Target

By the end of Meeting 2, students can add and explain one restrained JavaScript
enhancement, verify keyboard and responsive behavior, inspect the console, prove
that the live site matches the latest pushed work, and prepare the existing
Module 01 submission/checkoff evidence.

## Meeting 2 Teaching Flow

| Time | Instructional purpose | Instructor action | Student action | Asset | Likely difficulty / instructor watch | Observable progress and transition |
| --- | --- | --- | --- | --- | --- | --- |
| 0–10 min | Reconnect through observable diagnosis | Summarize two or three exit-check patterns. Run the keyboard/focus diagnostic: mouse success, keyboard failure, native-button repair, retest. Ask what evidence proves the repair. | Test with mouse and keyboard; state the exact failure and repair evidence. | Broken keyboard/focus diagnostic | Students suggest custom key handlers or judge only by appearance. | Students identify native semantics and visible focus as testable behavior. Transition: apply the same evidence mindset to JavaScript enhancement. |
| 10–24 min | Demonstrate restrained progressive enhancement | Begin with demo checkpoint 02. Add or reveal the checkpoint 03 character counter and submit confirmation. Narrate guarded selectors, deriving the limit from HTML, avoiding live announcements on every keystroke, and preserving normal form submission. Introduce one temporary selector typo, read the console, and repair it. | Predict the next DOM state, identify the event and visible result, and record the verification sequence. | Demo checkpoints 02 and 03 | Students copy code without tracing event → selection → update; unnecessary ARIA; JS-only task. | Enhancement works, console is clean, keyboard path works, no-JS fallback is visible. Transition: students implement one enhancement. |
| 24–54 min | Complete, test, and repair student baseline | Circulate by triage order. Require students to reproduce a problem before intervention and to commit after a coherent repair. Redirect oversized features to a counter or selected-session confirmation. | Implement one enhancement, test it, repair errors, finish responsive state, commit, push, and update Pages. | Student starter and own repo | Wrong selector, repeated constants, script path/case, missing push, enhancement replaces basic task. | Working enhancement, clean console, updated commit, and live deployment evidence. Transition: partner verification. |
| 54–64 min | Gather independent verification evidence | Explain the five-to-eight-minute partner card. Keep it task-focused, not a critique of aesthetics. | In pairs, owner drives; partner checks keyboard, focus, widths, console, and live URL. Record one pass and one repair. | Partner Verification Card | Partner “reviews” by reading code only; owner explains rather than demonstrates. | Each student has observable pass/fail evidence and a repair target. Transition: document only what matters. |
| 64–72 min | Prepare concise documentation and submission evidence | Model a five-bullet `PROJECT_LOG.md` entry and a 75–100 word technical/verification note. Clarify conditional AI statement use. | Complete log, note, URLs, and any final repair. | Starter project log; Blackboard submission | Students write an essay, fabricate AI use, or claim testing without naming evidence. | Submission evidence is concise, specific, and linked to the live project. Transition: stop feature work. |
| 72–75 min | Close the baseline and connect forward | Restate the complete workflow loop and preview Module 02 accessibility refactor. Name one habit that carries forward: keyboard evidence before visual polish. | Confirm remaining submission action and stop adding features. | Blackboard Next Steps page | Students continue polishing instead of submitting/verifying. | Students know the exact submission state and the next module connection. |

**Meeting 2 total: 75 minutes.** Thirty minutes are protected for independent
implementation and repair, followed by ten minutes of partner verification.

## Meeting 2 Demonstration or Repair Sequence

### Part 1: Keyboard and focus repair

1. Open the diagnostic example.
2. Click Save RSVP with the mouse and observe success.
3. Tab to the control. Observe missing focus indication.
4. Press Enter and Space. Observe no activation.
5. Replace the `div` with a native `button type="button"`.
6. Remove `tabindex="0"`.
7. replace the focus-removal rule with:

   ```css
   .save-control:focus-visible {
     outline: 3px solid #b54708;
     outline-offset: 3px;
   }
   ```

8. Repeat the keyboard test and state the evidence of repair.

**Stop point:** Do not teach a custom keyboard-control implementation. The lesson
is to prefer the native element.

### Part 2: Progressive-enhancement demonstration

1. Open checkpoint 02 and verify the normal form submission.
2. Select the form, session select, question field, counter, and confirmation.
3. Guard the character-counter setup so missing elements do not crash the page.
4. Read `questionField.maxLength` rather than repeating the limit.
5. Reveal and update the counter on `input`.
6. Explain that the changing counter is supplemental and therefore is not an
   `aria-live` region.
7. Intercept form submission only in the enhanced path.
8. Use the selected option’s visible text in a concise confirmation.
9. Keep the confirmation as a polite status update.
10. Temporarily mistype one selector, reproduce the failure, read the console,
    correct the selector, and retest.
11. Disable or block JavaScript and submit the normal form again.
12. Push, wait for Pages, and compare the live version.

### Checkpoints

- Counter begins at zero and reflects typing.
- No console error occurs during input or submit.
- Confirmation names the selected session.
- Keyboard completion remains intact.
- Without JavaScript, the browser performs a normal GET submission.
- Live site matches the latest pushed commit.

## Meeting 2 Workshop and Circulation Guide

### Workshop task

Students finish one responsive change and implement one small enhancement. They
then verify keyboard operation, focus, narrow/wide behavior, console state, and
the live Pages URL before completing concise documentation.

### Instructor triage order

1. No runnable project or inaccessible repository.
2. No working primary task or keyboard blocker.
3. JavaScript console error or broken path.
4. Deployment mismatch.
5. Responsive overflow or source-order concern.
6. Documentation and scope.
7. Cosmetic questions.

### Evidence-based questions

- “Reproduce the failure from a clean page load.”
- “Which event starts this behavior?”
- “Which element does this selector return?”
- “What user-visible state changes?”
- “Show the console before and after the repair.”
- “What happens when the script does not load?”
- “Which commit contains the repaired behavior?”
- “How do you know the live site contains that commit?”

### Appropriate interventions

- Ask the student to isolate one selector/event/update path.
- Have the student read the exact console error aloud and locate the referenced line.
- Reduce the feature to a counter or confirmation.
- Restore the native form path before repairing JavaScript.
- Ask for one coherent repair commit.
- Use the deployment check card rather than repeatedly refreshing without evidence.

### What not to solve for the student

- Do not write the complete enhancement while the student watches.
- Do not redesign the layout or select their breakpoint for them.
- Do not invent a complex feature to make the work look more advanced.
- Do not accept a generated dependency or framework as a shortcut.
- Do not turn the project log into a compliance essay.

### Ready-to-continue signs

- student can trace event → DOM selection → visible update;
- keyboard and console checks are demonstrated, not asserted;
- local, repository, and live versions are distinguishable;
- one repair is represented by a meaningful commit;
- enhancement can be removed without destroying the basic task.

## Checkoff or Assignment Guidance

### Status

- **Type:** formative, low-stakes calibration milestone.
- **Shared weekly checkoff:** applies through the existing Module 01 structure.
- **Formal Blackboard submission:** use the existing Workflow Baseline submission;
  create no new item.

### Students show or submit

- GitHub repository URL;
- GitHub Pages URL;
- current `PROJECT_LOG.md`;
- 75–100 word technical and verification note;
- conditional AI Methodology and Verification Statement only when material AI
  use occurred.

### Instructor evidence to inspect

- repository opens and commits show meaningful progress;
- live URL works and matches current repository work;
- semantic landmarks, headings, labels, and native controls;
- visible focus and keyboard completion;
- one meaningful responsive adjustment;
- small enhancement with no unexplained console errors;
- basic task remains usable without the enhancement;
- concise documentation identifies a choice and actual verification evidence.

### Complete / Revise / Missing distinction

| Status | Evidence |
| --- | --- |
| **Complete** | All required URLs and documentation are present; primary task works; keyboard/focus and narrow/wide behavior are usable; enhancement works without unexplained console errors; live version matches current work. |
| **Revise** | Inspectable work and most evidence are present, but one or two bounded repairs remain, such as stale deployment, missing visible focus, minor responsive overflow, console error in the enhancement, or incomplete technical evidence. State the highest-priority repair and what evidence will close it. |
| **Missing** | Required work cannot be meaningfully inspected because repository/live URLs are absent or inaccessible, the primary task is not present, or documentation/evidence is too incomplete to determine the baseline. Access problems should first be separated from student performance. |

Use the approved feedback pattern: one retained strength, one highest-priority
improvement, and one next-step question. Do not create a new rubric narrative.

## Accessibility Emphasis

Accessibility is part of the primary task, not a detached audit.

- Landmarks and headings make the session information understandable.
- Programmatic labels let users identify the select and textarea.
- Native controls provide keyboard interaction without custom key handling.
- Visible focus lets a keyboard user track location.
- Source order remains logical when the wider layout changes visually.
- The character counter is supplemental and should not announce every keystroke.
- The enhanced confirmation is concise and understandable without color alone.
- The form’s basic submission path remains available when JavaScript is absent.

The expected check is intentionally basic: keyboard, focus, structure, narrow and
wide widths, and understandable feedback. Do not introduce a full WCAG audit.

## Responsible AI Guidance

AI use is optional and is neither rewarded nor penalized.

- Students own every adopted line and must be able to trace the behavior.
- Useful context includes the actual file, task constraints, native-platform
  requirement, browser evidence, and accessibility expectation.
- Do not paste secrets, private data, tokens, unpublished student information, or
  institutional credentials into an AI tool.
- Reject suggestions that add frameworks, packages, build tools, backends, or
  authentication to this small static task.
- Verify generated selectors, paths, filenames, `type="module"`, event behavior,
  keyboard operation, and the deployed URL independently in the browser.
- If AI materially shaped submitted code or reasoning, complete the approved
  conditional AI Methodology and Verification Statement and link it from the
  project log. Do not manufacture a statement for incidental or unused output.

Useful instructor ownership check:

> “Show me the event, the element selected, the visible result, and the browser
> evidence that convinced you to keep this code.”

## Common Student Struggles and Instructor Responses

| Observed struggle | Likely cause | Evidence to inspect | Productive instructor response | Ready to continue when… |
| --- | --- | --- | --- | --- |
| Codespaces or GitHub setup blocks progress | Account, authentication, access, or service issue | Exact error, account state, repository URL | Resolve access or provide temporary local path; record blocker separately from technical performance | Student can run and edit the starter somewhere reliable |
| GitHub treated as final upload | Student does not distinguish working states | Commit history, `git status`, push state | Require one coherent in-class commit and ask what it contains | Student can explain saved vs committed vs pushed |
| Local page works but Pages fails | Absolute path, case mismatch, wrong source, or unpushed work | Network/console, repository filenames, build status | Compare exact paths and visible commit; use deployment check card | Live URL loads CSS/JS and shows latest change |
| Layout becomes visually complex | Showcase mindset or unclear scope | CSS size, added sections/features, missing primary task | Return to the brief and narrow viewport; remove one nonessential feature | Primary task is complete before polish |
| JavaScript replaces HTML behavior | Enhancement-first thinking | Form action, submit behavior with script blocked | Restore normal form path, then add one optional enhancement | Basic task remains usable without script |
| Counter or confirmation throws an error | Wrong selector, timing, or unchecked null | Console line, selector, matching ID | Reproduce, inspect returned element, guard setup, retest | Clean console and visible expected update |
| Focus is missing | CSS reset or appearance-only testing | Keyboard path and focus rules | Use keyboard together; restore visible `:focus-visible` treatment | Student can point to focus throughout task |
| Clickable `div` used as control | Copy/paste habit or misunderstanding of semantics | HTML element, keyboard activation | Replace with native button; do not add custom key handlers | Enter/Space work through built-in behavior |
| Student cannot explain generated code | Output adopted without ownership | Event listener, selector, user-visible result | Trace one small path or rebuild a smaller feature | Student can explain and modify the feature |
| Project log becomes an essay | Documentation purpose unclear | Length and specificity | Reduce to goal, completed work, choice, check, next step | Five focused bullets contain real evidence |

## End-of-Module Instructor Verification

- [ ] Primary Workshop Check-In task is complete and understandable.
- [ ] Header, main, footer, headings, labels, and native controls are present.
- [ ] Keyboard operation and visible focus are demonstrated.
- [ ] Narrow and wider layouts remain usable without confusing source order.
- [ ] One restrained JavaScript enhancement works.
- [ ] Basic task remains usable without JavaScript.
- [ ] Browser console has no unexplained errors during the enhanced interaction.
- [ ] Repository is accessible and commits show meaningful progress.
- [ ] GitHub Pages URL works and reflects the latest pushed state.
- [ ] `PROJECT_LOG.md` is concise and includes a real verification result.
- [ ] Technical/verification note identifies one choice and one check.
- [ ] Conditional AI statement appears only when applicable.
- [ ] Existing checkoff/assignment evidence is ready without a new Gradebook item.
- [ ] Student can connect this workflow to Module 02 accessibility refactoring.

## Instructor Reflection Notes

Optional, keep to four short lines after the module:

- **Took longer than expected:**
- **Demonstration to adjust:**
- **Common misconception:**
- **Resource to revise before next offering:**
