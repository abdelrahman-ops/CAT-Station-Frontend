<![CDATA[# Session 5: JavaScript Core — Part 2
## DOM, Advanced Objects & The Future

## Session Opening

Start like this:

> Last session we built JavaScript's brain:
> Variables, conditions, loops, functions, arrays, objects.
> Today we take that brain OUT of the console and make it interact with the actual page.
> JavaScript won't just calculate and decide — it will change HTML, add elements, delete elements, listen to user clicks, save data in the browser, and begin to look like real project code.

You can tell them:

> HTML is the page, CSS is its look, and JavaScript is what makes the page REACT, MOVE, and FEEL the user.

Then:

> This session is important because it takes us from "I understand a language" to "I'm using the language to build a real website."

---

# Session Goals

By the end of this session, you should understand:

- What the DOM is
- How JavaScript selects and modifies HTML elements
- How to create new elements and add them to the page
- How to navigate between page elements without IDs
- How to handle Events
- The difference between `localStorage` and `sessionStorage`
- What BOM is and how JavaScript controls the browser window
- Using `setTimeout` and `setInterval`
- Destructuring and Set and Map
- Introduction to Regular Expressions
- OOP basics using Classes
- Inheritance and Private Fields
- Date, Generators, and Modules

---

# 1. What is the DOM?

Start with a question:

> When I write HTML, does JavaScript see it as plain text?
> No. The browser converts HTML into a tree called the DOM.

## Simple Definition

> DOM stands for Document Object Model.
> The browser converts the HTML page into Objects that JavaScript can grab and modify.

Example HTML:

```html
<h1 id="title">Hello</h1>
<p class="desc">Welcome to CAT Station</p>
<button id="btn">Click</button>
```

JavaScript can do:

```js
const title = document.querySelector("#title");
title.textContent = "Welcome to JavaScript";
```

Explain:

> I didn't change the HTML file itself — I changed the version the browser is displaying to the user.

Tell them:

> The DOM is the bridge between JavaScript and the page.

---

# 2. Selecting Elements (Selection)

Say:

> Before I modify an element, I need to GRAB it first.

## `querySelector`

```js
const title = document.querySelector("#title");
const paragraph = document.querySelector(".desc");
const button = document.querySelector("button");
```

- `#title` means ID
- `.desc` means class
- `button` means tag

> `querySelector` returns the FIRST element that matches the selector.

## `querySelectorAll`

```js
const items = document.querySelectorAll(".item");
console.log(items);
```

> This returns ALL elements with that class as a NodeList (similar to an array).

```js
items.forEach((item) => {
  console.log(item.textContent);
});
```

---

# 3. Changing Content Inside the Page

## `textContent`

```js
const title = document.querySelector("#title");
title.textContent = "New Title";
```

> Changes text only. Does NOT process HTML tags.

## `innerHTML`

```js
title.innerHTML = "<span>Hello</span>";
```

> Understands HTML — can add elements inside.

Tell them:

> Use `textContent` for plain text.
> Use `innerHTML` with CAUTION — it can cause security issues if you insert user data directly.

Danger example:

```js
const userInput = "<script>alert('hack')</script>";
box.innerHTML = userInput; // XSS vulnerability!
```

> For forms and user interaction, `textContent` is safer.

---

# 4. Creating New Elements

Start:

> I can't just modify existing elements — I can also CREATE new elements from JavaScript.

```js
const card = document.createElement("div");
const title = document.createElement("h2");
const paragraph = document.createElement("p");

title.textContent = "JavaScript";
paragraph.textContent = "JavaScript controls the page behavior.";

card.append(title);
card.append(paragraph);
document.body.append(card);
```

Step by step:

1. `createElement("div")` — creates a div in memory (not visible yet)
2. Set `textContent` — adds text
3. `append()` — adds child inside parent
4. `document.body.append()` — adds to the page (now visible)

Say:

> This is the foundation for building cards, products, comments, tasks, notifications from JavaScript.

---

# 5. Modifying Attributes and Classes

## Attributes

```js
const logo = document.querySelector("#logo");
logo.setAttribute("src", "new-logo.png");
logo.setAttribute("alt", "CAT Logo");
console.log(logo.getAttribute("src"));
```

## Classes with `classList`

> Instead of changing the entire className, use `classList` — it's much better.

```js
const box = document.querySelector(".box");
box.classList.add("active");
box.classList.remove("hidden");
box.classList.toggle("dark");
```

- `add`: adds a class
- `remove`: removes a class
- `toggle`: if it exists remove it, if not add it

Dark mode example:

```js
const btn = document.querySelector("#modeBtn");
btn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});
```

> `toggle` is perfect for dark mode, menu open/close, show/hide.

---

# 6. DOM Traversing — Navigating Between Elements

Start:

> Sometimes not every element has an ID or class.
> So you need to navigate the tree: go up to the parent, down to children, or sideways to siblings.

```html
<div class="parent">
  <h2>Title</h2>
  <p class="desc">Description</p>
  <button>Click</button>
</div>
```

```js
const paragraph = document.querySelector(".desc");

console.log(paragraph.parentElement);          // the div
console.log(paragraph.nextElementSibling);     // the button
console.log(paragraph.previousElementSibling); // the h2
```

From the parent side:

```js
const parent = document.querySelector(".parent");

console.log(parent.children);           // all child elements
console.log(parent.firstElementChild);  // h2
console.log(parent.lastElementChild);   // button
```

> Traversing is very important when dealing with repeated elements like cards, comments, or tasks.

---

# 7. Events — Making the Page Listen to Users

Start:

> Up until now, we run code that executes once.
> But real websites WAIT for the user to do something: click, type, submit a form, move the mouse.

## `addEventListener`

```js
const btn = document.querySelector("#submit");
btn.addEventListener("click", function () {
  console.log("Button clicked");
});
```

> `addEventListener` means: JavaScript, WATCH this button. The moment a click happens, execute this function.

## The `event` object

```js
btn.addEventListener("click", function (event) {
  console.log(event);        // all info about the event
  console.log(event.target); // the element that was clicked
});
```

> The event object contains information about: which element was clicked, the event type, mouse position, etc.

---

# 8. Forms and `preventDefault`

Start:

> A form by nature refreshes the page when submitted.
> But in modern websites we usually want to capture the data FIRST without the page refreshing.

```js
const form = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log(usernameInput.value);
});
```

> `event.preventDefault()` stops the default behavior.
> For forms, it prevents the page refresh.

Simple validation:

```js
form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (usernameInput.value === "") {
    console.log("Username is required");
  } else {
    console.log(`Welcome ${usernameInput.value}`);
  }
});
```

---

# 9. Event Delegation

Say:

> If I have a list and I keep adding new items, do I need to add an event to each item?
> No! I can listen on the PARENT and figure out which child was clicked.

```js
const tasks = document.querySelector("#tasks");

tasks.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    console.log(`You clicked: ${event.target.textContent}`);
  }
});
```

> Instead of a listener on each `li`, one listener on `ul` + `event.target` tells me exactly which child was clicked.

---

# 10. localStorage — Browser's Long-Term Memory

Start:

> Sometimes the user picks dark mode, enters a name, or changes settings.
> It's not logical for everything to reset every time they close the page.
> That's where localStorage comes in.

```js
localStorage.setItem("theme", "dark");          // Save
const theme = localStorage.getItem("theme");    // Read
localStorage.removeItem("theme");               // Delete one
localStorage.clear();                           // Delete all
```

> localStorage stores data in the browser — it persists even after closing the page or browser.

Saved dark mode example:

```js
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

modeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
```

---

# 11. Storing Arrays and Objects with JSON

Say:

> localStorage stores STRINGS only.
> So if you want to store an array or object, you must convert them to text first.

```js
const numbers = [1, 2, 3];
localStorage.setItem("numbers", JSON.stringify(numbers));     // Save

const data = localStorage.getItem("numbers");
const numbersArray = JSON.parse(data);                         // Retrieve
console.log(numbersArray);
```

- `JSON.stringify`: converts array/object → string
- `JSON.parse`: converts string → array/object

---

# 12. sessionStorage

> `sessionStorage` is very similar to `localStorage`, but data only lives while the TAB is open.

| Type | Data Persists? |
|---|---|
| `localStorage` | After closing page and browser |
| `sessionStorage` | Only while the tab is open |
| Regular variable | Until the page refreshes |

> Use localStorage for dark mode. Use sessionStorage for temporary multi-step form data.

---

# 13. BOM — Browser Object Model

> The DOM deals with page content. But the BOM deals with the BROWSER itself: the window, URL, time, scroll, navigation.

```js
console.log(window);
```

> `window` is the largest object in the browser — it contains `document`, `location`, `localStorage`, `setTimeout`, and more.

---

# 14. setTimeout — Delayed Execution

```js
setTimeout(function () {
  console.log("Hello after 3 seconds");
}, 3000);
```

> `setTimeout` executes code ONCE after a specified time. Time is in milliseconds (3000 = 3 seconds).

> Useful for: loading states, notifications, popups, redirect after delay.

---

# 15. setInterval and clearInterval — Repeated Execution

```js
let counter = 0;
const intervalId = setInterval(function () {
  counter++;
  console.log(counter);
  if (counter === 5) {
    clearInterval(intervalId);
  }
}, 1000);
```

> `setInterval` repeats code at a fixed interval. `clearInterval` stops it.
> Without `clearInterval`, the code runs forever while the page is open.

---

# 16. Location — Page Navigation

```js
console.log(window.location.href); // current URL

// Redirect user
window.location.href = "https://example.com/dashboard";
```

> Example: after a successful login, redirect to the dashboard.

---

# 17. Scroll Control

```js
window.scrollTo({ top: 0, behavior: "smooth" });
```

Back to top button:

```js
const topBtn = document.querySelector("#topBtn");
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
```

---

# 18. Destructuring — Extracting Data Easily

> Sometimes you have an object or array and want to extract values. Instead of writing many lines, use destructuring.

## Object Destructuring

```js
const user = { username: "Osama", power: "Admin" };

// Instead of:
const username = user.username;
const power = user.power;

// Write:
const { username, power } = user;
```

## Renaming

```js
const { username: userName } = user;
```

## Default values

```js
const { username, power = "User" } = user;
```

## Array Destructuring

```js
const colors = ["red", "green", "blue"];
const [first, second, third] = colors;

// Skip elements:
const [first, , third] = colors;
```

---

# 19. Set — Array Without Duplicates

```js
const mySet = new Set([1, 1, 1, 2, 3]);
console.log(mySet); // {1, 2, 3}
```

## Remove duplicates from an array (most common use):

```js
const numbers = [1, 2, 2, 3, 3, 4];
const uniqueNumbers = [...new Set(numbers)];
console.log(uniqueNumbers); // [1, 2, 3, 4]
```

---

# 20. Map — More Flexible Key-Value Store

> Regular Object keys are usually strings. But Map can have keys of ANY type.

```js
const userMap = new Map();
userMap.set("name", "Ameen");
userMap.set(1, "Number Key");
userMap.set(true, "Boolean Key");

console.log(userMap.get("name"));
```

> Use Object for entities (user, product). Use Map when you need flexible keys.

---

# 21. Regular Expressions (Regex)

Start honestly:

> Regex looks scary at first, but the concept is simple: it's a PATTERN you use to search within text or validate that text is formatted correctly.

```js
const text = "My phone is 01012345678";
const regex = /\d/;
console.log(regex.test(text)); // true
```

## Important symbols

| Symbol | Meaning |
|---|---|
| `\d` | Any digit |
| `\w` | Letter, digit, or underscore |
| `\s` | Space |
| `+` | One or more |
| `*` | Zero or more |
| `?` | Optional |
| `{3}` | Exactly 3 times |
| `^` | Start of text |
| `$` | End of text |

## Email validation example:

```js
const emailRegex = /^\w+@gmail\.com$/i;
console.log(emailRegex.test("ameen@gmail.com")); // true
```

> Regex is useful for validation: email, phone, password, search.

---

# 22. OOP — Object Oriented Programming

Start calmly:

> OOP means we organize code around objects.
> Instead of user data in one place and user functions in another, we group them into one entity.

> A regular object works for ONE user. But what about 100 users? That's where `class` comes in.

---

# 23. Classes

```js
class User {
  constructor(id, username, salary) {
    this.id = id;
    this.username = username;
    this.salary = salary;
  }

  getSalary() {
    return this.salary;
  }
}

const userOne = new User(100, "Ameen", 5000);
const userTwo = new User(101, "Ali", 7000);

console.log(userOne.username);
console.log(userTwo.getSalary());
```

- `class` — a template/blueprint for creating objects
- `constructor` — a special function that runs when creating a new object
- `this` — refers to the current object
- `new` — creates a new instance from the class
- `userOne` and `userTwo` are **instances** — real copies from the User template

---

# 24. Private Fields (Encapsulation)

> Not all data should be accessible to everyone. Salary, password, balance — these should be PROTECTED.

```js
class User {
  #salary;

  constructor(username, salary) {
    this.username = username;
    this.#salary = salary;
  }

  getSalary() { return this.#salary; }

  setSalary(newSalary) {
    if (newSalary > 0) this.#salary = newSalary;
  }
}

const user = new User("Ameen", 5000);
console.log(user.getSalary()); // 5000
// console.log(user.#salary); // ERROR! Private field
```

> `#salary` is private — can't be accessed from outside the class directly.

---

# 25. Inheritance

> Sometimes I have a regular User and an Admin. Admin IS a User but with extra permissions.
> Instead of rewriting everything, Admin INHERITS from User.

```js
class User {
  constructor(id, username) {
    this.id = id;
    this.username = username;
  }
  sayHello() { return `Hello ${this.username}`; }
}

class Admin extends User {
  constructor(id, username, permissions) {
    super(id, username);
    this.permissions = permissions;
  }
  deleteUser() { return `${this.username} can delete users`; }
}

const admin = new Admin(1, "Ameen", ["delete", "edit"]);
console.log(admin.sayHello());   // from User
console.log(admin.deleteUser()); // from Admin
```

- `extends` — Admin inherits from User
- `super` — calls the parent's constructor

---

# 26. Date Object

```js
const now = new Date();
console.log(now.getFullYear()); // year
console.log(now.getMonth());    // month (starts from 0!)
console.log(now.getDate());     // day of month
console.log(now.getHours());    // hour

// Formatted:
const day = now.getDate();
const month = now.getMonth() + 1;
const year = now.getFullYear();
console.log(`${day}/${month}/${year}`);
```

> Months in JavaScript start from ZERO. January = 0, February = 1.

---

# 27. Generators

> A regular function runs until it hits `return` and stops.
> A generator function can PAUSE at `yield`, and resume later when you ask.

```js
function* idGenerator() {
  let id = 1;
  while (true) { yield id++; }
}

const ids = idGenerator();
console.log(ids.next().value); // 1
console.log(ids.next().value); // 2
console.log(ids.next().value); // 3
```

> Generators aren't the first thing you'll use as a beginner, but they're important for advanced JS and async patterns.

---

# 28. ES6 Modules

> At first you can write all JavaScript in one file.
> But when the project grows, one file with 1000 lines becomes impossible.
> The solution: split code into files, each responsible for a part.

File `helpers.js`:

```js
export function calcTax(price) { return price * 1.14; }
export function sayHello(name) { return `Hello ${name}`; }
```

File `app.js`:

```js
import { calcTax, sayHello } from "./helpers.js";
console.log(calcTax(100));
console.log(sayHello("Ameen"));
```

In HTML:

```html
<script type="module" src="app.js"></script>
```

> `type="module"` is REQUIRED for import/export to work in the browser.

---

# Comprehensive Example: DOM + Events + Storage

```js
const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const tasksList = document.querySelector("#tasksList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  tasksList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task;
    tasksList.append(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (input.value.trim() === "") return;
  tasks.push(input.value);
  saveTasks();
  renderTasks();
  input.value = "";
});

renderTasks();
```

> This example is small, but it's the SAME idea as any real app: Data + Display + Interaction + Storage.

---

# Session Transition Phrases

Use these as bridges between sections:

| Before... | Say... |
|---|---|
| DOM | "We understood JS as logic. Now let's see how that logic grabs the page." |
| Events | "Up until now WE run the code. What if we want code to run when the USER does something?" |
| Storage | "The user made a choice. How do we make the browser REMEMBER it after closing?" |
| BOM | "We controlled the page. Now let's control the BROWSER itself." |
| Destructuring | "Now we'll start writing cleaner, shorter code." |
| Regex | "We need a way to check if text is formatted correctly." |
| OOP | "When projects grow, random functions and objects aren't enough. We need stronger organization." |
| Modules | "Last step in code cleanliness: instead of one giant file, split into small focused files." |

---

# Suggested Session Timeline (3 hours)

| Section | Time |
|---|---:|
| Opening + recap of Part 1 | 5 min |
| DOM Selection + Content + Create Elements | 25 min |
| classList + Traversing | 15 min |
| Events + Forms + Delegation | 25 min |
| **☕ BREAK** | **10 min** |
| localStorage + sessionStorage + JSON | 20 min |
| BOM + Timers + Location + Scroll | 15 min |
| Destructuring + Set + Map | 15 min |
| Regex (intro) | 10 min |
| OOP: Classes + Private + Inheritance | 25 min |
| Date + Generators + Modules (overview) | 10 min |
| Comprehensive Example + Q&A | 15 min |

---

# Closing Statement

> Today we took JavaScript from the console to reality.
> You now know how to grab the page, change its elements, listen to the user, save their data, control the browser, and organize code using Classes and Modules.
> This session is the gateway to any real Front-End project, because virtually every interactive website is built on the same ideas:
> DOM + Events + Data + Storage + Organized Code.

---

# Quick Reference Summary

1. DOM is HTML represented as a tree that JavaScript can modify
2. `querySelector` and `querySelectorAll` select elements
3. `textContent` for text, `innerHTML` with caution
4. `createElement` creates new elements
5. `classList` adds/removes/toggles classes
6. DOM Traversing navigates parent, children, siblings
7. Events make code run on user action
8. `preventDefault` stops default behavior (especially forms)
9. `localStorage` persists after closing the page
10. `sessionStorage` persists while the tab is open
11. `JSON.stringify` converts object/array → string
12. `JSON.parse` converts string → object/array
13. BOM controls the browser itself
14. `setTimeout` — execute once after delay
15. `setInterval` — execute repeatedly
16. `clearInterval` — stop repetition
17. `window.location.href` — navigate to another page
18. `scrollTo` — control scroll position
19. Destructuring extracts values from objects/arrays easily
20. Set prevents duplicates
21. Map stores key-value pairs with flexible keys
22. Regex validates and searches text patterns
23. Class is a template for creating objects
24. Constructor runs when creating a new object
25. Private fields protect data inside the class
26. Inheritance lets a class inherit from another
27. Date handles time and dates
28. Generators pause at `yield` and resume with `next`
29. Modules split projects into files using `export` and `import`
]]>
