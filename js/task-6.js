function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const isValidAmount = (amount) => amount >= 1 && amount <= 100;

const createBoxElements = (amount, documentRef = document) => {
  const boxes = [];

  for (let index = 0; index < amount; index += 1) {
    const size = 30 + index * 10;
    const box = documentRef.createElement('div');

    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();

    boxes.push(box);
  }

  return boxes;
};

function destroyBoxes(documentRef = document) {
  const boxes = documentRef.querySelector('#boxes');
  boxes.innerHTML = '';
}

function createBoxes(amount, documentRef = document) {
  const boxes = documentRef.querySelector('#boxes');

  destroyBoxes(documentRef);
  boxes.append(...createBoxElements(amount, documentRef));
}

function initBoxesControls(documentRef = document) {
  const input = documentRef.querySelector('#controls input');
  const createButton = documentRef.querySelector('[data-create]');
  const destroyButton = documentRef.querySelector('[data-destroy]');

  createButton.addEventListener('click', () => {
    const amount = Number(input.value);

    if (!isValidAmount(amount)) {
      return;
    }

    createBoxes(amount, documentRef);
    input.value = '';
  });

  destroyButton.addEventListener('click', () => {
    destroyBoxes(documentRef);
  });
}

if (typeof document !== 'undefined') {
  initBoxesControls();
}

export {
  createBoxElements,
  createBoxes,
  destroyBoxes,
  getRandomHexColor,
  initBoxesControls,
  isValidAmount,
};
