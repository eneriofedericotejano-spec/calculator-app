const buttons = document.querySelectorAll(".cal-buttons");
const input = document.getElementById("input-text");
const result = document.getElementById("result-display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let solution = "";

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const buttonText = e.target.textContent.trim();
    if (!isNaN(buttonText)) {
      if (operator === "") {
        firstNumber += buttonText;
        input.value += buttonText;
      } else {
        secondNumber += buttonText;
        input.value += buttonText;
      }
    } else {
      switch (buttonText) {
        case "+":
          operator = buttonText;
          input.value += buttonText;
          break;
        case "-":
          operator = buttonText;
          input.value += buttonText;
          break;
        case "×":
          operator = buttonText;
          input.value += buttonText;
          break;
        case "÷":
          operator = buttonText;
          input.value += buttonText;
          break;
        case "=":
          solution = compute();
          result.textContent = solution;
          input.value = input.value;
          firstNumber = solution;
          secondNumber = "";
          operator = "";
          break;
        case "AC":
          input.value = "";
          firstNumber = "";
          secondNumber = "";
          operator = "";
          solution = "";
          result.textContent = "";
          break;
        case "backspace":
            if (operator === "") {
              firstNumber = firstNumber.slice(0, -1);
            } else {
              secondNumber = secondNumber.slice(0, -1);
            }

            input.value = input.value.slice(0, -1);
          break;
        case "%":
          if (operator === "") {
            firstNumber = parseFloat(firstNumber) / 100;
            result.textContent = firstNumber;
          } else {
            secondNumber = parseFloat(secondNumber) / 100;
            result.textContent = secondNumber;
          }
          break;
      }
    }
  });
});

function compute() {
  if (operator === "+") {
    return parseFloat(firstNumber) + parseFloat(secondNumber);
  } else if (operator === "-") {
    return parseFloat(firstNumber) - parseFloat(secondNumber);
  } else if (operator === "×") {
    return parseFloat(firstNumber) * parseFloat(secondNumber);
  } else if (operator === "÷") {
    return parseFloat(firstNumber) / parseFloat(secondNumber);
  }
}
