/* G6 Events - main.js
   1. Catalogue data (services + packages)   2. Header and footer
   3. Render cards   4. Book Now   5. Form validation */

/* ---------- 1. Catalogue data (later this can move to a JSON file or API) ---------- */
const AUTH_PAGE = "login.html"; // where Book Now sends visitors

const SERVICES = [
  { id: "wedding", name: "Wedding Planning", price: 15000, img: "images/wedding.jpg", bg: "#c9a24a,#5a4320",
    desc: "Elegant ceremonies and breathtaking receptions designed for your unique love story.",
    items: ["Venue styling & setup", "Floral design & aesthetics", "Guest coordination", "Timeline management"] },
  { id: "corporate", name: "Corporate Events", price: 12000, img: "images/corporate.jpg", bg: "#1b6f8a,#2a1a4d",
    desc: "Conferences, launches, and galas that reflect your brand's prestige and vision.",
    items: ["Branding & staging", "Registration management", "AV coordination", "Catering liaison"] },
  { id: "birthday", name: "Birthday Celebrations", price: 3500, img: "images/birthday.jpg", bg: "#d4af37,#2a2210",
    desc: "Milestone birthdays celebrated with style, flair, and bespoke luxury touches.",
    items: ["Theme décor concepts", "Party styling", "Entertainment booking", "Cake & catering management"] },
  { id: "concert", name: "Concerts & Entertainment", price: 25000, img: "images/concert.jpg", bg: "#e0216d,#1a1050",
    desc: "Full-scale production management for unforgettable performances and large events.",
    items: ["Stage design & buildup", "Lighting & sound coordination", "Artist logistics", "Crowd management"] },
  { id: "private", name: "Private Parties", price: 5000, img: "images/private.jpg", bg: "#8a5a2b,#1c110a",
    desc: "Exclusive gatherings where privacy meets premium hospitality and meticulous care.",
    items: ["Intimate décor themes", "Music & lighting setup", "Guest hospitality", "Dedicated coordination"] },
  { id: "graduation", name: "Graduation Ceremonies", price: 4000, img: "images/graduation.jpg", bg: "#2f6fb0,#d4af37",
    desc: "Commemorating academic achievements with dignity, joy, and professional flair.",
    items: ["Stage & backdrop design", "Photo corner setups", "Ceremony scheduling", "Celebration dinner planning"] }
];

const PACKAGES = [
  { id: "silver", name: "Silver", price: 8500, tag: "An affordable package covering essential event arrangements.",
    items: ["Essential décor setup", "Event coordinator on the day", "Basic lighting & seating", "Guest check-in support", "Vendor coordination (up to 3)"] },
  { id: "gold", name: "Gold", price: 18000, popular: true, tag: "A premium package with enhanced decorations and coordination.",
    items: ["Premium décor & floral styling", "Dedicated event manager", "Full lighting & sound setup", "Catering coordination", "Photography & video liaison", "Vendor coordination (up to 8)"] },
  { id: "platinum", name: "Platinum", price: 35000, tag: "An exclusive luxury experience with comprehensive planning.",
    items: ["Bespoke concept design", "Full-service planning (start to finish)", "Luxury décor & custom installations", "Lead planner + assistant", "Unlimited vendor coordination", "Post-event review & archive"] }
];

const money = n => "GH₵ " + n.toLocaleString("en-US");
const list = items => `<ul class="included">${items.map(i => `<li>${i}</li>`).join("")}</ul>`;

/* ---------- 2. Header and footer (written once, shown on every page) ---------- */
const NAV = [["index.html", "Home"], ["services.html", "Services"], ["about.html", "About Us"], ["contact.html", "Contact"]];

function buildChrome() {
  const page = document.body.dataset.page;
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="container nav">
      <a class="logo" href="index.html">G<span>6</span> EVENTS</a>
      <nav class="nav-links" id="nav-links" aria-label="Main">${NAV.map(([href, label]) =>
        `<a href="${href}" class="${href === page ? "active" : ""}">${label}</a>`).join("")}</nav>
      <div class="nav-right"><a class="login-link" href="login.html">Login</a>
        <a class="btn btn-gold" href="services.html">Book an event</a>
        <button class="menu-btn" id="menu-btn" aria-label="Menu">&#9776;</button></div></div>`;
    document.getElementById("menu-btn").onclick = () => document.getElementById("nav-links").classList.toggle("open");
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `<div class="container"><div class="footer-grid">
      <div><a class="logo" href="index.html">G<span>6</span> EVENTS</a>
        <p style="margin-top:12px">The pinnacle of event management and luxury planning in Ghana. Creating memories that resonate forever.</p>
        <div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="WhatsApp">wa</a></div></div>
      <div><h4>Quick Links</h4><ul><li><a href="index.html">Home</a></li><li><a href="services.html">Our Services</a></li><li><a href="services.html#packages">Pricing Packages</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>
      <div><h4>Services</h4><ul>${SERVICES.slice(0, 5).map(s => `<li><a href="services.html">${s.name}</a></li>`).join("")}</ul></div>
      <div><h4>Newsletter</h4><p>Stay updated with our latest luxury events and planning tips.</p>
        <form class="news" data-form="newsletter" novalidate><input type="email" name="email" placeholder="Email address" aria-label="Email address"><button aria-label="Subscribe">&#10148;</button></form>
        <p class="error" data-for="newsletter"></p></div></div>
      <p class="copy">© ${new Date().getFullYear()} G6 Events. All rights reserved.</p></div>`;
  }
}

