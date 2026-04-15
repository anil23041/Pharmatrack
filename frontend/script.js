const home = document.getElementById("home");
const features = document.getElementById("features");
const auth = document.getElementById("auth");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

function showLogin() {
  home.style.display = "none";
  features.style.display = "none";
  auth.style.display = "flex";
  loginForm.style.display = "block";
  registerForm.style.display = "none";
}

function showRegister() {
  home.style.display = "none";
  features.style.display = "none";
  auth.style.display = "flex";
  loginForm.style.display = "none";
  registerForm.style.display = "block";
}

function goHome() {
  auth.style.display = "none";
  home.style.display = "block";
  features.style.display = "flex";
}