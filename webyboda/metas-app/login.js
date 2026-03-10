import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Vistas
const loginView = document.getElementById("loginView");
const registerView = document.getElementById("registerView");

// Inputs login
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginBtn = document.getElementById("loginBtn");

// Inputs registro
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const registerBtn = document.getElementById("registerBtn");

// Links
const goRegister = document.getElementById("goRegister");
const goLogin = document.getElementById("goLogin");
const forgotPassword = document.getElementById("forgotPassword");

// Error
const error = document.getElementById("error");

/* =========================
   UTILIDADES
   ========================= */
function showError(msg) {
  error.textContent = msg;
}

function clearError() {
  error.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =========================
   CAMBIO LOGIN / REGISTRO
   ========================= */
goRegister.addEventListener("click", () => {
  loginView.classList.add("hidden");
  registerView.classList.remove("hidden");
  clearError();
});

goLogin.addEventListener("click", () => {
  registerView.classList.add("hidden");
  loginView.classList.remove("hidden");
  clearError();
});

/* =========================
   LOGIN
   ========================= */
loginBtn.addEventListener("click", async () => {
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  clearError();

  if (!email || !password) {
    return showError("Rellena email y contraseña");
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "index.html";
  } catch {
    showError("Email o contraseña incorrectos");
  }
});

/* =========================
   REGISTRO
   ========================= */
registerBtn.addEventListener("click", async () => {
  const email = registerEmail.value.trim();
  const password = registerPassword.value.trim();

  clearError();

  if (!email || !password) {
    return showError("Rellena email y contraseña");
  }

  if (!isValidEmail(email)) {
    return showError("El email no es válido");
  }

  if (password.length < 6) {
    return showError("La contraseña debe tener al menos 6 caracteres");
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);

    registerView.classList.add("hidden");
    loginView.classList.remove("hidden");
    showError("Cuenta creada. Inicia sesión");
  } catch (err) {
    if (err.code === "auth/email-already-in-use") {
      showError("Este email ya está registrado");
    } else {
      showError("Error al crear la cuenta");
    }
  }
});

/* =========================
   RECUPERAR CONTRASEÑA
   ========================= */
forgotPassword.addEventListener("click", async () => {
  const email = loginEmail.value.trim();

  clearError();

  if (!email) {
    return showError("Introduce tu email para recuperar la contraseña");
  }

  if (!isValidEmail(email)) {
    return showError("El email no es válido");
  }

  try {
    await sendPasswordResetEmail(auth, email);
    showError("📩 Te hemos enviado un email para restablecer la contraseña, si no logras visualizarlo revise la carpeta de SPAM");
  } catch {
    showError("No se pudo enviar el email. Revisa el correo");
  }
});

/* =========================
   MOSTRAR / OCULTAR PASSWORD
   ========================= */
document.querySelectorAll(".toggle-password").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);

    if (input.type === "password") {
      input.type = "text";
      btn.textContent = "🙈";
    } else {
      input.type = "password";
      btn.textContent = "👁";
    }
  });
});

/* =========================
   🌗 MODO CLARO / OSCURO
   ========================= */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
} else {
  document.documentElement.setAttribute("data-theme", systemDark ? "dark" : "light");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon();
});

function updateThemeIcon() {
  const current = document.documentElement.getAttribute("data-theme");
  themeToggle.textContent = current === "dark" ? "🌙" : "☀️";
}

