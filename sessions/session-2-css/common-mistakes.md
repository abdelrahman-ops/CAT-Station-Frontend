# Session 2: Common Mistakes

## 1. CSS File Not Linked
```html
<!-- ❌ Missing or wrong path -->
<link rel="stylesheet" href="styles.css"> <!-- file is named style.css -->

<!-- ✅ Correct -->
<link rel="stylesheet" href="style.css">
```

## 2. Forgetting the Hash/Dot in Selectors
```css
/* ❌ Wrong */
hero { background: black; }       /* targeting element <hero> which doesn't exist */
feature-card { padding: 20px; }   /* targeting element <feature-card> */

/* ✅ Correct */
#hero { background: black; }      /* ID selector */
.feature-card { padding: 20px; }  /* Class selector */
```

## 3. Putting display:flex on the CHILD
```css
/* ❌ Wrong — flex on the items, not the container */
.feature-card { display: flex; }

/* ✅ Correct — flex on the PARENT container */
.features-grid { display: flex; }
```

## 4. Missing Units
```css
/* ❌ Wrong */
padding: 20;
font-size: 16;

/* ✅ Correct */
padding: 20px;
font-size: 16px;
```
Exception: `0` doesn't need a unit: `margin: 0;`

## 5. Confusing margin vs padding
- **Margin** = space OUTSIDE (between elements)
- **Padding** = space INSIDE (between content and border)
- When in doubt: open DevTools, hover the element, see the colored box model

## 6. Forgetting the Semicolon
```css
/* ❌ Wrong */
color: white
background: black;

/* ✅ Correct */
color: white;
background: black;
```

## 7. Wrong Color Format
```css
/* ❌ Wrong */
color: 6C63FF;      /* missing # */
color: #6C63FFG;    /* invalid character */

/* ✅ Correct */
color: #6C63FF;
```

## 8. Transition on :hover Instead of Base State
```css
/* ❌ Wrong — transition only on hover = no animation on mouse-out */
.card:hover { transition: transform 0.3s; transform: translateY(-5px); }

/* ✅ Correct — transition on base state */
.card { transition: transform 0.3s; }
.card:hover { transform: translateY(-5px); }
```

## 9. Overusing IDs
- IDs are unique — use them sparingly
- Classes are reusable — use them for styling
- "If you're styling, use a class. If you're linking/selecting with JS, consider an ID."

## 10. Not Using CSS Reset
Browser defaults add margins to body, padding to lists, etc. Always start with:
```css
* { margin: 0; padding: 0; box-sizing: border-box; }
```

