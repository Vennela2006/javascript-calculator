document.addEventListener("DOMContentLoaded", function () {

  let usernameInput = document.getElementById("username");
  let passwordInput = document.getElementById("password");
  let loginBtn = document.getElementById("loginBtn");
  let message = document.getElementById("message");

  loginBtn.addEventListener("click", function () {
    let username = usernameInput.value.trim();
    let password = passwordInput.value.trim();

    if (username === "" || password === "") {
      message.innerText = "Please fill all fields";
      message.style.color = "red";
    } 
    else if(username.length<5){
        message.innerText="Username should atleast have 5 characters";
        message.style.color="pink";

    }
    else if (password.length < 6) {
      message.innerText = "Password must be at least 6 characters";
      message.style.color = "orange";
    } else {
      message.innerText = "Login successful!";
      message.style.color = "green";
    }
  });

});
