// ============================================
// FlowSpace — Stage 5: DOM & Interactivity
// CAT Station Frontend Track
// ============================================

// === DATA ===
const features = [
  { icon: "⚡", title: "Lightning Fast", description: "Built for speed. Every action feels instant with our optimized engine." },
  { icon: "🔒", title: "Secure by Default", description: "Enterprise-grade security with end-to-end encryption on all your data." },
  { icon: "📊", title: "Smart Analytics", description: "Real-time insights and dashboards to track your team's performance." }
];

const pricing = [
  { name: "Starter", price: 0, features: ["Up to 3 projects", "Basic analytics", "Community support"], popular: false },
  { name: "Pro", price: 19, features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom integrations"], popular: true },
  { name: "Enterprise", price: 49, features: ["Everything in Pro", "Dedicated manager", "SLA guarantee", "Custom branding"], popular: false }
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
  // Load saved theme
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
      // Close mobile nav
      if (navLinks) navLinks.classList.remove("active");
      if (hamburger) hamburger.textContent = "☰";
    }
  });
});

// === SCROLL REVEAL ANIMATION ===
const sections = document.querySelectorAll("section");
sections.forEach(s => s.classList.add("reveal"));

function checkReveal() {
  sections.forEach(s => {
    const top = s.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      s.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkReveal);
checkReveal(); // Check on load

// === BACK TO TOP BUTTON ===
const backToTop = document.querySelector("#back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 400 ? "block" : "none";
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// === CONTACT FORM VALIDATION ===
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Clear previous errors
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

console.log("🚀 FlowSpace Interactive — All systems go!");
