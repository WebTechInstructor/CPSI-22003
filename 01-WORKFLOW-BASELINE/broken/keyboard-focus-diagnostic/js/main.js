const saveControl = document.querySelector('.save-control');
const status = document.querySelector('#status');
const topic = document.querySelector('#topic');

// Intentionally flawed: mouse click works, but Enter and Space do not activate
// this custom div the way they activate a native button.
saveControl.addEventListener('click', () => {
  status.textContent = `RSVP saved for ${topic.value}.`;
});
