# Session 2: Code Snippets

## 1. CSS Reset & Base
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: #0D1117;
  color: #F0F6FC;
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

ul {
  list-style: none;
}

img {
  max-width: 100%;
  display: block;
}
```

## 2. CSS Variables
```css
:root {
  --primary: #6C63FF;
  --primary-light: #8B83FF;
  --bg-dark: #0D1117;
  --bg-card: #161B22;
  --text-primary: #F0F6FC;
  --text-secondary: #8B949E;
  --accent: #58A6FF;
  --border: #30363D;
  --radius: 12px;
  --transition: 0.3s ease;
}
```

## 3. Header & Navigation
```css
header {
  background: rgba(13, 17, 23, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
}

nav ul {
  display: flex;
  gap: 32px;
}

nav a {
  color: var(--text-secondary);
  font-size: 0.95rem;
  transition: color var(--transition);
}

nav a:hover {
  color: var(--text-primary);
}
```

## 4. Hero Section
```css
#hero {
  text-align: center;
  padding: 120px 20px 80px;
  max-width: 800px;
  margin: 0 auto;
}

#hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 24px;
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

#hero p {
  color: var(--text-secondary);
  font-size: 1.25rem;
  max-width: 600px;
  margin: 0 auto 40px;
}
```

## 5. Buttons
```css
.btn-primary {
  display: inline-block;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(108, 99, 255, 0.4);
}

.btn-secondary {
  display: inline-block;
  background: transparent;
  color: var(--text-secondary);
  padding: 14px 32px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-weight: 500;
  transition: all var(--transition);
}

.btn-secondary:hover {
  border-color: var(--primary);
  color: var(--text-primary);
}
```

## 6. Feature Cards with Flexbox
```css
#features {
  padding: 80px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

#features h2 {
  text-align: center;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 60px;
}

.features-grid {
  display: flex;
  gap: 30px;
  justify-content: center;
}

.feature-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 40px 30px;
  text-align: center;
  flex: 1;
  max-width: 350px;
  transition: transform var(--transition), border-color var(--transition);
}

.feature-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary);
}

.feature-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-family: 'Space Grotesk', sans-serif;
  margin-bottom: 12px;
}

.feature-card p {
  color: var(--text-secondary);
  font-size: 0.95rem;
}
```

## 7. Section Utility
```css
section {
  padding: 80px 20px;
}

section h2 {
  text-align: center;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 16px;
}
```

## 8. Hover Transition Pattern
```css
/* The universal transition pattern */
.element {
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.element:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  border-color: var(--primary);
}
```

