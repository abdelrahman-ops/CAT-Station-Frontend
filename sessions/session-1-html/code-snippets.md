# Session 1: Code Snippets

## 1. HTML5 Boilerplate
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace — Productivity Reimagined</title>
</head>
<body>
  <!-- Content goes here -->
</body>
</html>
```

## 2. Text Elements
```html
<h1>Main Title (only one per page)</h1>
<h2>Section Title</h2>
<h3>Sub-section Title</h3>
<p>This is a paragraph of text.</p>
<p>This word is <strong>important</strong> and this is <em>emphasized</em>.</p>
```

## 3. Lists
```html
<!-- Unordered List -->
<ul>
  <li>Feature One</li>
  <li>Feature Two</li>
  <li>Feature Three</li>
</ul>

<!-- Ordered List -->
<ol>
  <li>Step One</li>
  <li>Step Two</li>
  <li>Step Three</li>
</ol>
```

## 4. Links
```html
<!-- External link (opens in new tab) -->
<a href="https://github.com" target="_blank">GitHub</a>

<!-- Internal section link -->
<a href="#pricing">See Pricing</a>

<!-- Internal page link -->
<a href="about.html">About Us</a>
```

## 5. Images
```html
<!-- Local image -->
<img src="images/hero.png" alt="FlowSpace dashboard preview">

<!-- External image -->
<img src="https://picsum.photos/400/300" alt="Placeholder image">
```

## 6. Forms
```html
<form>
  <label for="name">Full Name:</label>
  <input type="text" id="name" name="name" placeholder="John Doe" required>

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" placeholder="john@example.com" required>

  <label for="plan">Choose Plan:</label>
  <select id="plan" name="plan">
    <option value="free">Free</option>
    <option value="pro">Pro — $19/mo</option>
    <option value="enterprise">Enterprise — $49/mo</option>
  </select>

  <label for="message">Message:</label>
  <textarea id="message" name="message" rows="4" placeholder="Tell us about your needs..."></textarea>

  <button type="submit">Get Started</button>
</form>
```

## 7. Semantic Structure
```html
<header>
  <nav>
    <a href="#" class="logo">FlowSpace</a>
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>

<main>
  <section id="hero">...</section>
  <section id="features">...</section>
  <section id="pricing">...</section>
  <section id="testimonials">...</section>
  <section id="faq">...</section>
  <section id="contact">...</section>
</main>

<footer>
  <p>&copy; 2025 FlowSpace. All rights reserved.</p>
</footer>
```

## 8. FAQ with Details/Summary
```html
<details>
  <summary>What is FlowSpace?</summary>
  <p>FlowSpace is a modern productivity platform that helps teams collaborate efficiently.</p>
</details>

<details>
  <summary>Is there a free plan?</summary>
  <p>Yes! Our Starter plan is completely free with essential features included.</p>
