# Session 3: Common Mistakes

## 1. Writing max-width When Using Mobile-First
```css
/* ❌ Desktop-first (not recommended) */
@media (max-width: 768px) { ... }

/* ✅ Mobile-first (recommended) */
@media (min-width: 768px) { ... }
```

## 2. Forgetting the Meta Viewport Tag
Without this, media queries won't work on real mobile devices:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## 3. Using px Instead of fr for Grid Columns
```css
/* ❌ Fixed — breaks on small screens */
grid-template-columns: 400px 400px 400px;

/* ✅ Flexible */
grid-template-columns: repeat(3, 1fr);
```

## 4. Not Testing on Actual Mobile Sizes
- Always use DevTools device mode
- Test on real phones if possible
- Common widths: 375px (iPhone), 768px (iPad), 1024px (laptop)

## 5. Overlapping Media Queries
```css
/* ❌ Overlapping — both apply at 768px */
@media (max-width: 768px) { ... }
@media (min-width: 768px) { ... }

/* ✅ Clean boundaries */
@media (max-width: 767px) { ... }
@media (min-width: 768px) { ... }
```

## 6. Content Overflow on Mobile
Images and elements wider than viewport cause horizontal scroll.
```css
img { max-width: 100%; height: auto; }
* { box-sizing: border-box; }
```

## 7. Hardcoded Heights on Responsive Layouts
```css
/* ❌ Fixed height breaks when content grows */
.card { height: 300px; }

/* ✅ Let content determine height */
.card { min-height: 300px; }
```

