const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === 'clear') {
      display.value = '';
    } else if (action === 'calculate') {
      try {
        display.value = Function('"use strict";return (' + display.value + ')')();
      } catch {
        display.value = 'Error';
      }
    } else if (value !== undefined) {
      display.value += value;
    }
  });
});

// Keyboard input support
document.addEventListener('keydown', (event) => {
  const allowedKeys = '0123456789+-*/().';
  if (allowedKeys.includes(event.key)) {
    display.value += event.key;
  } else if (event.key === 'Enter') {
    try {
      display.value = Function('"use strict";return (' + display.value + ')')();
    } catch {
      display.value = 'Error';
    }
  } else if (event.key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (event.key === 'Escape') {
    display.value = '';
  }
});
