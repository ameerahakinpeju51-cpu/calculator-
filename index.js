
//get the display input
const display = document.getElementById("display")

//target all the buttons
const buttons = document.querySelectorAll("button");
console.log(buttons)

//loop through butttons and test click
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.textContent;

    if (button.id === "clear") {
      // Clear the display
      display.value = "";
    } 
    else if (button.id === "delete") {
      // Remove last character
      display.value = display.value.slice(0, -1);
    }
    else if (button.classList.contains("equal")) {
      // Calculate the result
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } 
    else {
      // Append the button value to the display
      display.value += value;
    }
  });
});


  




