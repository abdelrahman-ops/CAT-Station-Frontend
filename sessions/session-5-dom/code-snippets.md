# Session 5: Code Snippets

## 1. DOM Selection
```js
const hero = document.querySelector("#hero");
const allCards = document.querySelectorAll(".feature-card");
const form = document.querySelector("#contact form");
```

## 2. classList Operations
```js
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark-theme");
```

## 3. Event Listeners
```js
btn.addEventListener("click", () => { /* ... */ });
form.addEventListener("submit", (e) => { e.preventDefault(); /* ... */ });
window.addEventListener("scroll", () => { /* ... */ });
input.addEventListener("input", (e) => { console.log(e.target.value); });
```

## 4. Mobile Nav Toggle
```js
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("nav ul");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});
```

## 5. Dark Mode with localStorage
```js
const themeBtn = document.querySelector("#theme-toggle");
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("dark-theme");
}
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const theme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("theme", theme);
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
});
```

## 6. Scroll Reveal
```js
const sections = document.querySelectorAll("section");
sections.forEach(s => s.classList.add("reveal"));
window.addEventListener("scroll", () => {
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight - 100) {
      s.classList.add("visible");
    }
  });
});
```

## 7. Form Validation
```js
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#contact-name").value.trim();
  const email = document.querySelector("#contact-email").value.trim();
  if (!name) { showError("name", "Name is required"); return; }
  if (!email.includes("@")) { showError("email", "Invalid email"); return; }
  form.innerHTML = `<div class="success"><h3>✅ Thanks, ${name}!</h3></div>`;
});
```

## 8. Smooth Scroll
```js
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
  });
});
```

## 9. Back to Top Button
```js
const topBtn = document.querySelector("#back-to-top");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
```

