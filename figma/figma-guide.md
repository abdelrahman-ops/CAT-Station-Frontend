# 🎨 Figma Guide for Developers

## You Don't Need to Design — You Need to READ

As a frontend developer, your job is to translate designs into code. Figma is where designers create those designs.

## Getting Started
1. Create a free account at **figma.com**
2. Open any shared Figma file via link
3. Switch to **Inspect** mode (right panel)

## What to Extract from Figma

### Colors
- Click any element → right panel shows fill color
- Copy the hex code: `#6C63FF`
- Note opacity for rgba values

### Spacing (Padding & Margin)
- Select an element → hover near edges to see spacing values
- Hold Alt/Option + hover over another element = distance between them
- Use these values for your CSS margin/padding

### Typography
- Click text → see font family, size, weight, line-height
- Example: Inter, 16px, weight 400, line-height 1.6

### Dimensions
- Click element → see width and height
- Use these for your CSS width/height or max-width

### Border Radius
- Click element → see corner radius value
- Use for `border-radius: 12px`

### Shadows
- Click element → see shadow values (offset, blur, spread, color)
- Translate to: `box-shadow: 0 4px 20px rgba(0,0,0,0.1)`

## Quick Tips
- **Don't pixel-perfect everything** — close enough is fine for learning
- **Focus on layout first** — get the structure right, then fine-tune
- **Use CSS variables** — extract repeated colors and sizes into variables
- **Responsive is YOUR job** — Figma shows one screen size; you handle all sizes

