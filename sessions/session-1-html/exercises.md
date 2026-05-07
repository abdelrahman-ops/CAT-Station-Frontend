# Session 1: Exercises & Activities

## In-Session Activity 1: My First HTML Page (15 min)
**Difficulty: 🟢 Easy**

Create a simple personal page with:
- An `<h1>` with your name
- A `<p>` about yourself (2-3 sentences)
- An unordered list of 3 hobbies
- A link to your favorite website

```html
<!-- Expected output structure -->
<h1>Ahmed Hassan</h1>
<p>I'm a computer science student who loves building things.</p>
<ul>
  <li>Gaming</li>
  <li>Photography</li>
  <li>Coding</li>
</ul>
<a href="https://github.com" target="_blank">My GitHub</a>
```

---

## In-Session Activity 2: Build a Contact Form (15 min)
**Difficulty: 🟡 Medium**

Build a form with:
- Text input for name (with label and placeholder)
- Email input for email
- A textarea for the message
- A submit button

```html
<form>
  <label for="name">Your Name:</label>
  <input type="text" id="name" placeholder="Enter your name" required>

  <label for="email">Email:</label>
  <input type="email" id="email" placeholder="your@email.com" required>

  <label for="message">Message:</label>
  <textarea id="message" rows="4" placeholder="Write your message..."></textarea>

  <button type="submit">Send Message</button>
</form>
```

---

## In-Session Activity 3: Complete FlowSpace Sections (20 min)
**Difficulty: 🟡 Medium**

Complete the remaining FlowSpace sections that weren't built during live coding:
1. Add 3 FAQ items using `<details>` and `<summary>`
2. Complete the footer with copyright and social links
3. Add `id` attributes to every section for navigation links

---

## Mini Challenge: Semantic Detective 🔍 (5 min)
**Difficulty: 🟢 Easy**

Look at this code and identify what's WRONG:
```html
<div class="top">
  <div class="logo">FlowSpace</div>
  <div class="links">
    <div><a href="#">Home</a></div>
    <div><a href="#">About</a></div>
  </div>
</div>
```

**Answer:** Everything is `<div>`. It should use semantic tags:
```html
<header>
  <h1>FlowSpace</h1>
  <nav>
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
    </ul>
  </nav>
</header>
```

---

## Mini Challenge: Fix The Bugs 🐛 (5 min)
**Difficulty: 🟢 Easy**

Find and fix 5 errors in this HTML:
```html
<!DOCTYPE html>
<html>
<head>
  <title>My Page
</head>
<body>
  <h1>Welcome</h1>
  <p>This is my page
  <img src="photo.jpg">
  <a href="https://google.com">Google<a>
  <ul>
    <li>Item 1
    <li>Item 2</li>
</body>
</html>
```

**Errors:**
1. Missing `</title>` closing tag
2. Missing `</p>` closing tag
3. Missing `alt` attribute on `<img>`
4. Wrong closing tag `<a>` should be `</a>`
5. Missing `</li>` on first list item and `</ul>` closing tag

