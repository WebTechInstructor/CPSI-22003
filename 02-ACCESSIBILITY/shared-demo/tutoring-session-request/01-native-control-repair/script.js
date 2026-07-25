const requestForm = document.querySelector('#request-form');
const requestStatus = document.querySelector('#request-status');

requestForm.addEventListener('submit', (event) => {
  event.preventDefault();

  // FormData reads the value supplied by the selected native radio input.
  const formData = new FormData(requestForm);
  const selectedSubject = formData.get('subject');
  const preferredTime = formData.get('preferred-time');
  const studentEmailInput = document.querySelector('#student-email');
  const studentEmail = formData.get('student-email')?.trim();
  const isComplete = Boolean(selectedSubject && preferredTime && studentEmail && studentEmailInput.validity.valid);

  // Stop here during Module 02. The feedback defect remains for later student diagnosis.
  requestStatus.dataset.state = isComplete ? 'complete' : 'incomplete';
});
