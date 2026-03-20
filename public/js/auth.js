// auth.js (final)
// Controls: register/login, navbar buttons (Home/Register/Login/Logout), token storage

// helper: show bootstrap alert in element id
function showAlert(id, message, type = "info", duration = 3000) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = `<div class="alert alert-${type} py-2">${message}</div>`;
  if (duration > 0)
    setTimeout(() => {
      if (el) el.innerHTML = "";
    }, duration);
}

// NAV button logic (show/hide based on token)
function updateNavButtons() {
  const token = localStorage.getItem("token");
  const loginBtn = document.getElementById("loginBtnTop");
  const registerBtn = document.getElementById("registerBtnTop");
  const logoutBtn = document.getElementById("logoutBtnTop");
  const homeBtn = document.getElementById("homeBtnTop");

  if (token) {
    if (loginBtn) loginBtn.classList.add("d-none");
    if (registerBtn) registerBtn.classList.add("d-none");
    if (logoutBtn) logoutBtn.classList.remove("d-none");
  } else {
    if (loginBtn) loginBtn.classList.remove("d-none");
    if (registerBtn) registerBtn.classList.remove("d-none");
    if (logoutBtn) logoutBtn.classList.add("d-none");
  }

  if (homeBtn)
    homeBtn.addEventListener("click", () => (window.location.href = "/"));
  if (loginBtn)
    loginBtn.addEventListener("click", () => (window.location.href = "/login"));
  if (registerBtn)
    registerBtn.addEventListener(
      "click",
      () => (window.location.href = "/register")
    );
  if (logoutBtn)
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      updateNavButtons();
      window.location.href = "/";
    });
}

// call immediately
updateNavButtons();

/* ---------- Register ---------- */
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const password = document.getElementById("password")?.value.trim() || "";

    try {
      const res = await fetch("/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      showAlert(
        "registerAlert",
        data.message || "Registered",
        data.success ? "success" : "warning",
        4000
      );
      if (data.success)
        setTimeout(() => (window.location.href = "/login"), 900);
    } catch (err) {
      console.error(err);
      showAlert("registerAlert", "Server error", "danger", 4000);
    }
  });
}

/* ---------- Login ---------- */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email")?.value.trim() || "";
    const password = document.getElementById("password")?.value.trim() || "";

    try {
      const res = await fetch("/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      showAlert(
        "loginAlert",
        data.message || "Logged in",
        data.success ? "success" : "warning",
        3000
      );
      if (data.token) {
        localStorage.setItem("token", data.token);
        if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
        updateNavButtons();
        setTimeout(() => (window.location.href = "/contacts"), 700);
      }
    } catch (err) {
      console.error(err);
      showAlert("loginAlert", "Server error", "danger", 3000);
    }
  });
}

// update nav on page load (in case token set earlier)
document.addEventListener("DOMContentLoaded", updateNavButtons);
