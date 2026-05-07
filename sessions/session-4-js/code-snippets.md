# Session 4: Code Snippets

## 1. Variables & Types
```js
const appName = "FlowSpace";
let userCount = 1500;
const isActive = true;
const price = null;
let description;  // undefined

console.log(typeof appName);   // "string"
console.log(`Welcome to ${appName}!`);
```

## 2. Operators
```js
console.log(10 + 5);     // 15
console.log(10 % 3);     // 1
console.log(10 === "10"); // false (use this!)
console.log(10 == "10");  // true (avoid this)
```

## 3. Conditions
```js
const plan = "pro";
if (plan === "enterprise") {
  console.log("Full access");
} else if (plan === "pro") {
  console.log("Advanced access");
} else {
  console.log("Basic access");
}

// Ternary
const label = plan === "pro" ? "⭐ Pro" : "Free";
```

## 4. Functions
```js
// Regular
function formatPrice(price) {
  return price === 0 ? "Free" : `$${price}/month`;
}

// Arrow
const formatPrice = (price) => price === 0 ? "Free" : `$${price}/month`;

console.log(formatPrice(19)); // "$19/month"
console.log(formatPrice(0));  // "Free"
```

## 5. Arrays
```js
const skills = ["HTML", "CSS", "JS"];
skills.push("React");
skills.includes("CSS");        // true
const upper = skills.map(s => s.toUpperCase());
const short = skills.filter(s => s.length <= 3);
```

## 6. Objects
```js
const user = {
  name: "Ahmed",
  role: "Frontend Developer",
  skills: ["HTML", "CSS", "JS"],
  greet() { return `Hi, I'm ${this.name}`; }
};
console.log(user.name);
console.log(user.greet());
```

## 7. FlowSpace Data Structure
```js
const features = [
  { icon: "⚡", title: "Lightning Fast", description: "Built for speed." },
  { icon: "🔒", title: "Secure by Default", description: "E2E encryption." },
  { icon: "📊", title: "Smart Analytics", description: "Real-time insights." }
];

const pricing = [
  { name: "Starter", price: 0, features: ["3 projects", "Basic analytics"], popular: false },
  { name: "Pro", price: 19, features: ["Unlimited projects", "Priority support"], popular: true },
  { name: "Enterprise", price: 49, features: ["Everything", "SLA guarantee"], popular: false }
];

const testimonials = [
  { text: "FlowSpace transformed our workflow.", author: "Sarah Chen", role: "Designer" },
  { text: "Best tool I've ever used.", author: "Ahmed Hassan", role: "Engineer" },
  { text: "We replaced 5 tools with FlowSpace.", author: "Maria Garcia", role: "CEO" }
];

// Loop and display
features.forEach(f => console.log(`${f.icon} ${f.title}: ${f.description}`));
pricing.forEach(p => console.log(`${p.name}: ${p.price === 0 ? "Free" : "$" + p.price + "/mo"}`));
```

## 8. Loops
```js
// For loop
for (let i = 0; i < features.length; i++) {
  console.log(features[i].title);
}

// forEach
features.forEach((feature, index) => {
  console.log(`${index + 1}. ${feature.title}`);
});

// map — transform data
const titles = features.map(f => f.title);
console.log(titles); // ["Lightning Fast", "Secure by Default", "Smart Analytics"]
```

