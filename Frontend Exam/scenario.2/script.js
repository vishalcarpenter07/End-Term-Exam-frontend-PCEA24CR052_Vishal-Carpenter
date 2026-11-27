var btn = document.getElementById("themeBtn");

// Button text ko theme ke hisab se set karne wala function
function updateButton() {
  if (document.body.classList.contains("dark")) {
    btn.textContent = "Light mode";
  } else {
    btn.textContent = "Dark mode";
  }
}

// Page open/refresh par saved theme apply karo
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateButton();

// Button click par theme toggle karo aur save karo
btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }

  updateButton();
});