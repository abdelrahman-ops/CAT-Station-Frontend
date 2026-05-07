# Session 5: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: The Bridge 🌉
- "Until now, JS lived in the console. Today it escapes and controls the page."
- Demo: Click a button → page changes color. "That's DOM manipulation."
- Quick JS recap: "What's an array of objects? What does forEach do?"

### 0:10 – 0:25 | DOM Selection 🎯
**What is the DOM?**
> "The browser reads HTML and builds a tree of objects. JavaScript can grab any branch and modify it."

```js
// Select ONE element
const title = document.querySelector("#hero h1");
const btn = document.querySelector(".btn-primary");

// Select ALL elements
const cards = document.querySelectorAll(".feature-card");
cards.forEach(card => console.log(card.textContent));
```

**Interactive:** Students select 5 different elements and log them.

### 0:25 – 0:45 | DOM Manipulation 🔧
**Change content:**
```js
title.textContent = "New Title";
title.innerHTML = "<span>Styled</span> Title";
```

**Change styles with classList (preferred):**
```js
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark-theme");
element.classList.contains("active"); // true/false
```

**Change attributes:**
```js
img.setAttribute("src", "new-image.png");
link.setAttribute("href", "https://new-url.com");
```

### 0:45 – 1:05 | Events — Listening to Users 👂
```js
const btn = document.querySelector("#submit");
btn.addEventListener("click", function(event) {
  console.log("Button clicked!");
  console.log(event.target); // the element that was clicked
});
```

**Key events:** click, submit, scroll, input, keydown, mouseover

**The event object:**
- `event.target` — the element that triggered the event
- `event.preventDefault()` — stop default behavior (form refresh)

### 1:05 – 1:15 | ☕ BREAK

### 1:15 – 1:55 | Live Coding: Make FlowSpace Interactive 💻

**1. Mobile Navigation Toggle (10 min):**
```js
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("nav ul");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});
```

**2. Dark Mode Toggle (15 min):**

CSS setup:
```css
.dark-theme {
  --bg-dark: #F5F5F5;
  --bg-card: #FFFFFF;
  --text-primary: #1A1A2E;
  --text-secondary: #555;
  --border: #DDD;
}
```

JavaScript:
```js
const themeBtn = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") document.body.classList.add("dark-theme");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const isLight = document.body.classList.contains("dark-theme");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeBtn.textContent = isLight ? "🌙" : "☀️";
});
```

**3. Scroll Reveal Animation (10 min):**
```css
.reveal { opacity: 0; transform: translateY(30px); transition: all 0.6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
```

```js
const revealElements = document.querySelectorAll("section");
revealElements.forEach(el => el.classList.add("reveal"));

window.addEventListener("scroll", () => {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});
```

**4. Smooth Scroll for Nav Links (5 min):**
```js
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
```

### 1:55 – 2:15 | Forms & Validation 📝
```js
const form = document.querySelector("#contact form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!nameInput.value.trim()) {
    alert("Name is required!");
    return;
  }
  if (!emailInput.value.includes("@")) {
    alert("Please enter a valid email!");
    return;
  }

  // Success
  form.innerHTML = `<div class="success">
    <h3>✅ Thank you, ${nameInput.value}!</h3>
    <p>We'll be in touch soon.</p>
  </div>`;
});
```

### 2:15 – 2:45 | Student Practice 🧑‍💻
Students implement:
1. Mobile nav toggle on their FlowSpace
2. Dark/light mode with localStorage
3. Scroll reveal on all sections
4. Contact form validation
5. **Bonus:** Back-to-top button that appears on scroll

### 2:45 – 3:00 | Wrap-Up
- "Your page is now ALIVE. Interactive. Responsive. Beautiful."
- Demo the complete interactive FlowSpace
- Home tasks assigned
- Teaser: "Next session — we fetch REAL data from the internet."

