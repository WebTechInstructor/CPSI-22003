/*
  Checkpoint 03: restrained progressive enhancement
  -------------------------------------------------
  The normal HTML form remains the fallback. JavaScript adds a character count
  and an in-page confirmation only after the DOM elements are verified.
*/

const form = document.querySelector('#check-in-form');
const sessionSelect = document.querySelector('#session');
const questionField = document.querySelector('#question');
const questionCount = document.querySelector('#question-count');
const confirmation = document.querySelector('#confirmation');

if (questionField && questionCount) {
  const limit = questionField.maxLength;

  const updateCount = () => {
    questionCount.value = `${questionField.value.length} of ${limit} characters`;
  };

  // The counter is supplemental. It is not a live region, which avoids an
  // announcement on every keystroke for screen-reader users.
  questionCount.hidden = false;
  questionField.addEventListener('input', updateCount);
  updateCount();
}

if (form && sessionSelect && confirmation) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const selectedLabel = sessionSelect.options[sessionSelect.selectedIndex]?.text;
    if (!sessionSelect.value || !selectedLabel) {
      return;
    }

    confirmation.textContent = `Reservation recorded for ${selectedLabel}.`;
    confirmation.hidden = false;
  });
}
