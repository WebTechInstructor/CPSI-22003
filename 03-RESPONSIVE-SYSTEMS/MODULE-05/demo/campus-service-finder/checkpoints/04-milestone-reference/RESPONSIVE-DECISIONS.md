---
---

# Responsive Decision Explanation: Instructor Example

I used an auto-fit Grid with a protected flexible minimum because the number of useful columns depends on the service-card content, not a named device. The cards return to one column before their text or actions become cramped, and I verified the pattern at narrow, medium, and wide widths. I also placed the introduction and category navigation side by side only after the content had enough room. The DOM order stays unchanged, so reading and keyboard order remain sensible when the page returns to one column. I checked both decisions for overflow, readable measure, visible focus, and reflow at increased zoom.
