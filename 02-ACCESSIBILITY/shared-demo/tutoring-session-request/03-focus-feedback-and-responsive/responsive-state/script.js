const subjectCards = document.querySelectorAll('.subject-card');
const requestForm = document.querySelector('#request-form');
const requestStatus = document.querySelector('#request-status');

let selectedSubject = '';

// Preserve the supplied selection behavior during Module 02 observation.
subjectCards.forEach((card) => {
  card.addEventListener('click', () => {
    subjectCards.forEach((item) => item.classList.remove('selected'));
    card.classList.add('selected');
    selectedSubject = card.dataset.subject;
  });
});

requestForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const preferredTime = document.querySelector('#preferred-time').value;
  const studentEmailInput = document.querySelector('#student-email');
  const studentEmail = studentEmailInput.value.trim();
  const isComplete = Boolean(selectedSubject && preferredTime && studentEmail && studentEmailInput.validity.valid);

  // This local simulation updates the current visual status state without sending data.
  requestStatus.dataset.state = isComplete ? 'complete' : 'incomplete';
});
