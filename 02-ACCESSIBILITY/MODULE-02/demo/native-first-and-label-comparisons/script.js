const result = document.querySelector('#demo-result');
const fakeSave = document.querySelector('#fake-save');
const nativeSave = document.querySelector('#native-save');

// The weak control intentionally responds only to click.
fakeSave.addEventListener('click', () => {
  result.textContent = 'The clickable div received a pointer click.';
});

// A native button dispatches click for expected pointer and keyboard activation.
nativeSave.addEventListener('click', () => {
  result.textContent = 'The native button was activated.';
});