</details>
```

## 9. Complete FlowSpace HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace — Productivity Reimagined</title>
</head>
<body>

  <!-- HEADER -->
  <header>
    <nav>
      <a href="#" class="logo">🚀 FlowSpace</a>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#testimonials">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#contact" class="cta-btn">Get Started</a>
    </nav>
  </header>

  <!-- HERO -->
  <section id="hero">
    <h1>Productivity, Reimagined.</h1>
    <p>The all-in-one workspace for modern teams. Plan, build, and ship — faster than ever.</p>
    <a href="#pricing" class="btn-primary">Start Free Trial</a>
    <a href="#features" class="btn-secondary">Learn More</a>
  </section>

  <!-- FEATURES -->
  <section id="features">
    <h2>Why FlowSpace?</h2>
    <div class="features-grid">
      <article class="feature-card">
        <span class="feature-icon">⚡</span>
        <h3>Lightning Fast</h3>
        <p>Built for speed. Every action feels instant with our optimized engine.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon">🔒</span>
        <h3>Secure by Default</h3>
        <p>Enterprise-grade security with end-to-end encryption on all your data.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon">📊</span>
        <h3>Smart Analytics</h3>
        <p>Real-time insights and dashboards to track your team's performance.</p>
      </article>
    </div>
  </section>

  <!-- PRICING -->
  <section id="pricing">
    <h2>Simple, Transparent Pricing</h2>
    <div class="pricing-grid">
      <article class="pricing-card">
        <h3>Starter</h3>
        <p class="price">$0<span>/month</span></p>
        <ul>
          <li>Up to 3 projects</li>
          <li>Basic analytics</li>
          <li>Community support</li>
        </ul>
        <a href="#contact" class="btn-primary">Get Started</a>
      </article>
      <article class="pricing-card popular">
        <span class="badge">Most Popular</span>
        <h3>Pro</h3>
        <p class="price">$19<span>/month</span></p>
        <ul>
          <li>Unlimited projects</li>
          <li>Advanced analytics</li>
          <li>Priority support</li>
          <li>Custom integrations</li>
        </ul>
        <a href="#contact" class="btn-primary">Start Free Trial</a>
      </article>
      <article class="pricing-card">
        <h3>Enterprise</h3>
        <p class="price">$49<span>/month</span></p>
        <ul>
          <li>Everything in Pro</li>
          <li>Dedicated manager</li>
          <li>SLA guarantee</li>
          <li>Custom branding</li>
        </ul>
        <a href="#contact" class="btn-primary">Contact Sales</a>
      </article>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section id="testimonials">
    <h2>Loved by Teams Worldwide</h2>
    <div class="testimonials-grid">
      <article class="testimonial-card">
        <p>"FlowSpace transformed how our team collaborates. We shipped 3x faster."</p>
        <div class="author">
          <strong>Sarah Chen</strong>
          <span>Product Designer at TechCo</span>
        </div>
      </article>
      <article class="testimonial-card">
        <p>"The best productivity tool I've ever used. Simple yet incredibly powerful."</p>
        <div class="author">
          <strong>Ahmed Hassan</strong>
          <span>Engineering Lead at StartupX</span>
        </div>
      </article>
      <article class="testimonial-card">
        <p>"We replaced 5 tools with FlowSpace. Our team saves 10 hours per week."</p>
        <div class="author">
          <strong>Maria Garcia</strong>
          <span>CEO at DesignStudio</span>
        </div>
      </article>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq">
    <h2>Frequently Asked Questions</h2>
    <details>
      <summary>What is FlowSpace?</summary>
      <p>FlowSpace is an all-in-one productivity platform designed for modern teams to plan, build, and ship products faster.</p>
    </details>
    <details>
      <summary>Is there a free plan?</summary>
      <p>Yes! Our Starter plan is completely free and includes up to 3 projects with basic analytics.</p>
    </details>
    <details>
      <summary>Can I cancel anytime?</summary>
      <p>Absolutely. No contracts, no hidden fees. Cancel your subscription at any time.</p>
    </details>
    <details>
      <summary>Do you offer team discounts?</summary>
      <p>Yes, teams of 10+ get 20% off. Contact our sales team for custom enterprise pricing.</p>
    </details>
  </section>

  <!-- CONTACT -->
  <section id="contact">
    <h2>Get In Touch</h2>
    <p>Have questions? We'd love to hear from you.</p>
    <form>
      <label for="contact-name">Your Name</label>
      <input type="text" id="contact-name" name="name" placeholder="John Doe" required>

      <label for="contact-email">Your Email</label>
      <input type="email" id="contact-email" name="email" placeholder="john@example.com" required>

      <label for="contact-message">Your Message</label>
      <textarea id="contact-message" name="message" rows="5" placeholder="Tell us about your project..."></textarea>

      <button type="submit">Send Message</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="footer-content">
      <p>&copy; 2025 FlowSpace. All rights reserved.</p>
      <ul>
        <li><a href="#">Twitter</a></li>
        <li><a href="#">GitHub</a></li>
        <li><a href="#">LinkedIn</a></li>
      </ul>
    </div>
  </footer>

</body>
</html>
```

