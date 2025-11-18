const display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

function appendCharacter(char) {
    if (display.innerText === '0' && char !== '.') {
        display.innerText = char;
    } else {
        display.innerText += char;
    }
    currentInput = display.innerText;
}

function clearDisplay() {
    display.innerText = '0';
    currentInput = '';
    operator = '';
    previousInput = '';
}

function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = '0';
    }
    currentInput = display.innerText;
}

function calculateResult() {
    try {
        display.innerText = eval(display.innerText);
    } catch (error) {
        display.innerText = 'Error';
    }
}
