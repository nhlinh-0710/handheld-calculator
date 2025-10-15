const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '0';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') {
      currentInput = '0';
    } else if (value === 'DEL') {
      currentInput = currentInput.slice(0, -1) || '0';
    } else if (value === '=') {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = 'Error';
      }
    } else {
      if (currentInput === '0' && !isNaN(value)) currentInput = value;
      else currentInput += value;
    }

    display.value = currentInput;
  });
});
