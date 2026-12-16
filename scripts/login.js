/* G6 Events - login.js
   DEMO ONLY: accounts live in this browser (localStorage). The real system checks the database
   and never stores plain passwords. */
const DEMO = {
  name: "Ama Mensah",
  email: "ama.mensah@example.com",
  phone: "+233 20 123 4567",
  password: "G6demo@123",
};
const form = document.getElementById("login-form");
const status = form.querySelector(".form-status");
let role = "client";

document.querySelectorAll(".role").forEach((btn) =>
  btn.addEventListener("click", () => {
    role = btn.dataset.role;
    document
      .querySelectorAll(".role")
      .forEach((b) => b.classList.toggle("active", b === btn));
  }),
);

function setError(input, msg) {
  input.classList.toggle("invalid", !!msg);
  input.closest(".field").querySelector(".error").textContent = msg;
  return !msg;
}

document.getElementById("forgot").addEventListener("click", (e) => {
  e.preventDefault();
  status.className = "form-status";
  status.textContent =
    "Password reset will be available once the backend is connected.";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "";
  const email = form.elements.email,
    pass = form.elements.password;
  const okEmail = setError(
    email,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
      ? ""
      : "Enter a valid email address.",
  );
  const okPass = setError(pass, pass.value ? "" : "Enter your password.");
  if (!okEmail || !okPass) return;

  if (role === "employee") {
    status.className = "form-status";
    status.textContent =
      "The employee dashboard is the next page to build. Client login works now.";
    return;
  }
  const accounts = [DEMO].concat(
    JSON.parse(localStorage.getItem("g6_accounts") || "[]"),
  );
  const found = accounts.find(
    (a) =>
      a.email === email.value.trim().toLowerCase() && a.password === pass.value,
  );
  if (!found) {
    status.className = "form-status bad";
    status.textContent = "Email or password is incorrect.";
    return;
  }
  localStorage.setItem(
    "g6_user",
    JSON.stringify({
      name: found.name,
      email: found.email,
      phone: found.phone || "",
    }),
  );
  // If the visitor pressed Book Now earlier, carry on to the booking form.
  window.location.href = localStorage.getItem("g6_selection")
    ? "book-event.html"
    : "client-dashboard.html";
});
