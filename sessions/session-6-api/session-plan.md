# Session 6: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: Where Does Data Come From? 🤔
- "When you open Instagram, where do the photos come from? Not from the HTML file."
- "They come from a SERVER via an API."
- Show: https://jsonplaceholder.typicode.com/users in the browser — "This is raw API data"
- "Today we learn to fetch this data and turn it into beautiful UI."

### 0:10 – 0:25 | JSON — The Language of APIs 📄
```js
// JSON = JavaScript Object Notation — data format
{
  "name": "Ahmed",
  "age": 21,
  "skills": ["HTML", "CSS", "JS"]
}
```
- JSON looks like JS objects but keys MUST be in quotes
- `JSON.stringify(object)` → converts JS to JSON string
- `JSON.parse(jsonString)` → converts JSON string to JS object
- "localStorage stores strings. JSON lets us store objects as strings."

### 0:25 – 0:50 | Fetch API — Getting Data 📡
**Promise-based approach (.then):**
```js
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => {
    console.log(data);
    data.forEach(user => console.log(user.name));
  })
  .catch(error => console.error("Failed:", error));
```

**Explain step by step:**
1. `fetch(url)` — sends a request, returns a Promise
2. `.then(response => response.json())` — converts response to JS
3. `.then(data => ...)` — now we have the actual data
4. `.catch(error => ...)` — handles failures

**Analogy:** "Ordering food delivery: place order (fetch) → wait for confirmation (promise) → food arrives (data) → or something goes wrong (catch)"

### 0:50 – 1:10 | Async/Await — Cleaner Syntax ✨
```js
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.error("Error:", error);
  }
}
getUsers();
```

- `async` marks a function as asynchronous
- `await` pauses until the Promise resolves
- `try/catch` handles errors cleanly
- "Same result as .then(), but reads like normal code."

### 1:10 – 1:20 | ☕ BREAK

### 1:20 – 1:55 | Live Coding: Dynamic FlowSpace Content 💻

**1. Create a loading skeleton (5 min):**
```js
function showSkeleton(container, count = 3) {
  container.innerHTML = Array(count).fill(`
    <div class="skeleton-card">
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>
  `).join("");
}
```

```css
.skeleton-card { background: var(--bg-card); border-radius: 12px; padding: 40px; }
.skeleton-line { height: 16px; background: #30363D; border-radius: 4px; margin-bottom: 12px; animation: pulse 1.5s infinite; }
.skeleton-line.short { width: 60%; }
@keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
```

**2. Fetch and render testimonials (15 min):**
```js
async function loadTestimonials() {
  const container = document.querySelector(".testimonials-grid");
  showSkeleton(container, 3);

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=3");
    const comments = await response.json();

    container.innerHTML = comments.map(c => `
      <article class="testimonial-card">
        <p>"${c.body.slice(0, 100)}..."</p>
        <div class="author">
          <strong>${c.name.split(" ").slice(0, 2).join(" ")}</strong>
          <span>${c.email}</span>
        </div>
      </article>
    `).join("");
  } catch (error) {
    container.innerHTML = `<p class="error">Failed to load testimonials. Please try again.</p>`;
  }
}

loadTestimonials();
```

**3. Fetch and render posts as features (10 min):**
```js
async function loadFeatures() {
  const container = document.querySelector(".features-grid");
  const icons = ["⚡", "🔒", "📊"];

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
    const posts = await response.json();

    container.innerHTML = posts.map((post, i) => `
      <article class="feature-card">
        <span class="feature-icon">${icons[i]}</span>
        <h3>${post.title.slice(0, 30)}</h3>
        <p>${post.body.slice(0, 80)}...</p>
      </article>
    `).join("");
  } catch (error) {
    console.error(error);
  }
}
```

### 1:55 – 2:15 | Error Handling & Edge Cases 🛡️
- What if the API is down? → Show error message UI
- What if data is empty? → Show "No results" state
- What if the request takes too long? → Loading state stays visible
- "Always assume things will break. Plan for failure."

### 2:15 – 2:45 | Student Practice 🧑‍💻
Students implement:
1. Fetch and render at least one section dynamically
2. Add a loading skeleton while data loads
3. Add error handling with a user-friendly message
4. **Bonus:** Add a "Retry" button on error

### 2:45 – 3:00 | Wrap-Up
- "You just built a page that talks to the internet."
- "Every real app does exactly this: fetch data → render UI."
- Final session teaser: "Tomorrow we ship it. Git, GitHub, deployment, AI, career. 🚀"

