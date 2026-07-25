const requestForm = document.querySelector('#request-form');
const requestStatus = document.querySelector('#request-status');
const statusMessage = document.querySelector('#status-message');

requestForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(requestForm);
  const selectedSubject = formData.get('subject');
  const preferredTime = formData.get('preferred-time');
  const studentEmailInput = document.querySelector('#student-email');
  const studentEmail = formData.get('student-email')?.trim();

  const missingRequirements = [];

  if (!selectedSubject) {
    missingRequirements.push('choose a subject');
  }

  if (!preferredTime) {
    missingRequirements.push('choose a preferred time');
  }

  if (!studentEmail || !studentEmailInput.validity.valid) {
    missingRequirements.push('enter a valid school email');
  }

  if (missingRequirements.length > 0) {
    requestStatus.dataset.state = 'incomplete';
    statusMessage.textContent = `Request not ready. Please ${formatList(missingRequirements)}.`;
    return;
  }

  requestStatus.dataset.state = 'complete';
  statusMessage.textContent = `Request ready for ${selectedSubject} at ${preferredTime}. Check ${studentEmail} for follow-up.`;
});

function formatList(items) {
  if (items.length === 1) {
    return items[0];
  }

  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }

  return `${items.slice(0, -1).join(', ')}, and ${items.at(-1)}`;
}
