# Session 2: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: The Transformation 🎬
**Energy: 🔥 HIGH**
- Show the FlowSpace HTML from Session 1 (ugly, unstyled)
- Then show the CSS-styled version side-by-side
- "Same HTML. Zero changes to structure. CSS did ALL of this."
- Quick HTML recap quiz: "What tag do we use for navigation? What does semantic mean?"

### 0:10 – 0:35 | CSS Fundamentals 📖
**Energy: 📖 MEDIUM**

**1. Linking CSS (3 ways, focus on external):**
```html
<!-- The only way we'll use -->
<link rel="stylesheet" href="style.css">
```
- Mention inline and internal briefly, explain why external wins
- Create `style.css` in the project folder

**2. CSS Selectors:**
```css
/* Element selector */
h1 { color: white; }

/* Class selector (reusable) */
.feature-card { padding: 20px; }

/* ID selector (unique) */
#hero { background: #0D1117; }
```
- Rule of thumb: "Use classes 90% of the time. IDs are rare."

**3. CSS Specificity (keep it simple):**
- ID > Class > Element
- "If two rules conflict, the more specific one wins."

### 0:35 – 1:00 | The Box Model 📦
**Energy: 📖→💻 THEORY + DEMO**

**Draw this on screen/whiteboard:**
```
┌─────────────── Margin ───────────────┐
│  ┌─────────── Border ──────────────┐ │
│  │  ┌──────── Padding ──────────┐  │ │
│  │  │                           │  │ │
│  │  │        CONTENT            │  │ │
│  │  │                           │  │ │
│  │  └───────────────────────────┘  │ │
│  └─────────────────────────────────┘ │
└──────────────────────────────────────┘
```

- **Content:** The actual text/image
- **Padding:** Space INSIDE the border (between content and border)
- **Border:** The visible edge
- **Margin:** Space OUTSIDE the border (between elements)

**Critical line — explain WHY:**
```css
* { box-sizing: border-box; }
```
> "Without this, padding ADDS to the width. With it, padding is INCLUDED. Always use it."

**Live demo:** Create a box, add padding, show how it grows. Then add `box-sizing: border-box` and show it stops.

### 1:00 – 1:20 | Colors & Typography 🎨
**Energy: 💻 PRACTICAL**

**Colors:**
```css
color: #F0F6FC;                    /* Hex */
background: rgb(13, 17, 23);       /* RGB */
background: rgba(108, 99, 255, 0.1); /* RGBA with transparency */
background: linear-gradient(135deg, #6C63FF, #58A6FF); /* Gradient */
```

**Google Fonts:**
1. Go to fonts.google.com
2. Select "Inter" (body) and "Space Grotesk" (headings)
3. Copy the `<link>` tag into HTML `<head>`
4. Use in CSS:
```css
body { font-family: 'Inter', sans-serif; }
h1, h2, h3 { font-family: 'Space Grotesk', sans-serif; }
```

**Typography properties:**
```css
font-size: 16px;
font-weight: 600;
line-height: 1.6;
letter-spacing: 0.5px;
text-align: center;
```

### 1:20 – 1:30 | ☕ BREAK

### 1:30 – 2:00 | Flexbox — The Layout Revolution 🔥
**Energy: 🔥 HIGH — MOST IMPORTANT**

**The magic three lines:**
```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

**Teach step by step:**
1. `display: flex` — "Children line up in a row"
2. `justify-content` — "Horizontal distribution"
   - `flex-start`, `center`, `flex-end`, `space-between`, `space-around`
3. `align-items` — "Vertical alignment"
   - `flex-start`, `center`, `flex-end`, `stretch`
4. `gap` — "Space between items"
5. `flex-direction: column` — "Stack vertically instead"

**Visual exercise:** Draw boxes on whiteboard, show each property's effect.

**Practical demo — Nav bar:**
```css
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
}
```

### 2:00 – 2:35 | Live Coding: Style FlowSpace 💻
**Energy: 🔥 HIGH**

**Build in this order:**

**1. CSS Reset & Base Styles:**
```css
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; background: #0D1117; color: #F0F6FC; }
```

**2. Header & Navigation:**
```css
header { background: rgba(13, 17, 23, 0.95); position: sticky; top: 0; }
nav { display: flex; justify-content: space-between; align-items: center; }
nav ul { display: flex; list-style: none; gap: 30px; }
nav a { color: #8B949E; text-decoration: none; transition: color 0.3s; }
nav a:hover { color: #F0F6FC; }
```

**3. Hero Section:**
```css
#hero { text-align: center; padding: 100px 20px; }
#hero h1 { font-size: 3.5rem; font-family: 'Space Grotesk', sans-serif; }
#hero p { color: #8B949E; font-size: 1.2rem; max-width: 600px; margin: 0 auto; }
```

**4. Buttons:**
```css
.btn-primary {
  background: linear-gradient(135deg, #6C63FF, #58A6FF);
  color: white; padding: 14px 32px; border-radius: 8px;
  text-decoration: none; transition: transform 0.3s, box-shadow 0.3s;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(108,99,255,0.4); }
```

**5. Feature Cards:**
```css
.features-grid { display: flex; gap: 30px; justify-content: center; padding: 80px 40px; }
.feature-card {
  background: #161B22; border: 1px solid #30363D; border-radius: 12px;
  padding: 40px 30px; text-align: center; transition: transform 0.3s;
}
.feature-card:hover { transform: translateY(-5px); }
```

### 2:35 – 2:50 | Student Practice 🧑‍💻
**Energy: 🧑‍💻 HIGH**

Students style the remaining sections:
- Pricing cards layout
- Testimonial cards
- Contact form
- Footer

### 2:50 – 3:00 | Wrap-Up & Home Tasks 📝
- Show the transformation: before/after
- "You just made a professional-looking landing page with CSS."
- Assign home tasks
- Teaser: "Tomorrow we make it work on phones too. 📱"