/* ---------- 3. Render cards from the data above ---------- */
function renderCatalogue() {
  document.querySelectorAll("[data-render='services']").forEach(box => {
    const full = box.dataset.view === "full";
    box.innerHTML = SERVICES.map(s => `<article class="card">
      <div class="thumb" style="background-image:url(${s.img}),linear-gradient(135deg,${s.bg})"></div>
      <div class="card-body"><h3>${s.name}</h3><p>${s.desc}</p>
      ${full ? `<div class="included"><h4>What's included</h4>${list(s.items)}</div>
        <p class="price">Starting from <b>${money(s.price)}</b></p>
        <button class="btn btn-navy btn-block" data-book="service" data-id="${s.id}">Book now</button>` : ""}
      </div></article>`).join("");
  });
  document.querySelectorAll("[data-render='packages']").forEach(box => {
    const full = box.dataset.view === "full";
    box.innerHTML = PACKAGES.map(p => `<article class="pkg ${p.popular ? "featured" : ""}">
      ${p.popular ? '<span class="badge">MOST POPULAR</span>' : ""}
      <h3>${p.name}</h3><p class="tag">${p.tag}</p><p class="amount">${money(p.price)}</p>${list(p.items)}
      <button class="btn ${p.popular ? "btn-gold" : "btn-outline"} btn-block" data-book="package" data-id="${p.id}">${full ? "Book now" : "Select " + p.name}</button></article>`).join("");
  });
}

/* ---------- 4. Book Now: remember the choice, then send the visitor to sign in ---------- */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-book]");
  if (!btn) return;
  const pool = btn.dataset.book === "service" ? SERVICES : PACKAGES;
  const item = pool.find(x => x.id === btn.dataset.id);
  localStorage.setItem("g6_selection", JSON.stringify({ type: btn.dataset.book, id: item.id, name: item.name, price: item.price }));
  window.location.href = AUTH_PAGE;
});

/* ---------- 5. Form validation (checks only; saving needs a backend later) ---------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function showError(input, msg) {
  input.classList.toggle("invalid", !!msg);
  const slot = input.closest(".field")?.querySelector(".error");
  if (slot) slot.textContent = msg || "";
  return !msg;
}
// rules: [fieldName, test(value) -> error message or ""]
function validate(form, rules) {
  let ok = true;
  rules.forEach(([name, test]) => {
    const input = form.elements[name];
    if (!showError(input, test(input.value.trim(), form))) ok = false;
  });
  return ok;
}
const need = label => v => (v ? "" : `Enter your ${label}.`);
const email = v => (EMAIL.test(v) ? "" : "Enter a valid email address.");

const FORMS = {
  register: [["first", need("first name")], ["last", need("last name")],
    ["username", v => (v.length >= 3 ? "" : "Username needs at least 3 characters.")],
    ["phone", v => (v.replace(/\D/g, "").length >= 9 ? "" : "Enter a valid phone number.")],
    ["email", email],
    ["password", v => (STRONG.test(v) ? "" : "Use 8+ characters with a number and a symbol.")],
    ["confirm", (v, f) => (v === f.elements.password.value ? "" : "Passwords do not match.")],
    ["terms", (v, f) => (f.elements.terms.checked ? "" : "Accept the terms to continue.")]],
  contact: [["name", need("name")], ["email", email], ["subject", v => (v ? "" : "Choose a subject.")], ["message", need("message")]],
  inquiry: [["name", need("name")], ["email", email], ["message", need("message")]]
};
const SUCCESS = {
  register: "Account created. Taking you to sign in...",
  contact: "Thank you. We will reply within one business day.",
  inquiry: "Thank you. We will reply within one business day."
};

document.addEventListener("submit", e => {
  const form = e.target.closest("[data-form]");
  if (!form) return;
  e.preventDefault();
  const kind = form.dataset.form;
  if (kind === "newsletter") {
    const ok = EMAIL.test(form.elements.email.value.trim());
    document.querySelector("[data-for='newsletter']").textContent = ok ? "Subscribed. Thank you!" : "Enter a valid email address.";
    if (ok) form.reset();
    return;
  }
  if (validate(form, FORMS[kind])) {
    form.querySelector(".form-status").textContent = SUCCESS[kind];
    if (kind === "register") { saveAccount(form); setTimeout(() => (window.location.href = "login.html"), 1200); } else form.reset();
  }
});

/* DEMO ONLY: accounts are kept in the browser. The real system saves them in the database and never stores plain passwords. */
function saveAccount(f) {
  const list = JSON.parse(localStorage.getItem("g6_accounts") || "[]");
  list.push({ name: f.elements.first.value.trim() + " " + f.elements.last.value.trim(), email: f.elements.email.value.trim().toLowerCase(),
    phone: f.elements.phone.value.trim(), password: f.elements.password.value });
  localStorage.setItem("g6_accounts", JSON.stringify(list));
}

/* ---------- Start ---------- */
buildChrome();
renderCatalogue();
const picked = JSON.parse(localStorage.getItem("g6_selection") || "null");
const banner = document.getElementById("selection");
if (banner && picked) {
  banner.hidden = false;
  banner.innerHTML = `You are booking: <b>${picked.name}</b> (from ${money(picked.price)}). Create your account to continue.`;
}