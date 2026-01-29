let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;
let justCalculated = false;

const result = document.querySelector("#result");
const history = document.querySelector("#history");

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
    } else if (operator === "−" || operator === "-") {
        return subtract(a, b);
    } else if (operator === "×" || operator === "*") {
        return multiply(a, b);
    } else if (operator === "÷" || operator === "/") {
        return divide(a, b);
    }
}

const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(function(button){
    button.addEventListener("click", function() {
        if (result.textContent === "0" || shouldResetDisplay || justCalculated) {
            result.textContent = button.textContent;
            shouldResetDisplay = false;
            justCalculated = false;
        } else {
            result.textContent += button.textContent;
        }
    });
});

const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach(function(button) {
    button.addEventListener("click", function(){
        if (currentOperator !== null && !shouldResetDisplay) {
            secondNumber = result.textContent;
            const calcResult = operate(currentOperator, Number(firstNumber), Number(secondNumber));
            result.textContent = calcResult;
            firstNumber = calcResult;
        } else {
            firstNumber = result.textContent;
        }
        currentOperator = button.textContent;
        history.textContent = firstNumber + " " + currentOperator;
        shouldResetDisplay = true;
    });
});

const equalsButton = document.querySelector("#equals");

equalsButton.addEventListener("click", function(){
    if (currentOperator === null) return;

    secondNumber = result.textContent;
    history.textContent = firstNumber + " " + currentOperator + " " + secondNumber;

    let calcResult = operate(currentOperator, Number(firstNumber), Number(secondNumber));

    if (typeof calcResult === "number" && calcResult.toString().length > 10) {
    calcResult = Number(calcResult.toFixed(5));
    }

    result.textContent = calcResult;
    justCalculated = true;
    currentOperator = null;
});

const clearButton = document.querySelector("#clear");

clearButton.addEventListener("click", function() {
    result.textContent = "0";
    history.textContent = "";
    firstNumber = "";
    secondNumber = "";
    currentOperator = null;
    shouldResetDisplay = false;
});

const decimalButton = document.querySelector("#decimal");

decimalButton.addEventListener("click", function() {
    if (justCalculated) {
        result.textContent = "0.";
        justCalculated = false;
        return;
    }
    if (!result.textContent.includes(".")) {
        result.textContent += ".";
    }
});

const backspaceButton = document.querySelector("#backspace");

backspaceButton.addEventListener("click", function() {
    if (result.textContent.length === 1) {
        result.textContent = "0";
    } else {
        result.textContent = result.textContent.slice(0, -1);
    }
})