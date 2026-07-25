/*
  Module 01 starter script
  ------------------------
  JavaScript should improve a page that is already understandable and usable.
  The form still submits with a normal GET request when this script is absent.
*/

const noteField = document.querySelector('#preparation-note');
const noteCount = document.querySelector('#note-count');
const form = document.querySelector('#check-in-form');
const sessionSelect = document.querySelector('#session');
const confirmation = document.querySelector('#confirmation');

/*
  TODO: Implement one small enhancement.

  Recommended option A:
  - reveal noteCount only when JavaScript runs;
  - update it as the note changes;
  - use noteField.maxLength rather than repeating 240 in the logic.

  Recommended option B:
  - intercept the submit event;
  - show a concise confirmation using the selected option text;
  - preserve a normal HTML form submission when JavaScript is unavailable.

  Keep the feature small enough to explain and verify in the browser.
*/

// These references are intentionally retained so students can start from a
// clear DOM-selection scaffold without receiving the completed enhancement.
void noteField;
void noteCount;
void form;
void sessionSelect;
void confirmation;
