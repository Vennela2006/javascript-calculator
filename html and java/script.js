let heading = document.getElementById("title");
let button = document.getElementById("btn");

button.addEventListener("click", function () {
  heading.innerText = "Button Clicked!";
  heading.style.color = "red";
});

