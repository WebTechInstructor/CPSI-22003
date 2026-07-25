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
