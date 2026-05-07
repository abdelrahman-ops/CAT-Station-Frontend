<![CDATA[# Session 4: JavaScript Core — Part 1
## The Logic Engine & Code Fundamentals

## Session Opening

Start like this:

> Today we're diving into the first real programming session using JavaScript.
> Before this, we dealt with HTML and CSS — the page's structure and appearance.
> But JavaScript is what makes the website THINK, make decisions, store data, repeat operations, and interact with the user.

You can tell them:

> Imagine HTML is the skeleton, CSS is the clothing and style, and JavaScript is the BRAIN that controls everything.

## Session Goals

By the end of this session, you should understand:

- What variables and data types are
- How to use operators and comparisons
- How to make code take decisions using `if` and `ternary`
- How to use Arrays to store multiple values
- How to repeat code using loops
- How to write functions
- How to use `map`, `filter`, `reduce`
- Introduction to Objects

---

# 1. The Console — Your First Interaction with JavaScript

Start with:

> The first place we see JavaScript results is usually the Console.
> The Console isn't visible to regular users, but it's crucial for developers to print results, test code, and discover errors.

Example:

```js
console.log("Hello CAT Station");
console.error("This is an error");
console.table(["HTML", "CSS", "JavaScript"]);
```

Explain:

- `console.log()` — used for regular printing
- `console.error()` — used to display error messages
- `console.table()` — displays data in a table format

Tell them:

> Anything you don't understand or want to verify its value — print it in the console.

---

# 2. Variables

## What is a variable?

> A variable is a box where we store a value to use later.

Simple example:

```js
let age = 20;
const name = "Ahmed";
```

## The difference between `let`, `const`, `var`

### `let`

Use it when the value might change.

```js
let age = 20;
age = 21;
console.log(age);
```

### `const`

Use it when the value is fixed and shouldn't change.

```js
const pi = 3.14;
const teamName = "CAT Station";
```

### `var`

Tell them:

> In the past we used `var`, but now it's better to avoid it because it causes issues with scope and hoisting. We'll understand this more later.

Quick summary:

```js
const name = "Ali"; // constant
let score = 90;     // can change
```

Easy rule:

> Use `const` by default. If you know the value will change, use `let`.

---

# 3. Data Types

Say:

> JavaScript deals with different types of data. Not all values are the same.

Examples:

```js
const name = "Ameen";      // String
const age = 25;            // Number
const isStudent = true;    // Boolean
const salary = null;       // Null
let address;               // Undefined
```

Quick explanation:

- `String`: text
- `Number`: numbers
- `Boolean`: true or false
- `Null`: intentionally empty value
- `Undefined`: variable declared but has no value

Important example:

```js
console.log(typeof "Ahmed"); // string
console.log(typeof 25);      // number
console.log(typeof true);    // boolean
```

Say:

> `typeof` tells me the type of any value I'm looking at.

---

# 4. Template Literals

Say:

> In the past, to combine text with variables we used `+`, which makes code look messy.
> Now we use backticks.

Old way:

```js
const name = "Ameen";
const age = 25;

console.log("My name is " + name + " and my age is " + age);
```

Better way:

```js
const name = "Ameen";
const age = 25;

console.log(`My name is ${name} and my age is ${age}`);
```

Say:

> Any variable you want to put inside text, wrap it in `${}`.

---

# 5. Operators

## Arithmetic Operators

```js
console.log(10 + 5); // 15
console.log(10 - 5); // 5
console.log(10 * 5); // 50
console.log(10 / 5); // 2
console.log(10 % 3); // 1
```

Explain `%`:

> This is called modulus — it returns the remainder of division.

Practical example:

```js
console.log(10 % 2); // 0 (even)
console.log(11 % 2); // 1 (odd)
```

Say:

> We can use it to check if a number is even or odd.

---

# 6. Comparisons

Focus here carefully:

```js
console.log(10 == "10");  // true
console.log(10 === "10"); // false
```

Say:

> `==` compares values only, and JavaScript tries to convert types on its own.
> But `===` compares both value AND type.

Example:

```js
10 == "10" // true — JS says: "they both look like 10, I'll treat them as equal"
10 === "10" // false — first is Number, second is String
```

The takeaway:

> Always use `===`, because it's safer and more explicit.

---

# 7. Math Object

Say:

> JavaScript has a built-in object called `Math` that helps with mathematical operations.

Examples:

```js
console.log(Math.round(2.4)); // 2
console.log(Math.ceil(2.1));  // 3
console.log(Math.floor(2.9)); // 2
console.log(Math.random());   // random number between 0 and 1
```

- `round`: regular rounding
- `ceil`: rounds up
- `floor`: rounds down
- `random`: random number

Practical example — random number from 1 to 10:

```js
const randomNumber = Math.floor(Math.random() * 10) + 1;
console.log(randomNumber);
```

---

# 8. String Methods

Say:

> Text in JavaScript isn't just words — we can cut it, search in it, convert it to arrays, and extract characters.

```js
const title = "CAT Station";

console.log(title.charAt(0));       // C
console.log(title.slice(0, 3));     // CAT
console.log(title.split(" "));      // ["CAT", "Station"]
console.log(title.includes("CAT")); // true
```

- `charAt`: gets a character at a specific position
- `slice`: cuts a portion of text
- `split`: converts text to an array based on a separator
- `includes`: checks if text contains a specific word

Practical example:

```js
const email = "test@gmail.com";
if (email.includes("@")) {
  console.log("Valid email");
}
```

---

# 9. Control Flow (Conditions)

Say:

> Up until now, code executes line by line.
> But in reality, we need the program to make DECISIONS.

```js
const age = 18;

if (age >= 18) {
  console.log("Allowed");
} else {
  console.log("Not allowed");
}
```

> If the condition is true, execute the first block.
> If the condition is false, execute `else`.

Practical example:

```js
const degree = 85;

if (degree >= 90) {
  console.log("Excellent");
} else if (degree >= 75) {
  console.log("Very Good");
} else if (degree >= 50) {
  console.log("Passed");
} else {
  console.log("Failed");
}
```

---

# 10. Ternary Operator

Say:

> If I have a very simple condition, instead of writing `if/else` in multiple lines, I can write it in one line.

```js
const userAge = 20;
const status = userAge >= 18 ? "Adult" : "Not allowed";
console.log(status);
```

The pattern:

```js
condition ? valueIfTrue : valueIfFalse
```

> Use ternary for simple conditions only. If the condition is long or complex, use `if/else`.

---

# 11. Nullish Coalescing `??`

Say:

> Sometimes a value might be `null` or `undefined`, and I want to provide a fallback.

```js
let username = null;
console.log(username ?? "Guest"); // Guest
```

## Difference between `||` and `??`

Very important:

```js
const userMoney = 0;
console.log(userMoney || 50); // 50 — treats 0 as falsy!
console.log(userMoney ?? 50); // 0  — only replaces null/undefined
```

> `||` considers `0` as false, so it prints the fallback.
> `??` only replaces if the value is `null` or `undefined`.
> If zero is a valid value for you, use `??`.

---

# 12. Arrays

Say:

> If I have one name, I can put it in a variable.
> But what if I have 100 names? That's where Arrays come in.

```js
const names = ["Ahmed", "Ali", "Mona"];
```

> Arrays start counting from ZERO, not one.

```js
console.log(names[0]); // Ahmed
console.log(names[1]); // Ali
console.log(names[2]); // Mona
```

## Adding and Removing Elements

```js
let fruits = ["Apple", "Banana"];

fruits.push("Kiwi");    // add to end
fruits.pop();           // remove from end
fruits.unshift("Mango");// add to beginning
fruits.shift();         // remove from beginning
```

---

# 13. Important Array Methods

## `slice`

```js
let fruits = ["Apple", "Banana", "Kiwi"];
let sliced = fruits.slice(1, 3);
console.log(sliced); // ["Banana", "Kiwi"]
console.log(fruits); // original unchanged
```

> `slice` does NOT destroy the original array.

## `sort`

```js
let names = ["Mona", "Ali", "Ziad"];
names.sort();
console.log(names); // ["Ali", "Mona", "Ziad"]
```

## `join`

```js
let words = ["CAT", "Station"];
console.log(words.join(" "));  // CAT Station
console.log(words.join(" - ")); // CAT - Station
```

---

# 14. Loops

Say:

> If I want to print 100 names, I won't write `console.log` a hundred times.
> That's where loops come in.

```js
const names = ["Osama", "Ahmed", "Sayed"];

for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}
```

Parts of the loop:

```js
for (start; condition; step) {
  // code
}
```

## `continue`

```js
for (let i = 0; i < names.length; i++) {
  if (names[i] === "Ahmed") continue;
  console.log(names[i]);
}
```

> `continue` means: skip this iteration and move to the next one.

## `break`

```js
for (let i = 0; i < names.length; i++) {
  if (names[i] === "Ahmed") break;
  console.log(names[i]);
}
```

> `break` means: exit the loop completely.

---

# 15. Functions

Say:

> A function is a piece of code you write once, and can use many times.

```js
function sayHello() {
  console.log("Hello");
}

sayHello();
sayHello();
sayHello();
```

## Parameters & Arguments

```js
function sayHello(name) {
  console.log(`Hello ${name}`);
}

sayHello("Ahmed");
sayHello("Mona");
```

- `name` is the parameter
- `"Ahmed"` is the argument

## Return

> `return` means the function gives back a value you can use later.

```js
function calcDiscount(price, discount = 10) {
  return price - discount;
}

const finalPrice = calcDiscount(100);
console.log(finalPrice); // 90
```

> The difference between `console.log` and `return`: `console.log` only prints, but `return` gives back a value you can store or use.

---

# 16. Rest Parameters

> What if you don't know how many values the user will send? Use Rest Parameters.

```js
function sumAll(...numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

console.log(sumAll(10, 20, 30));      // 60
console.log(sumAll(5, 5, 5, 5, 5));   // 25
```

> `...numbers` collects all values passed to the function into an array.

---

# 17. Arrow Functions

> There's a shorter way to write functions called Arrow Functions.

Regular function:

```js
function multiply(x, y) {
  return x * y;
}
```

Arrow function:

```js
const multiply = (x, y) => {
  return x * y;
};
```

One-liner (if single expression):

```js
const multiply = (x, y) => x * y;
const square = n => n * n;
console.log(square(5)); // 25
```

> If the function is one line, you can remove `{}` and `return`.

---

# 18. Higher Order Functions

> In modern JavaScript, instead of looping over arrays with `for` every time, we have cleaner methods like `map`, `filter`, `reduce`.

## `map`

> `map` loops over every element, transforms it, and returns a new array.

```js
let nums = [1, 2, 3];
let doubled = nums.map((n) => n * 2);
console.log(doubled); // [2, 4, 6]
```

Practical — prices after tax:

```js
const prices = [100, 200, 300];
const pricesAfterTax = prices.map((price) => price * 1.14);
console.log(pricesAfterTax);
```

> Use `map` when you want to transform every element into a new form.

## `filter`

> `filter` returns only elements where the condition is true.

```js
const degrees = [40, 55, 80, 30, 90];
const passed = degrees.filter((degree) => degree >= 50);
console.log(passed); // [55, 80, 90]
```

> Use `filter` when you want to select a subset of data.

## `reduce`

> `reduce` converts an entire array into a single value.

```js
let prices = [10, 20, 30];
let total = prices.reduce((acc, current) => acc + current, 0);
console.log(total); // 60
```

- `acc` is the accumulator (running total)
- `current` is the current element
- `0` is the starting value

> Use `reduce` when you want to get one value from an array — like sum, average, max, min.

---

# 19. Objects

Say:

> Arrays are great for lists.
> But if I want to represent a real entity like a user, product, car — I use an Object.

```js
const user = {
  name: "Ameen",
  age: 26,
  skills: ["HTML", "CSS"],

  sayHello: function() {
    return `Hello ${this.name}`;
  }
};
```

- `name`, `age`, `skills` are **properties**
- `sayHello` is a **method** (function inside an object)

## Accessing values

```js
console.log(user.name);    // dot notation (preferred)
console.log(user["age"]);  // bracket notation
```

> Bracket notation is useful when the key is stored in a variable:

```js
const key = "name";
console.log(user[key]); // Ameen
```

## `this`

> `this` refers to the object itself.

```js
sayHello: function() {
    return `Hello ${this.name}`; // same as user.name
}
```

---

# Comprehensive Example (Session Closer)

This example ties everything together:

```js
const students = [
  { name: "Ali", degree: 90 },
  { name: "Mona", degree: 45 },
  { name: "Ahmed", degree: 75 },
  { name: "Sara", degree: 30 }
];

const passedStudents = students.filter((student) => student.degree >= 50);
const namesOnly = passedStudents.map((student) => student.name);
const totalDegrees = students.reduce((acc, student) => acc + student.degree, 0);

console.log(passedStudents);
console.log(namesOnly);
console.log(totalDegrees);
```

> Array of student objects → `filter` to get those who passed → `map` to extract names → `reduce` to sum all degrees.

This example connects: Arrays, Objects, Functions, Arrow Functions, Higher Order Functions.

---

# Interactive Questions to Ask During the Session

1. What's the difference between `let` and `const`?
2. Why does `10 == "10"` return true?
3. When do you use `map`?
4. When do you use `filter`?
5. When do you use `reduce`?
6. What's the difference between `return` and `console.log`?
7. Why do arrays start from index zero?
8. When should you use an object instead of an array?

---

# Mini Tasks During the Session

## Task 1
Create a variable with your name and age, print a message using template literals.

## Task 2
Write a condition that checks if a person is allowed to enter (age >= 18).

## Task 3
Create an array of names and print each one using a loop.

## Task 4
Use `filter` to get numbers greater than 50 from `[10, 70, 30, 90, 45]`.

## Task 5
Use `reduce` to sum product prices from `[100, 200, 300]`.

---

# Suggested Session Timeline (3 hours)

| Section | Time |
|---|---:|
| JavaScript intro & console | 10 min |
| Variables + Data Types | 15 min |
| Operators + Strings + Math | 15 min |
| Template Literals + Nullish | 10 min |
| Conditions (if/else, ternary) | 15 min |
| **☕ BREAK** | **10 min** |
| Arrays + Array Methods | 20 min |
| Loops (for, continue, break) | 15 min |
| Functions (regular, arrow, rest) | 20 min |
| Higher Order Functions (map, filter, reduce) | 25 min |
| Objects (properties, methods, this) | 20 min |
| Comprehensive Example + Q&A | 15 min |

---

# Closing Statement

> Today we covered the foundation JavaScript stands on:
> Data, conditions, loops, functions, arrays, objects.
> From here we can start using JavaScript not just as a language, but as a tool for thinking and logic.
> Next session we'll take this brain OUT of the console and make it control the actual page — the DOM.

---

# Quick Reference Summary

1. JavaScript is the brain of the website
2. Console is where we test and see results
3. Variables store data: `const` for fixed, `let` for changeable, avoid `var`
4. Data types: string, number, boolean, null, undefined
5. Template literals make combining text with variables easy
6. Always compare with `===`
7. `Math` helps with mathematical operations
8. String methods let us cut, search, and transform text
9. Conditions make the program decide
10. Arrays store multiple values
11. Loops repeat code
12. Functions let us reuse code
13. Arrow functions are a shorter way to write functions
14. `map` transforms all elements
15. `filter` selects elements by condition
16. `reduce` produces one value from an array
17. Objects represent real entities with properties and behaviors
]]>
