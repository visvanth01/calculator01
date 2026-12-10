let currentDisplay = document.getElementById("current");
let previousDisplay = document.getElementById("previous");

let expression = "";

function addValue(value) {

    if (currentDisplay.innerText === "Error") {        expression = "";
    }

    expression = expression + value;

    currentDisplay.innerText = expression;
}

function clearDisplay() {

    expression = "";

    currentDisplay.innerText = "0";
    previousDisplay.innerText = "";
}

function deleteLast() {

    expression = expression.slice(0, -1);

    if (expression === "") {
        currentDisplay.innerText = "0";
    } else {
        currentDisplay.innerText = expression;
    }
}

function calculate() {

    if (expression === "") {
        return;
    }

    try {

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        previousDisplay.innerText = expression + " =";

        expression = String(Number(answer.toFixed(10)));

        currentDisplay.innerText = expression;

    } catch (error) {

        currentDisplay.innerText = "Error";
        expression = "";

    }
}

document.addEventListener("keydown", function(event) {

    if ("0123456789+-*/%.()".includes(event.key)) {
        addValue(event.key);
    }

    else if (event.key === "Enter") {
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteLast();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});
