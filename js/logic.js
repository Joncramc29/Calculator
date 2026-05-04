function calculate() {
    let operation = document.getElementById("operation").value;
    let number1 = Number(document.getElementById("number1").value);
    let number2 = Number(document.getElementById("number2").value);
    
    let result = arimeticOperations(number1, number2, operation);
    
    const resultValue = document.getElementById("resultValue");
    const resultText = document.getElementById("resultText");
    
    if (result !== undefined) {
        resultValue.textContent = result;
        resultText.textContent = "Result:";
    }
}

function arimeticOperations(numberOne, numberTwo, op) {
    switch (op) {
        case "sum":
            let sum = numberOne + numberTwo;
            console.log("The result of the sum is:", sum)
            result = sum;
            break;
        case "subtract":
            let subtract = numberOne - numberTwo;
            console.log("The result of the subtraction is:", subtract)
            result = subtract;
            break;
        case "multiply":
            let multiply = numberOne * numberTwo;
            console.log("The result of the multiplication is:", multiply)
            result = multiply;
            break;
        case "divide":
            let divide = numberOne / numberTwo;
            console.log("The result of the division is:", divide)
            result = divide;
            break;
        default:
            console.log("Invalid operation")
            break;
    }
    return result;
}
