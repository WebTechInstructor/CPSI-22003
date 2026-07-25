const subjectCards = document.querySelectorAll('.subject-card');
const requestForm = document.querySelector('#request-form');
const requestStatus = document.querySelector('#request-status');
const statusMessage = document.querySelector('#status-message');

let selectedSubject = '';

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

  requestStatus.dataset.state = isComplete ? 'complete' : 'incomplete';
  statusMessage.textContent = isComplete
    ? 'Request ready. Check your school email for follow-up.'
    : 'Request not ready. Choose a subject, preferred time, and valid school email.';
});
