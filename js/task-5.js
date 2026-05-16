function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

function setBodyBackgroundColor(documentRef, color) {
  documentRef.body.style.backgroundColor = color;
  documentRef.querySelector('.color').textContent = color;
}

function initColorWidget(documentRef = document) {
  const changeColorButton = documentRef.querySelector('.change-color');

  changeColorButton.addEventListener('click', () => {
    setBodyBackgroundColor(documentRef, getRandomHexColor());
  });
}

if (typeof document !== 'undefined') {
  initColorWidget();
}

export { getRandomHexColor, initColorWidget, setBodyBackgroundColor };
