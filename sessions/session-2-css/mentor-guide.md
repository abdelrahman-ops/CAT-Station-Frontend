# Session 2: Mentor Guide

## Key Moments to Watch For

### During Box Model (0:35-1:00)
- Students confuse margin vs padding constantly
- **Analogy:** "Padding = pillow inside a box. Margin = distance between boxes."
- If confused: Open DevTools → Inspect element → Show the box model diagram (colored sections)
- **Critical:** Ensure everyone adds `* { box-sizing: border-box; }` — this prevents 90% of layout bugs

### During Flexbox (1:30-2:00)
- Students forget `display: flex` goes on the PARENT, not the children
- **Analogy:** "The parent is the dance floor. The children are the dancers. You tell the floor how to arrange the dancers."
- Common confusion: `justify-content` vs `align-items`
  - "justify = main axis (usually horizontal), align = cross axis (usually vertical)"
- If items aren't aligning: check if they forgot `display: flex`

### During Live Coding (2:00-2:35)
- Students fall behind if they try to type AND understand simultaneously
- Tell them: "Watch first, type after. You'll have time to practice."
- Common issue: CSS not loading → check `<link>` tag path, file name, extension

## Analogies That Work
| Concept | Analogy |
|---------|---------|
| Box Model | "Gift wrapping: content=gift, padding=bubble wrap, border=box edges, margin=space on shelf" |
| Flexbox | "Dance floor arranging dancers in a line" |
| Selectors | "CSS is giving orders: 'Hey, all h1 tags, turn purple!'" |
| Specificity | "ID = shouting, Class = speaking, Element = whispering. Loudest wins." |
| Transitions | "Slow motion replay instead of instant teleportation" |

## Common Student Frustrations
- "My CSS isn't working" → 95% of the time it's a typo or wrong selector
- "Why is there space I didn't add?" → Browser default margins. Show the reset.
- "Colors don't look right" → Missing `#` before hex values

