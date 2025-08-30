const display = document.getElementById('display');

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value.replace('x', '*'));
  } catch (e) {
    display.value = 'Error';
  }
}