---
---

# Reload, Restore, and Clear Verification

Use the same local or deployed URL for the complete cycle.

1. Clear the saved-services preference and reload.
2. Confirm the filter, service content, and primary actions work with no saved state.
3. Save one service with pointer input.
4. Confirm button text, `aria-pressed`, and the summary agree.
5. Save a second service using only the keyboard.
6. Reload and confirm both controls and the summary restore correctly.
7. Remove one saved service and confirm the count changes.
8. Clear all saved services and confirm the default state returns.
9. Place malformed JSON in the one storage key, reload, and confirm safe recovery.
10. Confirm the console contains no unexplained errors.

For GitHub Pages, repeat save, reload, and clear on the repository-subpath URL. Browser storage is origin-specific, so local and deployed preferences do not share the same stored value.
