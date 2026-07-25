---
---

# Project Log: Instructor Evidence Example

This file models evidence density for instructor calibration. Students should write about their own decisions and results.

## July 23, 2026

**Change or decision:** Kept the service cards in an auto-fit Grid and protected the flexible minimum with `min(100%, 18rem)` rather than adding another breakpoint.  
**Why it supports the task:** Cards remain readable and actions stay discoverable as available space changes.  
**What I checked:** Browse-understand-act at narrow, medium, and wide widths; keyboard order; visible focus; and horizontal overflow.  
**Result or next step:** No task-blocking overflow was found. Long content now wraps without widening a card.

## July 23, 2026

**Change or decision:** Kept the introduction and category navigation in source order and allowed them to share a row only when the content had sufficient space.  
**Why it supports the task:** The narrow reading order remains coherent while the wider layout uses space more efficiently.  
**What I checked:** 360px, 768px, 1280px, and a true 200% zoom check in the classroom browser.  
**Result or next step:** The layout returned to a readable single-column composition during reflow.

## July 23, 2026

**Change or decision:** Stored only an array of existing service IDs under one browser-storage key and rendered every save control and the summary from that array.  
**Why it supports the task:** The state remains small, non-sensitive, and independent from the existing service-card content.  
**What I checked:** Save, second save, remove, reload, restore, clear, malformed JSON, duplicate IDs, unknown IDs, keyboard activation, and the unavailable-storage fallback.  
**Result or next step:** The saved-services cycle is complete. The page remains useful if storage cannot be used and is ready for an optional Module 08 data enhancement.

## Module 08: Resilient Data Enhancement

- Added one optional local JSON request at `data/availability.json`.
- Matched public availability updates to existing cards by stable service ID.
- Verified loading, update, no-update, malformed-data, and request-failure interface states while preserving static service content and actions.
- Kept technical error details in the console and used concise user-facing fallback language.
- Stopped before caching, service workers, manifests, or other PWA behavior.

