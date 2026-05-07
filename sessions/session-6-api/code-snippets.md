# Session 6: Code Snippets

## 1. Fetch with .then()
```js
fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
  .then(res => res.json())
  .then(posts => posts.forEach(p => console.log(p.title)))
  .catch(err => console.error("Error:", err));
```

## 2. Fetch with async/await
```js
async function getPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const posts = await res.json();
    return posts;
  } catch (error) {
    console.error("Failed to fetch:", error);
    return [];
  }
}
```

## 3. Render Dynamic HTML
```js
async function renderCards(url, container) {
  const res = await fetch(url);
  const data = await res.json();
  container.innerHTML = data.map(item => `
    <div class="card">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </div>
  `).join("");
}
```

## 4. Skeleton Loader CSS
```css
.skeleton-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 40px 30px;
}
.skeleton-line {
  height: 16px;
  background: #30363D;
  border-radius: 4px;
  margin-bottom: 12px;
  animation: pulse 1.5s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
```

## 5. Error Handling UI
```js
function showError(container, message) {
  container.innerHTML = `
    <div class="error-state">
      <p>❌ ${message}</p>
      <button onclick="location.reload()">Retry</button>
    </div>
  `;
}
```

## 6. JSON Parse/Stringify
```js
const obj = { name: "Ahmed", age: 21 };
const jsonStr = JSON.stringify(obj);   // '{"name":"Ahmed","age":21}'
const parsed = JSON.parse(jsonStr);     // { name: "Ahmed", age: 21 }
```

