# Session 3: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: The Resize Test 📱
- Open FlowSpace in browser, resize the window to phone size
- "See how it breaks? Cards overflow, text is tiny, nav is unusable."
- "By the end of today, this will work perfectly on every screen."
- Quick CSS recap quiz

### 0:10 – 0:25 | CSS Variables (Custom Properties) 🎨
- Why: "Imagine changing your primary color in 50 places. Variables = change once."
```css
:root {
  --primary: #6C63FF;
  --bg-dark: #0D1117;
  --text-primary: #F0F6FC;
}
h1 { color: var(--primary); }
```
- Live refactor: replace all hardcoded colors with variables
- Show dark/light theme preview: "Change one variable, entire site changes"

### 0:25 – 0:55 | CSS Grid 🔲
**The key difference from Flexbox:**
- Flexbox = 1D (row OR column)
- Grid = 2D (rows AND columns simultaneously)

**Build step by step:**
```css
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
```

**Teach:**
1. `display: grid` — activate grid
2. `grid-template-columns` — define columns
3. `fr` unit — fractional unit (shares available space)
4. `repeat(3, 1fr)` — shorthand for "3 equal columns"
5. `gap` — space between grid items
6. `grid-column: span 2` — item takes 2 columns

**Visual:** Draw a grid on whiteboard, label rows and columns, show how items fill cells.

### 0:55 – 1:20 | Media Queries & Mobile-First 📐
**Mobile-First philosophy:**
- Start with mobile styles (default)
- Add complexity for larger screens with `min-width`

```css
/* Mobile (default) */
.features-grid { grid-template-columns: 1fr; }

/* Tablet */
@media (min-width: 768px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .features-grid { grid-template-columns: repeat(3, 1fr); }
}
```

**Common breakpoints:**
| Device | Breakpoint |
|--------|-----------|
| Mobile | < 480px (default) |
| Large phones | 480px |
| Tablets | 768px |
| Desktops | 1024px |
| Large screens | 1200px |

**Demo:** Resize browser → show grid changing from 1 → 2 → 3 columns

### 1:20 – 1:30 | ☕ BREAK

### 1:30 – 2:20 | Live Coding: Make FlowSpace Responsive 💻
**Build in this order:**

**1. Container utility:**
```css
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
```

**2. Responsive navigation:**
```css
/* Mobile: stack vertically, hide by default */
@media (max-width: 768px) {
  nav { flex-direction: column; gap: 16px; }
  nav ul { flex-direction: column; text-align: center; }
  .cta-btn { display: none; }
}
```

**3. Responsive hero:**
```css
@media (max-width: 768px) {
  #hero h1 { font-size: 2rem; }
  #hero p { font-size: 1rem; }
  #hero { padding: 60px 20px 40px; }
}
```

**4. Responsive grids (features, pricing, testimonials):**
```css
@media (max-width: 768px) {
  .features-grid, .pricing-grid, .testimonials-grid {
    grid-template-columns: 1fr;
  }
}
@media (min-width: 769px) and (max-width: 1024px) {
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
}
```

**5. Responsive form:**
```css
form { max-width: 600px; margin: 0 auto; }
input, textarea { width: 100%; padding: 12px; margin-bottom: 16px; }
```

### 2:20 – 2:45 | Student Practice 🧑‍💻
Students make remaining sections responsive:
- Footer layout adjusts on mobile
- FAQ section padding/font adjustments
- Test on Chrome DevTools device mode (Ctrl+Shift+M)
- Try different devices: iPhone SE, iPad, Desktop

### 2:45 – 3:00 | Wrap-Up
- DevTools responsive mode demo
- "Your website now works on 4 billion mobile devices."
- Home tasks assigned
- Teaser: "Next session, we give it a BRAIN. JavaScript time. ⚡"

