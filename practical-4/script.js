function calculate(operation) {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultEl = document.getElementById("result");

    if (isNaN(num1) || isNaN(num2)) {
        resultEl.textContent = "Result: Please enter both numbers.";
        return;
    }

    let result;

    if (operation === "add") {
        result = num1 + num2;
    } else if (operation === "subtract") {
        result = num1 - num2;
    } else if (operation === "multiply") {
        result = num1 * num2;
    } else if (operation === "divide") {
        if (num2 === 0) {
            resultEl.textContent = "Result: Cannot divide by zero.";
            return;
        }
        result = num1 / num2;
    }

    resultEl.textContent = "Result: " + result;
}