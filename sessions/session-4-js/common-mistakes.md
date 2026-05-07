# Session 4: Common Mistakes

## 1. Using = Instead of === in Conditions
```js
// ❌ This ASSIGNS, doesn't compare
if (age = 18) { ... }
// ✅ This COMPARES
if (age === 18) { ... }
```

## 2. Forgetting return in Functions
```js
// ❌ Returns undefined
function add(a, b) { a + b; }
// ✅ Returns the result
function add(a, b) { return a + b; }
```

## 3. Accessing Array Out of Bounds
```js
const arr = ["a", "b", "c"];
console.log(arr[3]); // undefined (not an error, just undefined!)
// Arrays are 0-indexed: arr[0]="a", arr[1]="b", arr[2]="c"
```

## 4. String + Number Concatenation
```js
console.log(5 + "3");  // "53" (string!)
console.log("5" - 3);  // 2 (number — JS is weird)
// Fix: use Number() to convert
console.log(5 + Number("3")); // 8
```

## 5. Modifying const Arrays (It Works!)
```js
const arr = [1, 2, 3];
arr.push(4);  // ✅ This works! const prevents reassignment, not mutation
arr = [5, 6]; // ❌ This fails — can't reassign
```

## 6. Missing Parentheses When Calling Functions
```js
// ❌ This references the function, doesn't call it
console.log(greetUser);
// ✅ This calls the function
console.log(greetUser("Ahmed"));
```

## 7. Confusing console.log with return
- `console.log` prints to console (for debugging)
- `return` sends value back to the caller (for using the result)
```js
function getPrice(p) { console.log(p); }  // prints, returns undefined
function getPrice(p) { return p; }         // returns value, prints nothing
```

