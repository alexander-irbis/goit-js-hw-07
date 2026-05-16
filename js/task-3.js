const getNameOutputValue = (name) => name.trim() || 'Anonymous';

function initNameInput(documentRef = document) {
  const nameInput = documentRef.querySelector('#name-input');
  const nameOutput = documentRef.querySelector('#name-output');

  nameInput.addEventListener('input', (event) => {
    nameOutput.textContent = getNameOutputValue(event.currentTarget.value);
  });
}

if (typeof document !== 'undefined') {
  initNameInput();
}

export { getNameOutputValue, initNameInput };
