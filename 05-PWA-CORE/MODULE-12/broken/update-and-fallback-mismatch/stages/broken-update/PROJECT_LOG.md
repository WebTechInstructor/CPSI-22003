---
---

# Field Notes Tracker Project Log

## Module 09 vertical slice

- Defined the user, primary task, successful outcome, and explicit exclusions.
- Built a semantic labeled form, meaningful empty state, and compact review list.
- Added one notes feature module with a small local state shape and one storage key.
- Added important-state toggling with visible text and `aria-pressed` derived from the same note state.
- Added one optional same-repository observation prompt that cannot block notes.
- Verified local HTTP loading, keyboard submission, reload persistence, narrow and wider layout, and console behavior.

## Module 10 manifest and installability foundation

- Added one valid linked `manifest.webmanifest`.
- Chose project-fit application names, standalone display mode, colors, start URL, and scope.
- Added 192 by 192 and 512 by 512 high-contrast PNG icons with no essential text.
- Used relative manifest, start, scope, and icon paths for repository-hosted GitHub Pages.
- Repeated the existing primary task after configuration changes.
- Verified manifest and icon requests through local HTTP.
- Deferred native browser manifest inspection, install-affordance observation, and authenticated GitHub Pages evidence to release checks.
- Next module boundary: add one reviewed service worker and bounded app-shell cache without changing the task.
- Deferred: service worker, cache, offline behavior, update strategy, background sync, push, and installation workaround.

## Module 11 service worker and offline app shell

- Registered one service worker only in a supported secure context.
- Added cache `field-notes-tracker-shell-v1` with an explicit reviewed app-shell list.
- Added install-time precaching and cleanup limited to obsolete `field-notes-tracker-shell-` cache versions.
- Limited fetch interception to reviewed same-origin app-shell requests.
- Kept optional `data/field-prompts.json` outside the shell so its failure cannot block the core task.
- Preserved the Module 10 manifest, icons, primary task, storage key, accessibility baseline, and repository-safe paths.
- Repeatable source and local HTTP checks passed.
- Manual release checks remain for native worker lifecycle, controlling-page status, physical keyboard, controlled offline task completion, authenticated GitHub Pages, and final deployed revision.
- Next module boundary: verify normal online, controlled offline, update, and optional-data failure states without adding a major feature.
- Deferred: runtime caching, third-party caching, offline first use, background sync, push, mutation queues, cross-device synchronization, and universal browser claims.
