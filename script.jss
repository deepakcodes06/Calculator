const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const result = document.getElementById("result");

// Show a message in the result area
function showMessage(text, isError = false) {
  result.textContent = text;
  result.classList.toggle("error", isError);
}

function calculate(operation) {
  // Check for empty boxes first, because Number("") gives 0
  if (num1Input.value === "" || num2Input.value === "") {
    showMessage("Please enter both numbers.", true);
    return;
  }

  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  let answer;

  if (operation === "add") {
    answer = a + b;
  } else if (operation === "subtract") {
    answer = a - b;
  } else if (operation === "multiply") {
    answer = a * b;
  } else if (operation === "divide") {
    if (b === 0) {
      showMessage("Cannot divide by zero.", true);
      return;
    }
    answer = a / b;
  }

  // Trim floating point noise, e.g. 0.1 + 0.2 = 0.30000000000000004
  showMessage("Result: " + Number(answer.toPrecision(12)));
}

// Run calculate() when any operation button is clicked
document.querySelectorAll("button[data-op]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.op));
});