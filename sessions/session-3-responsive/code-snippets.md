# Session 3: Code Snippets

## 1. CSS Grid Basics
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
```

## 2. Grid Spanning
```css
.wide-card { grid-column: span 2; }
.tall-card { grid-row: span 2; }
```

## 3. Media Query Pattern
```css
/* Mobile first (default styles) */
.grid { grid-template-columns: 1fr; }

@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
```

## 4. Responsive Typography
```css
:root {
  --heading-xl: 2rem;
  --heading-lg: 1.5rem;
}

@media (min-width: 768px) {
  :root {
    --heading-xl: 3rem;
    --heading-lg: 2rem;
  }
}

@media (min-width: 1024px) {
  :root {
    --heading-xl: 4rem;
    --heading-lg: 2.5rem;
  }
}
```

## 5. Responsive Container
```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
```

## 6. Mobile Nav Prep
```css
.hamburger {
  display: none;
  font-size: 1.5rem;
  background: none;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
}

@media (max-width: 768px) {
  .hamburger { display: block; }
  nav ul {
    display: none;
    flex-direction: column;
    width: 100%;
    text-align: center;
    padding: 20px 0;
  }
  nav ul.active { display: flex; }
}
```

## 7. Responsive Images
```css
img {
  max-width: 100%;
  height: auto;
  display: block;
}
```

