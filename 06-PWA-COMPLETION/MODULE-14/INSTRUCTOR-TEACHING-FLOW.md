---
---

# Module 14 Instructor Notes: Teaching Flow

**Course:** CPSI 22003 Web Development II  
**Module:** Final PWA Demonstration and Course Synthesis  
**Schedule:** Two 75-minute meetings  
**Shared instructor application:** Field Notes Tracker  
**Student work:** Each student demonstrates an individual final PWA

## Module purpose

Module 14 closes the course through working evidence. Students name the intended user and primary task, complete that task on the deployed application, explain selected decisions, state the exact resilience condition they verified, identify one limitation, and connect the project to transferable front-end practice.

A presentation does not substitute for a working PWA. A feature inventory does not substitute for task completion. The goal is a useful, accessible, deployed application that the student can explain accurately.

## Learning targets

Students can:

- demonstrate the deployed primary task without author coaching;
- identify one accessibility or responsive decision tied to that task;
- explain one native-platform or PWA implementation choice;
- state the exact verified controlled-offline condition and fallback;
- identify one credible limitation and realistic next step;
- connect repository, deployment, testing, and repair evidence to the final state;
- present a 175-to-225-word portfolio-ready explanation; and
- name transferable course practices for future development work.

## Instructor preparation

Before Meeting 1:

- verify that `14-final-demonstration-reference` is byte-identical to the approved Module 13 checkpoint;
- rehearse the Field Notes Tracker demonstration model without changing runtime code;
- publish the four-to-five-minute sequence and final checkoff criteria;
- prepare the timing and observation sheet for the expected enrollment;
- confirm that GitHub Pages and repository links can be opened in the teaching environment;
- ask students to open their Pages URL before their slot and avoid account logins during presentation time;
- prepare a local HTTP fallback only for a documented temporary Pages delay;
- keep a physical keyboard available when possible; and
- remind students to use fictional, non-sensitive data during demonstrations.

Before Meeting 2:

- identify remaining presenters and preserve the same time and evidence standard;
- bring forward unresolved Pages rechecks without weakening the deployed requirement;
- prepare the course synthesis and portfolio prompts; and
- decide how final missing evidence will be recorded without reopening feature work.

## Shared code and exposure map

| Item | Use | Exposure |
| --- | --- | --- |
| `13-targeted-refinement-reference` | Approved Module 13 ending state | Instructor-only |
| `14-final-demonstration-reference` | Byte-identical final demonstration copy | Instructor-only |
| Field Notes demonstration model | Instructor rehearsal and calibration | Instructor-only |
| Demonstration, link, portfolio, and synthesis cards | Support students' own projects | Student-facing |
| Timing and observation sheet | Scale consistent instructor notes | Instructor-only |

## Final demonstration sequence

Use the same order for every student:

1. Name the intended user and primary task.
2. Complete the task on the deployed application.
3. Identify one accessibility or responsive decision that supports the task.
4. Explain one native-platform or PWA implementation choice.
5. State or show the exact verified controlled-offline condition and fallback.
6. Identify one limitation and a realistic next step.

The task comes before DevTools, source code, or a technology list.

## Enrollment and timing model

Use a six-minute presentation unit: up to five minutes for the student and one minute for transition and concise instructor notation.

| Enrollment | Meeting 1 | Meeting 2 | Instructor action |
| --- | --- | --- | --- |
| 1-10 students | Complete all or most presentations | Finish any remaining work, then expand synthesis and portfolio translation | Do not add requirements because time remains. |
| 11-17 students | Up to 10 presentations | Up to 7 presentations, then synthesis and closure | Standard two-meeting model. |
| More than 17 students | Up to 10 presentations | Up to 7 presentations | Schedule overflow using the same sequence and time limit. Do not compress task evidence. |

# Meeting 1: Final PWA Demonstrations

## 0-8 minutes: Establish the summative standard

**Instructor framing**

- State that the live task and accurate explanation are the primary evidence.
- Review the six-step sequence and four-to-five-minute limit.
- Clarify that one limitation strengthens credibility when stated accurately.
- Remind students that slides are not required and cannot replace the application.
- Require presenters to begin on the current deployed URL.

**Use:** `FINAL-DEMONSTRATION-SEQUENCE.md`

**Hard boundaries**

- no new feature;
- no late framework or dependency;
- no broad visual redesign;
- no unverified offline or installation claim;
- no long code reading;
- no additional report or audit; and
- no supporting record unless it was genuinely used.

## 8-68 minutes: Individual final demonstrations

Use up to ten six-minute units. Each presenter:

1. identifies the intended user and successful task outcome;
2. completes the primary task on GitHub Pages;
3. points to one accessibility or responsive decision visible in that task;
4. explains one browser-native or PWA decision;
5. describes or shows the controlled-offline condition and fallback actually verified;
6. states one limitation and realistic next step; and
7. confirms the repository and Pages state when asked.

**Instructor questions, only when needed**

- “What did you verify?”
- “What helps a keyboard user complete that step?”
- “What had to happen before the offline check worked?”
- “Which request or feature can fail without blocking the task?”
- “Why did you keep that next step outside this project?”
- “Which commit is represented by the deployed page?”

**Use:** `INSTRUCTOR-TIMING-AND-OBSERVATION-SHEET.md`

**Observe**

