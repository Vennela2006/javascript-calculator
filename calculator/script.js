console.log("JS file is running");

document.addEventListener("DOMContentLoaded", function () {

  let display = document.getElementById("display");
  let buttons = document.querySelectorAll("button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {

    let value = button.innerText;

    if (value === "C") {
      display.value = "";
    }
    else if (value === "⌫") {
      display.value = display.value.slice(0, -1);
    }
    else if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    }
    else if (value === ".") {
      let parts = display.value.split(/[\+\-\*\/]/);
      let lastPart = parts[parts.length - 1];

      if (!lastPart.includes(".")) {
        display.value += value;
      }
    }
    else {
  let lastChar = display.value.slice(-1);
  let operators = ["+", "-", "*", "/"];

  if (operators.includes(value) && operators.includes(lastChar)) {
    // do nothing (prevent invalid input)
    return;
  }

  display.value += value;
}


  });
});


});
