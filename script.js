let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;
let justCalculated = false;

const display = document.querySelector("#display");

function add (a, b) {
    return a + b;
}
function subtract (a, b) {
    return a - b;
}
function multiply (a, b) {
    return a * b;
}
function divide (a , b) {
    if (b === 0) {
        return "Nice try 😏"
    }
    return a / b;
}

function operate (operator, a, b) {
    if (operator === "+") {
        return add(a, b);
    } else if (operator === "-") {
        return subtract(a, b);
    } else if (operator === "*") {
        return multiply(a, b);
    }
    else if (operator === "/") {
        return divide(a, b)
    }
}

const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(function(button){
    button.addEventListener("click", function() {
        if (display.textContent === "0" || shouldResetDisplay || justCalculated) {
            display.textContent = button.textContent;
            shouldResetDisplay = false;
            justCalculated = false;
        } else {
            display.textContent += button.textContent;
        }
    });
});

const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach(function(button) {
    button.addEventListener("click", function(){
        if (currentOperator !== null && !shouldResetDisplay) {
            secondNumber = display.textContent;
            const result = operate(currentOperator, Number(firstNumber), Number(secondNumber));
            display.textContent = result;
            firstNumber = result;
        } else {
            firstNumber = display.textContent;
        }
        currentOperator = button.textContent;
        shouldResetDisplay = true;
    });
});

const equalsButton = document.querySelector("#equals");

equalsButton.addEventListener("click", function(){
    if (currentOperator === null) return;

    secondNumber = display.textContent;
    let result = operate(currentOperator, Number(firstNumber), Number(secondNumber));

    if (typeof result === "number" && result.toString().length > 10) {
        result = Number(result.toFixed(5));
    }

    display.textContent = result;
    justCalculated = true;
    currentOperator = null;
});

const clearButton = document.querySelector("#clear");

clearButton.addEventListener("click", function() {
    display.textContent = "0";
    firstNumber = "";
    secondNumber = "";
    currentOperator = null;
    shouldResetDisplay = false;
});

const decimalButton = document.querySelector("#decimal");

decimalButton.addEventListener("click", function() {
    if (justCalculated) {
        display.textContent = "0.";
        justCalculated = false;
        return;
    }
    if (!display.textContent.includes(".")) {
        display.textContent += ".";
    }
});

const backspaceButton = document.querySelector("#backspace");

backspaceButton.addEventListener("click", function() {
    if (display.textContent.length === 1) {
        display.textContent = "0";
    } else {
        display.textContent = display.textContent.slice(0, -1);
    }
})