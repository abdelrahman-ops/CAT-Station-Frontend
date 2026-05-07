// ============================================
// FlowSpace — Stage 6: Final (APIs + All Features)
// CAT Station Frontend Track
// ============================================

// === DATA ===
const features = [
  { icon: "⚡", title: "Lightning Fast", description: "Built for speed. Every action feels instant with our optimized engine." },
  { icon: "🔒", title: "Secure by Default", description: "Enterprise-grade security with end-to-end encryption on all your data." },
  { icon: "📊", title: "Smart Analytics", description: "Real-time insights and dashboards to track your team's performance." }
];

// === MOBILE NAV TOGGLE ===
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("nav ul");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
  });
}

// === DARK MODE TOGGLE ===
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "🌙";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isLight = document.body.classList.contains("dark-theme");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeToggle.textContent = isLight ? "🌙" : "☀️";
  });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      if (navLinks) navLinks.classList.remove("active");
      if (hamburger) hamburger.textContent = "☰";
    }
  });
});

// === SCROLL REVEAL ===
const sections = document.querySelectorAll("section");
sections.forEach(s => s.classList.add("reveal"));

function checkReveal() {
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight - 100) {
      s.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkReveal);
checkReveal();

// === BACK TO TOP ===
const backToTop = document.querySelector("#back-to-top");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 400 ? "block" : "none";
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// === SKELETON LOADER HELPER ===
function showSkeleton(container, count = 3) {
  container.innerHTML = Array(count).fill(`
    <div class="skeleton-card">
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>
  `).join("");
}

function showError(container, message) {
  container.innerHTML = `
    <div class="error-state">
      <p>❌ ${message}</p>
      <button onclick="location.reload()">Retry</button>
    </div>
  `;
}

// === FETCH & RENDER TESTIMONIALS (API) ===
async function loadTestimonials() {
  const container = document.querySelector(".testimonials-grid");
  if (!container) return;

  showSkeleton(container, 3);

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=3");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const comments = await response.json();

    container.innerHTML = comments.map(c => `
      <article class="testimonial-card">
        <p>"${c.body.charAt(0).toUpperCase() + c.body.slice(1, 120)}..."</p>
        <div class="author">
          <strong>${c.name.split(" ").slice(0, 3).join(" ")}</strong>
          <span>${c.email}</span>
        </div>
      </article>
    `).join("");
  } catch (error) {
    console.error("Failed to load testimonials:", error);
    showError(container, "Failed to load testimonials. Please try again.");
  }
}

// === RENDER FEATURES DYNAMICALLY ===
function renderFeatures() {
  const container = document.querySelector(".features-grid");
  if (!container) return;

  container.innerHTML = features.map(f => `
    <article class="feature-card">
      <span class="feature-icon">${f.icon}</span>
      <h3>${f.title}</h3>
      <p>${f.description}</p>
    </article>
  `).join("");
}

// === CONTACT FORM VALIDATION ===
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelectorAll(".form-error").forEach(el => el.remove());
    document.querySelectorAll(".form-group input, .form-group textarea").forEach(el => {
      el.style.borderColor = "";
    });

    let isValid = true;

    if (!nameInput.value.trim()) {
      showFormError(nameInput, "Name is required");
      isValid = false;
    }

    if (!emailInput.value.trim()) {
      showFormError(emailInput, "Email is required");
      isValid = false;
    } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
      showFormError(emailInput, "Please enter a valid email");
      isValid = false;
    }

    if (isValid) {
      form.innerHTML = `
        <div class="success">
          <h3>✅ Thank you, ${nameInput.value.trim()}!</h3>
          <p>We'll be in touch soon.</p>
        </div>
      `;
    }
  });
}

function showFormError(input, message) {
  input.style.borderColor = "#FF6B6B";
  const error = document.createElement("p");
  error.className = "form-error";
  error.textContent = message;
  error.style.color = "#FF6B6B";
  error.style.fontSize = "0.85rem";
  error.style.marginTop = "4px";
  input.parentNode.appendChild(error);
}

// === DYNAMIC COPYRIGHT YEAR ===
const yearSpan = document.querySelector(".year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// === INITIALIZE ===
renderFeatures();
loadTestimonials();

console.log("🚀 FlowSpace Final — All systems operational!");
