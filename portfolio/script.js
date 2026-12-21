const greetBtn = document.getElementById("greetBtn");
const messageEl = document.getElementById("message");

greetBtn.addEventListener("click", function () {
    messageEl.textContent = "Thanks for visiting my portfolio! Feel free to reach out via email or GitHub.";
});