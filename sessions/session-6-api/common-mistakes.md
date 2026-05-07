# Session 6: Common Mistakes

## 1. Forgetting await
```js
// ❌ Returns a Promise, not data
const data = fetch(url);
// ✅ Returns actual data
const response = await fetch(url);
const data = await response.json();
```

## 2. Forgetting response.json()
```js
// ❌ response is a Response object, not the data
const response = await fetch(url);
console.log(response); // Response { status: 200, ... }
// ✅ Parse the response body
const data = await response.json();
```

## 3. Using await Outside async Function
```js
// ❌ SyntaxError
const data = await fetch(url);
// ✅ Must be inside async function
async function getData() { const data = await fetch(url); }
```

## 4. Not Handling Errors
```js
// ❌ If API fails, app crashes silently
const res = await fetch(url);
// ✅ Always wrap in try/catch
try { const res = await fetch(url); } catch (e) { showError(e); }
```

## 5. CORS Errors
- Some APIs block browser requests
- "This is a server-side restriction, not your fault"
- Use APIs that support CORS (JSONPlaceholder does)

## 6. Not Checking response.ok
```js
const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

