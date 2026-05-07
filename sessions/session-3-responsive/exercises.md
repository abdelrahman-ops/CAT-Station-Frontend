# Session 3: Exercises

## Activity 1: Grid Layout Builder (10 min)
**Difficulty: 🟢 Easy**
Create a 3×2 grid with 6 colored boxes:
```css
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.box { height: 100px; border-radius: 8px; }
```
Experiment with: `1fr 2fr 1fr`, `repeat(2, 1fr)`, `span 2`

## Activity 2: Responsive Card Grid (15 min)
**Difficulty: 🟡 Medium**
Make a card grid that shows: 1 column on mobile, 2 on tablet, 3 on desktop.
Must use media queries with `min-width` breakpoints.

## Activity 3: CSS Variables Theme Switch (10 min)
**Difficulty: 🟡 Medium**
Create two sets of CSS variables (light and dark) and manually switch between them:
```css
:root { --bg: #0D1117; --text: #F0F6FC; }
/* .light-theme { --bg: #FFFFFF; --text: #1A1A2E; } */
```

## Mini Challenge: Flexbox vs Grid (5 min)
Given two layouts, identify which should use Flexbox and which should use Grid:
1. Navigation bar with logo left, links right → **Flexbox**
2. Photo gallery with 3 columns → **Grid**
3. Centering a single element on screen → **Flexbox**
4. Dashboard with sidebar + main content + header → **Grid**

