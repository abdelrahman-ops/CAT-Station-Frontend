# Session 5: Common Mistakes

## 1. Selecting Elements Before They Exist
```html
<!-- ❌ Script in <head> — elements don't exist yet -->
<head><script src="script.js"></script></head>
<!-- ✅ Script at end of <body> -->
<body>...content...<script src="script.js"></script></body>
```

## 2. querySelector Without . or #
```js
// ❌ Missing dot — looks for <feature-card> element
document.querySelector("feature-card");
// ✅ Correct — looks for class
document.querySelector(".feature-card");
```

## 3. Forgetting preventDefault on Forms
```js
// ❌ Page refreshes, all JS work is lost
form.addEventListener("submit", () => { console.log("submitted"); });
// ✅ Prevents refresh
form.addEventListener("submit", (e) => { e.preventDefault(); });
```

## 4. Using innerHTML for User Input (XSS Risk)
```js
// ❌ Dangerous — user could inject scripts
div.innerHTML = userInput;
// ✅ Safe — treats as plain text
div.textContent = userInput;
```

## 5. Case Sensitivity in Class Names
```js
// ❌ CSS class is "dark-theme" but JS uses "Dark-Theme"
document.body.classList.toggle("Dark-Theme"); // won't work!
// ✅ Exact match
document.body.classList.toggle("dark-theme");
```

## 6. Forgetting to Save Theme Toggle State
Dark mode resets on refresh without localStorage:
```js
// Always check localStorage on page load
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("dark-theme");
}
```

## 7. addEventListener on Non-Existent Element
```js
// If element doesn't exist, this crashes
const btn = document.querySelector("#non-existent");
btn.addEventListener("click", () => {}); // TypeError!
// ✅ Check first
if (btn) btn.addEventListener("click", () => {});
```

