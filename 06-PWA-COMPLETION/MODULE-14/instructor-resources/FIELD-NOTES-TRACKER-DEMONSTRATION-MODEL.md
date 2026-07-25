---
---

# Field Notes Tracker Final Demonstration Model

**Exposure:** Instructor-only  
**Target time:** About four minutes

## 0:00-0:25 - User and task

“The Field Notes Tracker supports a person making a short observation during a field visit. The primary task is to record and review a non-sensitive note so an important detail remains available later in the visit.”

## 0:25-1:25 - Complete the task

1. Enter a short fictional observation.
2. Mark it important when appropriate.
3. Save it.
4. Point to the saved-state message.
5. Review the new note.
6. Toggle its important state once.

Do not open DevTools before completing the task.

## 1:25-2:05 - Accessibility or responsive decision

“The form uses a native labeled textarea, checkbox, and button in logical source order. Status messages explain what changed, and focus returns to the relevant control after saving or changing important state. The layout also reflows without changing task order at a narrow width.”

Show one visible example rather than listing every accessibility feature.

## 2:05-2:50 - Native-platform and PWA decision

“The application uses small JavaScript modules, one origin-scoped local-storage key, a relative-path manifest, and a service worker with one reviewed app-shell cache. Optional prompt data stays outside the shell so its failure does not block the note task.”

The active cache is `field-notes-tracker-shell-v3`. Do not imply that the version number itself proves an update worked.

## 2:50-3:35 - Exact resilience condition and fallback

“After a successful online visit, worker installation, and a reload that gives the worker control, the previously loaded application shell and local note task are intended to remain available during a controlled offline check. The optional prompt may not refresh. When it is unavailable, the page says that notes can still be recorded and reviewed.”

Show the controlled offline state only when the setup and browser environment have actually been verified. Otherwise describe the verified condition and point to the recorded evidence.

## 3:35-4:00 - Limitation and next step

“This project does not support offline first use, cross-device synchronization, external-data caching, or universal browser behavior. A realistic later step would be secure server-backed synchronization, but that would require a different architecture and privacy review.”

## Stop boundary

Do not add code for the demonstration. Improve timing, evidence selection, and explanation instead.