- task clarity before feature count;
- usable labels, controls, focus, feedback, and reflow;
- accurate connection between implementation and user outcome;
- bounded and truthful resilience language;
- current deployment and repository evidence;
- explanation in the student's own words; and
- calm handling of a limitation.

**Temporary Pages delay**

A student may identify the current commit and demonstrate that exact state through local HTTP when Pages is temporarily delayed. Record the delay and require a live recheck. Do not treat the local preview as the final deployed requirement.

## 68-75 minutes: Capture evidence and preserve stability

Students who presented submit:

- current GitHub Pages URL;
- current repository URL;
- concise final `PROJECT_LOG.md` evidence;
- 175-to-225-word portfolio explanation; and
- only genuinely used conditional records.

Students presenting in Meeting 2 may fix only a presentation-critical mismatch. New features and broad refinements stop.

### Students must show before leaving Meeting 1

For completed presenters:

- successful deployed primary task;
- one task-tied accessibility or responsive decision;
- one native-platform or PWA decision;
- exact offline condition and fallback claim;
- one limitation and next step;
- matching final links or a documented temporary Pages delay; and
- final concise explanation and relevant evidence.

For remaining presenters:

- open current Pages and repository URLs;
- stable demonstration state;
- rehearsed six-step sequence; and
- no unresolved feature work.

# Meeting 2: Complete Demonstrations and Synthesize the Course

## 0-45 minutes: Remaining final demonstrations

Use up to seven six-minute units, preserving the same criteria and sequence. Do not reduce a presentation to a visual tour merely to fit another slot.

Keep feedback concise:

- name the strongest evidence;
- clarify one unsupported claim when necessary;
- record one credible next-step direction; and
- close the evaluation without reopening a repair cycle.

### Students must show before the presentation block ends

- the deployed task or documented Pages-delay procedure;
- current repository state;
- accurate task, accessibility, implementation, resilience, and limitation explanation; and
- ownership of submitted code and prose.

## 45-58 minutes: Course synthesis discussion

**Use:** `COURSE-SYNTHESIS-EXIT-PROMPT.md`

Build the synthesis backward from the final applications:

- a defined task guided scope;
- semantic responsive structure existed before richer behavior;
- progressive enhancement and browser-native APIs added useful interaction;
- state, data, errors, and network uncertainty became interface conditions;
- Git, Codespaces, GitHub Pages, and verification made work visible and repairable;
- the manifest and service worker added a deliberately bounded PWA capability;
- accessibility remained part of the primary task; and
- responsible AI use required explanation, verification, and ownership.

Ask students to identify one moment when testing changed their understanding of the project. Keep responses grounded in actual project evidence.

## 58-68 minutes: Portfolio translation workshop

**Use:** `PORTFOLIO-EXPLANATION-CHECK.md`

Students revise the 175-to-225-word explanation so it:

- leads with the user and task;
- identifies selected implementation rather than every technology;
- connects one accessibility or responsive decision to task completion;
- includes specific verification evidence;
- states one limitation accurately;
- avoids unsupported promotional claims; and
- includes live and repository links where the portfolio format permits.

Generated prose must be checked against the actual application and revised into the student's own explainable language.

## 68-75 minutes: Close the course and identify the next bridge

Connect the final work to later courses:

- server-side development can add secure persistent data and account workflows when a task genuinely needs them;
- DevSecOps can deepen testing, deployment, security, and operational practices;
- practicum work can add collaboration, requirements, stakeholders, and product context.

End with the transferable workflow:

> Define the task, build the smallest usable path, make it semantic and responsive, enhance carefully, deploy early, test real states, repair what evidence reveals, and explain what the result can and cannot do.

### Students must show before leaving Meeting 2

- final current Pages and repository URLs;
- completed four-to-five-minute demonstration;
- current concise project log;
- 175-to-225-word portfolio explanation;
- one transferable practice and one next development area; and
- only relevant supporting records.

## Accessibility integration

Accessibility is demonstrated inside the primary task:

- semantic landmarks, headings, labels, and native controls;
- logical keyboard completion and visible, unclipped focus;
- understandable empty, saved, unavailable, and offline states;
- responsive reflow and usable controls at narrow widths;
- no unexpected focus movement after state changes; and
- accurate limitation language as part of inclusive communication.

Do not turn the final demonstration into a generic compliance speech.

## Responsible AI integration

AI use remains optional.

- Final demonstration is an ownership check.
- Generated code or prose does not substitute for observed behavior.
- Students must explain adopted changes and the verification they performed.
- Generated test ideas must be distinguished from checks actually completed.
- The AI Methodology and Verification Statement is submitted only when AI materially contributed.
- Grade evidence, accuracy, and ownership rather than AI use itself.

## Documentation boundary

Expected:

- current Pages and repository URLs;
- stable final PWA;
- concise final `PROJECT_LOG.md`;
- 175-to-225-word portfolio explanation.

Conditional:

- ADR;
- Debugging and Repair Report;
- peer-review record;
- AI Methodology and Verification Statement.

Not required:

- slide deck;
- comprehensive report;
- new accessibility audit;
- new architecture document;
- final exam framework; or
- documentation created only to enlarge the submission.

## Module 14 ending state

The instructor demonstration ends at `14-final-demonstration-reference`, whose application files are byte-identical to approved Module 13. Final demonstration, observation, synthesis, and portfolio resources remain outside runtime source. After instructor approval, Batch 05 and the Field Notes Tracker delivery-kit arc may be marked complete and archived.
