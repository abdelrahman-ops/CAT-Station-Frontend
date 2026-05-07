# Session 3: Tasks

## 🟢 Easy
### Task 1: Make FlowSpace FAQ responsive — single column on mobile, proper padding.
### Task 2: Add CSS variables for all font sizes and change them in media queries.

## 🟡 Medium
### Task 3: Create a responsive footer with 3 columns on desktop, stacked on mobile. Include logo, links, and social icons.
### Task 4: Make the "Popular" pricing card span full width on mobile but stay in the 3-column grid on desktop.

## 🔴 Challenge
### Task 5: Create a CSS-only hamburger menu that shows/hides nav links on mobile using the checkbox hack:
```css
.menu-toggle { display: none; }
@media (max-width: 768px) {
  .menu-toggle { display: block; }
  nav ul { display: none; }
  #menu-checkbox:checked ~ nav ul { display: flex; flex-direction: column; }
}
```
### Task 6: Build a responsive image gallery with CSS Grid where some images span 2 columns/rows.

