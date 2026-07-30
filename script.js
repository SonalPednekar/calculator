"use strict";
function Calculator(operator) {
    let num1 = Number(document.getElementById("num1"));
    let num2 = Number(document.getElementById("num2"));
    let result = 0;
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
    }
    document.getElementById("result").innerHTML = "Result" + result;
}
