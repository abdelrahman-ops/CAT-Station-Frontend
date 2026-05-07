# Session 5: Exercises

## Activity 1: DOM Selection Race (5 min) 🟢
Select and log these elements using querySelector:
1. The main heading (h1)
2. All navigation links
3. The contact form submit button
4. All feature cards
5. The footer paragraph

## Activity 2: Toggle Master (10 min) 🟡
Create a button that toggles a "highlight" class on every feature card simultaneously.

## Activity 3: Interactive Form (15 min) 🟡
Build form validation that:
- Shows error messages below each invalid field (not alert)
- Highlights invalid inputs with a red border
- Shows a success message replacing the form on valid submit
- Clears error styling when user starts typing

## Mini Challenge: Click Counter (5 min) 🟢
Create a button that displays how many times it's been clicked:
```js
let count = 0;
btn.addEventListener("click", () => {
  count++;
  btn.textContent = `Clicked ${count} times`;
});
```

## Mini Challenge: Dynamic Copyright Year (2 min) 🟢
```js
document.querySelector(".year").textContent = new Date().getFullYear();
```

